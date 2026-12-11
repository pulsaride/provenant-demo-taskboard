// Typed client of the REST endpoints that replace the JSF backing bean `databaseMigrationController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DatabaseMigrationControllerAvailableMigrationsView, DatabaseMigrationControllerExecutedMigrationsView, DatabaseMigrationControllerFailedMigrationsView, DatabaseMigrationControllerPendingMigrationsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class DatabaseMigrationControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/databaseMigrationController/applicationVersion */
  getApplicationVersion(): Observable<string> {
    return this.http.get<string>('/api/databaseMigrationController/applicationVersion');
  }

  /** GET /api/databaseMigrationController/availableMigrations */
  getAvailableMigrations(): Observable<DatabaseMigrationControllerAvailableMigrationsView[]> {
    return this.http.get<DatabaseMigrationControllerAvailableMigrationsView[]>('/api/databaseMigrationController/availableMigrations');
  }

  /** GET /api/databaseMigrationController/completedSteps */
  getCompletedSteps(): Observable<number> {
    return this.http.get<number>('/api/databaseMigrationController/completedSteps');
  }

  /** GET /api/databaseMigrationController/currentMigrationVersion */
  getCurrentMigrationVersion(): Observable<string> {
    return this.http.get<string>('/api/databaseMigrationController/currentMigrationVersion');
  }

  /** GET /api/databaseMigrationController/currentStep */
  getCurrentStep(): Observable<string> {
    return this.http.get<string>('/api/databaseMigrationController/currentStep');
  }

  /** POST /api/databaseMigrationController/executeAllFailedMigrations */
  executeAllFailedMigrations(): Observable<void> {
    return this.http.post<void>('/api/databaseMigrationController/executeAllFailedMigrations', null);
  }

  /** POST /api/databaseMigrationController/executeAllPendingMigrations */
  executeAllPendingMigrations(): Observable<void> {
    return this.http.post<void>('/api/databaseMigrationController/executeAllPendingMigrations', null);
  }

  /** POST /api/databaseMigrationController/executeSingleMigration */
  executeSingleMigration(params: { version: string }): Observable<void> {
    return this.http.post<void>('/api/databaseMigrationController/executeSingleMigration', null, { params: query(params) });
  }

  /** GET /api/databaseMigrationController/executedMigrations */
  getExecutedMigrations(): Observable<DatabaseMigrationControllerExecutedMigrationsView[]> {
    return this.http.get<DatabaseMigrationControllerExecutedMigrationsView[]>('/api/databaseMigrationController/executedMigrations');
  }

  /** GET /api/databaseMigrationController/failedMigrations */
  getFailedMigrations(): Observable<DatabaseMigrationControllerFailedMigrationsView[]> {
    return this.http.get<DatabaseMigrationControllerFailedMigrationsView[]>('/api/databaseMigrationController/failedMigrations');
  }

  /** GET /api/databaseMigrationController/lastExecutedVersion */
  getLastExecutedVersion(): Observable<string> {
    return this.http.get<string>('/api/databaseMigrationController/lastExecutedVersion');
  }

  /** GET /api/databaseMigrationController/migrationLog */
  getMigrationLog(): Observable<string> {
    return this.http.get<string>('/api/databaseMigrationController/migrationLog');
  }

  /** POST /api/databaseMigrationController/navigateToDatabaseMigration */
  navigateToDatabaseMigration(): Observable<void> {
    return this.http.post<void>('/api/databaseMigrationController/navigateToDatabaseMigration', null);
  }

  /** GET /api/databaseMigrationController/pendingMigrations */
  getPendingMigrations(): Observable<DatabaseMigrationControllerPendingMigrationsView[]> {
    return this.http.get<DatabaseMigrationControllerPendingMigrationsView[]>('/api/databaseMigrationController/pendingMigrations');
  }

  /** GET /api/databaseMigrationController/pendingMigrationsCount */
  getPendingMigrationsCount(): Observable<number> {
    return this.http.get<number>('/api/databaseMigrationController/pendingMigrationsCount');
  }

  /** POST /api/databaseMigrationController/reExecuteAllMigrations */
  reExecuteAllMigrations(): Observable<void> {
    return this.http.post<void>('/api/databaseMigrationController/reExecuteAllMigrations', null);
  }

  /** POST /api/databaseMigrationController/reExecuteMigration */
  reExecuteMigration(params: { version: string }): Observable<void> {
    return this.http.post<void>('/api/databaseMigrationController/reExecuteMigration', null, { params: query(params) });
  }

  /** POST /api/databaseMigrationController/refreshMigrationLists */
  refreshMigrationLists(): Observable<void> {
    return this.http.post<void>('/api/databaseMigrationController/refreshMigrationLists', null);
  }

  /** POST /api/databaseMigrationController/rollbackMigration */
  rollbackMigration(params: { version: string }): Observable<void> {
    return this.http.post<void>('/api/databaseMigrationController/rollbackMigration', null, { params: query(params) });
  }

  /** GET /api/databaseMigrationController/totalSteps */
  getTotalSteps(): Observable<number> {
    return this.http.get<number>('/api/databaseMigrationController/totalSteps');
  }
}
