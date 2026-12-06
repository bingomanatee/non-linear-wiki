export interface SetStoryCoverOutput {
  story_id: string;
  request_id: string;
  cover: {
    image_id: string | null;
    source_image_id: string | null;
    revision: number;
    url: string | null;
    expires_at?: string;
  };
}
