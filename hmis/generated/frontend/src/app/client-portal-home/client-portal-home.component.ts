import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ClientPortalHomeControllerApi } from '../api/client-portal-home-controller.api';
import { ClientPortalSessionControllerApi } from '../api/client-portal-session-controller.api';
import { ClientPortalSessionControllerLoggedInAccountView } from '../api/models';

@Component({
  selector: 'app-client-portal-home',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" (ngSubmit)="logout()" data-legacy-body>
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): head_not_carried:link -->
      <!-- TODO(ui_text): head_not_carried:link -->
      <!-- TODO(ui_text): head_not_carried:stylesheet -->
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <div class="home-wrapper">
        <div class="home-column">
          <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
          <span>{{ clientPortalSessionController.loggedInAccount?.person?.nameWithTitle }}</span>
      <!-- TODO(widget): output bound to clientPortalHomeController.institution.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to clientPortalHomeController.institution.address not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to clientPortalHomeController.institution.phone not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to clientPortalHomeController.institution.email not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to clientPortalHomeController.institution.web not emitted: endpoint_not_available -->
          <button type="submit" [disabled]="submitting()">Log Out</button>
          <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        </div>
      </div>
      <a routerLink="/client-portal-login">client-portal-login</a>
    </form>
  `,
})
export class ClientPortalHomeComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected clientPortalSessionController: { loggedInAccount: ClientPortalSessionControllerLoggedInAccountView | null } = { loggedInAccount: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly clientPortalHomeControllerApi: ClientPortalHomeControllerApi,
    private readonly clientPortalSessionControllerApi: ClientPortalSessionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.clientPortalSessionControllerApi.getLoggedInAccount().subscribe({
      next: (value) => { this.clientPortalSessionController.loggedInAccount = value;  },
      error: (error: unknown) => { console.error('clientPortalSessionController.loggedInAccount', error); },
    });
  }

  protected logout(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.clientPortalHomeControllerApi.logout().subscribe({
      next: () => {
        void this.router.navigateByUrl('/client-portal-login');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('logout', error);
        this.submitting.set(false);
      },
    });
  }
}
