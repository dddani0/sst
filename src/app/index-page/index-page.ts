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

  constructor(private readonly taskStorage: TaskStorageService) {}

  ngOnInit() {
    const saved = this.taskStorage.loadTasks();
    this.tasks.set(saved);
  }

  completeTask(ev: any) {
    const id = Number(ev.target.id);
    this.tasks.update((tasks) =>
      tasks.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task)),
    );
    this.taskStorage.saveTasks(this.tasks());
  }

  newTask() {
    this.tasks.set([
      ...this.tasks(),
      {
        name: 'new task',
        description: 'new description',
        completed: false,
        id: this.tasks().length,
      },
    ]);
    this.taskStorage.saveTasks(this.tasks());
    console.log(this.tasks());
  }
}
