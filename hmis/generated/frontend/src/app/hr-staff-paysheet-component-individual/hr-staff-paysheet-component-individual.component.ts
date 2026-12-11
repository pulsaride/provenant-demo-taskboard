import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { StaffPaySheetComponentControllerApi } from '../api/staff-pay-sheet-component-controller.api';

@Component({
  selector: 'app-hr-staff-paysheet-component-individual',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <!-- TODO(widget): p:autoComplete bound to staff not emitted: entity_converter_not_proven:source_shape -->
      <span>{{ displayValues.code }}</span>
      <span>{{ displayValues.epfNo }}</span>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paysheetComponent" formControlName="paysheetComponent">
        @for (item of compnentOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="staffPaySheetComponentValue" type="text" formControlName="staffPaySheetComponentValue" />
      <!-- TODO(widget-attributes): attributes bound to staffPaySheetComponentValue not reproduced: autocomplete -->
      <button type="button" class="ui-button-success" (click)="save()" [disabled]="submitting()">Add</button>
      <button type="button" class="ui-button-warning" (click)="makeItemNull()" [disabled]="submitting()">Clear</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paysheetComponent" formControlName="paysheetComponent">
        @for (item of compnentOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget): hr:completeStaff bound to staff not emitted: widget_not_proven -->
      <!-- TODO(widget): hr:department bound to department not emitted: widget_not_proven -->
      <!-- TODO(widget): hr:institution bound to institution not emitted: widget_not_proven -->
      <!-- TODO(widget): hr:completeStaffCategory bound to staffCategory not emitted: widget_not_proven -->
      <!-- TODO(widget): hr:completeDesignation bound to designation not emitted: widget_not_proven -->
      <!-- TODO(widget): hr:completeRoster bound to roster not emitted: widget_not_proven -->
      <button type="button" class="ui-button-warning" (click)="createTable()" [disabled]="submitting()">Fill</button>
      <button type="button" (click)="makeItemNull()" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to staffPaySheetComponentController.items not emitted: table_attributes_unsupported (ajax, column:rendered, column:sortBy, editable, filteredValue) -->
      <!-- TODO(f:ajax event=itemSelect process=&#64;this update=tb6 stfCode stfCode2) bound to staffPaySheetComponentController.current.staff: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowEdit listener=#&#123;staffPaySheetComponentController.onEdit&#125;) bound to staffPaySheetComponentController.items: ajax_owner_not_emitted -->
    </form>
  `,
})
export class HrStaffPaysheetComponentIndividualComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<PaysheetComponent>); not extracted yet
  protected readonly compnentOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { code: string; epfNo: string } = { code: '', epfNo: '' };
  protected readonly form = this.fb.nonNullable.group({
    paysheetComponent: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    fromDate: [null as string | null],
    toDate: [null as string | null],
    staffPaySheetComponentValue: [0],
  });


  protected staffPaySheetComponentController: { fromDate: string | null } = { fromDate: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly staffPaySheetComponentControllerApi: StaffPaySheetComponentControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/hr/hr_staff_paysheet_component_individual.xhtml@11843)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.staffPaySheetComponentControllerApi.getFromDate().subscribe({
      next: (value) => { this.staffPaySheetComponentController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('staffPaySheetComponentController.fromDate', error); },
    });
  }

  protected save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: staffPaySheetComponentController.save
    // business logic not yet extracted for save — see eir::uir's module docs
    console.warn("save: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected makeItemNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: staffPaySheetComponentController.makeItemNull
    // business logic not yet extracted for makeItemNull — see eir::uir's module docs
    console.warn("makeItemNull: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: staffPaySheetComponentController.createTable
    // business logic not yet extracted for createTable — see eir::uir's module docs
    console.warn("createTable: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
