export interface MoveBlocksInput {
  story_id: string;
  base_revision: number;
  request_id: string;
  /**
   * @minItems 1
   * @maxItems 50
   */
  moves: {
    block_id: string;
    expected_revision: number;
    parent_id: string;
    before_id: string | null;
  }[];
}
