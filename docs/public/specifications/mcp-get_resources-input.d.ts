export interface GetResourcesInput {
  story_id: string;
  resource:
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
  /**
   * @minItems 1
   * @maxItems 50
   */
  identities?: {
    [k: string]: string;
  }[];
  filter?: {
    [k: string]: unknown;
  };
  limit?: number;
  after?: {
    [k: string]: string;
  };
  base_revision?: number;
}
