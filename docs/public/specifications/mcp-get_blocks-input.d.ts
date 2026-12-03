export interface GetBlocksInput {
  story_id: string;
  version?: ("live" | "editing") | string;
  ids: string | string[];
  cursor?: string;
}
