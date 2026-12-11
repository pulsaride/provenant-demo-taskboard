import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { AdmissionControllerApi } from '../api/admission-controller.api';
import { InpatientDirectIssueNativeSqlControllerApi } from '../api/inpatient-direct-issue-native-sql-controller.api';
import { NursingWorkBenchControllerApi } from '../api/nursing-work-bench-controller.api';
import { PatientControllerApi } from '../api/patient-controller.api';
import { InpatientDirectIssueNativeSqlControllerItemDataForSubstitutionView, InpatientDirectIssueNativeSqlControllerPreBillView, InpatientDirectIssueNativeSqlControllerSubstituteStocksView } from '../api/models';

@Component({
  selector: 'app-pharmacy-bill-issue-bht',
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
      <div class="ui-growl ui-widget" id="panelErrorMsg">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-growl' + '-detail'">{{ message.detail }}</span>}</div>
            </div>
          </div>
        }
      </div>
      <button type="button" (click)="navigateToBackNursingWorkBench()" [disabled]="submitting()">Nursing WorkBench</button>
      <!-- TODO(widget): admcc:admission_search bound to patientEncounter not emitted: widget_not_proven -->
      <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
      <button type="button" (click)="navigateToBackNursingWorkBench()" [disabled]="submitting()">Nursing WorkBench</button>
      <!-- TODO(widget): p:command bound to settleInpatientDirectIssue not emitted: command_script_not_carried:onclick -->
      <button type="button" (click)="resetAll()" [disabled]="submitting()">New Bill</button>
      <label class="form-label">Medicine</label>
      <!-- TODO(widget): p:autoComplete bound to selectedStockDto not emitted: entity_converter_not_proven:source_shape (accesskey, converter, maxResults, queryDelay) -->
      <label class="form-label text-end">Quantity</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="qty" type="text" formControlName="qty" class="w-100 form-control text-end" />
      <!-- TODO(widget-attributes): attributes bound to qty not reproduced: accesskey, autocomplete, onfocus -->
      <label class="form-label">&#160;&#160;</label>
      <button type="button" (click)="addBillItem()" [disabled]="submitting()">Add</button>
      <!-- TODO(widget): p:dataTable bound to inpatientDirectIssueNativeSqlController.billItemDataList not emitted: table_attributes_unsupported (column:class, column:rendered) -->
      <dialog id="dlg_substituteDialog">
        <header>Alternatives</header>
        <span>{{ inpatientDirectIssueNativeSqlController.itemDataForSubstitution?.itemName }}</span>
        <table>
          <thead>
            <tr>
              <th>Item</th>
              <th>Code</th>
              <th>Rate</th>
              <th>Stock</th>
              <th>Expiry</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            @for (sStock of pageOf(inpatientDirectIssueNativeSqlController.substituteStocks, tablePage1(), tableSize1()); track $index) {
              <tr>
                <td>
                    {{ sStock.itemName }}
                </td>
                <td>
                    {{ sStock.code }}
                </td>
                <td>
                    <!-- TODO(ui_text): cell_value_type_not_proven:Double -->
                </td>
                <td>
                    <!-- TODO(ui_text): cell_value_type_not_proven:Double -->
                </td>
                <td>
                    <!-- TODO(ui_text): cell_value_type_not_proven:Date -->
                </td>
                <td>
      <!-- TODO(widget): p:command bound to replaceSelectedSubstitute not emitted: row_command_not_carried:property_action_listener -->
                </td>
              </tr>
            }
            @if ((inpatientDirectIssueNativeSqlController.substituteStocks ?? []).length === 0) {
              <tr>
                <td colspan="6">No other brand of this medicine is in stock</td>
              </tr>
            }
          </tbody>
        </table>
        <nav class="paginator">
          <button type="button" aria-label="first" (click)="goToPage(tablePage1, 0, pageCount(inpatientDirectIssueNativeSqlController.substituteStocks, tableSize1()))"></button>
          <button type="button" aria-label="previous" (click)="goToPage(tablePage1, tablePage1() - 1, pageCount(inpatientDirectIssueNativeSqlController.substituteStocks, tableSize1()))"></button>
          @for (n of pageNumbers(inpatientDirectIssueNativeSqlController.substituteStocks, tableSize1()); track n) {
            <span class="ui-paginator-page" role="button" tabindex="0" (click)="tablePage1.set(n - 1)" (keydown.enter)="tablePage1.set(n - 1)">{{ n }}</span>
          }
          <button type="button" aria-label="next" (click)="goToPage(tablePage1, tablePage1() + 1, pageCount(inpatientDirectIssueNativeSqlController.substituteStocks, tableSize1()))"></button>
          <button type="button" aria-label="last" (click)="goToPage(tablePage1, pageCount(inpatientDirectIssueNativeSqlController.substituteStocks, tableSize1()) - 1, pageCount(inpatientDirectIssueNativeSqlController.substituteStocks, tableSize1()))"></button>
        </nav>
        <button type="button" (click)="hide_substituteDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:appendTo -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:fitViewport -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:position -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <span>{{ inpatientDirectIssueNativeSqlController.preBill?.total }}</span>
      <span>{{ displayValues.marginTotal }}</span>
      <span>{{ inpatientDirectIssueNativeSqlController.preBill?.discount }}</span>
      <span>{{ inpatientDirectIssueNativeSqlController.preBill?.netTotal }}</span>
      <button type="button" (click)="resetAll()" [disabled]="submitting()">New Bill</button>
      <button type="button" (click)="navigateToSearchPatients()" [disabled]="submitting()">Patient Lookup</button>
      <button type="button" (click)="navigateToOpdPatientProfile()" [disabled]="submitting()">Patient Profile</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to patient not emitted: widget_not_proven -->
      <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
      <button type="button" (click)="navigateToBackNursingWorkBench()" [disabled]="submitting()">Nursing WorkBench</button>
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
      <button type="button" routerLink="/pharmacy-bill-issue-bht">pharmacy-bill-issue-bht</button>
      <!-- TODO(p:commandButton event=action onclick=if(!confirm(&#39;Are you sure you want to settle this pharmacy bill issue?&#39;))&#123;return false;&#125; var o=document.getElementById(&#39;settlingOverlay&#39;); o.style.display=&#39;flex&#39;; o.style.pointerEvents=&#39;all&#39;; oncomplete=document.getElementById(&#39;settlingOverlay&#39;).style.display=&#39;none&#39;; ondblclick=return false; update=gpPatientPanel panelErrorMsg) bound to inpatientDirectIssueNativeSqlController.settleInpatientDirectIssue: ajax_attribute_unsupported:ondblclick -->
      <!-- TODO(p:commandButton event=action onclick=if(!confirm(&#39;Are you sure you want to settle this pharmacy bill issue?&#39;))&#123;return false;&#125; var o=document.getElementById(&#39;settlingOverlay&#39;); o.style.display=&#39;flex&#39;; o.style.pointerEvents=&#39;all&#39;; oncomplete=document.getElementById(&#39;settlingOverlay&#39;).style.display=&#39;none&#39;; ondblclick=return false; update=gpPatientPanel panelErrorMsg) bound to inpatientDirectIssueNativeSqlController.settleInpatientDirectIssue: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;inpatientDirectIssueNativeSqlController.handleStockSelect&#125; process=acStockNative update=focusQty txtRate txtValue panelErrorMsg) bound to inpatientDirectIssueNativeSqlController.selectedStockDto: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup process=acStockNative txtQty update=txtRate txtValue) bound to qty: ajax_process_target_unresolved:acStockNative -->
      <!-- TODO(p:ajax event=blur process=acStockNative txtQty update=txtRate txtValue) bound to qty: ajax_process_target_unresolved:acStockNative -->
      <!-- TODO(p:commandButton accesskey=a class=ui-button-success w-100 event=action oncomplete=pharmacyNativeRefocusItem(); process=&#64;this txtQty acStockNative update=:bill:pBillItems :bill:pBillDetails acStock txtQty txtRate txtValue panelErrorMsg) bound to inpatientDirectIssueNativeSqlController.addBillItem: ajax_attribute_unsupported:accesskey -->
      <!-- TODO(p:commandButton accesskey=a class=ui-button-success w-100 event=action oncomplete=pharmacyNativeRefocusItem(); process=&#64;this txtQty acStockNative update=:bill:pBillItems :bill:pBillDetails acStock txtQty txtRate txtValue panelErrorMsg) bound to inpatientDirectIssueNativeSqlController.addBillItem: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;substituteDialog&#39;).show(); process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;substituteDlg&#39;,view).clientId&#125;) bound to inpatientDirectIssueNativeSqlController.prepareSubstitute: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;substituteDlg&#39; -->
      <!-- TODO(p:ajax event=change listener=#&#123;inpatientDirectIssueNativeSqlController.onEdit(bid)&#125; update=:bill:pBillItems :bill:pBillDetails panelErrorMsg) bound to qty: ajax_listener_unresolved -->
      <!-- TODO(p:commandButton class=ui-button-danger mx-1 event=action update=:bill:pBillItems :bill:pBillDetails panelErrorMsg) bound to inpatientDirectIssueNativeSqlController.removeBillItemData: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;idiBillPaperConfigDialog&#39;).show();) bound to offset:40397: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=open listener=#&#123;pharmacyConfigController.loadCurrentConfig&#125; update=idiBillPaperConfigForm) bound to offset:48604: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;idiBillPaperConfigDialog&#39;).hide(); return false;) bound to offset:50296: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;idiBillPaperConfigDialog&#39;).hide(); return false;) bound to offset:50296: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class PharmacyBillIssueBhtComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { marginTotal: number } = { marginTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    qty: [0],
    inwardDirectIssueBillA4: [false],
    inwardDirectIssueBillFiveFive: [false],
    inwardDirectIssueBillPos: [false],
  });


  protected inpatientDirectIssueNativeSqlController: { qty: number | null; preBill: InpatientDirectIssueNativeSqlControllerPreBillView | null; marginTotal: number | null; itemDataForSubstitution: InpatientDirectIssueNativeSqlControllerItemDataForSubstitutionView | null; substituteStocks: InpatientDirectIssueNativeSqlControllerSubstituteStocksView[] } = { qty: null, preBill: null, marginTotal: null, itemDataForSubstitution: null, substituteStocks: [] };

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
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly admissionControllerApi: AdmissionControllerApi,
    private readonly inpatientDirectIssueNativeSqlControllerApi: InpatientDirectIssueNativeSqlControllerApi,
    private readonly nursingWorkBenchControllerApi: NursingWorkBenchControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-pharmacy-bill-issue-bht-xhtml');
    this.inpatientDirectIssueNativeSqlControllerApi.getQty().subscribe({
      next: (value) => { this.inpatientDirectIssueNativeSqlController.qty = value; /* TODO(read): scalar_control_not_proven: inpatientDirectIssueNativeSqlController.qty */ },
      error: (error: unknown) => { console.error('inpatientDirectIssueNativeSqlController.qty', error); },
    });
    this.inpatientDirectIssueNativeSqlControllerApi.getPreBill().subscribe({
      next: (value) => { this.inpatientDirectIssueNativeSqlController.preBill = value;  },
      error: (error: unknown) => { console.error('inpatientDirectIssueNativeSqlController.preBill', error); },
    });
    this.inpatientDirectIssueNativeSqlControllerApi.getMarginTotal().subscribe({
      next: (value) => { this.inpatientDirectIssueNativeSqlController.marginTotal = value;  },
      error: (error: unknown) => { console.error('inpatientDirectIssueNativeSqlController.marginTotal', error); },
    });
    this.inpatientDirectIssueNativeSqlControllerApi.getItemDataForSubstitution().subscribe({
      next: (value) => { this.inpatientDirectIssueNativeSqlController.itemDataForSubstitution = value;  },
      error: (error: unknown) => { console.error('inpatientDirectIssueNativeSqlController.itemDataForSubstitution', error); },
    });
    this.inpatientDirectIssueNativeSqlControllerApi.getSubstituteStocks().subscribe({
      next: (value) => { this.inpatientDirectIssueNativeSqlController.substituteStocks = value;  },
      error: (error: unknown) => { console.error('inpatientDirectIssueNativeSqlController.substituteStocks', error); },
    });
  }

  protected navigateToBackNursingWorkBench(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.nursingWorkBenchControllerApi.navigateToBackNursingWorkBench().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/webapp-nurse-index');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToBackNursingWorkBench', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAdmissionProfilePage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/pharmacy_bill_issue_bht.xhtml)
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

  protected resetAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inpatientDirectIssueNativeSqlControllerApi.resetAll().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('resetAll', error);
        this.submitting.set(false);
      },
    });
  }

  protected addBillItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: inpatientDirectIssueNativeSqlController.addBillItem
    // business logic not yet extracted for addBillItem — see eir::uir's module docs
    console.warn("addBillItem: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToSearchPatients(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientControllerApi.navigateToSearchPatients().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/opd-patient-search');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToSearchPatients', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToOpdPatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/pharmacy_bill_issue_bht.xhtml)
    this.patientControllerApi.navigateToOpdPatientProfile().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToOpdPatientProfile', error);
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

  protected show_substituteDialog(): void {
    (document.getElementById('dlg_substituteDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_substituteDialog(): void {
    (document.getElementById('dlg_substituteDialog') as HTMLDialogElement | null)?.close();
  }

  protected show_idiBillPaperConfigDialog(): void {
    (document.getElementById('dlg_idiBillPaperConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_idiBillPaperConfigDialog(): void {
    (document.getElementById('dlg_idiBillPaperConfigDialog') as HTMLDialogElement | null)?.close();
  }
}
