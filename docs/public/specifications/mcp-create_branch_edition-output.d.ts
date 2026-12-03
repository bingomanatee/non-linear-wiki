export interface CreateBranchEditionOutput {
  story_id: string;
  edition: EditionSummary;
  request_id: string;
}
export interface EditionSummary {
  id: string;
  name: string;
  created_at: string;
  source_editing_revision: number | null;
  state: "live" | "unpublished" | "past";
  publication_status: "unpublished" | "published" | "withdrawn";
}
