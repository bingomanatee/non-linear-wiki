export type ReadWikiFileOutput = (
  | {
      name: string;
      mime_type: string;
      revision: string;
      data_base64?: string;
      text?: string;
      text_truncated?: boolean;
    }
  | {
      kind: "text" | "image" | "pdf" | "file";
      text?: string;
      mime_type?: string;
      data_base64?: string;
      truncated?: boolean;
    }
) & {
  [k: string]: unknown;
};
