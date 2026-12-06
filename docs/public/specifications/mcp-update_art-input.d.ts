export interface UpdateArtInput {
  story_id: string;
  base_revision: number;
  request_id: string;
  /**
   * @minItems 1
   * @maxItems 50
   */
  changes: (
    | {
        operation: "create_image";
        image_id: string;
        data_uri: string;
        catalog?: {
          name?: string;
          filename?: string;
          origin?: "upload" | "generated";
          maturity_level?: number;
          /**
           * @maxItems 32
           */
          tags?: string[];
        } | null;
        fallback?: {
          frame: "start" | "end" | "seconds";
          seconds?: number;
        };
        animation?: string;
        artboard?: string;
      }
    | {
        operation: "update_image";
        image_id: string;
        expected_revision: number;
        data_uri?: string;
        catalog?: {
          name?: string;
          filename?: string;
          origin?: "upload" | "generated";
          maturity_level?: number;
          /**
           * @maxItems 32
           */
          tags?: string[];
        } | null;
        fallback?: {
          frame: "start" | "end" | "seconds";
          seconds?: number;
        };
        animation?: string;
        artboard?: string;
      }
    | {
        operation: "delete_image";
        image_id: string;
        expected_revision: number;
      }
    | {
        operation: "attach";
        subject_type: "character" | "place";
        subject_id: string;
        association_id: string;
        expected_revision: 0;
        image_id: string;
        /**
         * @maxItems 32
         */
        tags?: string[];
      }
    | {
        operation: "update_association";
        subject_type: "character" | "place";
        subject_id: string;
        association_id: string;
        expected_revision: number;
        /**
         * @maxItems 32
         */
        tags: string[];
      }
    | {
        operation: "detach";
        subject_type: "character" | "place";
        subject_id: string;
        association_id: string;
        expected_revision: number;
      }
    | {
        operation: "set_signature";
        subject_type: "character" | "place";
        subject_id: string;
        expected_revision: number;
        image_id: string | null;
      }
    | {
        operation: "set_map";
        subject_type: "place";
        subject_id: string;
        expected_revision: number;
        image_id: string | null;
      }
  )[];
}
