import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { ConversationContext } from '../api/conversation';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { PharmacyStockTakeControllerApi } from '../api/pharmacy-stock-take-controller.api';

@Component({
  selector: 'app-pharmacy-stock-take',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="generateStockCountBill()" data-legacy-body>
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520') && gates.gate('g1531')) {
        <div class="ui-growl ui-widget" id="growl">
          @for (message of facesMessages.list(); track $index) {
            <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
              <div class="ui-growl-item">
                <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
              </div>
            </div>
          }
        </div>
        <!-- TODO(ui_text): static_text_not_carried:inside_component -->
        <div class="ui-panel mb-3">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Pharmacy Stock Take</span></div>
          <div class="ui-panel-content">
            <div class="mb-4">
              <span class="fw-bold d-block mb-3">Location Selection</span>
              <div class="row g-3">
                <div class="col-md-4">
                  <label for="institution" class="d-block mb-2">Institution</label>
                  <select id="institution" formControlName="institution">
                    <!-- TODO(options): not emitted: item_attributes_unsupported -->
                    @for (item of loggableInstitutionsOptions(); track $index) {
                      <option [ngValue]="item.value">{{ item.label }}</option>
                    }
                  </select>
                  <!-- TODO(widget-attributes): attributes bound to institution not reproduced: filter, filterMatchMode -->
                </div>
                <div class="col-md-4">
                  <label for="site" class="d-block mb-2">Site</label>
                  <select id="site" formControlName="site">
                    <!-- TODO(options): not emitted: item_attributes_unsupported -->
                    @for (item of sitesOptions(); track $index) {
                      <option [ngValue]="item.value">{{ item.label }}</option>
                    }
                  </select>
                  <!-- TODO(widget-attributes): attributes bound to site not reproduced: filter, filterMatchMode -->
                </div>
                <div class="col-md-4">
                  <!-- TODO(ui_text): label_for_not_carried:label_target_not_found -->
                  <label class="d-block mb-2">Department</label>
                  <!-- TODO(ui_text): panel_group_attribute:id -->
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="department" type="text" autocomplete="off" [value]="label_department()" (input)="suggest_department($any($event.target).value)" (blur)="blur_department()" />
      <ul role="listbox" [hidden]="suggestions_department().length === 0">@for (suggestion of suggestions_department(); track suggestion['value']) {<li role="option" (mousedown)="pick_department(suggestion)">{{ suggestion['label'] }}</li>}</ul>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <!-- TODO(ui_text): label_not_extracted -->
                  <select id="department" formControlName="department">
                    <!-- TODO(options): not emitted: item_attributes_unsupported -->
                    <!-- TODO(options): not emitted: item_attributes_unsupported -->
                  </select>
                  <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, filterMatchMode -->
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <!-- TODO(ui_text): label_not_extracted -->
                  <select id="department" formControlName="department">
                    <!-- TODO(options): not emitted: item_attributes_unsupported -->
                    <!-- TODO(options): not emitted: item_attributes_unsupported -->
                  </select>
                  <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, filterMatchMode -->
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <!-- TODO(ui_text): label_not_extracted -->
                  <select id="department" formControlName="department">
                    <!-- TODO(options): not emitted: item_attributes_unsupported -->
                    <!-- TODO(options): not emitted: item_attributes_unsupported -->
                  </select>
                  <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, filterMatchMode -->
                </div>
              </div>
            </div>
            <div class="mb-4">
              <span class="fw-bold d-block mb-3">Department Type</span>
              <div class="row g-3">
                <div class="col-md-4">
                  <label for="selectedDepartmentType" class="d-block mb-2">Department Type</label>
                  <select id="selectedDepartmentType" formControlName="selectedDepartmentType">
                    <!-- TODO(options): not emitted: item_attributes_unsupported -->
                    <!-- TODO(options): not emitted: item_mapping_unresolved -->
                  </select>
                  <!-- TODO(widget-attributes): attributes bound to selectedDepartmentType not reproduced: title -->
                </div>
              </div>
            </div>
            <div class="mb-4">
              <span class="fw-bold d-block mb-3">Stock Configuration</span>
              <div class="row g-3 align-items-center">
                <div class="col-md-4">
                  <div class="d-flex align-items-center gap-3">
                    <label for="includeZeroStockBatches">Include Zero Stock Batches</label>
                    <input id="includeZeroStockBatches" type="checkbox" formControlName="includeZeroStockBatches" />
                  </div>
                </div>
                <div class="col-md-4">
                  <!-- TODO(ui_text): label_for_not_carried:label_target_not_a_field -->
                  <label class="d-block mb-2">Zero Stock Batch Limit per Item</label>
                  <!-- TODO(ui_text): panel_group_attribute:id -->
                  <!-- TODO(widget): p:spinner bound to zeroStockBatchLimit not emitted: widget_not_proven -->
                </div>
              </div>
            </div>
            <div class="d-flex flex-wrap gap-2 mt-3">
              <button type="submit" class="ui-button-success" [disabled]="submitting()">Generate Stock Taking Initial Stock Counts</button>
            </div>
          </div>
        </div>
      }
      <!-- TODO(p:ajax event= process=&#64;this update=cmbDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=&#64;this update=cmbDept) bound to site: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=itemSelect process=&#64;this update=cmbDept) bound to department: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:ajax event= update=zeroStockLimit) bound to includeZeroStockBatches: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class PharmacyStockTakeComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly loggableInstitutionsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(duplicate_control): department is bound by widgets of different kind or type (AutoComplete:string:-:disabled=false / select(multiple=false):unknown:-:disabled=false); the first defines the form control
  protected readonly form = this.fb.nonNullable.group({
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [''],
    selectedDepartmentType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    includeZeroStockBatches: [false],
  });


  protected pharmacyStockTakeController: { includeZeroStockBatches: boolean | null; zeroStockBatchLimit: number | null } = { includeZeroStockBatches: null, zeroStockBatchLimit: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly pharmacyStockTakeControllerApi: PharmacyStockTakeControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-stock-take-xhtml');
    this.pharmacyStockTakeControllerApi.getIncludeZeroStockBatches().subscribe({
      next: (value) => { this.pharmacyStockTakeController.includeZeroStockBatches = value; /* TODO(read): scalar_control_not_proven: pharmacyStockTakeController.includeZeroStockBatches */ },
      error: (error: unknown) => { console.error('pharmacyStockTakeController.includeZeroStockBatches', error); },
    });
    this.pharmacyStockTakeControllerApi.getZeroStockBatchLimit().subscribe({
      next: (value) => { this.pharmacyStockTakeController.zeroStockBatchLimit = value;  },
      error: (error: unknown) => { console.error('pharmacyStockTakeController.zeroStockBatchLimit', error); },
    });
  }

  protected generateStockCountBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: record_component_conflict: pharmacyStockTakeController.generateStockCountBill
    // business logic not yet extracted for generateStockCountBill — see eir::uir's module docs
    console.warn("generateStockCountBill: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/pharmacy/pharmacy_stock_take.xhtml)
    // TODO(nav): outcome "/pharmacy/pharmacy_stock_take_settle?faces-redirect=true" -> /pharmacy-stock-take-settle; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_stock_take.xhtml)
    this.submitting.set(false);
  }

  protected readonly suggestions_department = signal<readonly Record<string, string>[]>([]);
  protected readonly label_department = signal<string>('');

  protected suggest_department(text: string): void {
    this.label_department.set(text);
    this.form.get('department')?.setValue('');
    if (text.length < 1) {
      this.suggestions_department.set([]);
      return;
    }
    this.departmentControllerApi.getCompleteDepartments({ query: text }).subscribe({
      next: (list) => this.suggestions_department.set(list ?? []),
      error: (error: unknown) => console.error('completeDepartments', error),
    });
  }

  protected pick_department(suggestion: Record<string, string>): void {
    this.label_department.set(suggestion['label']);
    this.form.get('department')?.setValue(suggestion['value']);
    this.suggestions_department.set([]);
  }

  protected blur_department(): void {
    this.suggestions_department.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('department')?.value === '') {
      this.label_department.set('');
    }
  }
}
