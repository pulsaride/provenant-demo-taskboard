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
import { EnumControllerApi } from '../api/enum-controller.api';
import { InwardIntrimBillSearchControllerApi } from '../api/inward-intrim-bill-search-controller.api';
import { AdmissionStatus, InwardIntrimBillSearchControllerResultsView } from '../api/models';

@Component({
  selector: 'app-inward-search-intrim',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="search()" data-legacy-body>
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
        <div class="ui-panel" style="height: 100vh">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Search Interim Bills</span></div>
          <div class="ui-panel-content">
            <div class="d-flex gap-3">
              <div class="col-2">
                <label>From Date</label>
                <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, maxdate, showButtonBar, showTime, timeInput) -->
                <label>To Date</label>
                <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, maxdate, showButtonBar, showTime, timeInput) -->
                <button type="submit" [disabled]="submitting()">Search </button>
                <hr>
                <label>Bill No</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="billNo" type="text" formControlName="billNo" class="w-100" />
                <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
                <label>BHT No</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="bhtNo" type="text" formControlName="bhtNo" class="w-100" />
                <!-- TODO(widget-attributes): attributes bound to bhtNo not reproduced: autocomplete -->
                <label>Patient Name</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="patientName" type="text" formControlName="patientName" class="w-100" />
                <!-- TODO(widget-attributes): attributes bound to patientName not reproduced: autocomplete -->
                <label>MRN / PHN No</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="mrnOrPhn" type="text" formControlName="mrnOrPhn" class="w-100" />
                <!-- TODO(widget-attributes): attributes bound to mrnOrPhn not reproduced: autocomplete -->
                <label>Patient Phone</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="patientPhone" type="text" formControlName="patientPhone" class="w-100" />
                <!-- TODO(widget-attributes): attributes bound to patientPhone not reproduced: autocomplete -->
                <label>Patient NIC / Passport</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="patientIdentityNumber" type="text" formControlName="patientIdentityNumber" class="w-100" />
                <!-- TODO(widget-attributes): attributes bound to patientIdentityNumber not reproduced: autocomplete -->
                <label>Referring Doctor</label>
                <!-- TODO(widget): p:autoComplete bound to referringDoctor not emitted: entity_converter_not_proven:source_shape -->
                <!-- TODO(ui_text): output_label_text_not_carried -->
                <!-- TODO(ui_text): output_label_text_not_carried -->
                <label>Occupation</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="occupation" type="text" formControlName="occupation" class="w-100" />
                <!-- TODO(widget-attributes): attributes bound to occupation not reproduced: autocomplete -->
                <label>Insurance Company</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <select id="creditCompany" formControlName="creditCompany">
                  <option [ngValue]="null">All</option>
                  @for (item of creditCompaniesOptions(); track $index) {
                    <option [ngValue]="item.value">{{ item.label }}</option>
                  }
                </select>
                <!-- TODO(widget-attributes): attributes bound to creditCompany not reproduced: autoWidth, class, filter -->
                <label>Status</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <select id="admissionStatus" formControlName="admissionStatus">
                  <option [ngValue]="null">Any Status</option>
                  @for (item of admissionStatusesOptions(); track $index) {
                    <option [ngValue]="item.value">{{ item.label }}</option>
                  }
                </select>
                <!-- TODO(widget-attributes): attributes bound to admissionStatus not reproduced: class -->
                <label>Admission Type</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <select id="admissionType" formControlName="admissionType">
                  <option [ngValue]="null">All</option>
                  <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
                </select>
                <!-- TODO(widget-attributes): attributes bound to admissionType not reproduced: class -->
                <label>Institution</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <select id="institution" formControlName="institution">
                  <option [ngValue]="null">All</option>
                  @for (item of companiesOptions(); track $index) {
                    <option [ngValue]="item.value">{{ item.label }}</option>
                  }
                </select>
                <!-- TODO(widget-attributes): attributes bound to institution not reproduced: autoWidth, class, filter -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <label>Site</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <select id="site" formControlName="site">
                  <option [ngValue]="null">All</option>
                  @for (item of sitesOptions(); track $index) {
                    <option [ngValue]="item.value">{{ item.label }}</option>
                  }
                </select>
                <!-- TODO(widget-attributes): attributes bound to site not reproduced: autoWidth, class, filter -->
                <label>Department</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <select id="department" formControlName="department">
                  <option [ngValue]="null">All</option>
                  <!-- TODO(options): not emitted: item_attributes_unsupported -->
                </select>
                <!-- TODO(widget-attributes): attributes bound to department not reproduced: autoWidth, class, filter -->
              </div>
              <div class="col-10 ">
                <table>
                  <thead>
                    <tr>
                      <th>Bill No</th>
                      <th>BHT No</th>
                      <th>Billed At</th>
                      <th>Billed By</th>
                      <th>Client</th>
                      <th>Payment Method</th>
                      <th>Value</th>
                      <th>Comments</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (bb of pageOf(inwardIntrimBillSearchController.results, tablePage1(), tableSize1()); track $index) {
                      <tr>
                        <td>
      <!-- TODO(widget): element bound to inwardIntrimBillSearchController.results not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to inwardIntrimBillSearchController.results not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to inwardIntrimBillSearchController.results not emitted: not_modelled_in_repeat -->
                            <br>
                            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): element bound to inwardIntrimBillSearchController.results not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to inwardIntrimBillSearchController.results not emitted: not_modelled_in_repeat -->
                            <br>
                            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): element bound to inwardIntrimBillSearchController.results not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to inwardIntrimBillSearchController.results not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to inwardIntrimBillSearchController.results not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to inwardIntrimBillSearchController.results not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
                            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): element bound to inwardIntrimBillSearchController.results not emitted: not_modelled_in_repeat -->
                            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): element bound to inwardIntrimBillSearchController.results not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): p:command bound to viewInterimBill not emitted: row_command_not_carried:property_action_listener -->
                            <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener -->
      <!-- TODO(widget): f:setPropertyActionListener bound to id not emitted: widget_not_proven -->
                        </td>
                      </tr>
                    }
                  </tbody>
                </table>
                <nav class="paginator">
                  <span class="report">- of {{ (inwardIntrimBillSearchController.results ?? []).length }} records</span>
                  <button type="button" aria-label="first" (click)="goToPage(tablePage1, 0, pageCount(inwardIntrimBillSearchController.results, tableSize1()))"></button>
                  <button type="button" aria-label="previous" (click)="goToPage(tablePage1, tablePage1() - 1, pageCount(inwardIntrimBillSearchController.results, tableSize1()))"></button>
                  @for (n of pageNumbers(inwardIntrimBillSearchController.results, tableSize1()); track n) {
                    <span class="ui-paginator-page" role="button" tabindex="0" (click)="tablePage1.set(n - 1)" (keydown.enter)="tablePage1.set(n - 1)">{{ n }}</span>
                  }
                  <button type="button" aria-label="next" (click)="goToPage(tablePage1, tablePage1() + 1, pageCount(inwardIntrimBillSearchController.results, tableSize1()))"></button>
                  <button type="button" aria-label="last" (click)="goToPage(tablePage1, pageCount(inwardIntrimBillSearchController.results, tableSize1()) - 1, pageCount(inwardIntrimBillSearchController.results, tableSize1()))"></button>
                </nav>
              </div>
            </div>
          </div>
        </div>
      }
      <!-- TODO(p:ajax event= process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;cmbDepartment&#39;,view).clientId&#125;) bound to institution: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;cmbDepartment&#39; -->
      <!-- TODO(p:ajax event= process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;cmbDepartment&#39;,view).clientId&#125;) bound to site: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;cmbDepartment&#39; -->
    </form>
  `,
})
export class InwardSearchIntrimComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly creditCompaniesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly admissionStatusesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    billNo: [''],
    bhtNo: [''],
    patientName: [''],
    mrnOrPhn: [''],
    patientPhone: [''],
    patientIdentityNumber: [''],
    occupation: [''],
    creditCompany: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    admissionStatus: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    admissionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected enumController: { admissionStatuses: Record<string, string>[] } = { admissionStatuses: [] };

  protected inwardIntrimBillSearchController: { fromDate: string | null; toDate: string | null; billNo: string | null; bhtNo: string | null; patientName: string | null; mrnOrPhn: string | null; patientPhone: string | null; patientIdentityNumber: string | null; occupation: string | null; admissionStatus: AdmissionStatus | null; results: InwardIntrimBillSearchControllerResultsView[] } = { fromDate: null, toDate: null, billNo: null, bhtNo: null, patientName: null, mrnOrPhn: null, patientPhone: null, patientIdentityNumber: null, occupation: null, admissionStatus: null, results: [] };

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
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly inwardIntrimBillSearchControllerApi: InwardIntrimBillSearchControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-search-intrim-xhtml');
    this.inwardIntrimBillSearchControllerApi.getFromDate().subscribe({
      next: (value) => { this.inwardIntrimBillSearchController.fromDate = value; /* TODO(read): scalar_control_not_proven: inwardIntrimBillSearchController.fromDate */ },
      error: (error: unknown) => { console.error('inwardIntrimBillSearchController.fromDate', error); },
    });
    this.inwardIntrimBillSearchControllerApi.getToDate().subscribe({
      next: (value) => { this.inwardIntrimBillSearchController.toDate = value; /* TODO(read): scalar_control_not_proven: inwardIntrimBillSearchController.toDate */ },
      error: (error: unknown) => { console.error('inwardIntrimBillSearchController.toDate', error); },
    });
    this.inwardIntrimBillSearchControllerApi.getBillNo().subscribe({
      next: (value) => { this.inwardIntrimBillSearchController.billNo = value; if (value != null) { this.form.patchValue({ billNo: value }); } },
      error: (error: unknown) => { console.error('inwardIntrimBillSearchController.billNo', error); },
    });
    this.inwardIntrimBillSearchControllerApi.getBhtNo().subscribe({
      next: (value) => { this.inwardIntrimBillSearchController.bhtNo = value; if (value != null) { this.form.patchValue({ bhtNo: value }); } },
      error: (error: unknown) => { console.error('inwardIntrimBillSearchController.bhtNo', error); },
    });
    this.inwardIntrimBillSearchControllerApi.getPatientName().subscribe({
      next: (value) => { this.inwardIntrimBillSearchController.patientName = value; if (value != null) { this.form.patchValue({ patientName: value }); } },
      error: (error: unknown) => { console.error('inwardIntrimBillSearchController.patientName', error); },
    });
    this.inwardIntrimBillSearchControllerApi.getMrnOrPhn().subscribe({
      next: (value) => { this.inwardIntrimBillSearchController.mrnOrPhn = value; if (value != null) { this.form.patchValue({ mrnOrPhn: value }); } },
      error: (error: unknown) => { console.error('inwardIntrimBillSearchController.mrnOrPhn', error); },
    });
    this.inwardIntrimBillSearchControllerApi.getPatientPhone().subscribe({
      next: (value) => { this.inwardIntrimBillSearchController.patientPhone = value; if (value != null) { this.form.patchValue({ patientPhone: value }); } },
      error: (error: unknown) => { console.error('inwardIntrimBillSearchController.patientPhone', error); },
    });
    this.inwardIntrimBillSearchControllerApi.getPatientIdentityNumber().subscribe({
      next: (value) => { this.inwardIntrimBillSearchController.patientIdentityNumber = value; if (value != null) { this.form.patchValue({ patientIdentityNumber: value }); } },
      error: (error: unknown) => { console.error('inwardIntrimBillSearchController.patientIdentityNumber', error); },
    });
    this.inwardIntrimBillSearchControllerApi.getOccupation().subscribe({
      next: (value) => { this.inwardIntrimBillSearchController.occupation = value; if (value != null) { this.form.patchValue({ occupation: value }); } },
      error: (error: unknown) => { console.error('inwardIntrimBillSearchController.occupation', error); },
    });
    this.inwardIntrimBillSearchControllerApi.getAdmissionStatus().subscribe({
      next: (value) => { this.inwardIntrimBillSearchController.admissionStatus = value;  },
      error: (error: unknown) => { console.error('inwardIntrimBillSearchController.admissionStatus', error); },
    });
    this.enumControllerApi.getAdmissionStatuses().subscribe({
      next: (value) => { this.enumController.admissionStatuses = value;  },
      error: (error: unknown) => { console.error('enumController.admissionStatuses', error); },
    });
    this.inwardIntrimBillSearchControllerApi.getResults().subscribe({
      next: (value) => { this.inwardIntrimBillSearchController.results = value;  },
      error: (error: unknown) => { console.error('inwardIntrimBillSearchController.results', error); },
    });
    this.enumControllerApi.getAdmissionStatuses().subscribe({
      next: (value) => { this.admissionStatusesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.admissionStatuses items', error); },
    });
  }

  protected search(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: inwardIntrimBillSearchController.search
    // business logic not yet extracted for search — see eir::uir's module docs
    console.warn("search: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
