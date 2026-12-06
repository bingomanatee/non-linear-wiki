export interface GetStoryStructureOutput {
  story_id: string;
  resolved_version: {
    requested: ("live" | "editing") | string;
    edition_id: string | null;
    editing_revision: number | null;
  };
  schema_profile: "studio-containment-v5";
  root: StoryStructureItem;
  editing_revision: number;
  node_count: number;
  /**
   * Detached story flow trees, ordered by node position then ID. Jump edges remain references and are not unfolded.
   */
  additional_roots: StoryStructureItem1[];
}
export interface StoryStructureItem {
  children: StoryStructureItem1[];
  id: string;
  kind: string;
  name: string;
  title: string;
  parent_id: string | null;
  placement_id: string | null;
  position: number;
  content_id: string | null;
  jumps: {
    reference_id: string;
    target_id: string;
    target_type: "node" | "record";
    resolved: boolean;
  }[];
}
export interface StoryStructureItem1 {
  children: StoryStructureItem1[];
  id: string;
  kind: string;
  name: string;
  title: string;
  parent_id: string | null;
  placement_id: string | null;
  position: number;
  content_id: string | null;
  jumps: {
    reference_id: string;
    target_id: string;
    target_type: "node" | "record";
    resolved: boolean;
  }[];
}
