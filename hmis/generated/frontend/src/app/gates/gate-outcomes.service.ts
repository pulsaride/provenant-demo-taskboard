import { Injectable, inject, signal } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { NavigationStart, Router } from '@angular/router';
import { Observable, catchError, filter, throwError } from 'rxjs';

/** What the server says of the conditions the legacy page showed its content under. */
@Injectable({ providedIn: 'root' })
export class GateOutcomes {
  private readonly http = inject(HttpClient);
  private readonly values = signal<Readonly<Record<string, boolean>>>({});
  private path: string | undefined;

  constructor() {
    inject(Router).events.pipe(filter((event) => event instanceof NavigationStart)).subscribe(() => {
      this.values.set({});
      this.path = undefined;
    });
  }

  /** Reads the outcomes of a screen; the previous ones stay until the answer arrives. */
  read(path: string): void {
    this.path = path;
    this.http.get<Record<string, boolean>>(path).subscribe({
      next: (answer) => this.values.set(answer),
      error: () => this.values.set({}),
    });
  }

  /** Reads the current screen's outcomes again (after a 401: the session changed). */
  reread(): void {
    if (this.path !== undefined) {
      this.read(this.path);
    }
  }

  /** Absent, unanswered or failed is false. */
  gate(id: string): boolean {
    return this.values()[id] === true;
  }
}

/** A 401 of any call but the outcome read itself: the outcomes are read again. */
@Injectable({ providedIn: 'root' })
export class GateOutcomesInterceptor implements HttpInterceptor {
  private readonly gates = inject(GateOutcomes);

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    return next.handle(request).pipe(
      catchError((error: unknown) => {
        if (error instanceof HttpErrorResponse && error.status === 401 && !request.url.includes('/api/application-gate/outcomes/')) {
          this.gates.reread();
        }
        return throwError(() => error);
      }),
    );
  }
}
