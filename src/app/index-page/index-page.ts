import { Component, signal, OnInit } from '@angular/core';
import { TaskStorageService } from '../task-storage.service';

interface Task {
  id: number;
  name: string;
  description: string;
  completed: boolean;
}

@Component({
  selector: 'index-page',
  imports: [],
  templateUrl: './index-page.html',
  styleUrl: './index-page.css',
  providers: [TaskStorageService],
})
export class IndexPage implements OnInit {
  readonly tasks = signal<Task[]>([]);
  readonly taskNumber = signal<number>(0);
  readonly filterCompletedTasks = signal<boolean>(false);

  constructor(private readonly taskStorage: TaskStorageService) {}

  ngOnInit() {
    const saved = this.taskStorage.loadTasks();
    this.tasks.set(saved);
    console.log(this.tasks());
  }

  updateTaskName(task: Task, event: Event) {
    const newName = (event.target as HTMLInputElement).value;
    this.tasks.update((tasks) =>
      tasks.map((t) => (t.id === task.id ? { ...t, name: newName } : t)),
    );
    this.taskStorage.saveTasks(this.tasks());
  }

  checkFilter(event: Event) {
    this.filterCompletedTasks.set((event.target as HTMLInputElement).checked);
  }

  completeTask(ev: any) {
    const id = Number(ev.target.id);
    this.tasks.update((tasks) =>
      tasks.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task)),
    );
    this.taskStorage.saveTasks(this.tasks());
  }

  deleteTask(id: number) {
    this.tasks.update((tasks) => tasks.filter((t) => t.id !== id));
    this.taskStorage.saveTasks(this.tasks());
  }

  newTask() {
    this.tasks.set([
      ...this.tasks(),
      {
        name: 'New task',
        description: 'New description',
        completed: false,
        id: this.tasks().length,
      },
    ]);
    this.taskStorage.saveTasks(this.tasks());
    console.log(this.tasks());
  }
}
