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
import { BhtSummeryControllerApi } from '../api/bht-summery-controller.api';
import { InwardSearchApi } from '../api/inward-search.api';

@Component({
  selector: 'app-inward-reprint-bill-final',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="showOrginalBill" type="checkbox" formControlName="showOrginalBill" />
      <label for="showOrginalBill">Show Original Bill</label>
      <!-- TODO(widget-attributes): attributes bound to showOrginalBill not reproduced: class, label -->
      <!-- TODO(widget): call bound to bhtSummeryController.createNewVersionFromBill not emitted: endpoint_not_available -->
      <button type="button" (click)="navigateToInpatientProfile()" [disabled]="submitting()">Inpatient Dashboard</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
      <dialog id="dlg_chargesList">
        <header>Inward Charges List</header>
        <button type="button" (click)="hide_chargesList()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <label>Bill No</label>
      <label class="mx-2">:</label>
      <span>{{ displayValues.deptId }}</span>
      <label>Total</label>
      <label class="mx-2">:</label>
      <span>{{ displayValues.grantTotal }}</span>
      <label>Discount</label>
      <label class="mx-2">:</label>
      <span>{{ displayValues.discount }}</span>
      <label>Net Total</label>
      <label class="mx-2">:</label>
      <span>{{ displayValues.netTotal }}</span>
      <label>Paid Amount</label>
      <label class="mx-2">:</label>
      <label>Due </label>
      <label class="mx-2">:</label>
      <label class="mt-2">Credit Limit</label>
      <button type="button" (click)="edit()" [disabled]="submitting()">edit</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <label class="mx-2 mt-2">:</label>
      <!-- TODO(widget): p:inputText bound to creditLimit not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <!-- TODO(widget): p:dataTable bound to inwardSearch.sentEmailsForBill not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="withProfessionalFee" type="checkbox" formControlName="withProfessionalFee" />
      <label for="withProfessionalFee">With Professional Fee</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="withProfessionalFee" type="checkbox" formControlName="withProfessionalFee" />
      <label for="withProfessionalFee">With Professional Fee</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="withProfessionalFee" type="checkbox" formControlName="withProfessionalFee" />
      <label for="withProfessionalFee">With Professional Fee</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="withProfessionalFee" type="checkbox" formControlName="withProfessionalFee" />
      <label for="withProfessionalFee">With Professional Fee</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="withProfessionalFee" type="checkbox" formControlName="withProfessionalFee" />
      <label for="withProfessionalFee">With Professional Fee</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="withProfessionalFee" type="checkbox" formControlName="withProfessionalFee" />
      <label for="withProfessionalFee">With Professional Fee</label>
      <!-- TODO(widget): call bound to inwardRawTextFinalBillController.streamFinalBill not emitted: endpoint_not_available -->
      <dialog id="dlg_custom2ConfigDialog">
        <header>Custom Bills Printer Configuration</header>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="showCustomBill2Format" type="checkbox" formControlName="showCustomBill2Format" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="showCustomBill3Format" type="checkbox" formControlName="showCustomBill3Format" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="showCustomBill4Format" type="checkbox" formControlName="showCustomBill4Format" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="showBundledCustom1Format" type="checkbox" formControlName="showBundledCustom1Format" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="custom2ShowAddress" type="checkbox" formControlName="custom2ShowAddress" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="custom2ShowNic" type="checkbox" formControlName="custom2ShowNic" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="custom2ShowPhone" type="checkbox" formControlName="custom2ShowPhone" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="custom2ShowGuardian" type="checkbox" formControlName="custom2ShowGuardian" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="custom2ShowCorporateSponsor" type="checkbox" formControlName="custom2ShowCorporateSponsor" />
        <button type="button" (click)="saveCustom2Config()" [disabled]="submitting()">Apply &amp; Close</button>
        <button type="button" (click)="hide_custom2ConfigDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(widget): call bound to inwardRawTextFinalBillController.streamFinalBill not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:media bound to finalBillPdfSnapshotStream not emitted: widget_not_proven -->
      <!-- TODO(widget): f:param bound to id not emitted: widget_not_proven -->
      <!-- TODO(widget): call bound to inwardRawTextFinalBillController.streamFinalBill not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryFinalizedController.pharmacyItems not emitted: table_attributes_unsupported (column:headerText, sortBy) -->
      <!-- TODO(p:ajax event= process=&#64;this update=&#64;all) bound to showOrginalBill: ajax_update_search_expression:&#64;all -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;chargesList&#39;).show();) bound to offset:14773: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=&#64;this update=finalOriginalBillPriview) bound to withProfessionalFee: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=&#64;this update=finalDuplicateBillPriview) bound to withProfessionalFee: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=&#64;this update=originalHospitalBillPriview) bound to withProfessionalFee: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=&#64;this update=duplicateHospitalBillPriview) bound to withProfessionalFee: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=&#64;this update=OriginalFinalBillSummaryPriview) bound to withProfessionalFee: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=&#64;this update=duplicateFinalBillSummaryPriview) bound to withProfessionalFee: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=ui-button-secondary mx-1 event=action onclick=PF(&#39;custom2ConfigDialog&#39;).show();) bound to offset:49747: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-info event=action onclick=printCustom4Bill(&#39;#&#123;p:resolveFirstComponentWithId(&#39;originalCustom4BillPriview&#39;,view).clientId&#125;&#39;, &#39;#&#123;resource[&#39;js:paged.polyfill.js&#39;]&#125;&#39;); return false;) bound to offset:58977: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-info event=action onclick=printCustom4Bill(&#39;#&#123;p:resolveFirstComponentWithId(&#39;originalCustom4BillPriview&#39;,view).clientId&#125;&#39;, &#39;#&#123;resource[&#39;js:paged.polyfill.js&#39;]&#125;&#39;); return false;) bound to offset:58977: ajax_script_not_carried:onclick -->
      <!-- TODO(p:commandButton class=ui-button-info event=action onclick=printCustom4Bill(&#39;#&#123;p:resolveFirstComponentWithId(&#39;duplicateCustom4BillPriview&#39;,view).clientId&#125;&#39;, &#39;#&#123;resource[&#39;js:paged.polyfill.js&#39;]&#125;&#39;); return false;) bound to offset:61694: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-info event=action onclick=printCustom4Bill(&#39;#&#123;p:resolveFirstComponentWithId(&#39;duplicateCustom4BillPriview&#39;,view).clientId&#125;&#39;, &#39;#&#123;resource[&#39;js:paged.polyfill.js&#39;]&#125;&#39;); return false;) bound to offset:61694: ajax_script_not_carried:onclick -->
      <!-- TODO(p:ajax event=open listener=#&#123;bhtSummeryController.loadCustom2Config&#125; update=custom2ConfigForm) bound to offset:67403: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;custom2ConfigDialog&#39;).hide(); return false;) bound to offset:73229: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;custom2ConfigDialog&#39;).hide(); return false;) bound to offset:73229: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class InwardReprintBillFinalComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { deptId: string; grantTotal: number; discount: number; netTotal: number } = { deptId: '', grantTotal: 0, discount: 0, netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    showOrginalBill: [false],
    withProfessionalFee: [false],
    showCustomBill2Format: [false],
    showCustomBill3Format: [false],
    showCustomBill4Format: [false],
    showBundledCustom1Format: [false],
    custom2ShowAddress: [false],
    custom2ShowNic: [false],
    custom2ShowPhone: [false],
    custom2ShowGuardian: [false],
    custom2ShowCorporateSponsor: [false],
  });


  protected bhtSummeryController: { showCustomBill2Format: boolean | null; showCustomBill3Format: boolean | null; showCustomBill4Format: boolean | null; showBundledCustom1Format: boolean | null; custom2ShowAddress: boolean | null; custom2ShowNic: boolean | null; custom2ShowPhone: boolean | null; custom2ShowGuardian: boolean | null; custom2ShowCorporateSponsor: boolean | null } = { showCustomBill2Format: null, showCustomBill3Format: null, showCustomBill4Format: null, showBundledCustom1Format: null, custom2ShowAddress: null, custom2ShowNic: null, custom2ShowPhone: null, custom2ShowGuardian: null, custom2ShowCorporateSponsor: null };

  protected inwardSearch: { showOrginalBill: boolean | null; withProfessionalFee: boolean | null } = { showOrginalBill: null, withProfessionalFee: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly bhtSummeryControllerApi: BhtSummeryControllerApi,
    private readonly inwardSearchApi: InwardSearchApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_reprint_bill_final.xhtml@3461)
  // TODO(nav): outcome "inward_cancel_bill_final?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/inward/inward_reprint_bill_final.xhtml@3764)
  // TODO(nav): outcome "inward_bill_final?faces-redirect=true" -> /inward-bill-final; action method createNewVersionFromBill(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/inward_reprint_bill_final.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-reprint-bill-final-xhtml');
    this.inwardSearchApi.getShowOrginalBill().subscribe({
      next: (value) => { this.inwardSearch.showOrginalBill = value; /* TODO(read): scalar_control_not_proven: inwardSearch.showOrginalBill */ },
      error: (error: unknown) => { console.error('inwardSearch.showOrginalBill', error); },
    });
    this.inwardSearchApi.getWithProfessionalFee().subscribe({
      next: (value) => { this.inwardSearch.withProfessionalFee = value; /* TODO(read): scalar_control_not_proven: inwardSearch.withProfessionalFee */ },
      error: (error: unknown) => { console.error('inwardSearch.withProfessionalFee', error); },
    });
    this.bhtSummeryControllerApi.getShowCustomBill2Format().subscribe({
      next: (value) => { this.bhtSummeryController.showCustomBill2Format = value; /* TODO(read): scalar_control_not_proven: bhtSummeryController.showCustomBill2Format */ },
      error: (error: unknown) => { console.error('bhtSummeryController.showCustomBill2Format', error); },
    });
    this.bhtSummeryControllerApi.getShowCustomBill3Format().subscribe({
      next: (value) => { this.bhtSummeryController.showCustomBill3Format = value; /* TODO(read): scalar_control_not_proven: bhtSummeryController.showCustomBill3Format */ },
      error: (error: unknown) => { console.error('bhtSummeryController.showCustomBill3Format', error); },
    });
    this.bhtSummeryControllerApi.getShowCustomBill4Format().subscribe({
      next: (value) => { this.bhtSummeryController.showCustomBill4Format = value; /* TODO(read): scalar_control_not_proven: bhtSummeryController.showCustomBill4Format */ },
      error: (error: unknown) => { console.error('bhtSummeryController.showCustomBill4Format', error); },
    });
    this.bhtSummeryControllerApi.getShowBundledCustom1Format().subscribe({
      next: (value) => { this.bhtSummeryController.showBundledCustom1Format = value; /* TODO(read): scalar_control_not_proven: bhtSummeryController.showBundledCustom1Format */ },
      error: (error: unknown) => { console.error('bhtSummeryController.showBundledCustom1Format', error); },
    });
    this.bhtSummeryControllerApi.getCustom2ShowAddress().subscribe({
      next: (value) => { this.bhtSummeryController.custom2ShowAddress = value; /* TODO(read): scalar_control_not_proven: bhtSummeryController.custom2ShowAddress */ },
      error: (error: unknown) => { console.error('bhtSummeryController.custom2ShowAddress', error); },
    });
    this.bhtSummeryControllerApi.getCustom2ShowNic().subscribe({
      next: (value) => { this.bhtSummeryController.custom2ShowNic = value; /* TODO(read): scalar_control_not_proven: bhtSummeryController.custom2ShowNic */ },
      error: (error: unknown) => { console.error('bhtSummeryController.custom2ShowNic', error); },
    });
    this.bhtSummeryControllerApi.getCustom2ShowPhone().subscribe({
      next: (value) => { this.bhtSummeryController.custom2ShowPhone = value; /* TODO(read): scalar_control_not_proven: bhtSummeryController.custom2ShowPhone */ },
      error: (error: unknown) => { console.error('bhtSummeryController.custom2ShowPhone', error); },
    });
    this.bhtSummeryControllerApi.getCustom2ShowGuardian().subscribe({
      next: (value) => { this.bhtSummeryController.custom2ShowGuardian = value; /* TODO(read): scalar_control_not_proven: bhtSummeryController.custom2ShowGuardian */ },
      error: (error: unknown) => { console.error('bhtSummeryController.custom2ShowGuardian', error); },
    });
    this.bhtSummeryControllerApi.getCustom2ShowCorporateSponsor().subscribe({
      next: (value) => { this.bhtSummeryController.custom2ShowCorporateSponsor = value; /* TODO(read): scalar_control_not_proven: bhtSummeryController.custom2ShowCorporateSponsor */ },
      error: (error: unknown) => { console.error('bhtSummeryController.custom2ShowCorporateSponsor', error); },
    });
  }

  protected navigateToInpatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_reprint_bill_final.xhtml)
    this.bhtSummeryControllerApi.navigateToInpatientProfile().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInpatientProfile', error);
        this.submitting.set(false);
      },
    });
  }

  protected edit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: inwardSearch.edit
    // business logic not yet extracted for edit — see eir::uir's module docs
    console.warn("edit: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveCustom2Config(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: bhtSummeryController.saveCustom2Config
    // business logic not yet extracted for saveCustom2Config — see eir::uir's module docs
    console.warn("saveCustom2Config: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_chargesList(): void {
    (document.getElementById('dlg_chargesList') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_chargesList(): void {
    (document.getElementById('dlg_chargesList') as HTMLDialogElement | null)?.close();
  }

  protected show_custom2ConfigDialog(): void {
    (document.getElementById('dlg_custom2ConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_custom2ConfigDialog(): void {
    (document.getElementById('dlg_custom2ConfigDialog') as HTMLDialogElement | null)?.close();
  }
}
