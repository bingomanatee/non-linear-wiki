// Private story Wiki. Revisions are SHA-256 strings, not native record counts.
export interface WikiFile {
  bytes: number;
  mime_type: string;
  name: string;
  revision: string;
}
export interface WikiLimits {
  file_bytes: number;
  story_bytes: number;
  user_bytes: number;
}
export interface WikiUsage {
  story_bytes: number;
  user_bytes: number;
}
export interface WikiIndexResponse {
  files: WikiFile[];
  limits: WikiLimits;
  next_after: string | null;
  usage: WikiUsage;
}
export interface WikiFileResponse {
  data_base64: string;
  mime_type: string;
  name: string;
  revision: string;
  text?: string;
}
export type WikiWriteRequest = {
  expected_revision: string | null;
  mime_type: string;
  name: string;
} & ({ data_base64: string; text?: never } |
  { data_base64?: never; text: string });
export interface WikiWriteResponse {
  file: WikiFile;
  limits: WikiLimits;
  usage: WikiUsage;
}
export interface WikiDeleteRequest {
  expected_revision: string;
  name: string;
}
export interface WikiDeleteResponse {
  deleted: true;
  limits: WikiLimits;
  usage: WikiUsage;
}
export type WikiPreviewResponse =
  { kind: 'file' } |
  { data_base64: string; kind: 'image'; mime_type: string } |
  { kind: 'pdf' | 'text'; text: string; truncated: boolean };
export interface WikiHistoryEntry {
  actor_id?: string;
  name?: string;
  operation?: 'create' | 'update' | 'delete';
  updated_at: string;
  version_id: string;
}
export interface WikiHistoryResponse {
  entries: WikiHistoryEntry[];
  next_after?: string;
  revision: string;
}
export interface WikiHeadResponse {
  index: '_history.yml';
  revision: string;
}
