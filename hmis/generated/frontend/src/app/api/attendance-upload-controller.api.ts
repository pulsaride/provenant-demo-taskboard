// Typed client of the REST endpoints that replace the JSF backing bean `attendanceUploadController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class AttendanceUploadControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/attendanceUploadController/uploadAttendance */
  uploadAttendance(): Observable<void> {
    return this.http.post<void>('/api/attendanceUploadController/uploadAttendance', null);
  }
}
