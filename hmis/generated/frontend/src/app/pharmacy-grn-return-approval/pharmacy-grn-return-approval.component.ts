import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { GrnReturnApprovalControllerApi } from '../api/grn-return-approval-controller.api';
import { GrnReturnApprovalControllerPendingReturnsView } from '../api/models';

@Component({
  selector: 'app-pharmacy-grn-return-approval',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" data-legacy-body>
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
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <table>
          <thead>
            <tr>
              <th>Return No</th>
              <th>Approve</th>
            </tr>
          </thead>
          <tbody>
            @for (r of grnReturnApprovalController.pendingReturns; track $index) {
              <tr>
                <td>
                    {{ r.deptId }}
                </td>
                <td>
      <!-- TODO(widget): p:command bound to approveReturn not emitted: command_script_not_carried:onclick -->
                </td>
              </tr>
            }
          </tbody>
        </table>
      }
      <!-- TODO(p:commandButton event=action onclick=if (!confirm(&#39;Are you sure you want to approve this GRN return?&#39;))                                                              return false; update=&#64;form) bound to grnReturnApprovalController.approveReturn: ajax_update_search_expression:&#64;form -->
    </form>
  `,
})
export class PharmacyGrnReturnApprovalComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
  });


  protected grnReturnApprovalController: { pendingReturns: GrnReturnApprovalControllerPendingReturnsView[] } = { pendingReturns: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly grnReturnApprovalControllerApi: GrnReturnApprovalControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-grn-return-approval-xhtml');
    this.grnReturnApprovalControllerApi.getPendingReturns().subscribe({
      next: (value) => { this.grnReturnApprovalController.pendingReturns = value;  },
      error: (error: unknown) => { console.error('grnReturnApprovalController.pendingReturns', error); },
    });
  }
}
