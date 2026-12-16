export type WriteWikiFileInput = {
  story_id: string;
  name: string;
  mime_type: string;
  text?: string;
  data_base64?: string;
  expected_revision: string | null;
} & {
  [k: string]: unknown;
};
