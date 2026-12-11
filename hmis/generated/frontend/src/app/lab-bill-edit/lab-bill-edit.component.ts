import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { BillSearchApi } from '../api/bill-search.api';

@Component({
  selector: 'app-lab-bill-edit',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="updateBill()" data-legacy-body>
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
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Edit</span></div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="collectingCentre" type="text" formControlName="collectingCentre" />
            <!-- TODO(widget-attributes): attributes bound to collectingCentre not reproduced: autocomplete_columns_not_carried -->
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <button type="submit" [disabled]="submitting()">Update </button>
          </div>
        </div>
        <table class="ui-panelgrid" style="width: 100%;">
          <tbody>
            <tr>
              <td class="ui-panelgrid-cell">
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title">Patient Detail</span></div>
                  <div class="ui-panel-content">
                    <table class="ui-panelgrid">
                      <tbody>
                        <tr>
                          <td class="ui-panelgrid-cell"><label>Patient ​Name:</label></td>
                          <td class="ui-panelgrid-cell"><!-- TODO(ui_text): output_label_text_not_carried --></td>
                        </tr>
                        <tr>
                          <td class="ui-panelgrid-cell"><label>Age</label></td>
                          <td class="ui-panelgrid-cell">
                            <span>{{ displayValues.age }}</span>
                          </td>
                        </tr>
                        <tr>
                          <td class="ui-panelgrid-cell"><label>Sex </label></td>
                          <td class="ui-panelgrid-cell">
                            <span>{{ displayValues.sex }}</span>
                          </td>
                        </tr>
                        <tr>
                          <td class="ui-panelgrid-cell"><label>Phone </label></td>
                          <td class="ui-panelgrid-cell">
                            <span>{{ displayValues.phone }}</span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </td>
              <td class="ui-panelgrid-cell">
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title">Bill Detail</span></div>
                  <div class="ui-panel-content">
                    <table class="ui-panelgrid">
                      <tbody>
                        <tr>
                          <td class="ui-panelgrid-cell"><label>Bill No :</label></td>
                          <td class="ui-panelgrid-cell">
                            <span>{{ displayValues.deptId }}</span>
                          </td>
                        </tr>
                        <tr>
                          <td class="ui-panelgrid-cell"><label>Total :</label></td>
                          <td class="ui-panelgrid-cell">
                            <span>{{ displayValues.total }}</span>
                          </td>
                        </tr>
                        <tr>
                          <td class="ui-panelgrid-cell"><label>Discount :</label></td>
                          <td class="ui-panelgrid-cell">
                            <span>{{ displayValues.discount }}</span>
                          </td>
                        </tr>
                        <tr>
                          <td class="ui-panelgrid-cell"><label>Net Total :</label></td>
                          <td class="ui-panelgrid-cell">
                            <span>{{ displayValues.netTotal }}</span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Bill Item Detail</span></div>
          <div class="ui-panel-content">
      <!-- TODO(widget): p:dataTable bound to labBillEditController.bill.billItems not emitted: endpoint_not_available -->
          </div>
        </div>
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Comments</span></div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): label_not_extracted -->
            <textarea id="comment" formControlName="comment"></textarea>
          </div>
        </div>
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <span>{{ displayValues.billDate }}</span>
        <span>{{ displayValues.billDate }}</span>
        <span>{{ displayValues.billDate }}</span>
        <span>{{ displayValues.paymentMethod }}</span>
        <span>{{ displayValues.paymentMethod }}</span>
        <span>{{ displayValues.paymentMethod }}</span>
        <span>{{ displayValues.billTime }}</span>
        <span>{{ displayValues.billTime }}</span>
        <span>{{ displayValues.billTime }}</span>
        <span>{{ displayValues.nameWithTitle }}</span>
        <span>{{ displayValues.phone }}</span>
      <!-- TODO(widget): h:dataTable bound to labBillEditController.bill.billItems not emitted: endpoint_not_available -->
      <!-- TODO(widget): h:dataTable bound to labBillEditController.bill.billItems not emitted: endpoint_not_available -->
        <label>Total</label>
        <span>{{ displayValues.total }}</span>
        <span>{{ displayValues.discount }}</span>
        <span>{{ displayValues.netTotal }}</span>
      }
    </form>
  `,
})
export class LabBillEditComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { age: string; sex: unknown; phone: string; deptId: string; total: number; discount: number; netTotal: number; billDate: string; paymentMethod: unknown; billTime: string; nameWithTitle: string } = { age: '', sex: null, phone: '', deptId: '', total: 0, discount: 0, netTotal: 0, billDate: '', paymentMethod: null, billTime: '', nameWithTitle: '' };
  protected readonly form = this.fb.nonNullable.group({
    collectingCentre: [''],
    comment: [''],
  });


  protected billSearch: { comment: string | null } = { comment: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly billSearchApi: BillSearchApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/lab/bill_edit.xhtml@4948)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-lab-bill-edit-xhtml');
    this.billSearchApi.getComment().subscribe({
      next: (value) => { this.billSearch.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } },
      error: (error: unknown) => { console.error('billSearch.comment', error); },
    });
  }

  protected updateBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: labBillEditController.updateBill
    // business logic not yet extracted for updateBill — see eir::uir's module docs
    console.warn("updateBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
