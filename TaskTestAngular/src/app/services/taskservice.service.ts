import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, switchMap } from 'rxjs';
import { TaskDto } from '../models/TaskDto';
import { environment } from '../../environments/environment';

export interface TaskResponse {
  tasks: TaskDto[];
  total: number;
}

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private readonly apiUrl = environment.apiUrl + 'TasksTest'; // ✅ inclut le controller

  constructor(private http: HttpClient) {}

  // 🔹 Get all tasks with pagination, search, filter
  getAllTasks(
    pageNumber: number = 1,
    pageSize: number = 10,
    status?: string,
    searchTitle?: string
  ): Observable<TaskResponse> {
    let params = new HttpParams()
      .set('pageNumber', pageNumber.toString())
      .set('pageSize', pageSize.toString());

    if (status?.trim()) {
      params = params.set('status', status.trim());
    }
    if (searchTitle?.trim()) {
      params = params.set('searchTitle', searchTitle.trim());
    }

    return this.http.get<TaskResponse>(`${this.apiUrl}/getAllT`, { params });
  }

  getTaskById(id: number): Observable<TaskDto> {
    return this.http.get<TaskDto>(`${this.apiUrl}/getT/${id}`);
  }

  createTask(task: Omit<TaskDto, 'id'>): Observable<TaskDto> {
    return this.http.post<TaskDto>(`${this.apiUrl}/addT`, task);
  }

  updateTask(task: TaskDto): Observable<TaskDto> {
    return this.http.put<TaskDto>(`${this.apiUrl}/updateT/${task.id}`, task);
  }

  deleteTask(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/deleteT/${id}`);
  }

  updateTaskStatus(taskId: number, newStatus: string): Observable<TaskDto> {
    return this.getTaskById(taskId).pipe(
      switchMap(task => {
        const updatedTask = { ...task, status: newStatus };
        return this.updateTask(updatedTask);
      })
    );
  }
}
