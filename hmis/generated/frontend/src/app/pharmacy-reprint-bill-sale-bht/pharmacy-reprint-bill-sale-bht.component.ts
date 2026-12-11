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
import { PharmacyBillSearchApi } from '../api/pharmacy-bill-search.api';

@Component({
  selector: 'app-pharmacy-reprint-bill-sale-bht',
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
      <!-- TODO(widget): call bound to surgeryBillController.navigateToSurgeryBillSummary not emitted: endpoint_not_available -->
      <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
      <button type="button" (click)="markAsChecked()" [disabled]="submitting()">Mark As Checked</button>
      <button type="button" (click)="markAsUnChecked()" [disabled]="submitting()">Mark As Un Check</button>
      <button type="button" (click)="navigateToReturnPharmacyDirectIssueToInpatients()" [disabled]="submitting()">To Return Item</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to bill not emitted: widget_not_proven -->
      <button type="button" (click)="navigateToCancelPharmacyDirectIssueToInpatients()" [disabled]="submitting()">To Cancel</button>
      <!-- TODO(widget): p:dataTable bound to pharmacyBillSearch.bill.billItems not emitted: table_attributes_unsupported (column:headerText, column:rendered, columnGroup) -->
      <dialog id="dlg_reprintBhtIssuePaperConfigDialog">
        <header>Reprint BHT Issue - Print Format Settings</header>
        <div class="mb-3">
          <label for="reprintBhtIssuePosPaper" class="ms-2">POS Paper</label>
          <input id="reprintBhtIssuePosPaper" type="checkbox" formControlName="reprintBhtIssuePosPaper" />
        </div>
        <div class="mb-3">
          <label for="reprintBhtIssueFiveFivePaper" class="ms-2">5 x 5 Paper</label>
          <input id="reprintBhtIssueFiveFivePaper" type="checkbox" formControlName="reprintBhtIssueFiveFivePaper" />
        </div>
        <div class="ui-messages ui-widget" aria-live="polite">
          @for (message of facesMessages.list(); track $index) {
            <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
              <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-messages-' + message.severity.toLowerCase() + '-detail'">{{ message.detail }}</span>}</li></ul>
            </div>
          }
        </div>
        <div class="d-flex justify-content-between align-items-center">
          <div class="d-flex gap-2">
            <button type="button" class="ui-button-success" (click)="saveReprintBhtIssuePaperConfig()" [disabled]="submitting()">Apply &amp; Close</button>
            <!-- TODO(ui_text): command_text_not_carried -->
          </div>
        </div>
        <button type="button" (click)="hide_reprintBhtIssuePaperConfigDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <dialog id="dlg_idiBillPaperConfigDialog">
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
        <button type="button" (click)="hide_idiBillPaperConfigDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <button type="button" routerLink="/inward-bill-intrim">inward-bill-intrim</button>
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;reprintBhtIssuePaperConfigDialog&#39;).show();) bound to offset:1159: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;idiBillPaperConfigDialog&#39;).show();) bound to offset:1706: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;reprintBhtIssuePaperConfigDialog&#39;).hide(); return false;) bound to offset:22905: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;reprintBhtIssuePaperConfigDialog&#39;).hide(); return false;) bound to offset:22905: ajax_script_not_carried:onclick -->
      <!-- TODO(p:ajax event=open listener=#&#123;pharmacyConfigController.loadCurrentConfig&#125; update=idiBillPaperConfigForm) bound to offset:23399: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;idiBillPaperConfigDialog&#39;).hide(); return false;) bound to offset:25199: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;idiBillPaperConfigDialog&#39;).hide(); return false;) bound to offset:25199: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class PharmacyReprintBillSaleBhtComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    reprintBhtIssuePosPaper: [false],
    reprintBhtIssueFiveFivePaper: [false],
    inwardDirectIssueBillA4: [false],
    inwardDirectIssueBillFiveFive: [false],
    inwardDirectIssueBillPos: [false],
  });


  protected pharmacyBillSearch: { reprintBhtIssuePosPaper: boolean | null; reprintBhtIssueFiveFivePaper: boolean | null } = { reprintBhtIssuePosPaper: null, reprintBhtIssueFiveFivePaper: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly admissionControllerApi: AdmissionControllerApi,
    private readonly bhtIssueReturnControllerApi: BhtIssueReturnControllerApi,
    private readonly pharmacyBillSearchApi: PharmacyBillSearchApi,
  ) {}
  // TODO(nav): outcome "/theater/surgery_bill_summary?faces-redirect=true" -> /surgery-bill-summary; action method navigateToSurgeryBillSummary(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/pharmacy_reprint_bill_sale_bht.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-pharmacy-reprint-bill-sale-bht-xhtml');
    this.pharmacyBillSearchApi.getReprintBhtIssuePosPaper().subscribe({
      next: (value) => { this.pharmacyBillSearch.reprintBhtIssuePosPaper = value; /* TODO(read): scalar_control_not_proven: pharmacyBillSearch.reprintBhtIssuePosPaper */ },
      error: (error: unknown) => { console.error('pharmacyBillSearch.reprintBhtIssuePosPaper', error); },
    });
    this.pharmacyBillSearchApi.getReprintBhtIssueFiveFivePaper().subscribe({
      next: (value) => { this.pharmacyBillSearch.reprintBhtIssueFiveFivePaper = value; /* TODO(read): scalar_control_not_proven: pharmacyBillSearch.reprintBhtIssueFiveFivePaper */ },
      error: (error: unknown) => { console.error('pharmacyBillSearch.reprintBhtIssueFiveFivePaper', error); },
    });
  }

  protected navigateToAdmissionProfilePage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/pharmacy_reprint_bill_sale_bht.xhtml)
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

  protected markAsChecked(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyBillSearchApi.markAsChecked().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('markAsChecked', error);
        this.submitting.set(false);
      },
    });
  }

  protected markAsUnChecked(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyBillSearchApi.markAsUnChecked().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('markAsUnChecked', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReturnPharmacyDirectIssueToInpatients(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/inward/pharmacy_reprint_bill_sale_bht.xhtml)
    // TODO(nav): outcome "/inward/pharmacy_bill_return_bht_issue?faces-redirect=true" -> /inward-pharmacy-bill-return-bht-issue; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/pharmacy_reprint_bill_sale_bht.xhtml)
    this.bhtIssueReturnControllerApi.navigateToReturnPharmacyDirectIssueToInpatients().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToReturnPharmacyDirectIssueToInpatients', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCancelPharmacyDirectIssueToInpatients(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/inward/pharmacy_reprint_bill_sale_bht.xhtml)
    // TODO(nav): outcome "/inward/pharmacy_cancel_bill_retail_bht?faces-redirect=true" -> /inward-pharmacy-cancel-bill-retail-bht; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/pharmacy_reprint_bill_sale_bht.xhtml)
    this.pharmacyBillSearchApi.navigateToCancelPharmacyDirectIssueToInpatients().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToCancelPharmacyDirectIssueToInpatients', error);
        this.submitting.set(false);
      },
    });
  }

  protected saveReprintBhtIssuePaperConfig(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: pharmacyBillSearch.saveReprintBhtIssuePaperConfig
    // business logic not yet extracted for saveReprintBhtIssuePaperConfig — see eir::uir's module docs
    console.warn("saveReprintBhtIssuePaperConfig: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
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

  protected show_reprintBhtIssuePaperConfigDialog(): void {
    (document.getElementById('dlg_reprintBhtIssuePaperConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_reprintBhtIssuePaperConfigDialog(): void {
    (document.getElementById('dlg_reprintBhtIssuePaperConfigDialog') as HTMLDialogElement | null)?.close();
  }

  protected show_idiBillPaperConfigDialog(): void {
    (document.getElementById('dlg_idiBillPaperConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_idiBillPaperConfigDialog(): void {
    (document.getElementById('dlg_idiBillPaperConfigDialog') as HTMLDialogElement | null)?.close();
  }
}
