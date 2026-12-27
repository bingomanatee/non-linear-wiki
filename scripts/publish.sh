#!/usr/bin/env bash
# Publish a built site to Amplify Hosting from the GitHub publish job.
set -euo pipefail

export AWS_REGION=us-east-2 AWS_DEFAULT_REGION=us-east-2 AWS_PAGER=""
app=dad16wo1emx5k
branch=main
address=https://wiki.nonlinearstory.com
site=$(cd "$1" && pwd)
test -s "$site/index.html"
test -s "$site/hashmap.json"

# A newer merge publishes itself; an older run must not overwrite it.
newest=$(git ls-remote origin "refs/heads/$branch" | cut -f1)
if [[ "$newest" != "$GITHUB_SHA" ]]; then
  echo "Skipped: $branch has moved on to $newest"
  exit 0
fi

# Trade the job's GitHub identity for short-lived AWS credentials.
jwt=$(curl --fail --silent --show-error --retry 2 \
  -H "Authorization: Bearer $ACTIONS_ID_TOKEN_REQUEST_TOKEN" \
  "$ACTIONS_ID_TOKEN_REQUEST_URL&audience=sts.amazonaws.com" | jq -er .value)
credentials=$(aws sts assume-role-with-web-identity \
  --role-arn "$AWS_PUBLISH_ROLE" --role-session-name "wiki-$GITHUB_RUN_ID" \
  --duration-seconds 3600 --web-identity-token "$jwt" \
  --query Credentials --output json)
AWS_ACCESS_KEY_ID=$(jq -er .AccessKeyId <<<"$credentials")
AWS_SECRET_ACCESS_KEY=$(jq -er .SecretAccessKey <<<"$credentials")
AWS_SESSION_TOKEN=$(jq -er .SessionToken <<<"$credentials")
export AWS_ACCESS_KEY_ID AWS_SECRET_ACCESS_KEY AWS_SESSION_TOKEN
unset jwt credentials

archive=$(mktemp -d)/site.zip
(cd "$site" && zip -qr "$archive" .)
deployment=$(aws amplify create-deployment --app-id "$app" \
  --branch-name "$branch" --output json)
job=$(jq -er .jobId <<<"$deployment")
curl --fail --silent --show-error --retry 2 -H "Content-Type: application/zip" \
  --upload-file "$archive" "$(jq -er .zipUploadUrl <<<"$deployment")"
unset deployment
aws amplify start-deployment --app-id "$app" --branch-name "$branch" \
  --job-id "$job" --query jobSummary.status --output text

status=PENDING
for _ in {1..60}; do
  status=$(aws amplify get-job --app-id "$app" --branch-name "$branch" \
    --job-id "$job" --query job.summary.status --output text)
  case "$status" in
    SUCCEED) break ;;
    FAILED | CANCELLED) echo "::error::Amplify job $job: $status"; exit 1 ;;
  esac
  sleep "${PUBLISH_POLL_SECONDS:-10}"
done
if [[ "$status" != SUCCEED ]]; then
  echo "::error::Amplify job $job is still $status"
  exit 1
fi

# The page map names every page's content hash, so it identifies the build.
for _ in {1..30}; do
  if curl --fail --silent "$address/hashmap.json?run=$GITHUB_RUN_ID" |
    cmp --silent - "$site/hashmap.json"; then
    echo "Published $GITHUB_SHA as Amplify job $job"
    exit 0
  fi
  sleep "${PUBLISH_POLL_SECONDS:-10}"
done
echo "::error::Amplify job $job succeeded, but $address shows another build"
exit 1
