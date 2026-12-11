import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { AdmissionControllerApi } from '../api/admission-controller.api';
import { BhtIssueReturnControllerApi } from '../api/bht-issue-return-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';
import { BhtIssueReturnControllerReturnBillView, BhtIssueReturnControllerRunningStatusRowsView } from '../api/models';

@Component({
  selector: 'app-inward-pharmacy-bill-return-bht-issue',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <button type="button" (click)="navigateToViewPharmacyDirectIssueForInpatientBill()" [disabled]="submitting()">Bill View</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to bill not emitted: widget_not_proven -->
      <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="returnComment" formControlName="returnComment">
        <option value="">Select or enter a comment</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to returnComment not reproduced: editable, filter, filterMatchMode, placeholder -->
      <button type="button" (click)="settle()" [disabled]="submitting()">Return</button>
      <label>:</label>
      <span>{{ displayValues.total }}</span>
      <label>:</label>
      <span>{{ displayValues.margin }}</span>
      <label>:</label>
      <span>{{ displayValues.discountTotal }}</span>
      <label>:</label>
      <span>{{ displayValues.netTotal }}</span>
      <label>:</label>
      <!-- TODO(widget): output bound to bhtIssueReturnController.bill.total not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to bhtIssueReturnController.bill.netTotal not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to bhtIssueReturnController.billItems not emitted: endpoint_not_available -->
      <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
      <button type="button" (click)="makeListNull()" [disabled]="submitting()">Pharmacy Sale Search</button>
      <table>
        <thead>
          <tr>
            <th>Item</th>
            <th>Sale Qty</th>
            <th>Previously Returned Qty</th>
            <th>This-Time Returning Qty</th>
            <th>Total Returned Qty</th>
            <th>Balance Qty</th>
          </tr>
        </thead>
        <tbody>
          @for (rs of bhtIssueReturnController.runningStatusRows; track $index) {
            <tr>
              <td>
                  {{ rs.itemName }}
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:double -->
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:double -->
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:double -->
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:double -->
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:double -->
              </td>
            </tr>
          }
          @if ((bhtIssueReturnController.runningStatusRows ?? []).length === 0) {
            <tr>
              <td colspan="6">No item quantity details available for this bill.</td>
            </tr>
          }
        </tbody>
      </table>
      <dialog id="dlg_idiReturnBillPaperConfigDialog">
        <header>Direct Issue Bill - Print Format Settings</header>
        <div class="mb-3">
          <label for="inwardDirectIssueBillA4" class="ms-2">A4 Paper</label>
          <input id="inwardDirectIssueBillA4" type="checkbox" formControlName="inwardDirectIssueBillA4" />
        </div>
        <div class="mb-3">
          <label for="inwardDirectIssueBillFiveFive" class="ms-2">5 x 5 Paper</label>
          <input id="inwardDirectIssueBillFiveFive" type="checkbox" formControlName="inwardDirectIssueBillFiveFive" />
        </div>
        <div class="mb-3">
          <label for="inwardDirectIssueBillPos" class="ms-2">POS Paper</label>
          <input id="inwardDirectIssueBillPos" type="checkbox" formControlName="inwardDirectIssueBillPos" />
        </div>
        <div class="ui-messages ui-widget" aria-live="polite">
          @for (message of facesMessages.list(); track $index) {
            <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
              <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-messages-' + message.severity.toLowerCase() + '-detail'">{{ message.detail }}</span>}</li></ul>
            </div>
          }
        </div>
        <div class="d-flex gap-2">
          <button type="button" class="ui-button-success" (click)="saveInwardDirectIssueBillPaperConfig()" [disabled]="submitting()">Apply &amp; Close</button>
          <!-- TODO(ui_text): command_text_not_carried -->
        </div>
        <button type="button" (click)="hide_idiReturnBillPaperConfigDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <button type="button" routerLink="/inward-bill-intrim">inward-bill-intrim</button>
      <button type="button" routerLink="/pharmacy-search-sale-bill-bht">pharmacy-search-sale-bill-bht</button>
      <!-- TODO(f:ajax event=blur listener=#&#123;bhtIssueReturnController.onEdit(ph)&#125; process=&#64;this update=&#64;this :#&#123;p:resolveFirstComponentWithId(&#39;total&#39;,view).clientId&#125;) bound to ph.qty: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;idiReturnBillPaperConfigDialog&#39;).show();) bound to offset:16028: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=open listener=#&#123;pharmacyConfigController.loadCurrentConfig&#125; update=idiReturnBillPaperConfigForm) bound to offset:44336: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;idiReturnBillPaperConfigDialog&#39;).hide(); return false;) bound to offset:46070: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;idiReturnBillPaperConfigDialog&#39;).hide(); return false;) bound to offset:46070: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class InwardPharmacyBillReturnBhtIssueComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { total: number; margin: number; discountTotal: number; netTotal: number } = { total: 0, margin: 0, discountTotal: 0, netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    returnComment: [''],
    inwardDirectIssueBillA4: [false],
    inwardDirectIssueBillFiveFive: [false],
    inwardDirectIssueBillPos: [false],
  });


  protected bhtIssueReturnController: { returnComment: string | null; returnBill: BhtIssueReturnControllerReturnBillView | null; discountTotal: number | null; runningStatusRows: BhtIssueReturnControllerRunningStatusRowsView[] } = { returnComment: null, returnBill: null, discountTotal: null, runningStatusRows: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly admissionControllerApi: AdmissionControllerApi,
    private readonly bhtIssueReturnControllerApi: BhtIssueReturnControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/inward/pharmacy_bill_return_bht_issue.xhtml@18638)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/inward/pharmacy_bill_return_bht_issue.xhtml@26113)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/inward/pharmacy_bill_return_bht_issue.xhtml@37084)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-pharmacy-bill-return-bht-issue-xhtml');
    this.bhtIssueReturnControllerApi.getReturnComment().subscribe({
      next: (value) => { this.bhtIssueReturnController.returnComment = value; if (value != null) { this.form.patchValue({ returnComment: value }); } },
      error: (error: unknown) => { console.error('bhtIssueReturnController.returnComment', error); },
    });
    this.bhtIssueReturnControllerApi.getReturnBill().subscribe({
      next: (value) => { this.bhtIssueReturnController.returnBill = value;  },
      error: (error: unknown) => { console.error('bhtIssueReturnController.returnBill', error); },
    });
    this.bhtIssueReturnControllerApi.getDiscountTotal().subscribe({
      next: (value) => { this.bhtIssueReturnController.discountTotal = value;  },
      error: (error: unknown) => { console.error('bhtIssueReturnController.discountTotal', error); },
    });
    this.bhtIssueReturnControllerApi.getRunningStatusRows().subscribe({
      next: (value) => { this.bhtIssueReturnController.runningStatusRows = value;  },
      error: (error: unknown) => { console.error('bhtIssueReturnController.runningStatusRows', error); },
    });
  }

  protected navigateToViewPharmacyDirectIssueForInpatientBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacyBillSearch.navigateToViewPharmacyDirectIssueForInpatientBill
    // business logic not yet extracted for navigateToViewPharmacyDirectIssueForInpatientBill — see eir::uir's module docs
    console.warn("navigateToViewPharmacyDirectIssueForInpatientBill: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/inward/pharmacy_bill_return_bht_issue.xhtml)
    // TODO(nav): outcome "/inward/pharmacy_reprint_bill_sale_bht?faces-redirect=true" -> /pharmacy-reprint-bill-sale-bht; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/pharmacy_bill_return_bht_issue.xhtml)
    this.submitting.set(false);
  }

  protected navigateToAdmissionProfilePage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/pharmacy_bill_return_bht_issue.xhtml)
    this.admissionControllerApi.navigateToAdmissionProfilePage().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToAdmissionProfilePage', error);
        this.submitting.set(false);
      },
    });
  }

  protected settle(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bhtIssueReturnController.settle
    // business logic not yet extracted for settle — see eir::uir's module docs
    console.warn("settle: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected makeListNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.makeListNull().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('makeListNull', error);
        this.submitting.set(false);
      },
    });
  }

  protected saveInwardDirectIssueBillPaperConfig(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: pharmacyConfigController.saveInwardDirectIssueBillPaperConfig
    // business logic not yet extracted for saveInwardDirectIssueBillPaperConfig — see eir::uir's module docs
    console.warn("saveInwardDirectIssueBillPaperConfig: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_idiReturnBillPaperConfigDialog(): void {
    (document.getElementById('dlg_idiReturnBillPaperConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_idiReturnBillPaperConfigDialog(): void {
    (document.getElementById('dlg_idiReturnBillPaperConfigDialog') as HTMLDialogElement | null)?.close();
  }
}
