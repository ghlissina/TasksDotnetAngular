export interface TaskDto {
  id: number;
  title: string;
  description: string;
  dueDate: string;
  priority: string;
  status: string;
}

export interface TasksResponse {
  tasks: TaskDto[];
  total: number;
  page: number;
  pageSize: number;
}