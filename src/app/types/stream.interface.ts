export interface StreamResponse {
  type: "text" | "tool_call" | "tool_result" | "error" | "done";
  content: string;
  tool?: {
    name: string;
    id: string;
    status: "pending" | "running" | "completed" | "failed";
    result: Record<string, unknown> | string | number | boolean | null;
  };
  timestamp: string;
}