// Conversation context of the client (RFC-037 section 2.5): the `cid` protocol of the server's
// conversation runtime (ConversationRuntime.java).
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { NavigationEnd, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { filter, map, tap } from 'rxjs/operators';

/** Header the conversation id travels in, both ways; an empty value says the conversation is transient. */
export const CONVERSATION_HEADER = 'X-Provenant-Cid';
/** Header (and `jffi` query parameter of the entry link) that begins a flow. */
export const FLOW_HEADER = 'X-Provenant-Flow';
/** Header the view id of the screen (its route plus `.xhtml`) travels in. */
export const VIEW_ID_HEADER = 'X-Provenant-View-Id';

/**
 * One conversation per screen, a screen being the path of the current URL. The calls of a screen to
 * the beans of a conversation carry its id and the id of the answer replaces it. The id is also kept in
 * the `cid` query parameter of the screen's URL: a reload resumes the conversation, and a navigation
 * that adds `carried()` to its query (a command button's outcome) hands the conversation to the next
 * screen, as CDI does for a redirect. A plain link starts the next screen transient.
 */
@Injectable({ providedIn: 'root' })
export class ConversationContext {
  private readonly router = inject(Router);
  private readonly http = inject(HttpClient);
  /** The id of the conversation of the view on display; kept in memory only (a reload is a new view). */
  private viewCid: string | null = null;
  /** Screen -> id of its conversation; an empty id is a conversation known to be transient. */
  private readonly cids = new Map<string, string>();
  private arrivedAt = '';

  constructor() {
    // Arriving on a screen starts it from the `cid` of its URL, if any: what an earlier visit left is forgotten,
    // so a plain link starts a transient conversation and a navigation that carries the query resumes one.
    this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe(() => {
      const screen = this.screen();
      if (screen !== this.arrivedAt) {
        this.arrivedAt = screen;
        this.cids.delete(screen);
      }
    });
  }

  private screen(): string {
    return this.router.url.split(/[?#]/)[0];
  }

  private urlCid(): string | null {
    return this.router.parseUrl(this.router.url).queryParams['cid'] ?? null;
  }

  /** The id the calls of the current screen carry: the one its last answer gave, else the `cid` of its URL. */
  current(): string | null {
    const known = this.cids.get(this.screen());
    if (known !== undefined) {
      return known === '' ? null : known;
    }
    return this.urlCid();
  }

  /** The query parameters that hand the current conversation to the next screen. */
  carried(): Record<string, string> {
    const cid = this.current();
    return cid === null ? {} : { cid };
  }

  /** Sends a call with the id of the screen and keeps the id its answer carries. */
  call<T>(send: (headers: HttpHeaders) => Observable<HttpResponse<T>>): Observable<T> {
    return this.exchange(null, send);
  }

  /** As `call`, for a bean of a flow: the entry (no conversation yet, `jffi` in the URL) begins the flow. */
  callFlow<T>(flow: string, send: (headers: HttpHeaders) => Observable<HttpResponse<T>>): Observable<T> {
    return this.exchange(flow, send);
  }

  /** Sends a call in the conversation of the view on display; the id never reaches the URL. */
  callView<T>(send: (headers: HttpHeaders) => Observable<HttpResponse<T>>): Observable<T> {
    const cid = this.viewCid;
    const headers = cid === null ? new HttpHeaders() : new HttpHeaders({ [CONVERSATION_HEADER]: cid });
    const keep = (answered: string | null): void => {
      if (answered !== null) {
        this.viewCid = answered === '' ? null : answered;
      }
    };
    return send(headers.set(VIEW_ID_HEADER, `${this.screen()}.xhtml`)).pipe(
      tap({
        next: (response) => keep(response.headers.get(CONVERSATION_HEADER)),
        error: (error: unknown) => {
          if (error instanceof HttpErrorResponse) {
            keep(error.headers.get(CONVERSATION_HEADER));
          }
        },
      }),
      map((response) => response.body as T),
    );
  }

  /** Ends the conversation of the view that is being destroyed (the server also expires it). */
  endView(): void {
    const cid = this.viewCid;
    if (cid === null) {
      return;
    }
    this.viewCid = null;
    this.http.delete(`/api/_conversation/${encodeURIComponent(cid)}`).subscribe({ error: () => undefined });
  }

  private exchange<T>(
    flow: string | null,
    send: (headers: HttpHeaders) => Observable<HttpResponse<T>>,
  ): Observable<T> {
    const screen = this.screen();
    const cid = this.current();
    let headers = cid === null ? new HttpHeaders() : new HttpHeaders({ [CONVERSATION_HEADER]: cid });
    if (flow !== null && cid === null && this.router.parseUrl(this.router.url).queryParams['jffi'] === flow) {
      headers = headers.set(FLOW_HEADER, flow);
    }
    return send(headers.set(VIEW_ID_HEADER, `${this.screen()}.xhtml`)).pipe(
      tap({
        next: (response) => this.remember(screen, response.headers.get(CONVERSATION_HEADER)),
        error: (error: unknown) => {
          if (error instanceof HttpErrorResponse) {
            this.remember(screen, error.headers.get(CONVERSATION_HEADER));
          }
        },
      }),
      map((response) => response.body as T),
    );
  }

  private remember(screen: string, answered: string | null): void {
    if (answered === null) {
      return; // the request did not touch the conversation
    }
    this.cids.set(screen, answered);
    const wanted = answered === '' ? null : answered;
    if (this.screen() === screen && this.urlCid() !== wanted) {
      void this.router.navigate([], {
        queryParams: { cid: wanted },
        queryParamsHandling: 'merge',
        replaceUrl: true,
      });
    }
  }
}
