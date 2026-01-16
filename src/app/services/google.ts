import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AiService {
  summary = signal<string | null>(null);
  loading = signal<boolean>(false);
  error = signal<string | null>(null);

  constructor(private http: HttpClient) { }

  summarizeUrl(url: string) {
    this.loading.set(true);
    this.error.set(null);
    this.summary.set(null);
    this.http.post<{ summary: string }>('http://localhost:3000/summarize', { url })
      .subscribe({
        next: (res) => {
          this.summary.set(res.summary);
          this.loading.set(false);
        },
        error: (err) => {
          this.error.set(err.message || 'An error occurred');
          this.loading.set(false);
        }
      });
  }
}