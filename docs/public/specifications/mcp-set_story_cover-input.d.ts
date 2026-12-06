export type SetStoryCoverInput = {
  story_id: string;
  request_id: string;
  expected_revision: number;
  image_id: string | null;
  expected_image_revision?: number;
};
