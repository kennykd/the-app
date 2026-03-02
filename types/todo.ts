export interface ToDo {
	id: string;
	title: string;
	description?: string;
	completed: boolean;
	createdAt: Date;
	updatedAt: Date;
}

export interface CreateToDo {
  title: string;
  description?: string;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface DeleteToDo {
  id: string;
}

export interface ToDoResponse {
	message: string;
	task: ToDo;
}

export interface ErrorResponse {
	error: string;
	message?: string;
  details?: Array<{
    field: string;
    message: string;
  }>;
}