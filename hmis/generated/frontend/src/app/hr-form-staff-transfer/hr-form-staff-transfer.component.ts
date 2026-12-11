import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RosterControllerApi } from '../api/roster-controller.api';
import { StaffTransferFormControllerApi } from '../api/staff-transfer-form-controller.api';

@Component({
  selector: 'app-hr-form-staff-transfer',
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
      <input id="code" type="text" formControlName="code" class="w-100 mx-4" />
      <!-- TODO(widget): p:autoComplete bound to staff not emitted: entity_converter_not_proven:force_selection_absent -->
      <span>{{ displayValues.name }}</span>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="toRoster" formControlName="toRoster">
        <option [ngValue]="null">Select Roster</option>
        @for (item of itemsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to toRoster not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="comments" formControlName="comments" class="w-100 mx-4"></textarea>
      <button type="button" (click)="saveTransferForm()" [disabled]="submitting()">Save</button>
      <button type="button" (click)="clear()" [disabled]="submitting()">Clear</button>
      <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven (inputStyleClass) -->
      <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven (inputStyleClass) -->
      <!-- TODO(widget): p:autoComplete bound to staff not emitted: entity_converter_not_proven:force_selection_absent -->
      <button type="button" (click)="createTransferTable()" [disabled]="submitting()">Search Created Date</button>
      <!-- TODO(widget): p:dataTable bound to staffTransferFormController.transferForms not emitted: endpoint_not_available -->
      <!-- TODO(f:ajax event=itemSelect process=&#64;this update=rs) bound to staffTransferFormController.currentTransferForm.staff: ajax_owner_not_emitted -->
    </form>
  `,
})
export class HrFormStaffTransferComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string } = { name: '' };
  protected readonly form = this.fb.nonNullable.group({
    code: [''],
    toRoster: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    comments: [''],
  });


  protected rosterController: { items: Record<string, string>[] } = { items: [] };

  protected staffTransferFormController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly rosterControllerApi: RosterControllerApi,
    private readonly staffTransferFormControllerApi: StaffTransferFormControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.rosterControllerApi.getItems().subscribe({
      next: (value) => { this.rosterController.items = value;  },
      error: (error: unknown) => { console.error('rosterController.items', error); },
    });
    this.staffTransferFormControllerApi.getFromDate().subscribe({
      next: (value) => { this.staffTransferFormController.fromDate = value; /* TODO(read): scalar_control_not_proven: staffTransferFormController.fromDate */ },
      error: (error: unknown) => { console.error('staffTransferFormController.fromDate', error); },
    });
    this.staffTransferFormControllerApi.getToDate().subscribe({
      next: (value) => { this.staffTransferFormController.toDate = value; /* TODO(read): scalar_control_not_proven: staffTransferFormController.toDate */ },
      error: (error: unknown) => { console.error('staffTransferFormController.toDate', error); },
    });
    this.rosterControllerApi.getItems().subscribe({
      next: (value) => { this.itemsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('rosterController.items items', error); },
    });
  }

  protected saveTransferForm(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: staffTransferFormController.saveTransferForm
    // business logic not yet extracted for saveTransferForm — see eir::uir's module docs
    console.warn("saveTransferForm: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected clear(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: staffTransferFormController.clear
    // business logic not yet extracted for clear — see eir::uir's module docs
    console.warn("clear: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createTransferTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: staffTransferFormController.createTransferTable
    // business logic not yet extracted for createTransferTable — see eir::uir's module docs
    console.warn("createTransferTable: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
