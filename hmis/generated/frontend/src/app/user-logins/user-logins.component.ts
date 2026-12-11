import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { LoginControllerApi } from '../api/login-controller.api';
import { LoginControllerFillLoginDtosRequest, LoginControllerLoginDtosView, LoginControllerResetFiltersRequest } from '../api/models';

@Component({
  selector: 'app-user-logins',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): head_not_carried:title -->
      <!-- TODO(ui_text): script_not_carried -->
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <div class="d-flex justify-content-center align-items-center"><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></div>
      <br>
      <br>
      <br>
      <br>
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="usernameFilter" type="text" formControlName="usernameFilter" class="noPrintButton" placeholder="Filter by username" />
      <button type="button" class="noPrintButton" (click)="fillLoginDtos()" [disabled]="submitting()">Process</button>
      <button type="button" class="noPrintButton" (click)="resetFilters()" [disabled]="submitting()">Reset</button>
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <span>{{ displayValues.usernameFilter }}</span>
      <!-- TODO(widget): p:dataTable bound to loginController.loginDtos not emitted: table_attributes_unsupported (column:sortBy, sortMode) -->
      <!-- TODO(p:commandButton class=ui-button-success event=action) bound to offset:3122: ajax_owner_not_emitted -->
    </form>
  `,
})
export class UserLoginsComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string; usernameFilter: string } = { fromDate: '', toDate: '', usernameFilter: '' };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    usernameFilter: [''],
  });


  protected loginController: { fromDate: string | null; toDate: string | null; usernameFilter: string | null; loginDtos: LoginControllerLoginDtosView[] } = { fromDate: null, toDate: null, usernameFilter: null, loginDtos: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly loginControllerApi: LoginControllerApi,
  ) {}
  // TODO(nav): outcome "/admin/users/user_dashboard?faces-redirect=true" -> /user-dashboard; action method navigateToUserDashboard(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/admin/users/user_logins.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.loginControllerApi.getFromDate().subscribe({
      next: (value) => { this.loginController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('loginController.fromDate', error); },
    });
    this.loginControllerApi.getToDate().subscribe({
      next: (value) => { this.loginController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('loginController.toDate', error); },
    });
    this.loginControllerApi.getUsernameFilter().subscribe({
      next: (value) => { this.loginController.usernameFilter = value; if (value != null) { this.form.patchValue({ usernameFilter: value }); } },
      error: (error: unknown) => { console.error('loginController.usernameFilter', error); },
    });
    this.loginControllerApi.getLoginDtos().subscribe({
      next: (value) => { this.loginController.loginDtos = value;  },
      error: (error: unknown) => { console.error('loginController.loginDtos', error); },
    });
  }

  protected fillLoginDtos(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate, usernameFilter: this.form.getRawValue().usernameFilter } as unknown as LoginControllerFillLoginDtosRequest;
    this.loginControllerApi.fillLoginDtos(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillLoginDtos', error);
        this.submitting.set(false);
      },
    });
  }

  protected resetFilters(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate, usernameFilter: this.form.getRawValue().usernameFilter } as unknown as LoginControllerResetFiltersRequest;
    this.loginControllerApi.resetFilters(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('resetFilters', error);
        this.submitting.set(false);
      },
    });
  }
}
