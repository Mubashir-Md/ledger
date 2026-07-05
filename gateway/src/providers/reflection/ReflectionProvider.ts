export interface ReflectionRequest {
  events: Array<{
    rawText?: string;
    raw_text?: string;
    createdAt?: number | string;
    created_at?: string;
  }>;
  commitments: Array<{
    title: string;
    frequency?: string;
    type?: string;
  }>;
  previousReflections?: any[];
  userId?: string | null;
  context?: any;
}

export interface ReflectionResponse {
  title: string;
  summary: string;
  honoredCommitments: string[];
  pendingCommitments: string[];
  suggestion?: string;
}

export interface ReflectionProvider {
  reflect(request: ReflectionRequest): Promise<ReflectionResponse>;
}
