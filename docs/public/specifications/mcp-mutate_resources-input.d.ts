export interface MutateResourcesInput {
  story_id: string;
  base_revision: number;
  request_id: string;
  /**
   * @minItems 1
   * @maxItems 50
   */
  changes: {
    operation: "create" | "update" | "delete";
    resource_type:
      | "action"
      | "biography_field"
      | "carrying_capacity"
      | "choice_option"
      | "containment_node"
      | "containment_record"
      | "content"
      | "content_rule"
      | "conversation"
      | "conversation_call"
      | "conversation_statement"
      | "default_style"
      | "fact"
      | "fact_benchmark"
      | "fact_default_option"
      | "fact_expression"
      | "fact_option"
      | "artwork"
      | "inventory_outcome"
      | "inventory_requirement"
      | "inventory_test"
      | "item_instance"
      | "item_type"
      | "jump"
      | "option_statement"
      | "panel"
      | "person"
      | "place"
      | "place_board"
      | "place_content"
      | "place_coordinate"
      | "reference"
      | "relationship_setting"
      | "role_selling"
      | "selling_profile"
      | "shop"
      | "state_branch_option"
      | "state_item"
      | "state_rule"
      | "state_rule_option"
      | "story"
      | "artwork_collection"
      | "artwork_membership"
      | "tag"
      | "artwork_tag"
      | "audio"
      | "audio_collection"
      | "audio_collection_clip"
      | "audio_playlist"
      | "audio_playlist_clip"
      | "conversation_statement_audio"
      | "option_statement_audio"
      | "panel_audio"
      | "code"
      | "staging_plan"
      | "image";
    identity: {
      [k: string]: string;
    };
    expected_revision: number;
    set?: {
      [k: string]: unknown;
    };
    /**
     * @minItems 1
     */
    unset?: string[];
    /**
     * @minItems 1
     * @maxItems 100
     */
    json_set?: {
      field: string;
      /**
       * @minItems 1
       * @maxItems 16
       */
      path: string[];
      value: unknown;
    }[];
    /**
     * @minItems 1
     * @maxItems 100
     */
    json_unset?: {
      field: string;
      /**
       * @minItems 1
       * @maxItems 16
       */
      path: string[];
    }[];
    /**
     * @minItems 1
     * @maxItems 50
     */
    json_copy?: {
      field: string;
      /**
       * @minItems 1
       * @maxItems 16
       */
      path: string[];
      source: {
        resource_type: "artwork" | "image" | "panel" | "choice_option";
        identity: {
          [k: string]: string;
        };
        field: string;
        path?: string[];
        fallback_path?: string[];
        expected_revision: number;
      };
    }[];
  }[];
}
