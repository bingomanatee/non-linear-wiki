export interface GetArtInput {
  story_id: string;
  version?: ("live" | "editing") | string;
  subject_type?: "story" | "character" | "place";
  /**
   * @minItems 1
   * @maxItems 50
   */
  subject_ids?: string[];
  signature_only?: boolean;
  /**
   * @maxItems 32
   */
  tags?: string[];
  cursor?: string;
  limit?: number;
  collection_id?: string;
}
