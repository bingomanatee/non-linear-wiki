export interface GetImagesOutput {
  story_id: string;
  resolved_version: {
    requested: ("live" | "editing") | string;
    edition_id: string | null;
    editing_revision: number | null;
  };
  schema_profile: "studio-containment-v5";
  /**
   * @maxItems 50
   */
  images: ImageMetadata[];
}
export interface ImageMetadata {
  id: string;
  status: "found" | "not_found";
  content_type?:
    | "image/jpeg"
    | "image/png"
    | "image/webp"
    | "image/gif"
    | "image/avif"
    | "image/svg+xml"
    | "application/x-rive";
  width?: number;
  height?: number;
  byte_size?: number;
  url?: string;
  expires_at?: string;
  sha256?: string;
}
