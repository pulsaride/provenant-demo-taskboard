import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { PharmacyReturnFromWardReceiveControllerApi } from '../api/pharmacy-return-from-ward-receive-controller.api';
import { PharmacyReturnFromWardReceiveControllerPendingReturnBillsView } from '../api/models';

@Component({
  selector: 'app-pharmacy-return-from-ward-receive-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="navigateToPendingList()" data-legacy-body>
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g59') && gates.gate('g1')) {
        <app-ezcomp-login></app-ezcomp-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g61')) {
        <app-menu></app-menu>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g60')) {
        <app-admin-change-password></app-admin-change-password>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1521')) {
        <app-my-authenticator></app-my-authenticator>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1518')) {
        <app-select-department></app-select-department>
      }
      @if (gates.gate('g66') && gates.gate('g1515')) {
        <app-first-login></app-first-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520')) {
        <!-- TODO(ui_text): layout_attributes_unsupported:class -->
        <button type="submit" [disabled]="submitting()">Refresh</button>
        <table>
          <thead>
            <tr>
              <th>Bill No</th>
              <th>Returned From Ward</th>
              <th>Returned By</th>
              <th>Carried By</th>
              <th>Returned At</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            @for (p of pageOf(pharmacyReturnFromWardReceiveController.pendingReturnBills, tablePage1(), tableSize1()); track $index) {
              <tr>
                <td>
                    {{ p.deptId }}
                </td>
                <td>
      <!-- TODO(widget): element bound to pharmacyReturnFromWardReceiveController.pendingReturnBills not emitted: not_modelled_in_repeat -->
                </td>
                <td>
      <!-- TODO(widget): element bound to pharmacyReturnFromWardReceiveController.pendingReturnBills not emitted: not_modelled_in_repeat -->
                </td>
                <td>
      <!-- TODO(widget): element bound to pharmacyReturnFromWardReceiveController.pendingReturnBills not emitted: not_modelled_in_repeat -->
                </td>
                <td>
      <!-- TODO(widget): element bound to pharmacyReturnFromWardReceiveController.pendingReturnBills not emitted: not_modelled_in_repeat -->
                </td>
                <td>
      <!-- TODO(widget): p:command bound to navigateToReceive not emitted: row_command_not_carried:property_action_listener -->
                    <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener -->
      <!-- TODO(widget): f:setPropertyActionListener bound to id not emitted: widget_not_proven -->
                </td>
              </tr>
            }
            @if ((pharmacyReturnFromWardReceiveController.pendingReturnBills ?? []).length === 0) {
              <tr>
                <td colspan="6">No pending medicine returns for this pharmacy.</td>
              </tr>
            }
          </tbody>
        </table>
        <nav class="paginator">
          <span class="report">({{ tablePage1() + 1 }} of {{ pageCount(pharmacyReturnFromWardReceiveController.pendingReturnBills, tableSize1()) }})</span>
          <button type="button" aria-label="first" (click)="goToPage(tablePage1, 0, pageCount(pharmacyReturnFromWardReceiveController.pendingReturnBills, tableSize1()))"></button>
          <button type="button" aria-label="previous" (click)="goToPage(tablePage1, tablePage1() - 1, pageCount(pharmacyReturnFromWardReceiveController.pendingReturnBills, tableSize1()))"></button>
          @for (n of pageNumbers(pharmacyReturnFromWardReceiveController.pendingReturnBills, tableSize1()); track n) {
            <span class="ui-paginator-page" role="button" tabindex="0" (click)="tablePage1.set(n - 1)" (keydown.enter)="tablePage1.set(n - 1)">{{ n }}</span>
          }
          <button type="button" aria-label="next" (click)="goToPage(tablePage1, tablePage1() + 1, pageCount(pharmacyReturnFromWardReceiveController.pendingReturnBills, tableSize1()))"></button>
          <button type="button" aria-label="last" (click)="goToPage(tablePage1, pageCount(pharmacyReturnFromWardReceiveController.pendingReturnBills, tableSize1()) - 1, pageCount(pharmacyReturnFromWardReceiveController.pendingReturnBills, tableSize1()))"></button>
          <select (change)="tableSize1.set(+$any($event.target).value); tablePage1.set(0)">
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="15">15</option>
          </select>
        </nav>
      }
    </form>
  `,
})
export class PharmacyReturnFromWardReceiveListComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected pharmacyReturnFromWardReceiveController: { pendingReturnBills: PharmacyReturnFromWardReceiveControllerPendingReturnBillsView[] } = { pendingReturnBills: [] };

  protected readonly tablePage1 = signal(0);
  protected readonly tableSize1 = signal(10);

  protected pageOf<T>(rows: readonly T[] | null | undefined, page: number, size: number): T[] {
    const all = rows ?? [];
    return size > 0 ? all.slice(page * size, page * size + size) : [...all];
  }

  protected pageCount(rows: readonly unknown[] | null | undefined, size: number): number {
    return size > 0 ? Math.max(1, Math.ceil((rows ?? []).length / size)) : 1;
  }

  protected pageNumbers(rows: readonly unknown[] | null | undefined, size: number): number[] {
    return Array.from({ length: this.pageCount(rows, size) }, (_, i) => i + 1);
  }

  protected goToPage(target: { set(value: number): void }, page: number, count: number): void {
    target.set(Math.min(Math.max(page, 0), count - 1));
  }

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly pharmacyReturnFromWardReceiveControllerApi: PharmacyReturnFromWardReceiveControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-return-from-ward-receive-list-xhtml');
    this.pharmacyReturnFromWardReceiveControllerApi.getPendingReturnBills().subscribe({
      next: (value) => { this.pharmacyReturnFromWardReceiveController.pendingReturnBills = value;  },
      error: (error: unknown) => { console.error('pharmacyReturnFromWardReceiveController.pendingReturnBills', error); },
    });
  }

  protected navigateToPendingList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyReturnFromWardReceiveControllerApi.navigateToPendingList().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-return-from-ward-receive-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPendingList', error);
        this.submitting.set(false);
      },
    });
  }
}
