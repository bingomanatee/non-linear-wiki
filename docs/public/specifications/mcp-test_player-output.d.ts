export interface TestPlayerOutput {
  story_id: string;
  editing_revision: number;
  session_token: string;
  expires_at: string;
  status: "reading" | "choice" | "end" | "error";
  has_more: boolean;
  /**
   * @minItems 1
   * @maxItems 5
   */
  events: {
    type: "page" | "conversation" | "choice" | "end" | "error";
    step: number;
    id: string | null;
    title: string;
    text: string;
    speaker?: string;
    statement_id?: string;
    image_ref?: {
      id: string;
    };
  }[];
  choices: {
    id: string;
    text: string;
    image_ref?: {
      id: string;
    };
  }[];
}
