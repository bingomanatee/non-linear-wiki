export interface ListEditionsOutput {
  story_id: string;
  live_edition_id: string | null;
  editing_revision: number;
  /**
   * @maxItems 100
   */
  editions: EditionSummary[];
  next_cursor: string | null;
}
export interface EditionSummary {
  id: string;
  name: string;
  created_at: string;
  source_editing_revision: number | null;
  state: "live" | "unpublished" | "past";
  publication_status: "unpublished" | "published" | "withdrawn";
}
