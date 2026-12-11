// Typed client of the REST endpoints that replace the JSF backing bean `versionController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class VersionControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/versionController/applicationStartupTime */
  getApplicationStartupTime(): Observable<string> {
    return this.http.get<string>('/api/versionController/applicationStartupTime');
  }

  /** GET /api/versionController/applicationStartupTimeElapsed */
  getApplicationStartupTimeElapsed(): Observable<string> {
    return this.http.get<string>('/api/versionController/applicationStartupTimeElapsed');
  }

  /** GET /api/versionController/gitBranch */
  getGitBranch(): Observable<string> {
    return this.http.get<string>('/api/versionController/gitBranch');
  }

  /** GET /api/versionController/gitBuildTime */
  getGitBuildTime(): Observable<string> {
    return this.http.get<string>('/api/versionController/gitBuildTime');
  }

  /** GET /api/versionController/gitBuildTimeElapsed */
  getGitBuildTimeElapsed(): Observable<string> {
    return this.http.get<string>('/api/versionController/gitBuildTimeElapsed');
  }

  /** GET /api/versionController/gitCommitIdAbbrev */
  getGitCommitIdAbbrev(): Observable<string> {
    return this.http.get<string>('/api/versionController/gitCommitIdAbbrev');
  }

  /** POST /api/versionController/navigateToAboutSoftware */
  navigateToAboutSoftware(): Observable<void> {
    return this.http.post<void>('/api/versionController/navigateToAboutSoftware', null);
  }

  /** GET /api/versionController/systemVersion */
  getSystemVersion(): Observable<string> {
    return this.http.get<string>('/api/versionController/systemVersion');
  }
}
