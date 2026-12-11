import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { InvestigationControllerApi } from '../api/investigation-controller.api';
import { TestFlagControllerApi } from '../api/test-flag-controller.api';
import { Sex } from '../api/models';

@Component({
  selector: 'app-flags',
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
      <span>{{ displayValues.name }}</span>
      <button type="button" (click)="navigateToManageInvestigation()" [disabled]="submitting()">Back </button>
      <!-- TODO(widget): p:autoComplete bound to investigation not emitted: entity_converter_not_proven:converter_attribute (converter, disabled, maxResults) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="investigationItemofFlagType" formControlName="investigationItemofFlagType">
        <option [ngValue]="null">Select a Flag</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to investigationItemofFlagType not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="investigationItemOfValueType" formControlName="investigationItemOfValueType">
        <option [ngValue]="null">Select a Value</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to investigationItemOfValueType not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="sex" formControlName="sex">
        <option [ngValue]="null">Select Sex</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to sex not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromAge" type="text" formControlName="fromAge" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to fromAge not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="fromAgeUnit" formControlName="fromAgeUnit">
        <option value="Days">Days</option>
        <option value="Months">Months</option>
        <option value="Years">Years</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to fromAgeUnit not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toAge" type="text" formControlName="toAge" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to toAge not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="toAgeUnit" formControlName="toAgeUnit">
        <option value="Days">Days</option>
        <option value="Months">Months</option>
        <option value="Years">Years</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to toAgeUnit not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromValue" type="text" formControlName="fromValue" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to fromValue not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toValue" type="text" formControlName="toValue" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to toValue not reproduced: autocomplete -->
      <button type="button" (click)="addFlag()" [disabled]="submitting()">Save </button>
      <label for="filterFlagType">Filter by Flag</label>
      <select id="filterFlagType" formControlName="filterFlagType">
        <option [ngValue]="null">All Flags</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to filterFlagType not reproduced: title -->
      <!-- TODO(widget): p:dataTable bound to testFlagController.filteredItems not emitted: table_attributes_unsupported (ajax, editable, size, stripedRows) -->
      <!-- TODO(p:ajax event=itemSelect process=acIx update=iif iiv tbl cmbFilterFlag lblFlagCount) bound to testFlagController.investigation: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change process=&#64;this update=tbl lblFlagCount) bound to filterFlagType: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=rowEdit listener=#&#123;testFlagController.onEdit&#125;) bound to testFlagController.filteredItems: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-danger ui-button-flat ms-2 event=action process=&#64;this update=tbl lblFlagCount) bound to testFlagController.removeFlag: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class FlagsComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string } = { name: '' };
  protected readonly form = this.fb.nonNullable.group({
    investigationItemofFlagType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    investigationItemOfValueType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    sex: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    fromAge: [0],
    fromAgeUnit: [''],
    toAge: [0],
    toAgeUnit: [''],
    fromValue: [0],
    toValue: [0],
    filterFlagType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected testFlagController: { sex: Sex | null; fromAge: number | null; fromAgeUnit: string | null; toAge: number | null; toAgeUnit: string | null; fromValue: number | null; toValue: number | null } = { sex: null, fromAge: null, fromAgeUnit: null, toAge: null, toAgeUnit: null, fromValue: null, toValue: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly investigationControllerApi: InvestigationControllerApi,
    private readonly testFlagControllerApi: TestFlagControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.testFlagControllerApi.getSex().subscribe({
      next: (value) => { this.testFlagController.sex = value;  },
      error: (error: unknown) => { console.error('testFlagController.sex', error); },
    });
    this.testFlagControllerApi.getFromAge().subscribe({
      next: (value) => { this.testFlagController.fromAge = value; /* TODO(read): scalar_control_not_proven: testFlagController.fromAge */ },
      error: (error: unknown) => { console.error('testFlagController.fromAge', error); },
    });
    this.testFlagControllerApi.getFromAgeUnit().subscribe({
      next: (value) => { this.testFlagController.fromAgeUnit = value; if (value != null) { this.form.patchValue({ fromAgeUnit: value }); } },
      error: (error: unknown) => { console.error('testFlagController.fromAgeUnit', error); },
    });
    this.testFlagControllerApi.getToAge().subscribe({
      next: (value) => { this.testFlagController.toAge = value; /* TODO(read): scalar_control_not_proven: testFlagController.toAge */ },
      error: (error: unknown) => { console.error('testFlagController.toAge', error); },
    });
    this.testFlagControllerApi.getToAgeUnit().subscribe({
      next: (value) => { this.testFlagController.toAgeUnit = value; if (value != null) { this.form.patchValue({ toAgeUnit: value }); } },
      error: (error: unknown) => { console.error('testFlagController.toAgeUnit', error); },
    });
    this.testFlagControllerApi.getFromValue().subscribe({
      next: (value) => { this.testFlagController.fromValue = value; /* TODO(read): scalar_control_not_proven: testFlagController.fromValue */ },
      error: (error: unknown) => { console.error('testFlagController.fromValue', error); },
    });
    this.testFlagControllerApi.getToValue().subscribe({
      next: (value) => { this.testFlagController.toValue = value; /* TODO(read): scalar_control_not_proven: testFlagController.toValue */ },
      error: (error: unknown) => { console.error('testFlagController.toValue', error); },
    });
  }

  protected navigateToManageInvestigation(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/lims/flags.xhtml)
    this.investigationControllerApi.navigateToManageInvestigation().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageInvestigation', error);
        this.submitting.set(false);
      },
    });
  }

  protected addFlag(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: testFlagController.addFlag
    // business logic not yet extracted for addFlag — see eir::uir's module docs
    console.warn("addFlag: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
