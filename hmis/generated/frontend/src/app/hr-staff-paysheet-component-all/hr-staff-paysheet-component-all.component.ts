import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { StaffPaySheetComponentAllControllerApi } from '../api/staff-pay-sheet-component-all-controller.api';

@Component({
  selector: 'app-hr-staff-paysheet-component-all',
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
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paysheetComponent" formControlName="paysheetComponent" (change)="ajax_paysheetComponent_change()">
        <option [ngValue]="null">Select Paysheet Component</option>
        @for (item of compnentOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="staffPaySheetComponentValue" type="text" formControlName="staffPaySheetComponentValue" />
      <!-- TODO(widget-attributes): attributes bound to staffPaySheetComponentValue not reproduced: autocomplete -->
      <button type="button" class="ui-button-success" (click)="save()" [disabled]="submitting()">Add</button>
      <button type="button" class="ui-button-warning" (click)="makeNull()" [disabled]="submitting()">Clear</button>
      <span>{{ displayValues.name }}</span>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paysheetComponent" formControlName="paysheetComponent" (change)="ajax_paysheetComponent_change()">
        <option [ngValue]="null">Select Paysheet Component</option>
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
      <button type="button" class="ui-button-warning" (click)="createStaffPaysheetComponent()" [disabled]="submitting()">Fill</button>
      <!-- TODO(widget): hr:completeStaff bound to staff not emitted: widget_not_proven -->
      <!-- TODO(widget): hr:department bound to department not emitted: widget_not_proven -->
      <!-- TODO(widget): hr:institution bound to institution not emitted: widget_not_proven -->
      <!-- TODO(widget): hr:completeStaffCategory bound to staffCategory not emitted: widget_not_proven -->
      <!-- TODO(widget): hr:completeDesignation bound to designation not emitted: widget_not_proven -->
      <!-- TODO(widget): hr:completeRoster bound to roster not emitted: widget_not_proven -->
      <button type="button" class="ui-button-warning" (click)="createStaffWithCode()" [disabled]="submitting()">Fill Staff</button>
      <!-- TODO(widget): p:dataTable bound to staffController.staffWithCode not emitted: table_attributes_unsupported (column:selectionMode, filteredValue, selection, selectionMode) -->
      <button type="button" class="ui-button-danger" (click)="removeAll()" [disabled]="submitting()">Remove Selected</button>
      <!-- TODO(widget): p:dataTable bound to staffPaySheetComponentAllController.items not emitted: table_attributes_unsupported (ajax, editable, selection, selectionMode) -->
      <!-- TODO(f:ajax event=dateSelect process=&#64;this update=#&#123;p:resolveFirstComponentWithId(&#39;frm&#39;,view).clientId&#125;) bound to fromDate: ajax_update_target_unresolved:#&#123;p:resolveFirstComponentWithId(&#39;frm&#39; -->
      <!-- TODO(p:ajax event=rowEdit listener=#&#123;staffPaySheetComponentAllController.onEdit&#125;) bound to staffPaySheetComponentAllController.items: ajax_owner_not_emitted -->
    </form>
  `,
})
export class HrStaffPaysheetComponentAllComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<PaysheetComponent>); not extracted yet
  protected readonly compnentOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string } = { name: '' };
  protected readonly form = this.fb.nonNullable.group({
    paysheetComponent: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    fromDate: [null as string | null],
    toDate: [null as string | null],
    staffPaySheetComponentValue: [0],
  });


  protected staffPaySheetComponentAllController: { fromDate: string | null; toDate: string | null; staffPaySheetComponentValue: number | null } = { fromDate: null, toDate: null, staffPaySheetComponentValue: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly staffPaySheetComponentAllControllerApi: StaffPaySheetComponentAllControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/hr/hr_staff_paysheet_component_all.xhtml@10416)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.staffPaySheetComponentAllControllerApi.getFromDate().subscribe({
      next: (value) => { this.staffPaySheetComponentAllController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('staffPaySheetComponentAllController.fromDate', error); },
    });
    this.staffPaySheetComponentAllControllerApi.getToDate().subscribe({
      next: (value) => { this.staffPaySheetComponentAllController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('staffPaySheetComponentAllController.toDate', error); },
    });
    this.staffPaySheetComponentAllControllerApi.getStaffPaySheetComponentValue().subscribe({
      next: (value) => { this.staffPaySheetComponentAllController.staffPaySheetComponentValue = value; /* TODO(read): scalar_control_not_proven: staffPaySheetComponentAllController.staffPaySheetComponentValue */ },
      error: (error: unknown) => { console.error('staffPaySheetComponentAllController.staffPaySheetComponentValue', error); },
    });
  }

  protected save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: staffPaySheetComponentAllController.save
    // business logic not yet extracted for save — see eir::uir's module docs
    console.warn("save: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: staffPaySheetComponentAllController.makeNull
    // business logic not yet extracted for makeNull — see eir::uir's module docs
    console.warn("makeNull: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createStaffPaysheetComponent(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: staffPaySheetComponentAllController.createStaffPaysheetComponent
    // business logic not yet extracted for createStaffPaysheetComponent — see eir::uir's module docs
    console.warn("createStaffPaysheetComponent: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createStaffWithCode(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: staffController.createStaffWithCode
    // business logic not yet extracted for createStaffWithCode — see eir::uir's module docs
    console.warn("createStaffWithCode: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected removeAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: staffPaySheetComponentAllController.removeAll
    // business logic not yet extracted for removeAll — see eir::uir's module docs
    console.warn("removeAll: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_paysheetComponent_change(): void {
    if (this.form.controls['paysheetComponent'].invalid) {
      this.form.controls['paysheetComponent'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for staffPaySheetComponentAllController.makeItemNull
  }
}
