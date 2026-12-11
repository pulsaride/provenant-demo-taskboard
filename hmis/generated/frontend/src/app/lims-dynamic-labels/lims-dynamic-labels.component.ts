import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { InvestigationControllerApi } from '../api/investigation-controller.api';
import { InvestigationItemDynamicLabelControllerApi } from '../api/investigation-item-dynamic-label-controller.api';
import { Sex } from '../api/models';

@Component({
  selector: 'app-lims-dynamic-labels',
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
      <button type="button" (click)="navigateToManageInvestigation()" [disabled]="submitting()">Back</button>
      <!-- TODO(widget): p:autoComplete bound to investigation not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="listMasterItemsOnly" type="checkbox" formControlName="listMasterItemsOnly" />
      <label for="listMasterItemsOnly">Master Items Only</label>
      <!-- TODO(widget-attributes): attributes bound to listMasterItemsOnly not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="investigationItemofDynamicLabelType" formControlName="investigationItemofDynamicLabelType">
        <option [ngValue]="null">Select Item</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to investigationItemofDynamicLabelType not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="sex" formControlName="sex">
        <option [ngValue]="null">Select Sex</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to sex not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromAge" type="text" formControlName="fromAge" class="mx-5" />
      <!-- TODO(widget-attributes): attributes bound to fromAge not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="fromAgeUnit" formControlName="fromAgeUnit">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to fromAgeUnit not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toAge" type="text" formControlName="toAge" class="mx-5" />
      <!-- TODO(widget-attributes): attributes bound to toAge not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="toAgeUnit" formControlName="toAgeUnit">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to toAgeUnit not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="flagMessage" formControlName="flagMessage" class="mx-5"></textarea>
      <button type="button" (click)="saveForDynamicLabel()" [disabled]="submitting()">Save </button>
      <!-- TODO(widget): p:dataTable bound to investigationItemDynamicLabelController.dynamicLabels not emitted: table_attributes_unsupported (column:headerText) -->
      <!-- TODO(p:ajax event=itemSelect process=acPt iif update=iif tbl) bound to investigationItemDynamicLabelController.investigation: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change process=&#64;this update=acPt) bound to listMasterItemsOnly: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=change process=iif update=tbl) bound to investigationItemofDynamicLabelType: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=blur listener=#&#123;investigationItemDynamicLabelController.saveFlags()&#125; process=tbl) bound to fromAge: ajax_process_target_unresolved:tbl -->
      <!-- TODO(p:ajax event=blur listener=#&#123;investigationItemDynamicLabelController.saveFlags()&#125; process=tbl) bound to toAge: ajax_process_target_unresolved:tbl -->
      <!-- TODO(p:ajax event=blur listener=#&#123;investigationItemDynamicLabelController.saveFlags()&#125; process=tbl) bound to flagMessage: ajax_process_target_unresolved:tbl -->
    </form>
  `,
})
export class LimsDynamicLabelsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    listMasterItemsOnly: [null as boolean | null],
    investigationItemofDynamicLabelType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    sex: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    fromAge: [0],
    fromAgeUnit: [''],
    toAge: [0],
    toAgeUnit: [''],
    flagMessage: [''],
  });


  protected investigationController: { listMasterItemsOnly: boolean | null } = { listMasterItemsOnly: null };

  protected investigationItemDynamicLabelController: { sex: Sex | null; fromAge: number | null; fromAgeUnit: string | null; toAge: number | null; toAgeUnit: string | null; flagMessage: string | null } = { sex: null, fromAge: null, fromAgeUnit: null, toAge: null, toAgeUnit: null, flagMessage: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly investigationControllerApi: InvestigationControllerApi,
    private readonly investigationItemDynamicLabelControllerApi: InvestigationItemDynamicLabelControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.investigationControllerApi.getListMasterItemsOnly().subscribe({
      next: (value) => { this.investigationController.listMasterItemsOnly = value; /* TODO(read): scalar_control_not_proven: investigationController.listMasterItemsOnly */ },
      error: (error: unknown) => { console.error('investigationController.listMasterItemsOnly', error); },
    });
    this.investigationItemDynamicLabelControllerApi.getSex().subscribe({
      next: (value) => { this.investigationItemDynamicLabelController.sex = value;  },
      error: (error: unknown) => { console.error('investigationItemDynamicLabelController.sex', error); },
    });
    this.investigationItemDynamicLabelControllerApi.getFromAge().subscribe({
      next: (value) => { this.investigationItemDynamicLabelController.fromAge = value; /* TODO(read): scalar_control_not_proven: investigationItemDynamicLabelController.fromAge */ },
      error: (error: unknown) => { console.error('investigationItemDynamicLabelController.fromAge', error); },
    });
    this.investigationItemDynamicLabelControllerApi.getFromAgeUnit().subscribe({
      next: (value) => { this.investigationItemDynamicLabelController.fromAgeUnit = value; if (value != null) { this.form.patchValue({ fromAgeUnit: value }); } },
      error: (error: unknown) => { console.error('investigationItemDynamicLabelController.fromAgeUnit', error); },
    });
    this.investigationItemDynamicLabelControllerApi.getToAge().subscribe({
      next: (value) => { this.investigationItemDynamicLabelController.toAge = value; /* TODO(read): scalar_control_not_proven: investigationItemDynamicLabelController.toAge */ },
      error: (error: unknown) => { console.error('investigationItemDynamicLabelController.toAge', error); },
    });
    this.investigationItemDynamicLabelControllerApi.getToAgeUnit().subscribe({
      next: (value) => { this.investigationItemDynamicLabelController.toAgeUnit = value; if (value != null) { this.form.patchValue({ toAgeUnit: value }); } },
      error: (error: unknown) => { console.error('investigationItemDynamicLabelController.toAgeUnit', error); },
    });
    this.investigationItemDynamicLabelControllerApi.getFlagMessage().subscribe({
      next: (value) => { this.investigationItemDynamicLabelController.flagMessage = value; if (value != null) { this.form.patchValue({ flagMessage: value }); } },
      error: (error: unknown) => { console.error('investigationItemDynamicLabelController.flagMessage', error); },
    });
  }

  protected navigateToManageInvestigation(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/lims/dynamic_labels.xhtml)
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

  protected saveForDynamicLabel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: investigationItemDynamicLabelController.saveForDynamicLabel
    // business logic not yet extracted for saveForDynamicLabel — see eir::uir's module docs
    console.warn("saveForDynamicLabel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
