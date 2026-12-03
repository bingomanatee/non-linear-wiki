export interface GetImagesInput {
  story_id: string;
  version?: ("live" | "editing") | string;
  ids: string | string[];
  rendition?: "thumbnail" | "display" | "source";
}
