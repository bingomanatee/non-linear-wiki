export interface WriteWikiFileOutput {
  file: {
    name: string;
    mime_type: string;
    bytes: number;
    revision: string;
  };
  usage: {
    story_bytes: number;
    user_bytes: number;
  };
  limits: {
    file_bytes: number;
    story_bytes: number;
    user_bytes: number;
  };
}
