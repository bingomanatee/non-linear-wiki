export interface DeleteWikiFileOutput {
  deleted: true;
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
