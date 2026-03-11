export type JobStatus = 'pending' | 'processing' | 'completed' | 'failed';

export interface DeAIJob {
  id: string;
  user_id: string;
  original_text: string;
  processed_text: string | null;
  status: JobStatus;
  progress: number;
  ai_probability: number | null;
  word_count: number;
  created_at: string;
  completed_at: string | null;
  error_message: string | null;
}

export interface ProcessRequest {
  text: string;
}

export interface ProcessResponse {
  job_id: string;
  status: JobStatus;
  message: string;
}
