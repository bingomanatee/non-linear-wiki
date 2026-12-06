# Native v5 resource catalog

This closed catalog comes from the owning API registry. Use native table names and complete identities; do not substitute whole-document collection names. The authenticated schema endpoint and MCP `describe_resources` provide the deployment's current catalog.

[JSON catalog](/specifications/native-v5-resources.json) · [HTTP contract](./native-v5) · [Authoring recipes](./authoring-v5)

Every row belongs to the authorized story. Keys, generated fields and `revision` are protected. Creates use revision zero; updates/deletes use the current row revision. Required creation fields are nonnullable, have no default, and are not generated or identity/scope fields.

## `action`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `uuid` | no | no | no |
| `name` | `text` | no | no | yes |
| `title` | `text` | no | no | yes |
| `output_type` | `text` | no | no | yes |
| `script` | `text` | no | no | yes |
| `position` | `int4` | no | no | yes |
| `revision` | `int4` | no | yes | no |
| `parameters` | `jsonb` | no | yes | yes |

## `biography_field`

Identity: `person_id`, `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `text` | no | no | no |
| `person_id` | `uuid` | no | no | no |
| `label` | `text` | no | no | yes |
| `multiline` | `bool` | no | yes | yes |
| `value` | `text` | no | yes | yes |
| `position` | `int4` | no | no | yes |
| `revision` | `int4` | no | yes | no |

## `carrying_capacity`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `uuid` | no | no | no |
| `person_id` | `uuid` | no | no | yes |
| `max_weight` | `float8` | yes | no | yes |
| `max_volume` | `float8` | yes | no | yes |
| `revision` | `int4` | no | yes | no |

## `choice_option`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `uuid` | no | no | no |
| `choice_id` | `uuid` | no | no | yes |
| `choice_kind` | `content_kind` | no | yes | yes |
| `label` | `text` | no | no | yes |
| `description` | `text` | no | yes | yes |
| `position` | `int4` | no | no | yes |
| `outcome` | `choice_outcome` | no | no | yes |
| `reference_id` | `uuid` | yes | no | yes |
| `revision` | `int4` | no | yes | no |
| `conversation_id` | `uuid` | yes | no | yes |
| `conversation_target_id` | `uuid` | yes | no | yes |
| `fact_id` | `text` | yes | no | yes |
| `image` | `jsonb` | yes | no | yes |
| `branch_condition` | `jsonb` | yes | no | yes |
| `artwork_collection_id` | `uuid` | yes | no | yes |

## `containment_node`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `uuid` | no | no | no |
| `content_type` | `text` | no | no | yes |
| `kind` | `text` | no | no | yes |
| `title` | `text` | no | no | yes |
| `name` | `text` | no | no | yes |
| `description` | `text` | no | yes | yes |
| `revision` | `int4` | no | yes | no |
| `position` | `int4` | no | yes | yes |

## `containment_record`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `uuid` | no | no | no |
| `node_id` | `uuid` | no | no | yes |
| `record_type` | `text` | no | no | yes |
| `record_id` | `uuid` | no | no | yes |
| `position` | `int4` | no | no | yes |
| `role` | `text` | no | yes | yes |
| `revision` | `int4` | no | yes | no |

## `content`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `uuid` | no | no | no |
| `kind` | `content_kind` | no | no | yes |
| `name` | `text` | no | no | yes |
| `description` | `text` | no | yes | yes |
| `revision` | `int4` | no | yes | no |
| `title` | `text` | no | yes | yes |
| `position` | `int4` | no | yes | yes |
| `fact_id` | `text` | yes | no | yes |
| `logic_mode` | `text` | yes | no | yes |
| `action_id` | `text` | yes | no | yes |
| `branch_predicate` | `jsonb` | yes | no | yes |
| `artwork_collection_id` | `uuid` | yes | no | yes |

## `content_rule`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `uuid` | no | no | no |
| `content_id` | `uuid` | no | no | yes |
| `fact_id` | `text` | no | no | yes |
| `position` | `int4` | no | no | yes |
| `value` | `jsonb` | no | no | yes |
| `expressions_enabled` | `bool` | no | yes | yes |
| `revision` | `int4` | no | yes | no |

## `conversation`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `uuid` | no | no | no |
| `title` | `text` | no | no | yes |
| `revision` | `int4` | no | yes | no |
| `content_id` | `uuid` | yes | no | yes |
| `kind` | `text` | no | yes | yes |
| `target_id` | `uuid` | yes | no | yes |
| `fonts` | `jsonb` | yes | no | yes |
| `audio_collection_id` | `uuid` | yes | no | yes |
| `audio_playlist_id` | `uuid` | yes | no | yes |

## `conversation_call`

Identity: `content_id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `content_id` | `uuid` | no | no | no |
| `kind` | `content_kind` | no | yes | yes |
| `conversation_id` | `uuid` | yes | no | yes |
| `revision` | `int4` | no | yes | no |

## `conversation_statement`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `uuid` | no | no | no |
| `conversation_id` | `uuid` | no | no | yes |
| `person_id` | `uuid` | yes | no | yes |
| `text` | `text` | no | no | yes |
| `position` | `int4` | no | no | yes |
| `revision` | `int4` | no | yes | no |
| `speaker` | `text` | no | yes | yes |
| `audio_collection_id` | `uuid` | yes | no | yes |
| `audio_playlist_id` | `uuid` | yes | no | yes |

## `default_style`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `id` | `uuid` | no | no | no |
| `story_id` | `uuid` | no | no | no |
| `kind` | `text` | no | no | yes |
| `font_family` | `text` | yes | no | yes |
| `font_size` | `float8` | yes | no | yes |
| `font_weight` | `int4` | yes | no | yes |
| `line_height` | `float8` | yes | no | yes |
| `margin_bottom` | `float8` | yes | no | yes |
| `revision` | `int4` | no | yes | no |
| `font_style` | `text` | yes | no | yes |
| `text_decoration` | `text` | yes | no | yes |
| `text_align` | `text` | yes | no | yes |

## `fact`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `uuid` | no | no | no |
| `title` | `text` | no | no | yes |
| `name` | `text` | no | no | yes |
| `kind` | `fact_kind` | no | no | yes |
| `description` | `text` | no | yes | yes |
| `position` | `int4` | no | no | yes |
| `can_be_unset` | `bool` | no | yes | yes |
| `multiple_values_allowed` | `bool` | no | yes | yes |
| `default_is_unset` | `bool` | no | yes | yes |
| `default_boolean` | `bool` | yes | no | yes |
| `default_numeric` | `float8` | yes | no | yes |
| `default_text` | `text` | yes | no | yes |
| `default_option_id` | `text` | yes | no | yes |
| `minimum` | `float8` | yes | no | yes |
| `maximum` | `float8` | yes | no | yes |
| `revision` | `int4` | no | yes | no |
| `code` | `text` | no | yes | yes |
| `source` | `text` | no | yes | yes |
| `system_key` | `text` | yes | no | yes |
| `show_in_summary` | `bool` | no | yes | yes |

## `fact_benchmark`

Identity: `fact_id`, `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `fact_id` | `uuid` | no | no | no |
| `id` | `text` | no | no | no |
| `label` | `text` | no | no | yes |
| `threshold` | `float8` | no | no | yes |
| `position` | `int4` | no | no | yes |
| `revision` | `int4` | no | yes | no |

## `fact_default_option`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `uuid` | no | no | no |
| `fact_id` | `uuid` | no | no | yes |
| `option_id` | `text` | no | no | yes |
| `position` | `int4` | no | no | yes |
| `revision` | `int4` | no | yes | no |

## `fact_expression`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `text` | no | no | no |
| `content_rule_id` | `uuid` | yes | no | yes |
| `state_rule_id` | `uuid` | yes | no | yes |
| `choice_option_id` | `uuid` | yes | no | yes |
| `state_option_id` | `uuid` | yes | no | yes |
| `owner_id` | `uuid` | yes | no | no |
| `position` | `int4` | no | no | yes |
| `predicate` | `text` | no | no | yes |
| `value` | `jsonb` | no | no | yes |
| `upper_value` | `jsonb` | yes | no | yes |
| `revision` | `int4` | no | yes | no |

## `fact_option`

Identity: `fact_id`, `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `text` | no | no | no |
| `fact_id` | `uuid` | no | no | no |
| `label` | `text` | no | no | yes |
| `position` | `int4` | no | no | yes |
| `revision` | `int4` | no | yes | no |

## `artwork`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `uuid` | no | no | no |
| `data_uri` | `text` | no | no | yes |
| `revision` | `int4` | no | yes | no |
| `catalog` | `jsonb` | yes | no | yes |

## `inventory_outcome`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `uuid` | no | no | no |
| `option_id` | `uuid` | no | no | yes |
| `quantity` | `int4` | yes | no | yes |
| `result` | `bool` | yes | no | yes |
| `revision` | `int4` | no | yes | no |

## `inventory_requirement`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `uuid` | no | no | no |
| `test_id` | `uuid` | no | no | yes |
| `item_type_id` | `text` | no | no | yes |
| `quantity` | `int4` | no | no | yes |
| `position` | `int4` | no | no | yes |
| `revision` | `int4` | no | yes | no |

## `inventory_test`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `uuid` | no | no | no |
| `content_id` | `uuid` | no | no | yes |
| `kind` | `content_kind` | no | yes | yes |
| `mode` | `text` | no | no | yes |
| `owner_id` | `text` | no | no | yes |
| `item_type_id` | `text` | no | yes | yes |
| `revision` | `int4` | no | yes | no |

## `item_instance`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `uuid` | no | no | no |
| `item_type_id` | `uuid` | no | no | yes |
| `name` | `text` | no | yes | yes |
| `edition` | `text` | no | yes | yes |
| `person_id` | `uuid` | yes | no | yes |
| `place_id` | `uuid` | yes | no | yes |
| `content_id` | `uuid` | yes | no | yes |
| `shop_id` | `uuid` | yes | no | yes |
| `position` | `int4` | no | no | yes |
| `revision` | `int4` | no | yes | no |

## `item_type`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `uuid` | no | no | no |
| `title` | `text` | no | no | yes |
| `description` | `text` | no | yes | yes |
| `image_id` | `uuid` | yes | no | yes |
| `base_price` | `float8` | no | no | yes |
| `weight` | `float8` | no | no | yes |
| `volume` | `float8` | no | no | yes |
| `position` | `int4` | no | no | yes |
| `revision` | `int4` | no | yes | no |
| `artwork_collection_id` | `uuid` | yes | no | yes |

## `jump`

Identity: `content_id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `content_id` | `uuid` | no | no | no |
| `kind` | `content_kind` | no | yes | yes |
| `continue` | `bool` | no | yes | yes |
| `reference_id` | `uuid` | yes | no | yes |
| `revision` | `int4` | no | yes | no |

## `option_statement`

Identity: `option_id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `option_id` | `uuid` | no | no | no |
| `id` | `uuid` | no | no | yes |
| `person_id` | `uuid` | yes | no | yes |
| `text` | `text` | no | no | yes |
| `revision` | `int4` | no | yes | no |
| `speaker` | `text` | no | yes | yes |
| `audio_collection_id` | `uuid` | yes | no | yes |
| `audio_playlist_id` | `uuid` | yes | no | yes |

## `panel`

Identity: `content_id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `content_id` | `uuid` | no | no | no |
| `kind` | `content_kind` | no | yes | yes |
| `document` | `jsonb` | no | yes | yes |
| `revision` | `int4` | no | yes | no |
| `audio_collection_id` | `uuid` | yes | no | yes |
| `audio_playlist_id` | `uuid` | yes | no | yes |

## `person`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `uuid` | no | no | no |
| `name` | `text` | no | no | yes |
| `title` | `text` | no | no | yes |
| `display_name` | `text` | no | no | yes |
| `description` | `text` | no | yes | yes |
| `regard` | `float8` | no | yes | yes |
| `position` | `int4` | no | no | yes |
| `image_source` | `text` | no | no | yes |
| `image_id` | `uuid` | yes | no | yes |
| `avatar_background` | `text` | no | no | yes |
| `avatar_eyes` | `text` | no | no | yes |
| `avatar_glasses` | `text` | no | no | yes |
| `avatar_hair` | `text` | no | no | yes |
| `avatar_hair_color` | `text` | no | no | yes |
| `avatar_mouth` | `text` | no | no | yes |
| `avatar_nose` | `text` | no | no | yes |
| `avatar_shirt` | `text` | no | no | yes |
| `avatar_shirt_color` | `text` | no | no | yes |
| `avatar_skin` | `text` | no | no | yes |
| `revision` | `int4` | no | yes | no |
| `code` | `text` | no | yes | yes |
| `mode` | `text` | no | yes | yes |
| `artwork_collection_id` | `uuid` | yes | no | yes |

## `place`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `uuid` | no | no | no |
| `parent_id` | `uuid` | yes | no | yes |
| `title` | `text` | no | no | yes |
| `name` | `text` | no | no | yes |
| `description` | `text` | no | yes | yes |
| `address` | `text` | no | yes | yes |
| `kind` | `location_kind` | no | yes | yes |
| `position` | `int4` | no | no | yes |
| `map_image_id` | `uuid` | yes | no | yes |
| `revision` | `int4` | no | yes | no |
| `primary_image_id` | `uuid` | yes | no | yes |
| `artwork_collection_id` | `uuid` | yes | no | yes |

## `place_board`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `uuid` | no | no | no |
| `place_id` | `uuid` | no | no | yes |
| `board_id` | `uuid` | no | no | yes |
| `position` | `int4` | no | no | yes |
| `revision` | `int4` | no | yes | no |

## `place_content`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `uuid` | no | no | no |
| `place_id` | `uuid` | no | no | yes |
| `content_id` | `uuid` | no | no | yes |
| `position` | `int4` | no | no | yes |
| `revision` | `int4` | no | yes | no |

## `place_coordinate`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `uuid` | no | no | no |
| `place_id` | `uuid` | no | no | yes |
| `role` | `text` | no | no | yes |
| `longitude` | `float8` | no | no | yes |
| `latitude` | `float8` | no | no | yes |
| `position` | `int4` | no | no | yes |
| `revision` | `int4` | no | yes | no |

## `reference`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `uuid` | no | no | no |
| `revision` | `int4` | no | yes | no |
| `position` | `int4` | no | yes | yes |
| `target_type` | `text` | no | no | yes |
| `target_id` | `uuid` | no | no | yes |

## `relationship_setting`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `uuid` | no | no | no |
| `observer_id` | `uuid` | no | no | yes |
| `target_id` | `uuid` | yes | no | yes |
| `initial` | `float8` | no | no | yes |
| `minimum` | `float8` | no | no | yes |
| `maximum` | `float8` | no | no | yes |
| `like_friction` | `float8` | yes | no | yes |
| `dislike_friction` | `float8` | yes | no | yes |
| `revision` | `int4` | no | yes | no |

## `role_selling`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `uuid` | no | no | no |
| `person_id` | `uuid` | yes | no | yes |
| `shop_id` | `uuid` | yes | no | yes |
| `buy_enabled` | `bool` | no | yes | yes |
| `sell_enabled` | `bool` | no | yes | yes |
| `buy_rate` | `float8` | no | yes | yes |
| `sell_rate` | `float8` | no | yes | yes |
| `trade_cutoff` | `float8` | yes | no | yes |
| `revision` | `int4` | no | yes | no |

## `selling_profile`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `uuid` | no | no | no |
| `selling_id` | `uuid` | no | no | yes |
| `relationship` | `float8` | no | no | yes |
| `buy_rate` | `float8` | no | no | yes |
| `sell_rate` | `float8` | no | no | yes |
| `position` | `int4` | no | no | yes |
| `revision` | `int4` | no | yes | no |

## `shop`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `uuid` | no | no | no |
| `title` | `text` | no | no | yes |
| `description` | `text` | no | yes | yes |
| `place_id` | `uuid` | yes | no | yes |
| `content_id` | `uuid` | yes | no | yes |
| `position` | `int4` | no | no | yes |
| `revision` | `int4` | no | yes | no |

## `state_branch_option`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `uuid` | no | no | no |
| `title` | `text` | no | no | yes |
| `description` | `text` | no | yes | yes |
| `target_flow_id` | `text` | no | yes | yes |
| `revision` | `int4` | no | yes | no |
| `fact_id` | `text` | yes | no | yes |
| `expressions_enabled` | `bool` | no | yes | yes |
| `branch_condition` | `jsonb` | yes | no | yes |

## `state_item`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `uuid` | no | no | no |
| `kind` | `state_item_kind` | no | no | yes |
| `group_mode` | `text` | yes | no | yes |
| `revision` | `int4` | no | yes | no |
| `fact_id` | `text` | yes | no | yes |
| `target_flow_id` | `text` | yes | no | yes |
| `branch_predicate` | `jsonb` | yes | no | yes |

## `state_rule`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `uuid` | no | no | no |
| `fact_id` | `text` | no | no | yes |
| `value_kind` | `state_value_kind` | no | no | yes |
| `boolean_value` | `bool` | yes | no | yes |
| `numeric_value` | `float8` | yes | no | yes |
| `option_id` | `text` | yes | no | yes |
| `revision` | `int4` | no | yes | no |
| `expressions_enabled` | `bool` | no | yes | yes |

## `state_rule_option`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `uuid` | no | no | no |
| `rule_id` | `uuid` | no | no | yes |
| `option_id` | `text` | no | no | yes |
| `position` | `int4` | no | no | yes |
| `revision` | `int4` | no | yes | no |

## `story`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `id` | `uuid` | no | no | no |
| `name` | `text` | no | no | yes |
| `description` | `text` | no | yes | yes |
| `root_node_id` | `uuid` | no | no | yes |
| `revision` | `int4` | no | yes | no |
| `title` | `text` | no | yes | yes |
| `state_initialized` | `bool` | no | yes | yes |
| `conversation_root_id` | `uuid` | yes | no | yes |
| `inventory_control` | `text` | yes | no | yes |
| `artwork_collection_id` | `uuid` | yes | no | yes |

## `artwork_collection`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `uuid` | no | no | no |
| `title` | `text` | no | yes | yes |
| `principal_artwork_id` | `uuid` | yes | no | yes |
| `revision` | `int4` | no | yes | no |
| `parent_id` | `uuid` | yes | no | yes |
| `purpose` | `text` | yes | no | yes |

## `artwork_membership`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `uuid` | no | no | no |
| `collection_id` | `uuid` | no | no | yes |
| `artwork_id` | `uuid` | no | no | yes |
| `role` | `text` | no | no | yes |
| `position` | `int4` | no | no | yes |
| `revision` | `int4` | no | yes | no |

## `tag`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `uuid` | no | no | no |
| `label` | `text` | no | no | yes |
| `revision` | `int4` | no | yes | no |

## `artwork_tag`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `uuid` | no | no | no |
| `membership_id` | `uuid` | no | no | yes |
| `tag_id` | `uuid` | no | no | yes |
| `position` | `int4` | no | no | yes |
| `revision` | `int4` | no | yes | no |

## `audio`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `uuid` | no | no | no |
| `channel` | `int2` | no | yes | yes |
| `duration` | `float8` | yes | no | yes |
| `format` | `text` | yes | no | yes |
| `metadata` | `jsonb` | no | yes | yes |
| `path` | `text` | yes | no | yes |
| `player_token` | `text` | yes | no | yes |
| `source_id` | `text` | yes | no | yes |
| `source_table` | `text` | yes | no | yes |
| `source_type` | `text` | yes | no | yes |
| `speed` | `float8` | no | yes | yes |
| `status` | `text` | no | yes | yes |
| `text` | `text` | no | no | yes |
| `volume` | `float8` | no | yes | yes |
| `revision` | `int4` | no | yes | no |
| `speaker` | `text` | no | yes | yes |

## `audio_collection`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `uuid` | no | no | no |
| `name` | `text` | no | yes | yes |
| `revision` | `int4` | no | yes | no |

## `audio_collection_clip`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `uuid` | no | no | no |
| `audio_id` | `uuid` | no | no | yes |
| `collection_id` | `uuid` | no | no | yes |
| `position` | `int4` | no | no | yes |
| `revision` | `int4` | no | yes | no |

## `audio_playlist`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `uuid` | no | no | no |
| `name` | `text` | no | yes | yes |
| `revision` | `int4` | no | yes | no |

## `audio_playlist_clip`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `uuid` | no | no | no |
| `audio_id` | `uuid` | no | no | yes |
| `playlist_id` | `uuid` | no | no | yes |
| `position` | `int4` | no | no | yes |
| `revision` | `int4` | no | yes | no |

## `conversation_statement_audio`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `uuid` | no | no | no |
| `audio_id` | `uuid` | no | no | yes |
| `statement_id` | `uuid` | no | no | yes |
| `position` | `int4` | no | no | yes |
| `revision` | `int4` | no | yes | no |

## `option_statement_audio`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `uuid` | no | no | no |
| `audio_id` | `uuid` | no | no | yes |
| `option_id` | `uuid` | no | no | yes |
| `position` | `int4` | no | no | yes |
| `revision` | `int4` | no | yes | no |

## `panel_audio`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `uuid` | no | no | no |
| `audio_id` | `uuid` | no | no | yes |
| `content_id` | `uuid` | no | no | yes |
| `position` | `int4` | no | no | yes |
| `revision` | `int4` | no | yes | no |

## `code`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `detached` | `bool` | no | yes | yes |
| `story_id` | `uuid` | no | no | no |
| `id` | `uuid` | no | no | no |
| `resource_table` | `text` | no | no | yes |
| `resource_id` | `text` | no | no | yes |
| `script` | `text` | no | yes | yes |
| `language` | `text` | no | yes | yes |
| `metadata` | `jsonb` | yes | yes | yes |
| `revision` | `int4` | no | yes | no |

## `staging_plan`

Identity: `id`.

| Field | Native type | Nullable | Default | Writable |
| --- | --- | --- | --- | --- |
| `story_id` | `uuid` | no | no | no |
| `id` | `uuid` | no | no | no |
| `subject_type` | `text` | no | no | yes |
| `subject_id` | `text` | no | no | yes |
| `members` | `jsonb` | no | yes | yes |
| `revision` | `int4` | no | yes | no |
| `metadata` | `jsonb` | yes | no | yes |
| `artwork_collection_id` | `uuid` | yes | no | yes |
| `composition` | `jsonb` | yes | no | yes |

