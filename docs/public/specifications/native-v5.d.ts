// -family="📚🌐⑤📋"
// Public native HTTP contract. Column types do not replace SQL constraints.

export type JsonValue =
  null | boolean | number | string | JsonValue[] | { [key: string]: JsonValue };

export interface NativeActionRecord {
  story_id: string;
  id: string;
  name: string;
  title: string;
  output_type: string;
  script: string;
  position: number;
  revision: number;
  parameters: JsonValue;
}

export interface NativeBiographyFieldRecord {
  story_id: string;
  id: string;
  person_id: string;
  label: string;
  multiline: boolean;
  value: string;
  position: number;
  revision: number;
}

export interface NativeCarryingCapacityRecord {
  story_id: string;
  id: string;
  person_id: string;
  max_weight: number | null;
  max_volume: number | null;
  revision: number;
}

export interface NativeChoiceOptionRecord {
  story_id: string;
  id: string;
  choice_id: string;
  choice_kind: string;
  label: string;
  description: string;
  position: number;
  outcome: string;
  reference_id: string | null;
  revision: number;
  conversation_id: string | null;
  conversation_target_id: string | null;
  fact_id: string | null;
  image: JsonValue;
  branch_condition: JsonValue;
  artwork_collection_id: string | null;
}

export interface NativeContainmentNodeRecord {
  story_id: string;
  id: string;
  content_type: string;
  kind: string;
  title: string;
  name: string;
  description: string;
  revision: number;
  /** Display order; connector positions determine execution order. */
  position: number;
}

export interface NativeContainmentRecordRecord {
  story_id: string;
  id: string;
  node_id: string;
  record_type: string;
  record_id: string;
  position: number;
  role: string;
  revision: number;
}

export interface NativeContentRecord {
  story_id: string;
  id: string;
  kind: string;
  name: string;
  description: string;
  revision: number;
  title: string;
  position: number;
  fact_id: string | null;
  logic_mode: string | null;
  action_id: string | null;
  branch_predicate: JsonValue;
  artwork_collection_id: string | null;
}

export interface NativeContentRuleRecord {
  story_id: string;
  id: string;
  content_id: string;
  fact_id: string;
  position: number;
  value: JsonValue;
  expressions_enabled: boolean;
  revision: number;
}

export interface NativeConversationRecord {
  story_id: string;
  id: string;
  title: string;
  revision: number;
  content_id: string | null;
  kind: string;
  target_id: string | null;
  fonts: JsonValue;
  audio_collection_id: string | null;
  audio_playlist_id: string | null;
}

export interface NativeConversationCallRecord {
  story_id: string;
  content_id: string;
  kind: string;
  conversation_id: string | null;
  revision: number;
}

export interface NativeConversationStatementRecord {
  story_id: string;
  id: string;
  conversation_id: string;
  person_id: string | null;
  text: string;
  position: number;
  revision: number;
  speaker: string;
  audio_collection_id: string | null;
  audio_playlist_id: string | null;
}

export interface NativeDefaultStyleRecord {
  id: string;
  story_id: string;
  kind: string;
  font_family: string | null;
  font_size: number | null;
  font_weight: number | null;
  line_height: number | null;
  margin_bottom: number | null;
  revision: number;
  font_style: string | null;
  text_decoration: string | null;
  text_align: string | null;
}

export interface NativeFactRecord {
  story_id: string;
  id: string;
  title: string;
  name: string;
  kind: string;
  description: string;
  position: number;
  can_be_unset: boolean;
  multiple_values_allowed: boolean;
  default_is_unset: boolean;
  default_boolean: boolean | null;
  default_numeric: number | null;
  default_text: string | null;
  default_option_id: string | null;
  minimum: number | null;
  maximum: number | null;
  revision: number;
  code: string;
  source: string;
  system_key: string | null;
  show_in_summary: boolean;
}

export interface NativeFactBenchmarkRecord {
  story_id: string;
  fact_id: string;
  id: string;
  label: string;
  threshold: number;
  position: number;
  revision: number;
}

export interface NativeFactDefaultOptionRecord {
  story_id: string;
  id: string;
  fact_id: string;
  option_id: string;
  position: number;
  revision: number;
}

export interface NativeFactExpressionRecord {
  story_id: string;
  id: string;
  content_rule_id: string | null;
  state_rule_id: string | null;
  choice_option_id: string | null;
  state_option_id: string | null;
  owner_id: string | null;
  position: number;
  predicate: string;
  value: JsonValue;
  upper_value: JsonValue;
  revision: number;
}

export interface NativeFactOptionRecord {
  story_id: string;
  id: string;
  fact_id: string;
  label: string;
  position: number;
  revision: number;
}

export interface NativeImageRecord {
  story_id: string;
  id: string;
  data_uri: string;
  revision: number;
  catalog: JsonValue;
}

export interface NativeInventoryOutcomeRecord {
  story_id: string;
  id: string;
  option_id: string;
  quantity: number | null;
  result: boolean | null;
  revision: number;
}

export interface NativeInventoryRequirementRecord {
  story_id: string;
  id: string;
  test_id: string;
  item_type_id: string;
  quantity: number;
  position: number;
  revision: number;
}

export interface NativeInventoryTestRecord {
  story_id: string;
  id: string;
  content_id: string;
  kind: string;
  mode: string;
  owner_id: string;
  item_type_id: string;
  revision: number;
}

export interface NativeItemInstanceRecord {
  story_id: string;
  id: string;
  item_type_id: string;
  name: string;
  edition: string;
  person_id: string | null;
  place_id: string | null;
  content_id: string | null;
  shop_id: string | null;
  position: number;
  revision: number;
}

export interface NativeItemTypeRecord {
  story_id: string;
  id: string;
  title: string;
  description: string;
  image_id: string | null;
  base_price: number;
  weight: number;
  volume: number;
  position: number;
  revision: number;
  artwork_collection_id: string | null;
}

export interface NativeJumpRecord {
  story_id: string;
  content_id: string;
  kind: string;
  continue: boolean;
  reference_id: string | null;
  revision: number;
}

export interface NativeOptionStatementRecord {
  story_id: string;
  option_id: string;
  id: string;
  person_id: string | null;
  text: string;
  revision: number;
  speaker: string;
  audio_collection_id: string | null;
  audio_playlist_id: string | null;
}

export interface NativePanelRecord {
  story_id: string;
  content_id: string;
  kind: string;
  document: JsonValue;
  revision: number;
  audio_collection_id: string | null;
  audio_playlist_id: string | null;
}

export interface NativePersonRecord {
  story_id: string;
  id: string;
  name: string;
  title: string;
  display_name: string;
  description: string;
  regard: number;
  position: number;
  image_source: string;
  image_id: string | null;
  avatar_background: string;
  avatar_eyes: string;
  avatar_glasses: string;
  avatar_hair: string;
  avatar_hair_color: string;
  avatar_mouth: string;
  avatar_nose: string;
  avatar_shirt: string;
  avatar_shirt_color: string;
  avatar_skin: string;
  revision: number;
  code: string;
  mode: string;
  artwork_collection_id: string | null;
}

export interface NativePlaceRecord {
  story_id: string;
  id: string;
  parent_id: string | null;
  title: string;
  name: string;
  description: string;
  address: string;
  kind: string;
  position: number;
  map_image_id: string | null;
  revision: number;
  primary_image_id: string | null;
  artwork_collection_id: string | null;
}

export interface NativePlaceBoardRecord {
  story_id: string;
  id: string;
  place_id: string;
  board_id: string;
  position: number;
  revision: number;
}

export interface NativePlaceContentRecord {
  story_id: string;
  id: string;
  place_id: string;
  content_id: string;
  position: number;
  revision: number;
}

export interface NativePlaceCoordinateRecord {
  story_id: string;
  id: string;
  place_id: string;
  role: string;
  longitude: number;
  latitude: number;
  position: number;
  revision: number;
}

export interface NativeReferenceRecord {
  story_id: string;
  id: string;
  revision: number;
  position: number;
  target_type: string;
  target_id: string;
}

export interface NativeRelationshipSettingRecord {
  story_id: string;
  id: string;
  observer_id: string;
  target_id: string | null;
  initial: number;
  minimum: number;
  maximum: number;
  like_friction: number | null;
  dislike_friction: number | null;
  revision: number;
}

export interface NativeRoleSellingRecord {
  story_id: string;
  id: string;
  person_id: string | null;
  shop_id: string | null;
  buy_enabled: boolean;
  sell_enabled: boolean;
  buy_rate: number;
  sell_rate: number;
  trade_cutoff: number | null;
  revision: number;
}

export interface NativeSellingProfileRecord {
  story_id: string;
  id: string;
  selling_id: string;
  relationship: number;
  buy_rate: number;
  sell_rate: number;
  position: number;
  revision: number;
}

export interface NativeShopRecord {
  story_id: string;
  id: string;
  title: string;
  description: string;
  place_id: string | null;
  content_id: string | null;
  position: number;
  revision: number;
}

export interface NativeStateBranchOptionRecord {
  story_id: string;
  id: string;
  title: string;
  description: string;
  target_flow_id: string;
  revision: number;
  fact_id: string | null;
  expressions_enabled: boolean;
  branch_condition: JsonValue;
}

export interface NativeStateItemRecord {
  story_id: string;
  id: string;
  kind: string;
  group_mode: string | null;
  revision: number;
  fact_id: string | null;
  target_flow_id: string | null;
  branch_predicate: JsonValue;
}

export interface NativeStateRuleRecord {
  story_id: string;
  id: string;
  fact_id: string;
  value_kind: string;
  boolean_value: boolean | null;
  numeric_value: number | null;
  option_id: string | null;
  revision: number;
  expressions_enabled: boolean;
}

export interface NativeStateRuleOptionRecord {
  story_id: string;
  id: string;
  rule_id: string;
  option_id: string;
  position: number;
  revision: number;
}

export interface NativeStoryRecord {
  id: string;
  name: string;
  description: string;
  root_node_id: string;
  revision: number;
  title: string;
  state_initialized: boolean;
  conversation_root_id: string | null;
  inventory_control: string | null;
  artwork_collection_id: string | null;
}

export interface NativeArtworkCollectionRecord {
  story_id: string;
  id: string;
  title: string;
  principal_artwork_id: string | null;
  revision: number;
  parent_id: string | null;
  purpose: string | null;
}

export interface NativeArtworkMembershipRecord {
  story_id: string;
  id: string;
  collection_id: string;
  artwork_id: string;
  role: string;
  position: number;
  revision: number;
}

export interface NativeTagRecord {
  story_id: string;
  id: string;
  label: string;
  revision: number;
}

export interface NativeArtworkTagRecord {
  story_id: string;
  id: string;
  membership_id: string;
  tag_id: string;
  position: number;
  revision: number;
}

export interface NativeAudioRecord {
  story_id: string;
  id: string;
  channel: number;
  duration: number | null;
  format: string | null;
  metadata: JsonValue;
  path: string | null;
  player_token: string | null;
  source_id: string | null;
  source_table: string | null;
  source_type: string | null;
  speed: number;
  status: string;
  text: string;
  volume: number;
  revision: number;
  speaker: string;
}

export interface NativeAudioCollectionRecord {
  story_id: string;
  id: string;
  name: string;
  revision: number;
}

export interface NativeAudioCollectionClipRecord {
  story_id: string;
  id: string;
  audio_id: string;
  collection_id: string;
  position: number;
  revision: number;
}

export interface NativeAudioPlaylistRecord {
  story_id: string;
  id: string;
  name: string;
  revision: number;
}

export interface NativeAudioPlaylistClipRecord {
  story_id: string;
  id: string;
  audio_id: string;
  playlist_id: string;
  position: number;
  revision: number;
}

export interface NativeConversationStatementAudioRecord {
  story_id: string;
  id: string;
  audio_id: string;
  statement_id: string;
  position: number;
  revision: number;
}

export interface NativeOptionStatementAudioRecord {
  story_id: string;
  id: string;
  audio_id: string;
  option_id: string;
  position: number;
  revision: number;
}

export interface NativePanelAudioRecord {
  story_id: string;
  id: string;
  audio_id: string;
  content_id: string;
  position: number;
  revision: number;
}

export interface NativeCodeRecord {
  detached: boolean;
  story_id: string;
  id: string;
  resource_table: string;
  resource_id: string;
  script: string;
  language: string;
  metadata: JsonValue;
  revision: number;
}

export interface NativeStagingPlanRecord {
  story_id: string;
  id: string;
  subject_type: string;
  subject_id: string;
  members: JsonValue;
  revision: number;
  metadata: JsonValue;
  artwork_collection_id: string | null;
  composition: JsonValue;
}

export interface NativeRecordMap {
  action: NativeActionRecord;
  biography_field: NativeBiographyFieldRecord;
  carrying_capacity: NativeCarryingCapacityRecord;
  choice_option: NativeChoiceOptionRecord;
  containment_node: NativeContainmentNodeRecord;
  containment_record: NativeContainmentRecordRecord;
  content: NativeContentRecord;
  content_rule: NativeContentRuleRecord;
  conversation: NativeConversationRecord;
  conversation_call: NativeConversationCallRecord;
  conversation_statement: NativeConversationStatementRecord;
  default_style: NativeDefaultStyleRecord;
  fact: NativeFactRecord;
  fact_benchmark: NativeFactBenchmarkRecord;
  fact_default_option: NativeFactDefaultOptionRecord;
  fact_expression: NativeFactExpressionRecord;
  fact_option: NativeFactOptionRecord;
  artwork: NativeImageRecord;
  inventory_outcome: NativeInventoryOutcomeRecord;
  inventory_requirement: NativeInventoryRequirementRecord;
  inventory_test: NativeInventoryTestRecord;
  item_instance: NativeItemInstanceRecord;
  item_type: NativeItemTypeRecord;
  jump: NativeJumpRecord;
  option_statement: NativeOptionStatementRecord;
  panel: NativePanelRecord;
  person: NativePersonRecord;
  place: NativePlaceRecord;
  place_board: NativePlaceBoardRecord;
  place_content: NativePlaceContentRecord;
  place_coordinate: NativePlaceCoordinateRecord;
  reference: NativeReferenceRecord;
  relationship_setting: NativeRelationshipSettingRecord;
  role_selling: NativeRoleSellingRecord;
  selling_profile: NativeSellingProfileRecord;
  shop: NativeShopRecord;
  state_branch_option: NativeStateBranchOptionRecord;
  state_item: NativeStateItemRecord;
  state_rule: NativeStateRuleRecord;
  state_rule_option: NativeStateRuleOptionRecord;
  story: NativeStoryRecord;
  artwork_collection: NativeArtworkCollectionRecord;
  artwork_membership: NativeArtworkMembershipRecord;
  tag: NativeTagRecord;
  artwork_tag: NativeArtworkTagRecord;
  audio: NativeAudioRecord;
  audio_collection: NativeAudioCollectionRecord;
  audio_collection_clip: NativeAudioCollectionClipRecord;
  audio_playlist: NativeAudioPlaylistRecord;
  audio_playlist_clip: NativeAudioPlaylistClipRecord;
  conversation_statement_audio: NativeConversationStatementAudioRecord;
  option_statement_audio: NativeOptionStatementAudioRecord;
  panel_audio: NativePanelAudioRecord;
  code: NativeCodeRecord;
  staging_plan: NativeStagingPlanRecord;
  image: NativeImageRecord;
}

export type NativeResource = keyof NativeRecordMap;

export interface NativeIdentityMap {
  action: { id: string };
  biography_field: { person_id: string; id: string };
  carrying_capacity: { id: string };
  choice_option: { id: string };
  containment_node: { id: string };
  containment_record: { id: string };
  content: { id: string };
  content_rule: { id: string };
  conversation: { id: string };
  conversation_call: { content_id: string };
  conversation_statement: { id: string };
  default_style: { id: string };
  fact: { id: string };
  fact_benchmark: { fact_id: string; id: string };
  fact_default_option: { id: string };
  fact_expression: { id: string };
  fact_option: { fact_id: string; id: string };
  artwork: { id: string };
  inventory_outcome: { id: string };
  inventory_requirement: { id: string };
  inventory_test: { id: string };
  item_instance: { id: string };
  item_type: { id: string };
  jump: { content_id: string };
  option_statement: { option_id: string };
  panel: { content_id: string };
  person: { id: string };
  place: { id: string };
  place_board: { id: string };
  place_content: { id: string };
  place_coordinate: { id: string };
  reference: { id: string };
  relationship_setting: { id: string };
  role_selling: { id: string };
  selling_profile: { id: string };
  shop: { id: string };
  state_branch_option: { id: string };
  state_item: { id: string };
  state_rule: { id: string };
  state_rule_option: { id: string };
  story: { id: string };
  artwork_collection: { id: string };
  artwork_membership: { id: string };
  tag: { id: string };
  artwork_tag: { id: string };
  audio: { id: string };
  audio_collection: { id: string };
  audio_collection_clip: { id: string };
  audio_playlist: { id: string };
  audio_playlist_clip: { id: string };
  conversation_statement_audio: { id: string };
  option_statement_audio: { id: string };
  panel_audio: { id: string };
  code: { id: string };
  staging_plan: { id: string };
  image: { id: string };
}

export interface GeneratedFieldMap {
  action: never;
  biography_field: never;
  carrying_capacity: never;
  choice_option: never;
  containment_node: never;
  containment_record: never;
  content: never;
  content_rule: never;
  conversation: never;
  conversation_call: never;
  conversation_statement: never;
  default_style: never;
  fact: never;
  fact_benchmark: never;
  fact_default_option: never;
  fact_expression: 'owner_id';
  fact_option: never;
  artwork: never;
  inventory_outcome: never;
  inventory_requirement: never;
  inventory_test: never;
  item_instance: never;
  item_type: never;
  jump: never;
  option_statement: never;
  panel: never;
  person: never;
  place: never;
  place_board: never;
  place_content: never;
  place_coordinate: never;
  reference: never;
  relationship_setting: never;
  role_selling: never;
  selling_profile: never;
  shop: never;
  state_branch_option: never;
  state_item: never;
  state_rule: never;
  state_rule_option: never;
  story: never;
  artwork_collection: never;
  artwork_membership: never;
  tag: never;
  artwork_tag: never;
  audio: never;
  audio_collection: never;
  audio_collection_clip: never;
  audio_playlist: never;
  audio_playlist_clip: never;
  conversation_statement_audio: never;
  option_statement_audio: never;
  panel_audio: never;
  code: never;
  staging_plan: never;
  image: never;
}

export interface JsonFieldMap {
  action: 'parameters';
  biography_field: never;
  carrying_capacity: never;
  choice_option: 'image' | 'branch_condition';
  containment_node: never;
  containment_record: never;
  content: 'branch_predicate';
  content_rule: 'value';
  conversation: 'fonts';
  conversation_call: never;
  conversation_statement: never;
  default_style: never;
  fact: never;
  fact_benchmark: never;
  fact_default_option: never;
  fact_expression: 'value' | 'upper_value';
  fact_option: never;
  artwork: 'catalog';
  inventory_outcome: never;
  inventory_requirement: never;
  inventory_test: never;
  item_instance: never;
  item_type: never;
  jump: never;
  option_statement: never;
  panel: 'document';
  person: never;
  place: never;
  place_board: never;
  place_content: never;
  place_coordinate: never;
  reference: never;
  relationship_setting: never;
  role_selling: never;
  selling_profile: never;
  shop: never;
  state_branch_option: 'branch_condition';
  state_item: 'branch_predicate';
  state_rule: never;
  state_rule_option: never;
  story: never;
  artwork_collection: never;
  artwork_membership: never;
  tag: never;
  artwork_tag: never;
  audio: 'metadata';
  audio_collection: never;
  audio_collection_clip: never;
  audio_playlist: never;
  audio_playlist_clip: never;
  conversation_statement_audio: never;
  option_statement_audio: never;
  panel_audio: never;
  code: 'metadata';
  staging_plan: 'members' | 'metadata' | 'composition';
  image: 'catalog';
}

export interface NullableFieldMap {
  action: never;
  biography_field: never;
  carrying_capacity: 'max_weight' | 'max_volume';
  choice_option:
    | 'reference_id'
    | 'conversation_id'
    | 'conversation_target_id'
    | 'fact_id'
    | 'image'
    | 'branch_condition'
    | 'artwork_collection_id';
  containment_node: never;
  containment_record: never;
  content:
    | 'fact_id'
    | 'logic_mode'
    | 'action_id'
    | 'branch_predicate'
    | 'artwork_collection_id';
  content_rule: never;
  conversation:
    | 'content_id'
    | 'target_id'
    | 'fonts'
    | 'audio_collection_id'
    | 'audio_playlist_id';
  conversation_call: 'conversation_id';
  conversation_statement:
    | 'person_id'
    | 'audio_collection_id'
    | 'audio_playlist_id';
  default_style:
    | 'font_family'
    | 'font_size'
    | 'font_weight'
    | 'line_height'
    | 'margin_bottom'
    | 'font_style'
    | 'text_decoration'
    | 'text_align';
  fact:
    | 'default_boolean'
    | 'default_numeric'
    | 'default_text'
    | 'default_option_id'
    | 'minimum'
    | 'maximum'
    | 'system_key';
  fact_benchmark: never;
  fact_default_option: never;
  fact_expression:
    | 'content_rule_id'
    | 'state_rule_id'
    | 'choice_option_id'
    | 'state_option_id'
    | 'upper_value';
  fact_option: never;
  artwork: 'catalog';
  inventory_outcome: 'quantity' | 'result';
  inventory_requirement: never;
  inventory_test: never;
  item_instance: 'person_id' | 'place_id' | 'content_id' | 'shop_id';
  item_type: 'image_id' | 'artwork_collection_id';
  jump: 'reference_id';
  option_statement: 'person_id' | 'audio_collection_id' | 'audio_playlist_id';
  panel: 'audio_collection_id' | 'audio_playlist_id';
  person: 'image_id' | 'artwork_collection_id';
  place:
    | 'parent_id'
    | 'map_image_id'
    | 'primary_image_id'
    | 'artwork_collection_id';
  place_board: never;
  place_content: never;
  place_coordinate: never;
  reference: never;
  relationship_setting: 'target_id' | 'like_friction' | 'dislike_friction';
  role_selling: 'person_id' | 'shop_id' | 'trade_cutoff';
  selling_profile: never;
  shop: 'place_id' | 'content_id';
  state_branch_option: 'fact_id' | 'branch_condition';
  state_item: 'group_mode' | 'fact_id' | 'target_flow_id' | 'branch_predicate';
  state_rule: 'boolean_value' | 'numeric_value' | 'option_id';
  state_rule_option: never;
  story: 'conversation_root_id' | 'inventory_control' | 'artwork_collection_id';
  artwork_collection: 'principal_artwork_id' | 'parent_id' | 'purpose';
  artwork_membership: never;
  tag: never;
  artwork_tag: never;
  audio:
    | 'duration'
    | 'format'
    | 'path'
    | 'player_token'
    | 'source_id'
    | 'source_table'
    | 'source_type';
  audio_collection: never;
  audio_collection_clip: never;
  audio_playlist: never;
  audio_playlist_clip: never;
  conversation_statement_audio: never;
  option_statement_audio: never;
  panel_audio: never;
  code: 'metadata';
  staging_plan: 'metadata' | 'artwork_collection_id' | 'composition';
  image: 'catalog';
}

export interface NativeCreateDataMap {
  action: {
    name: string;
    title: string;
    output_type: string;
    script: string;
    position: number;
    parameters?: JsonValue;
  };
  biography_field: {
    label: string;
    position: number;
    multiline?: boolean;
    value?: string;
  };
  carrying_capacity: {
    person_id: string;
    max_weight?: number | null;
    max_volume?: number | null;
  };
  choice_option: {
    choice_id: string;
    label: string;
    position: number;
    outcome: string;
    choice_kind?: string;
    description?: string;
    reference_id?: string | null;
    conversation_id?: string | null;
    conversation_target_id?: string | null;
    fact_id?: string | null;
    image?: JsonValue;
    branch_condition?: JsonValue;
    artwork_collection_id?: string | null;
  };
  containment_node: {
    content_type: string;
    kind: string;
    title: string;
    name: string;
    description?: string;
    position?: number;
  };
  containment_record: {
    node_id: string;
    record_type: string;
    record_id: string;
    position: number;
    role?: string;
  };
  content: {
    kind: string;
    name: string;
    description?: string;
    title?: string;
    position?: number;
    fact_id?: string | null;
    logic_mode?: string | null;
    action_id?: string | null;
    branch_predicate?: JsonValue;
    artwork_collection_id?: string | null;
  };
  content_rule: {
    content_id: string;
    fact_id: string;
    position: number;
    value: JsonValue;
    expressions_enabled?: boolean;
  };
  conversation: {
    title: string;
    content_id?: string | null;
    kind?: string;
    target_id?: string | null;
    fonts?: JsonValue;
    audio_collection_id?: string | null;
    audio_playlist_id?: string | null;
  };
  conversation_call: {
    kind?: string;
    conversation_id?: string | null;
  };
  conversation_statement: {
    conversation_id: string;
    text: string;
    position: number;
    person_id?: string | null;
    speaker?: string;
    audio_collection_id?: string | null;
    audio_playlist_id?: string | null;
  };
  default_style: {
    kind: string;
    font_family?: string | null;
    font_size?: number | null;
    font_weight?: number | null;
    line_height?: number | null;
    margin_bottom?: number | null;
    font_style?: string | null;
    text_decoration?: string | null;
    text_align?: string | null;
  };
  fact: {
    title: string;
    name: string;
    kind: string;
    position: number;
    description?: string;
    can_be_unset?: boolean;
    multiple_values_allowed?: boolean;
    default_is_unset?: boolean;
    default_boolean?: boolean | null;
    default_numeric?: number | null;
    default_text?: string | null;
    default_option_id?: string | null;
    minimum?: number | null;
    maximum?: number | null;
    code?: string;
    source?: string;
    system_key?: string | null;
    show_in_summary?: boolean;
  };
  fact_benchmark: {
    label: string;
    threshold: number;
    position: number;
  };
  fact_default_option: {
    fact_id: string;
    option_id: string;
    position: number;
  };
  fact_expression: {
    position: number;
    predicate: string;
    value: JsonValue;
    content_rule_id?: string | null;
    state_rule_id?: string | null;
    choice_option_id?: string | null;
    state_option_id?: string | null;
    upper_value?: JsonValue;
  };
  fact_option: {
    label: string;
    position: number;
  };
  artwork: {
    data_uri: string;
    catalog?: JsonValue;
  };
  inventory_outcome: {
    option_id: string;
    quantity?: number | null;
    result?: boolean | null;
  };
  inventory_requirement: {
    test_id: string;
    item_type_id: string;
    quantity: number;
    position: number;
  };
  inventory_test: {
    content_id: string;
    mode: string;
    owner_id: string;
    kind?: string;
    item_type_id?: string;
  };
  item_instance: {
    item_type_id: string;
    position: number;
    name?: string;
    edition?: string;
    person_id?: string | null;
    place_id?: string | null;
    content_id?: string | null;
    shop_id?: string | null;
  };
  item_type: {
    title: string;
    base_price: number;
    weight: number;
    volume: number;
    position: number;
    description?: string;
    image_id?: string | null;
    artwork_collection_id?: string | null;
  };
  jump: {
    kind?: string;
    continue?: boolean;
    reference_id?: string | null;
  };
  option_statement: {
    id: string;
    text: string;
    person_id?: string | null;
    speaker?: string;
    audio_collection_id?: string | null;
    audio_playlist_id?: string | null;
  };
  panel: {
    kind?: string;
    document?: JsonValue;
    audio_collection_id?: string | null;
    audio_playlist_id?: string | null;
  };
  person: {
    name: string;
    title: string;
    display_name: string;
    position: number;
    image_source: string;
    avatar_background: string;
    avatar_eyes: string;
    avatar_glasses: string;
    avatar_hair: string;
    avatar_hair_color: string;
    avatar_mouth: string;
    avatar_nose: string;
    avatar_shirt: string;
    avatar_shirt_color: string;
    avatar_skin: string;
    description?: string;
    regard?: number;
    image_id?: string | null;
    code?: string;
    mode?: string;
    artwork_collection_id?: string | null;
  };
  place: {
    title: string;
    name: string;
    position: number;
    parent_id?: string | null;
    description?: string;
    address?: string;
    kind?: string;
    map_image_id?: string | null;
    primary_image_id?: string | null;
    artwork_collection_id?: string | null;
  };
  place_board: {
    place_id: string;
    board_id: string;
    position: number;
  };
  place_content: {
    place_id: string;
    content_id: string;
    position: number;
  };
  place_coordinate: {
    place_id: string;
    role: string;
    longitude: number;
    latitude: number;
    position: number;
  };
  reference: {
    target_type: string;
    target_id: string;
    position?: number;
  };
  relationship_setting: {
    observer_id: string;
    initial: number;
    minimum: number;
    maximum: number;
    target_id?: string | null;
    like_friction?: number | null;
    dislike_friction?: number | null;
  };
  role_selling: {
    person_id?: string | null;
    shop_id?: string | null;
    buy_enabled?: boolean;
    sell_enabled?: boolean;
    buy_rate?: number;
    sell_rate?: number;
    trade_cutoff?: number | null;
  };
  selling_profile: {
    selling_id: string;
    relationship: number;
    buy_rate: number;
    sell_rate: number;
    position: number;
  };
  shop: {
    title: string;
    position: number;
    description?: string;
    place_id?: string | null;
    content_id?: string | null;
  };
  state_branch_option: {
    title: string;
    description?: string;
    target_flow_id?: string;
    fact_id?: string | null;
    expressions_enabled?: boolean;
    branch_condition?: JsonValue;
  };
  state_item: {
    kind: string;
    group_mode?: string | null;
    fact_id?: string | null;
    target_flow_id?: string | null;
    branch_predicate?: JsonValue;
  };
  state_rule: {
    fact_id: string;
    value_kind: string;
    boolean_value?: boolean | null;
    numeric_value?: number | null;
    option_id?: string | null;
    expressions_enabled?: boolean;
  };
  state_rule_option: {
    rule_id: string;
    option_id: string;
    position: number;
  };
  story: {
    name: string;
    root_node_id: string;
    description?: string;
    title?: string;
    state_initialized?: boolean;
    conversation_root_id?: string | null;
    inventory_control?: string | null;
    artwork_collection_id?: string | null;
  };
  artwork_collection: {
    title?: string;
    principal_artwork_id?: string | null;
    parent_id?: string | null;
    purpose?: string | null;
  };
  artwork_membership: {
    collection_id: string;
    artwork_id: string;
    role: string;
    position: number;
  };
  tag: {
    label: string;
  };
  artwork_tag: {
    membership_id: string;
    tag_id: string;
    position: number;
  };
  audio: {
    text: string;
    channel?: number;
    duration?: number | null;
    format?: string | null;
    metadata?: JsonValue;
    path?: string | null;
    player_token?: string | null;
    source_id?: string | null;
    source_table?: string | null;
    source_type?: string | null;
    speed?: number;
    status?: string;
    volume?: number;
    speaker?: string;
  };
  audio_collection: {
    name?: string;
  };
  audio_collection_clip: {
    audio_id: string;
    collection_id: string;
    position: number;
  };
  audio_playlist: {
    name?: string;
  };
  audio_playlist_clip: {
    audio_id: string;
    playlist_id: string;
    position: number;
  };
  conversation_statement_audio: {
    audio_id: string;
    statement_id: string;
    position: number;
  };
  option_statement_audio: {
    audio_id: string;
    option_id: string;
    position: number;
  };
  panel_audio: {
    audio_id: string;
    content_id: string;
    position: number;
  };
  code: {
    resource_table: string;
    resource_id: string;
    detached?: boolean;
    script?: string;
    language?: string;
    metadata?: JsonValue;
  };
  staging_plan: {
    subject_type: string;
    subject_id: string;
    members?: JsonValue;
    metadata?: JsonValue;
    artwork_collection_id?: string | null;
    composition?: JsonValue;
  };
  image: {
    data_uri: string;
    catalog?: JsonValue;
  };
}
export type WritableField<R extends NativeResource> = Exclude<
  keyof NativeRecordMap[R],
  keyof NativeIdentityMap[R] | 'story_id' | 'revision' | GeneratedFieldMap[R]
>;
export type NativeSet<R extends NativeResource> = Partial<
  Pick<NativeRecordMap[R], WritableField<R>>
>;
export type NativeUpdateSet<R extends NativeResource> = R extends 'panel'
  ? Omit<NativeSet<R>, 'document'>
  : NativeSet<R>;

export interface NativeColumn {
  data_type: string;
  generated: boolean;
  generated_on_insert?: boolean;
  has_default: boolean;
  name: string;
  nullable: boolean;
  udt_name: string;
}
export interface NativeResourceSchema {
  columns: NativeColumn[];
  json_fields: string[];
  key_fields: string[];
  table: NativeResource;
  writable_fields: string[];
}
export interface SchemaResponse {
  api_version: 5;
  resources: { [R in NativeResource]: NativeResourceSchema };
}
export interface HealthResponse {
  api_version: 5;
  ready: true;
  service: 'story-api-v5';
}
export interface StoriesResponse {
  stories: { id: string; revision: number; title: string }[];
}
export interface NativeQuery<R extends NativeResource> {
  after?: NativeIdentityMap[R];
  base_revision?: number;
  filter?: Partial<
    Pick<
      NativeRecordMap[R],
      Exclude<Extract<keyof NativeRecordMap[R], `${string}_id`>, 'story_id'>
    >
  >;
  identities?: NativeIdentityMap[R][];
  limit?: number;
}
export type NativeRecordEnvelope<R extends NativeResource> = {
  identity: NativeIdentityMap[R];
  revision: number;
} & (
  | { complete: true; data: NativeRecordMap[R]; omitted_fields: [] }
  | {
      complete: false;
      data: Partial<NativeRecordMap[R]>;
      omitted_fields: string[];
    }
);
export interface NativeQueryResponse<R extends NativeResource> {
  next_after: NativeIdentityMap[R] | null;
  records: NativeRecordEnvelope<R>[];
  resource: R;
  story_revision: number;
}
export interface NativeJsonSet<R extends NativeResource> {
  field: JsonFieldMap[R];
  path: [string, ...string[]];
  value: JsonValue;
}
export interface NativeJsonUnset<R extends NativeResource> {
  field: JsonFieldMap[R];
  path: [string, ...string[]];
}
export type NativeJsonCopySource = {
  [R in 'artwork' | 'image' | 'panel' | 'choice_option']: {
    expected_revision: number;
    fallback_path?: string[];
    field: R extends 'image' | 'artwork'
      ? 'data_uri'
      : R extends 'panel'
        ? 'document'
        : 'image';
    identity: NativeIdentityMap[R];
    path?: string[];
    resource_type: R;
  };
}['artwork' | 'image' | 'panel' | 'choice_option'];
export interface NativeJsonCopy<R extends NativeResource> {
  field: JsonFieldMap[R];
  path: [string, ...string[]];
  source: NativeJsonCopySource;
}
export type NativeChange<R extends NativeResource = NativeResource> =
  R extends NativeResource
    ? | {
          expected_revision: number;
          identity: NativeIdentityMap[R];
          json_copy?: NativeJsonCopy<R>[];
          json_set?: NativeJsonSet<R>[];
          json_unset?: NativeJsonUnset<R>[];
          operation: 'update';
          resource_type: R;
          set?: NativeUpdateSet<R>;
          unset?: NullableFieldMap[R][];
        }
      | (R extends 'story'
          ? never
          : {
              expected_revision: 0;
              identity: NativeIdentityMap[R];
              json_copy?: NativeJsonCopy<R>[];
              operation: 'create';
              resource_type: R;
            } & ({} extends NativeCreateDataMap[R]
              ? { set?: NativeCreateDataMap[R] }
              : { set: NativeCreateDataMap[R] }))
      | (R extends 'story'
          ? never
          : {
              expected_revision: number;
              identity: NativeIdentityMap[R];
              operation: 'delete';
              resource_type: R;
            })
    : never;
export interface ChangeRequest {
  base_revision: number;
  changes: NativeChange[];
  request_id: string;
}
export type NativeChangedRecord = {
  [R in NativeResource]: {
    identity: NativeIdentityMap[R];
    operation: 'create' | 'update' | 'delete';
    resource_type: R;
    revision: number | null;
  };
}[NativeResource];
export interface ChangeReceipt {
  changes: NativeChangedRecord[];
  request_id: string;
  revision: number;
  story_id: string;
}
export interface ErrorResponse {
  error: string;
  current_revision?: number;
}
export interface ImageQuery<
  R extends 'artwork' | 'image' | 'panel' | 'choice_option'
> {
  identity: NativeIdentityMap[R];
  path?: R extends 'image' | 'artwork' ? never : string[];
  resource: R;
  slot?: 'source' | 'display' | 'thumbnail';
}

export interface StoryResponse {
  record: NativeRecordEnvelope<'story'>;
  story_revision: number;
}

export interface SessionResponse {
  story_id?: string;
  user: {
    actions: string[];
    id: string;
    name: string;
  };
}
