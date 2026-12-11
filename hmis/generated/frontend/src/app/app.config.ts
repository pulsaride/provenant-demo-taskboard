import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { HTTP_INTERCEPTORS, withInterceptorsFromDi } from '@angular/common/http';
import { GateOutcomesInterceptor } from './gates/gate-outcomes.service';

export const appConfig: ApplicationConfig = {
  providers: [provideZoneChangeDetection(), provideRouter(routes), provideHttpClient(withInterceptorsFromDi()), { provide: HTTP_INTERCEPTORS, useExisting: GateOutcomesInterceptor, multi: true }],
};
