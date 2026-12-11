// Typed client of the REST endpoints that replace the JSF backing bean `personRelationshipController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PersonRelationshipControllerCurrentView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PersonRelationshipControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/personRelationshipController/current */
  getCurrent(): Observable<PersonRelationshipControllerCurrentView> {
    return this.http.get<PersonRelationshipControllerCurrentView>('/api/personRelationshipController/current');
  }
}
