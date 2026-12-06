export interface MutateResourcesOutput {
  story_id: string;
  revision: number;
  request_id: string;
  changes: {
    identity: {
      [k: string]: string;
    };
    operation: "create" | "update" | "delete";
    resource_type: string;
    revision: number | null;
  }[];
}
