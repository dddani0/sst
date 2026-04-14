import { Injectable } from '@angular/core';

interface Task {
  id: number;
  name: string;
  description: string;
  completed: boolean;
}

@Injectable({ providedIn: 'root' })
export class TaskStorageService {
  private readonly filePath = 'tasks.json';

  loadTasks(): Task[] {
    const stored = localStorage.getItem(this.filePath);
    if (!stored) return [];
    try {
      return JSON.parse(stored);
    } catch {
      return [];
    }
  }

  saveTasks(tasks: Task[]): void {
    localStorage.setItem(this.filePath, JSON.stringify(tasks));
  }
}
