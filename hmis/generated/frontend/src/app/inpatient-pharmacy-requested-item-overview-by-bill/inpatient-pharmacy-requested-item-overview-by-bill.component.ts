import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { AdmissionControllerApi } from '../api/admission-controller.api';

@Component({
  selector: 'app-inpatient-pharmacy-requested-item-overview-by-bill',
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520')) {
        <div class="ui-growl ui-widget" id="inpatientDashboardGrowl">
          @for (message of facesMessages.list(); track $index) {
            <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
              <div class="ui-growl-item">
                <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
              </div>
            </div>
          }
        </div>
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <label class="mt-2">Type Patient Name or BHT : </label>
        <!-- TODO(widget): p:autoComplete bound to patientEncounter not emitted: entity_converter_not_proven:source_shape -->
        <button type="button" (click)="fetchIssueBill()" [disabled]="submitting()">Select</button>
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <button type="button" (click)="navigateToSearchAdmissions()" [disabled]="submitting()">Inpatient Dashboard</button>
        <button type="button" (click)="madeNullIssue()" [disabled]="submitting()">New Search</button>
        <label>Requested Bill</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="bill" formControlName="bill" (change)="ajax_bill_change()">
          <option [ngValue]="null">Select</option>
          @for (item of issueBillsOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to bill not reproduced: class -->
        <label class="fw-bold">Requested From :&#160;</label>
      <!-- TODO(widget): output bound to inwardReportControllerBht.bill.department.name not emitted: endpoint_not_available -->
        <label class="fw-bold">Requested User :&#160;</label>
      <!-- TODO(widget): output bound to inwardReportControllerBht.bill.creater.webUserPerson.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to inwardReportControllerBht.requestIssueSummaryBills not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to inwardReportControllerBht.requestIssueRows not emitted: table_attributes_unsupported (columnGroup) -->
      }
      <!-- TODO(p:commandButton class=ui-button-warning m-1 event=action) bound to inwardReportControllerBht.madeNullIssue: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class InpatientPharmacyRequestedItemOverviewByBillComponent {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Bill>); not extracted yet
  protected readonly issueBillsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    bill: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly admissionControllerApi: AdmissionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-reports-inpatient-pharmacy-requested-item-overview-by-bill-xhtml');
  }

  protected fetchIssueBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: inwardReportControllerBht.fetchIssueBill
    // business logic not yet extracted for fetchIssueBill — see eir::uir's module docs
    console.warn("fetchIssueBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToSearchAdmissions(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.admissionControllerApi.navigateToSearchAdmissions().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/inpatient-search');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToSearchAdmissions', error);
        this.submitting.set(false);
      },
    });
  }

  protected madeNullIssue(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: inwardReportControllerBht.madeNullIssue
    // business logic not yet extracted for madeNullIssue — see eir::uir's module docs
    console.warn("madeNullIssue: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /inpatient-pharmacy-requested-item-overview-by-bill; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/pharmacy/reports/inpatient_pharmacy_requested_item_overview_by_bill.xhtml)
    this.submitting.set(false);
  }

  protected ajax_bill_change(): void {
    if (this.form.controls['bill'].invalid) {
      this.form.controls['bill'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for inwardReportControllerBht.processRequestIssueRows
  }
}
