export interface DeleteBlocksInput {
  story_id: string;
  base_revision: number;
  request_id: string;
  /**
   * @minItems 1
   * @maxItems 50
   */
  blocks: {
    id: string;
    expected_revision: number;
  }[];
}
