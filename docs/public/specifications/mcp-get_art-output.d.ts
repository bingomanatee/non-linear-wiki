export interface GetArtOutput {
  story_id: string;
  resolved_version: {
    requested: ("live" | "editing") | string;
    edition_id: string | null;
    editing_revision: number | null;
  };
  schema_profile: "studio-containment-v5";
  editing_revision: number;
  /**
   * @maxItems 50
   */
  items: {
    association_id?: string;
    association_revision?: number;
    catalog: {
      [k: string]: unknown;
    } | null;
    image_id: string;
    map: boolean;
    revision: number;
    signature: boolean;
    subject_id: string;
    subject_revision: number;
    subject_type: "story" | "character" | "place";
    /**
     * @maxItems 64
     */
    tags: string[];
    subject_name: string;
    subject_title: string;
    collection_id?: string | null;
    memberships?: {
      id: string;
      revision: number;
      role: string;
      position: number;
    }[];
  }[];
  next_cursor: string | null;
}
