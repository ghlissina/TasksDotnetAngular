import { NgFor, NgIf } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Component, OnInit } from '@angular/core';
import { trigger, transition, style, animate } from '@angular/animations';
import { TaskService, TaskResponse } from '../../../services/taskservice.service';
import { TaskDto } from '../../../models/TaskDto';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [NgIf, NgFor, FormsModule, ReactiveFormsModule],
  templateUrl: './list.html',
  styleUrls: ['./list.css'],
  animations: [
    trigger('taskAnimation', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(30px)' }),
        animate('0.6s ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
      ]),
      transition(':leave', [
        animate('0.3s ease-in', style({ opacity: 0, transform: 'translateY(-30px)' })),
      ]),
    ]),
  ],
})
export class List implements OnInit {
  tasks: TaskDto[] = [];
  loading = false;
  searchTitle = '';
  statusFilter = '';
  Math = Math;
  currentPage = 1;
  pageSize = 6;
  totalTasks = 0;
  totalPages = 0;

  private searchTimeout: any;

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.loading = true;
    this.taskService
      .getAllTasks(this.currentPage, this.pageSize, this.statusFilter, this.searchTitle)
      .subscribe({
        next: (response: TaskDto[] | TaskResponse) => {
          console.log('API Response:', response);
          if (Array.isArray(response)) {
            this.tasks = response;
            this.totalTasks = response.length;
          } else {
            this.tasks = response.tasks;
            this.totalTasks = response.total;
          }
          this.totalPages = Math.ceil(this.totalTasks / this.pageSize);
          this.loading = false;
        },
        error: (err) => {
          console.error('Erreur lors du chargement des tâches :', err);
          this.loading = false;
        },
      });
  }

  onSearch(): void {
    this.currentPage = 1;
    this.debounceSearch();
  }

  goToPage(page: number, event?: Event): void {
    if (event) {
      event.preventDefault();
    }
    if (page >= 1 && page <= this.totalPages && page !== this.currentPage) {
      this.currentPage = page;
      this.loadTasks();
      this.scrollToTop();
    }
  }

  private scrollToTop(): void {
    document.getElementById('tasksContainer')?.scrollIntoView({ behavior: 'smooth' });
  }

  onPageSizeChange(): void {
    this.currentPage = 1;
    this.totalPages = Math.ceil(this.totalTasks / this.pageSize);
    this.loadTasks();
  }

  private debounceSearch(): void {
    clearTimeout(this.searchTimeout);
    this.searchTimeout = setTimeout(() => this.loadTasks(), 300);
  }

  clearSearch(): void {
    this.searchTitle = '';
    this.currentPage = 1;
    this.loadTasks();
  }

  onFilterChange(): void {
    this.currentPage = 1;
    this.loadTasks();
  }

  viewTask(task: TaskDto): void {
    console.log('Voir la tâche:', task);
  }

  editTask(task: TaskDto): void {
    console.log('Modifier la tâche:', task);
  }

  async deleteTask(taskId: number): Promise<void> {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette tâche ?')) {
      this.taskService.deleteTask(taskId).subscribe({
        next: () => {
          this.tasks = this.tasks.filter((t) => t.id !== taskId);
          this.totalTasks--;
          this.totalPages = Math.ceil(this.totalTasks / this.pageSize);
          if (this.tasks.length === 0 && this.currentPage > 1) {
            this.currentPage--;
          }
          this.loadTasks();
        },
        error: (err) => console.error('Erreur lors de la suppression:', err),
      });
    }
  }

  toggleStatus(task: TaskDto): void {
    const statusMap: Record<string, string> = {
     
      'In Progress': 'In Progress',
      Completed: 'Completed',
      Archived: 'Archived',
    };

    const newStatus = statusMap[task.status];
    if (newStatus && newStatus !== task.status) {
      this.taskService.updateTaskStatus(task.id, newStatus).subscribe({
        next: (updatedTask) => {
          task.status = updatedTask.status;
        },
        error: (err) => console.error('Erreur mise à jour statut:', err),
      });
    }
  }

  trackByTaskId(index: number, task: TaskDto): number {
    return task.id;
  }

  getPriorityClass(priority: string): string {
    switch (priority.toLowerCase()) {
      case 'high':
        return 'bg-danger';
      case 'medium':
        return 'bg-warning';
      case 'low':
        return 'bg-success';
      default:
        return 'bg-secondary';
    }
  }

  getPriorityIcon(priority: string): string {
    switch (priority.toLowerCase()) {
      case 'high':
        return 'bi-exclamation-triangle';
      case 'medium':
        return 'bi-dash-circle';
      case 'low':
        return 'bi-check-circle';
      default:
        return 'bi-circle';
    }
  }

  getStatusClass(status: string): string {
    switch (status) {
     
      case 'In Progress':
        return 'bg-warning';
      case 'Completed':
        return 'bg-success';
      case 'Archived':
        return 'bg-secondary';
      default:
        return 'bg-secondary';
    }
  }

  getStatusIcon(status: string): string {
    switch (status) {
     
      case 'In Progress':
        return 'bi-play-circle';
      case 'Completed':
        return 'bi-check2-circle';
      case 'Archived':
        return 'bi-archive';
      default:
        return 'bi-circle';
    }
  }

  getProgressPercentage(status: string): number {
    switch (status) {
      case 'Pending':
        return 25;
      case 'In Progress':
        return 60;
      case 'Completed':
        return 100;
      case 'Archived':
        return 100;
      default:
        return 0;
    }
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
      return 'Date invalide';
    }
    const now = new Date();
    const diffTime = date.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) {
      return "Aujourd'hui";
    } else if (diffDays === 1) {
      return 'Demain';
    } else if (diffDays === -1) {
      return 'Hier';
    } else if (diffDays > 0) {
      return `Dans ${diffDays} jour${diffDays > 1 ? 's' : ''}`;
    } else {
      return `Il y a ${Math.abs(diffDays)} jour${Math.abs(diffDays) > 1 ? 's' : ''}`;
    }
  }

  getPageNumbers(): number[] {
    const pages: number[] = [];
    const maxPagesToShow = 5;
    let startPage = Math.max(1, this.currentPage - Math.floor(maxPagesToShow / 2));
    let endPage = Math.min(this.totalPages, startPage + maxPagesToShow - 1);

    if (endPage - startPage + 1 < maxPagesToShow) {
      startPage = Math.max(1, endPage - maxPagesToShow + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    return pages;
  }
}