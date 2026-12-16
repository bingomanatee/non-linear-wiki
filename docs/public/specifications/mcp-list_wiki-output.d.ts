export interface ListWikiOutput {
  files: {
    name: string;
    mime_type: string;
    bytes: number;
    revision: string;
  }[];
  usage: {
    story_bytes: number;
    user_bytes: number;
  };
  limits: {
    file_bytes: number;
    story_bytes: number;
    user_bytes: number;
  };
  next_after?: string | null;
}
