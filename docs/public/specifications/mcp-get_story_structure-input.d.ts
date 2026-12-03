export interface GetStoryStructureInput {
  story_id: string;
  version?: ("live" | "editing") | string;
}
