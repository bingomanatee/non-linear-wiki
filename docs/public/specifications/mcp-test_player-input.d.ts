export type TestPlayerInput = {
  story_id: string;
  action?: "start" | "read" | "choose" | "restart";
  session_token?: string;
  choice_id?: string;
  count?: number;
};
