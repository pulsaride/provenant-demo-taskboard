import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { AdmissionControllerApi } from '../api/admission-controller.api';
import { PharmacySaleBhtControllerApi } from '../api/pharmacy-sale-bht-controller.api';
import { PharmacySaleBhtControllerBhtIssueStockReportView, PharmacySaleBhtControllerSubstituteStocksView } from '../api/models';

@Component({
  selector: 'app-ward-pharmacy-bht-issue',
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
      <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
      <!-- TODO(widget): call bound to inpatientClinicalDataController.navigateToInwardMedicinesFromAdmission not emitted: endpoint_not_available -->
      <button type="button" (click)="settlePharmacyBhtIssueAccept()" [disabled]="submitting()">Issue to BHT</button>
      <!-- TODO(widget): call bound to pageAdminController.navigateToPageAdmin not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:autoComplete bound to toStaff not emitted: entity_converter_not_proven:source_shape (maxResults) -->
      <label>Medicines/Devices</label>
      <!-- TODO(widget): p:autoComplete bound to tmpStock not emitted: entity_converter_not_proven:converter_attribute (accesskey, converter, maxResults, queryDelay) -->
      <label>Quantity</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="qty" type="text" formControlName="qty" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to qty not reproduced: accesskey, autocomplete -->
      <button type="button" (click)="addBillItemNew()" [disabled]="submitting()">Add</button>
      <label>Bill No</label>
      <label>:</label>
      <span>{{ displayValues.deptId }}</span>
      <label>BHT No</label>
      <label>:</label>
      <span>{{ displayValues.bhtNo }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.nameWithTitle }}</span>
      <label>Patient Name</label>
      <label>:</label>
      <span>{{ displayValues.nameWithTitle }}</span>
      <label>Room</label>
      <label>:</label>
      <span>{{ displayValues.name }}</span>
      <label>Date</label>
      <label>:</label>
      <span>{{ displayValues.createdAt }}</span>
      <label>Time</label>
      <label>:</label>
      <span>{{ displayValues.createdAt }}</span>
      <span>{{ displayValues.name }}</span>
      <!-- TODO(widget): p:tag bound to displayName not emitted: widget_not_proven -->
      <span>{{ displayValues.billItemGrossTotal }}</span>
      <span>{{ displayValues.billItemDiscountTotal }}</span>
      <span>{{ displayValues.billItemMarginTotal }}</span>
      <span>{{ displayValues.billItemTotal }}</span>
      <label>Comment</label>
      <label>:</label>
      <span>{{ displayValues.comments }}</span>
      <!-- TODO(widget): p:dataTable bound to pharmacySaleBhtController.bhtIssueStockReport not emitted: table_attributes_unsupported (size, stripedRows) -->
      <!-- TODO(widget): p:dataTable bound to pharmacySaleBhtController.billItems not emitted: table_attributes_unsupported (ajax, column:rendered, editable, rowExpansion, sortBy) -->
      <dialog id="dlg_substituteDialog">
        <header>Select a Substitute Stock</header>
      <!-- TODO(widget): output bound to pharmacySaleBhtController.itemForSubstitution.referanceBillItem.item.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to pharmacySaleBhtController.substituteStocks not emitted: table_attributes_unsupported (column:rendered) -->
        <button type="button" (click)="hide_substituteDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:appendTo -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:fitViewport -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:position -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <button type="button" (click)="makeNullWithFill()" [disabled]="submitting()">Requested List</button>
      <!-- TODO(widget): p:dialog bound to  not emitted: dialog_attributes_unsupported:rendered -->
      <button type="button" routerLink="/ward-pharmacy-bht-issue-request-list-for-issue">ward-pharmacy-bht-issue-request-list-for-issue</button>
      <!-- TODO(p:commandButton class=ui-button-help event=action onclick=PF(&#39;viewRequestDialog&#39;).show();) bound to offset:2620: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-help event=action onclick=PF(&#39;viewRequestDialog&#39;).show();) bound to offset:2620: ajax_script_not_carried:onclick -->
      <!-- TODO(p:ajax event=itemSelect update=txtQty btnAdd focusQty) bound to pharmacySaleBhtController.tmpStock: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowEdit listener=#&#123;pharmacySaleBhtController.onEditing&#125; oncomplete=refreshBillDetails(); update=itemList) bound to pharmacySaleBhtController.billItems: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowEdit listener=#&#123;pharmacySaleBhtController.onEditing&#125; oncomplete=refreshBillDetails(); update=itemList) bound to pharmacySaleBhtController.billItems: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:ajax event=rowEditCancel listener=#&#123;pharmacySaleBhtController.onEditing&#125; oncomplete=refreshBillDetails(); update=itemList) bound to pharmacySaleBhtController.billItems: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowEditCancel listener=#&#123;pharmacySaleBhtController.onEditing&#125; oncomplete=refreshBillDetails(); update=itemList) bound to pharmacySaleBhtController.billItems: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton class=ui-button-warning ui-button-icon-only mx-1 event=action oncomplete=PF(&#39;substituteDialog&#39;).show(); process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;substituteDlg&#39;,view).clientId&#125;) bound to pharmacySaleBhtController.prepareSubstitute: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;pharmacySaleBhtController.replaceIssuingBillItem(bItm)&#125; oncomplete=refreshBillDetails(); process=&#64;this update=itemList) bound to pharmacySaleBhtController.completeAllDepartmentStock: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;pharmacySaleBhtController.replaceIssuingBillItem(bItm)&#125; oncomplete=refreshBillDetails(); process=&#64;this update=itemList) bound to pharmacySaleBhtController.completeAllDepartmentStock: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action oncomplete=refreshBillDetails(); process=&#64;this update=itemList) bound to pharmacySaleBhtController.removeBillItemFromBhtRequest: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action oncomplete=refreshBillDetails(); process=&#64;this update=itemList) bound to pharmacySaleBhtController.removeBillItemFromBhtRequest: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;substituteDialog&#39;).hide(); process=&#64;this update=&#64;form) bound to pharmacySaleBhtController.replaceSelectedSubstitute: ajax_update_search_expression:&#64;form -->
    </form>
  `,
})
export class WardPharmacyBhtIssueComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { deptId: string; bhtNo: string; name: string; nameWithTitle: string; createdAt: string; billItemGrossTotal: number; billItemDiscountTotal: number; billItemMarginTotal: number; billItemTotal: number; comments: string } = { deptId: '', bhtNo: '', name: '', nameWithTitle: '', createdAt: '', billItemGrossTotal: 0, billItemDiscountTotal: 0, billItemMarginTotal: 0, billItemTotal: 0, comments: '' };
  protected readonly form = this.fb.nonNullable.group({
    qty: [0],
  });


  protected pharmacySaleBhtController: { qty: number | null; billItemGrossTotal: number | null; billItemDiscountTotal: number | null; billItemMarginTotal: number | null; billItemTotal: number | null; bhtIssueStockReport: PharmacySaleBhtControllerBhtIssueStockReportView[]; substituteStocks: PharmacySaleBhtControllerSubstituteStocksView[] } = { qty: null, billItemGrossTotal: null, billItemDiscountTotal: null, billItemMarginTotal: null, billItemTotal: null, bhtIssueStockReport: [], substituteStocks: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly admissionControllerApi: AdmissionControllerApi,
    private readonly pharmacySaleBhtControllerApi: PharmacySaleBhtControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/ward/ward_pharmacy_bht_issue.xhtml@51087)
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToInwardMedicinesFromAdmission(path): argument binding unproven, no call emitted (source: src/main/webapp/ward/ward_pharmacy_bht_issue.xhtml)
  // TODO(nav): outcome "/admin/page_configuration_view?faces-redirect=true" -> /page-configuration-view; action method navigateToPageAdmin(literal): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/ward/ward_pharmacy_bht_issue.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-ward-ward-pharmacy-bht-issue-xhtml');
    this.pharmacySaleBhtControllerApi.getQty().subscribe({
      next: (value) => { this.pharmacySaleBhtController.qty = value; /* TODO(read): scalar_control_not_proven: pharmacySaleBhtController.qty */ },
      error: (error: unknown) => { console.error('pharmacySaleBhtController.qty', error); },
    });
    this.pharmacySaleBhtControllerApi.getBillItemGrossTotal().subscribe({
      next: (value) => { this.pharmacySaleBhtController.billItemGrossTotal = value;  },
      error: (error: unknown) => { console.error('pharmacySaleBhtController.billItemGrossTotal', error); },
    });
    this.pharmacySaleBhtControllerApi.getBillItemDiscountTotal().subscribe({
      next: (value) => { this.pharmacySaleBhtController.billItemDiscountTotal = value;  },
      error: (error: unknown) => { console.error('pharmacySaleBhtController.billItemDiscountTotal', error); },
    });
    this.pharmacySaleBhtControllerApi.getBillItemMarginTotal().subscribe({
      next: (value) => { this.pharmacySaleBhtController.billItemMarginTotal = value;  },
      error: (error: unknown) => { console.error('pharmacySaleBhtController.billItemMarginTotal', error); },
    });
    this.pharmacySaleBhtControllerApi.getBillItemTotal().subscribe({
      next: (value) => { this.pharmacySaleBhtController.billItemTotal = value;  },
      error: (error: unknown) => { console.error('pharmacySaleBhtController.billItemTotal', error); },
    });
    this.pharmacySaleBhtControllerApi.getBhtIssueStockReport().subscribe({
      next: (value) => { this.pharmacySaleBhtController.bhtIssueStockReport = value;  },
      error: (error: unknown) => { console.error('pharmacySaleBhtController.bhtIssueStockReport', error); },
    });
    this.pharmacySaleBhtControllerApi.getSubstituteStocks().subscribe({
      next: (value) => { this.pharmacySaleBhtController.substituteStocks = value;  },
      error: (error: unknown) => { console.error('pharmacySaleBhtController.substituteStocks', error); },
    });
  }

  protected navigateToAdmissionProfilePage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/ward/ward_pharmacy_bht_issue.xhtml)
    this.admissionControllerApi.navigateToAdmissionProfilePage().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAdmissionProfilePage', error);
        this.submitting.set(false);
      },
    });
  }

  protected settlePharmacyBhtIssueAccept(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacySaleBhtController.settlePharmacyBhtIssueAccept
    // business logic not yet extracted for settlePharmacyBhtIssueAccept — see eir::uir's module docs
    console.warn("settlePharmacyBhtIssueAccept: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addBillItemNew(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacySaleBhtController.addBillItemNew
    // business logic not yet extracted for addBillItemNew — see eir::uir's module docs
    console.warn("addBillItemNew: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected makeNullWithFill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacySaleBhtController.makeNullWithFill
    // business logic not yet extracted for makeNullWithFill — see eir::uir's module docs
    console.warn("makeNullWithFill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_substituteDialog(): void {
    (document.getElementById('dlg_substituteDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_substituteDialog(): void {
    (document.getElementById('dlg_substituteDialog') as HTMLDialogElement | null)?.close();
  }
}
