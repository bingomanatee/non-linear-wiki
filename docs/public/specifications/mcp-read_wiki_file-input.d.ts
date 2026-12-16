export interface ReadWikiFileInput {
  story_id: string;
  name: string;
  preview?: boolean;
  /**
   * Native S3 index version from _history.yml; reads the file at that snapshot.
   */
  version_id?: string;
  /**
   * Opaque next_after cursor when reading _history.yml.
   */
  after?: string;
}
