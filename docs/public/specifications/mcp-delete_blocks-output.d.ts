export interface DeleteBlocksOutput {
  story_id: string;
  editing_revision: number;
  request_id: string;
  updated_ids: string[];
  deleted_ids: string[];
  affected_block_ids: string[];
  warnings: {
    code: string;
    message: string;
    block_id?: string;
    field?: string;
  }[];
}
