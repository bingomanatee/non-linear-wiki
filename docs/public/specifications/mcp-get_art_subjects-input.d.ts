export interface GetArtSubjectsInput {
  story_id: string;
  version?: ("live" | "editing") | string;
  subject_type: "character" | "place";
  cursor?: string;
  limit?: number;
}
