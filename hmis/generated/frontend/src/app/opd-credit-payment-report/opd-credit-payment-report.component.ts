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
import { InwardReportController1Api } from '../api/inward-report-controller1.api';
import { ItemControllerApi } from '../api/item-controller.api';

@Component({
  selector: 'app-opd-credit-payment-report',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="opdCreditPayments()" data-legacy-body>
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
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <div class="d-flex justify-content-between">
                <label class="mt-2">OPD Payment Report</label>
                <div class="d-flex gap-2"><!-- TODO(ui_text): command_text_not_carried --><!-- TODO(ui_text): command_text_not_carried --></div>
              </div>
            </span>
          </div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-md-3">
                <div class="form d-flex flex-column">
                  <!-- TODO(ui_text): panel_group_attribute:id -->
                  <label class="my-1">From</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="fromDate" type="text" formControlName="fromDate" />
                  <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: inputStyleClass, pattern -->
                  <label class="my-1">To</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="toDate" type="text" formControlName="toDate" />
                  <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: inputStyleClass, pattern -->
                  <label>Credit Company</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <select id="institution" formControlName="institution">
                    <option [ngValue]="null">All Credit Companies</option>
                    @for (item of creditCompaniesOptions(); track $index) {
                      <option [ngValue]="item.value">{{ item.label }}</option>
                    }
                  </select>
                  <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class -->
                  <label>Service Name</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="service" type="text" autocomplete="off" [value]="label_service()" (input)="suggest_service($any($event.target).value)" (blur)="blur_service()" />
      <ul role="listbox" [hidden]="suggestions_service().length === 0">@for (suggestion of suggestions_service(); track suggestion['value']) {<li role="option" (mousedown)="pick_service(suggestion)">{{ suggestion['label'] }}</li>}</ul>
                  <!-- TODO(widget-attributes): attributes bound to service not reproduced: autocomplete_columns_not_carried, class -->
                  <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                  Service Category/Sub Category
                  <!-- TODO(widget): p:autoComplete bound to category not emitted: entity_converter_not_proven:source_shape -->
                  <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                  <button type="submit" [disabled]="submitting()">Process </button>
                </div>
              </div>
              <div class="col-md-9">
                <div class="ui-panel">
                  <div class="ui-panel-content">
                    <!-- TODO(ui_text): layout_id_not_carried -->
      <!-- TODO(widget): p:dataTable bound to inwardReportController1.billItems not emitted: endpoint_not_available -->
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class OpdCreditPaymentReportComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly creditCompaniesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    service: [''],
  });


  protected inwardReportController1: { fromDate: string | null; toDate: string | null; billItemNetValue: number | null } = { fromDate: null, toDate: null, billItemNetValue: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly inwardReportController1Api: InwardReportController1Api,
    private readonly itemControllerApi: ItemControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/credit/opd_credit_payment_report.xhtml@1364)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-credit-opd-credit-payment-report-xhtml');
    this.inwardReportController1Api.getFromDate().subscribe({
      next: (value) => { this.inwardReportController1.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('inwardReportController1.fromDate', error); },
    });
    this.inwardReportController1Api.getToDate().subscribe({
      next: (value) => { this.inwardReportController1.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('inwardReportController1.toDate', error); },
    });
    this.inwardReportController1Api.getBillItemNetValue().subscribe({
      next: (value) => { this.inwardReportController1.billItemNetValue = value;  },
      error: (error: unknown) => { console.error('inwardReportController1.billItemNetValue', error); },
    });
  }

  protected opdCreditPayments(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: inwardReportController1.opdCreditPayments
    // business logic not yet extracted for opdCreditPayments — see eir::uir's module docs
    console.warn("opdCreditPayments: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected readonly suggestions_service = signal<readonly Record<string, string>[]>([]);
  protected readonly label_service = signal<string>('');

  protected suggest_service(text: string): void {
    this.label_service.set(text);
    this.form.get('service')?.setValue('');
    if (text.length < 1) {
      this.suggestions_service.set([]);
      return;
    }
    this.itemControllerApi.getCompleteService({ query: text }).subscribe({
      next: (list) => this.suggestions_service.set(list ?? []),
      error: (error: unknown) => console.error('completeService', error),
    });
  }

  protected pick_service(suggestion: Record<string, string>): void {
    this.label_service.set(suggestion['label']);
    this.form.get('service')?.setValue(suggestion['value']);
    this.suggestions_service.set([]);
  }

  protected blur_service(): void {
    this.suggestions_service.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('service')?.value === '') {
      this.label_service.set('');
    }
  }
}
