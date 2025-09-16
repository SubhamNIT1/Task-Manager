import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Task } from './task.model';
import { catchError, map } from 'rxjs/operators';
import { Observable, throwError } from 'rxjs';

@Injectable()
export class TaskService {
  private api = 'https://jsonplaceholder.typicode.com/todos?_limit=5';

  constructor(private http: HttpClient) {}

  fetchTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(this.api).pipe(
      map(tasks => tasks.map(t => ({ ...t }))),
      catchError(err => {
        console.error('API error', err);
        return throwError(() => new Error('Failed to load tasks from API'));
      })
    );
  }
}
