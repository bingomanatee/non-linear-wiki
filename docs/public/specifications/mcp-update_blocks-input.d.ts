export type NativeBlockUpdate =
  | ({
      [k: string]: unknown;
    } & {
      block_id: string;
      resource_type: "contents";
      resource_id: string;
      expected_revision: number;
      set?: {
        branch_predicate?: StoryServer_925;
        inventory_test?: InventoryTest;
        action_id?: StoryServer_91;
        conversation_id?: StoryServer_91;
        fact_id?: StoryServer_91;
        mode?: StoryServer_949;
        rules?: StoryServer_951;
        continue?: StoryServer_128;
        description?: string;
        kind?: StoryServer_990;
        name?: string;
        title?: string;
        options?: StoryServer_992;
        character_ids?: StoryServer_136;
        page_image?: StoryServer_997;
        fonts?: PlayerFonts;
        player_layouts?: StoryServer_406;
        reference_id?: StoryServer_91;
      };
      /**
       * @minItems 1
       */
      unset?: (
        | "branch_predicate"
        | "inventory_test"
        | "action_id"
        | "conversation_id"
        | "fact_id"
        | "mode"
        | "rules"
        | "continue"
        | "character_ids"
        | "page_image"
        | "fonts"
        | "player_layouts"
        | "reference_id"
      )[];
    })
  | ({
      [k: string]: unknown;
    } & {
      block_id: string;
      resource_type: "pages";
      resource_id: string;
      expected_revision: number;
      set?: {
        page_text?: string;
        page_document?: string;
        audio_collection_id?: string | null;
        audio_playlist_id?: string | null;
      };
      /**
       * @minItems 1
       */
      unset?: (
        | "page_text"
        | "page_document"
        | "audio_collection_id"
        | "audio_playlist_id"
      )[];
    })
  | ({
      [k: string]: unknown;
    } & {
      block_id: string;
      resource_type: "conversations";
      resource_id: string;
      expected_revision: number;
      set?: {
        fonts?: PlayerFonts;
        content_id?: StoryServer_91;
        kind?: StoryServer_1143;
        target_id?: StoryServer_91;
        statements?: StoryServer_1144;
        title?: string;
        audio_collection_id?: string | null;
        audio_playlist_id?: string | null;
      };
      /**
       * @minItems 1
       */
      unset?: (
        | "fonts"
        | "content_id"
        | "kind"
        | "target_id"
        | "audio_collection_id"
        | "audio_playlist_id"
      )[];
    })
  | ({
      [k: string]: unknown;
    } & {
      block_id: string;
      resource_type: "references";
      resource_id: string;
      expected_revision: number;
      set?: {
        target_id?: string;
        target_type?: StoryServer_1014;
      };
      /**
       * @minItems 1
       */
      unset?: {
        [k: string]: unknown;
      }[];
    })
  | ({
      [k: string]: unknown;
    } & {
      block_id: string;
      resource_type: "containment_nodes";
      resource_id: string;
      expected_revision: number;
      set?: {
        content_type?: StoryServer_1058;
        description?: string;
        kind?: StoryServer_1069;
        name?: string;
        title?: string;
      };
      /**
       * @minItems 1
       */
      unset?: {
        [k: string]: unknown;
      }[];
    })
  | ({
      [k: string]: unknown;
    } & {
      block_id: string;
      resource_type: "containment_records";
      resource_id: string;
      expected_revision: number;
      set?: {
        node_id?: string;
        position?: number;
        record_id?: string;
        record_type?: StoryServer_1080;
        role?: StoryServer_1085;
      };
      /**
       * @minItems 1
       */
      unset?: {
        [k: string]: unknown;
      }[];
    });
export type StoryServer_925 =
  StoryServer_920 | StoryServer_921 | StoryServer_922 | StoryServer_923;
export type StoryServer_136 = string[];
export type StoryServer_932 = "string" | "number" | "bool";
export type StoryServer_941 = "single" | "bundle";
export type StoryServer_943 = InventoryRequirement[];
export type StoryServer_91 = string;
export type StoryServer_949 = "all" | "any";
export type StoryServer_968 =
  "eq" | "gte" | "lt" | "lte" | "range" | "benchmark";
export type StoryServer_969 = string | number;
export type StoryServer_970 = null | string | number | false | true;
export type StoryServer_954 = FactExpression[];
export type StoryServer_971 =
  null | string | number | false | true | StoryServer_136;
export type StoryServer_951 = StateRule[];
export type StoryServer_128 = false | true;
export type StoryServer_990 =
  | "conversation"
  | "choice"
  | "inventory_branch"
  | "completion"
  | "jump"
  | "panel"
  | "terminator"
  | "branch"
  | "group"
  | "requirement"
  | "update";
export type StoryServer_122 = number;
export type StoryServer_997 = null | StudioPageImage;
export type StoryServer_181 = "contain" | "cover";
export type StoryServer_189 = "left" | "center" | "right";
export type StoryServer_195 = "center" | "top" | "bottom";
export type StoryServer_1007 =
  "completion" | "jump" | "terminator" | "continue";
export type StoryServer_992 = StudioOption[];
export type StoryServer_410 =
  null | string | number | false | true | StoryServer_408 | StoryServer_409;
export type StoryServer_408 = StoryServer_410[];
export type StoryServer_406 = PlayerLayout[];
export type StoryServer_1143 = "jump" | "statements" | "decision" | "terminal";
export type StoryServer_1144 = Statement[];
export type StoryServer_1014 = "node" | "record";
export type StoryServer_1058 =
  | "conversation"
  | "story"
  | "fact"
  | "character"
  | "content"
  | "image"
  | "place"
  | "state";
export type StoryServer_1069 =
  "branch" | "group" | "collection" | "root" | "sequence" | "stage";
export type StoryServer_1080 =
  | "conversation"
  | "fact"
  | "node"
  | "character"
  | "content"
  | "image"
  | "place"
  | "state_item"
  | "state_option"
  | "state_rule";
export type StoryServer_1085 = "member" | "payload";

export interface UpdateBlocksInput {
  story_id: string;
  base_revision: number;
  request_id: string;
  /**
   * @minItems 1
   * @maxItems 50
   */
  updates: NativeBlockUpdate[];
}
export interface StoryServer_920 {
  fact_id: string;
  kind: "fact";
  [k: string]: unknown;
}
export interface StoryServer_921 {
  action_id: string;
  arguments: StoryServer_136;
  kind: "action";
  [k: string]: unknown;
}
export interface StoryServer_922 {
  kind: "equation";
  output_type: StoryServer_932;
  source: string;
  [k: string]: unknown;
}
export interface StoryServer_923 {
  kind: "options";
  [k: string]: unknown;
}
export interface InventoryTest {
  item_type_id: string;
  mode: StoryServer_941;
  owner_id: string;
  requirements: StoryServer_943;
  [k: string]: unknown;
}
export interface InventoryRequirement {
  id: string;
  item_type_id: string;
  quantity: number;
  [k: string]: unknown;
}
export interface StateRule {
  expressions?: StoryServer_954;
  fact_id: string;
  id: string;
  value: StoryServer_971;
  [k: string]: unknown;
}
export interface FactExpression {
  id: string;
  predicate: StoryServer_968;
  upper?: StoryServer_969;
  value: StoryServer_970;
  [k: string]: unknown;
}
export interface StudioOption {
  branch_condition?: BranchCondition;
  inventory_quantity?: StoryServer_122;
  inventory_result?: StoryServer_128;
  image?: StoryServer_997;
  fact_id?: StoryServer_91;
  conversation_id?: StoryServer_91;
  conversation_target_id?: StoryServer_91;
  statement?: Statement;
  expressions?: StoryServer_954;
  description: string;
  id: string;
  label: string;
  outcome: StoryServer_1007;
  reference_id?: StoryServer_91;
  [k: string]: unknown;
}
export interface BranchCondition {
  equation?: StoryServer_91;
  is_else?: StoryServer_128;
  value?: StoryServer_91;
  [k: string]: unknown;
}
export interface StudioPageImage {
  catalog_id?: StoryServer_91;
  maturity_level?: StoryServer_122;
  alt: string;
  appearance?: ImageAppearance;
  crop?: PercentCrop;
  aspect_ratio: number;
  data_uri: string;
  height?: StoryServer_122;
  rendered_data_uri?: StoryServer_91;
  width?: StoryServer_122;
  [k: string]: unknown;
}
export interface ImageAppearance {
  crop: boolean;
  crop_bottom: number;
  crop_left: number;
  crop_right: number;
  crop_top: number;
  fill: boolean;
  fill_color: string;
  fit?: StoryServer_181;
  height: number;
  max_height?: StoryServer_122;
  horizontal?: StoryServer_189;
  stroke: boolean;
  stroke_color: string;
  stroke_width: number;
  vertical?: StoryServer_195;
  width: number;
  [k: string]: unknown;
}
export interface PercentCrop {
  unit: "%";
  x: number;
  y: number;
  width: number;
  height: number;
  [k: string]: unknown;
}
export interface Statement {
  id: string;
  person_id: string;
  speaker?: StoryServer_91;
  text: string;
  audio_collection_id?: string | null;
  audio_playlist_id?: string | null;
  [k: string]: unknown;
}
export interface PlayerFonts {
  body: string;
  [k: string]: unknown;
}
export interface PlayerLayout {
  config: StoryServer_410;
  player: string;
  [k: string]: unknown;
}
export interface StoryServer_409 {
  [k: string]: StoryServer_410;
}
