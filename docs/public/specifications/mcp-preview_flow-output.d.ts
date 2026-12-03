export interface PreviewFlowOutput {
  story_id: string;
  resolved_version: {
    requested: ("live" | "editing") | string;
    edition_id: string | null;
    editing_revision: number | null;
  };
  schema_profile: "studio-containment-v5";
  flow_id: string;
  format: "markdown" | "html";
  content: string;
  next_cursor: string | null;
  truncated: boolean;
  warnings: {
    code: string;
    message: string;
    block_id?: string;
    field?: string;
  }[];
}
