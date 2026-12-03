export interface PreviewFlowInput {
  story_id: string;
  version?: ("live" | "editing") | string;
  flow_id: string;
  format?: "markdown" | "html";
  include_ids?: boolean;
  cursor?: string;
  max_characters?: number;
}
