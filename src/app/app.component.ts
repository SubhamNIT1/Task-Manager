import { Component, OnInit } from '@angular/core';
import { Task } from './task.model';
import { TaskService } from './task.service';
import { FormBuilder, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  tasks: Task[] = [];
  loading = true;
  errorMsg = '';
  nextLocalId = -1;

  taskForm = this.fb.group({
    title: ['', [Validators.required, Validators.maxLength(200)]]
  });

  constructor(
    private taskService: TaskService,
    private fb: FormBuilder,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    this.loading = true;
    this.errorMsg = '';
    this.taskService.fetchTasks().subscribe({
      next: (res) => {
        this.tasks = res;
        this.loading = false;
      },
      error: (err) => {
        this.errorMsg = err?.message || 'Failed to load tasks';
        this.loading = false;
      }
    });
  }

  toggleCompleted(task: Task) {
    task.completed = !task.completed;
  }

  completeAll() {
    this.tasks.forEach(t => t.completed = true);
    this.snackBar.open('All tasks marked completed', 'Close', { duration: 2000 });
  }

  addTask() {
    if (this.taskForm.invalid) return;
    const title = this.taskForm.value.title?.trim();
    if (!title) return;
    const newTask: Task = {
      id: this.nextLocalId--,
      title,
      completed: false,
      locallyAdded: true
    };
    this.tasks = [newTask, ...this.tasks];
    this.taskForm.reset();
    this.snackBar.open('Task added locally', 'Close', { duration: 1800 });
  }

  retry() {
    this.loadTasks();
  }
}
