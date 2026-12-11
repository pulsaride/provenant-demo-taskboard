import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { EnumControllerApi } from '../api/enum-controller.api';
import { InvestigationControllerApi } from '../api/investigation-controller.api';

@Component({
  selector: 'app-calculation',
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
      <button type="button" (click)="navigateToManageInvestigation()" [disabled]="submitting()">Back </button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="listMasterItemsOnly" type="checkbox" formControlName="listMasterItemsOnly" />
      <label for="listMasterItemsOnly">Master Items Only</label>
      <!-- TODO(widget): p:autoComplete bound to ix not emitted: entity_converter_not_proven:converter_attribute (converter) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="calculationType" formControlName="calculationType">
        <option [ngValue]="null">Select</option>
        @for (item of calculationTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to calculationType not reproduced: validation_message:requiredMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="valIxItem" formControlName="valIxItem">
        <option [ngValue]="null">Select Value</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to valIxItem not reproduced: class, validation_message:requiredMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="javascript" formControlName="javascript" class="w-100" rows="10"></textarea>
      <!-- TODO(widget-attributes): attributes bound to javascript not reproduced: validation_message:requiredMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="constantValue" type="text" formControlName="constantValue" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to constantValue not reproduced: autocomplete, validation_message:requiredMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="maleConstantValue" type="text" formControlName="maleConstantValue" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to maleConstantValue not reproduced: autocomplete, validation_message:requiredMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="femaleConstantValue" type="text" formControlName="femaleConstantValue" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to femaleConstantValue not reproduced: autocomplete, validation_message:requiredMessage -->
      <button type="button" (click)="addCal()" [disabled]="submitting()">Add </button>
      <!-- TODO(widget): p:dataTable bound to ixCalController.items not emitted: endpoint_not_available -->
      <!-- TODO(p:ajax event=change process=&#64;this update=acIx) bound to listMasterItemsOnly: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=itemSelect process=acIx update=tbl acIiv) bound to ixCalController.ix: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=change process=acIiv update=tbl) bound to offset:3327: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=change process=&#64;this update=gridDetails) bound to calculationType: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class CalculationComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly calculationTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    listMasterItemsOnly: [null as boolean | null],
    calculationType: [null, [Validators.required]], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    valIxItem: [null, [Validators.required]], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    javascript: ['', [Validators.required]],
    constantValue: [0, [Validators.required]],
    maleConstantValue: [0, [Validators.required]],
    femaleConstantValue: [0, [Validators.required]],
  });


  protected enumController: { calculationTypes: Record<string, string>[] } = { calculationTypes: [] };

  protected investigationController: { listMasterItemsOnly: boolean | null } = { listMasterItemsOnly: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly investigationControllerApi: InvestigationControllerApi,
  ) {}
  // TODO(nav): outcome "#{ixCalController.removeLastCal() }" unresolved: action_expression_unsupported (source: src/main/webapp/admin/lims/calculation.xhtml@12056)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.investigationControllerApi.getListMasterItemsOnly().subscribe({
      next: (value) => { this.investigationController.listMasterItemsOnly = value; /* TODO(read): scalar_control_not_proven: investigationController.listMasterItemsOnly */ },
      error: (error: unknown) => { console.error('investigationController.listMasterItemsOnly', error); },
    });
    this.enumControllerApi.getCalculationTypes().subscribe({
      next: (value) => { this.enumController.calculationTypes = value;  },
      error: (error: unknown) => { console.error('enumController.calculationTypes', error); },
    });
    this.enumControllerApi.getCalculationTypes().subscribe({
      next: (value) => { this.calculationTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.calculationTypes items', error); },
    });
  }

  protected navigateToManageInvestigation(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/lims/calculation.xhtml)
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

  protected addCal(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: ixCalController.addCal
    // business logic not yet extracted for addCal — see eir::uir's module docs
    console.warn("addCal: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
