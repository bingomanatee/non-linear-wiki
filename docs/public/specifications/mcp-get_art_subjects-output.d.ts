export interface GetArtSubjectsOutput {
  story_id: string;
  resolved_version: {
    requested: ("live" | "editing") | string;
    edition_id: string | null;
    editing_revision: number | null;
  };
  schema_profile: "studio-containment-v5";
  editing_revision: number;
  next_cursor: string | null;
  /**
   * @maxItems 50
   */
  subjects: {
    subject_type: "character" | "place";
    subject_id: string;
    subject_revision: number;
    name: string;
    title: string;
    signature_image_id: string | null;
    map_image_id: string | null;
    collection_id?: string | null;
  }[];
}
