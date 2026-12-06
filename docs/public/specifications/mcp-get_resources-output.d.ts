export interface GetResourcesOutput {
  resource: string;
  records: {
    [k: string]: unknown;
  }[];
  story_revision: number;
  next_after: {
    [k: string]: unknown;
  } | null;
}
