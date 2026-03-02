export interface Task {
	id: string;
	title: string;
	description?: string;
	completed: boolean;
	createdAt: Date;
	updatedAt: Date;
}

export interface CreateTask {
  title: string;
  description?: string;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface DeleteTask {
  id: string;
}

export interface TaskResponse {
	messsage: string;
	task: Task;
}

export interface ErrorResponse {
	error: string;
	message?: string;
  details?: Array<{
    field: string;
    message: string;
  }>;
}