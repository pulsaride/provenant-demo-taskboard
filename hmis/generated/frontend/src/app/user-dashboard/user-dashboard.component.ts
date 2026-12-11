import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { UserDashboardControllerApi } from '../api/user-dashboard-controller.api';
import { UserDashboardControllerAllDepartmentsView, UserDashboardControllerLoadTransactionsRequest, UserDashboardControllerRecentLoginsView, UserDashboardControllerResetTransactionFiltersRequest, UserDashboardControllerTransactionsView, UserDashboardControllerUserDetailsView } from '../api/models';

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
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
      <span>{{ displayValues.username }}</span>
      <span>{{ displayValues.userCode }}</span>
      <span>{{ displayValues.personName }}</span>
      <span>{{ displayValues.email }}</span>
      <span>{{ displayValues.telNo }}</span>
      <span>{{ displayValues.roleName }}</span>
      <span>{{ displayValues.institutionName }}</span>
      <span>{{ displayValues.departmentName }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <span>{{ displayValues.lastPasswordResetAt }}</span>
      <span>{{ displayValues.staffCode }}</span>
      <span>{{ displayValues.staffRegistration }}</span>
      <span>{{ displayValues.designationName }}</span>
      <span>{{ displayValues.gradeName }}</span>
      <span>{{ displayValues.staffCategoryName }}</span>
      <span>{{ displayValues.specialityName }}</span>
      <span>{{ displayValues.dateJoined }}</span>
      <span>{{ displayValues.employeeStatus }}</span>
      <span>{{ displayValues.staffQualification }}</span>
      <!-- TODO(widget): p:dataTable bound to userDashboardController.allDepartments not emitted: table_attributes_unsupported (column:rendered, column:sortBy) -->
      <span>{{ displayValues.recentLoginLimit }}</span>
      <!-- TODO(widget): p:dataTable bound to userDashboardController.recentLogins not emitted: table_attributes_unsupported (column:sortBy) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="transactionFromDate" type="text" formControlName="transactionFromDate" />
      <!-- TODO(widget-attributes): attributes bound to transactionFromDate not reproduced: pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="transactionToDate" type="text" formControlName="transactionToDate" />
      <!-- TODO(widget-attributes): attributes bound to transactionToDate not reproduced: pattern -->
      <button type="button" (click)="loadTransactions()" [disabled]="submitting()">Filter</button>
      <button type="button" (click)="resetTransactionFilters()" [disabled]="submitting()">Reset</button>
      <!-- TODO(widget): p:dataTable bound to userDashboardController.transactions not emitted: table_attributes_unsupported (column:sortBy) -->
      <button type="button" routerLink="/user-logins">user-logins</button>
      <!-- TODO(p:commandButton class=ui-button-warning event=action update=transactionTable) bound to userDashboardController.loadTransactions: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action update=transactionTable) bound to userDashboardController.resetTransactionFilters: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class UserDashboardComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { username: string; userCode: string; personName: string; email: string; telNo: string; roleName: string; institutionName: string; departmentName: string; createdAt: string; lastPasswordResetAt: string; staffCode: string; staffRegistration: string; designationName: string; gradeName: string; staffCategoryName: string; specialityName: string; dateJoined: string; employeeStatus: string; staffQualification: string; recentLoginLimit: number } = { username: '', userCode: '', personName: '', email: '', telNo: '', roleName: '', institutionName: '', departmentName: '', createdAt: '', lastPasswordResetAt: '', staffCode: '', staffRegistration: '', designationName: '', gradeName: '', staffCategoryName: '', specialityName: '', dateJoined: '', employeeStatus: '', staffQualification: '', recentLoginLimit: 0 };
  protected readonly form = this.fb.nonNullable.group({
    transactionFromDate: [null as string | null],
    transactionToDate: [null as string | null],
  });


  protected userDashboardController: { userDetails: UserDashboardControllerUserDetailsView | null; recentLoginLimit: number | null; transactionFromDate: string | null; transactionToDate: string | null; allDepartments: UserDashboardControllerAllDepartmentsView[]; recentLogins: UserDashboardControllerRecentLoginsView[]; transactions: UserDashboardControllerTransactionsView[] } = { userDetails: null, recentLoginLimit: null, transactionFromDate: null, transactionToDate: null, allDepartments: [], recentLogins: [], transactions: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly userDashboardControllerApi: UserDashboardControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.userDashboardControllerApi.getUserDetails().subscribe({
      next: (value) => { this.userDashboardController.userDetails = value;  },
      error: (error: unknown) => { console.error('userDashboardController.userDetails', error); },
    });
    this.userDashboardControllerApi.getRecentLoginLimit().subscribe({
      next: (value) => { this.userDashboardController.recentLoginLimit = value;  },
      error: (error: unknown) => { console.error('userDashboardController.recentLoginLimit', error); },
    });
    this.userDashboardControllerApi.getTransactionFromDate().subscribe({
      next: (value) => { this.userDashboardController.transactionFromDate = value; if (value != null) { this.form.patchValue({ transactionFromDate: value }); } },
      error: (error: unknown) => { console.error('userDashboardController.transactionFromDate', error); },
    });
    this.userDashboardControllerApi.getTransactionToDate().subscribe({
      next: (value) => { this.userDashboardController.transactionToDate = value; if (value != null) { this.form.patchValue({ transactionToDate: value }); } },
      error: (error: unknown) => { console.error('userDashboardController.transactionToDate', error); },
    });
    this.userDashboardControllerApi.getAllDepartments().subscribe({
      next: (value) => { this.userDashboardController.allDepartments = value;  },
      error: (error: unknown) => { console.error('userDashboardController.allDepartments', error); },
    });
    this.userDashboardControllerApi.getRecentLogins().subscribe({
      next: (value) => { this.userDashboardController.recentLogins = value;  },
      error: (error: unknown) => { console.error('userDashboardController.recentLogins', error); },
    });
    this.userDashboardControllerApi.getTransactions().subscribe({
      next: (value) => { this.userDashboardController.transactions = value;  },
      error: (error: unknown) => { console.error('userDashboardController.transactions', error); },
    });
  }

  protected loadTransactions(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { transactionFromDate: this.form.getRawValue().transactionFromDate, transactionToDate: this.form.getRawValue().transactionToDate } as unknown as UserDashboardControllerLoadTransactionsRequest;
    this.userDashboardControllerApi.loadTransactions(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('loadTransactions', error);
        this.submitting.set(false);
      },
    });
  }

  protected resetTransactionFilters(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { transactionFromDate: this.form.getRawValue().transactionFromDate, transactionToDate: this.form.getRawValue().transactionToDate } as unknown as UserDashboardControllerResetTransactionFiltersRequest;
    this.userDashboardControllerApi.resetTransactionFilters(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('resetTransactionFilters', error);
        this.submitting.set(false);
      },
    });
  }
}
