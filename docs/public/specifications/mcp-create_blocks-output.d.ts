export interface CreateBlocksOutput {
  story_id: string;
  editing_revision: number;
  request_id: string;
  created: {
    client_ref: string;
    block_id: string;
    content_id: string;
  }[];
}
