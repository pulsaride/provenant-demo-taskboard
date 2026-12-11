import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { InvestigationControllerApi } from '../api/investigation-controller.api';
import { InvestigationItemControllerApi } from '../api/investigation-item-controller.api';

@Component({
  selector: 'app-value-sets',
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
      <!-- TODO(widget): p:autoComplete bound to currentInvestigation not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="current" formControlName="current">
        <option [ngValue]="null">Select field</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to current not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="addingString" type="text" formControlName="addingString" class="w-75" />
      <!-- TODO(widget-attributes): attributes bound to addingString not reproduced: autocomplete, maxlength -->
      <button type="button" (click)="addValueToIxItem()" [disabled]="submitting()">Add </button>
      <!-- TODO(widget): p:dataTable bound to investigationItemController.current.investigationItemValues not emitted: endpoint_not_available -->
      <!-- TODO(p:ajax event=itemSelect process=acIx update=lstIi acIiv) bound to investigationItemController.currentInvestigation: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change process=acIiv acIx update=lstIi) bound to current: ajax_process_target_unresolved:acIx -->
      <!-- TODO(p:commandButton class=mx-5 event=action process=txtAdd acIx acIiv btnAdd update=txtAdd lstIi lstIi) bound to investigationItemController.addValueToIxItem: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=blur listener=#&#123;investigationItemController.saveSelected()&#125; process=lstIi) bound to code: ajax_process_target_unresolved:lstIi -->
      <!-- TODO(p:ajax event=blur listener=#&#123;investigationItemController.saveSelected()&#125; process=lstIi) bound to name: ajax_process_target_unresolved:lstIi -->
    </form>
  `,
})
export class ValueSetsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    current: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    addingString: [''],
  });


  protected investigationItemController: { addingString: string | null } = { addingString: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly investigationControllerApi: InvestigationControllerApi,
    private readonly investigationItemControllerApi: InvestigationItemControllerApi,
  ) {}
  // TODO(nav): outcome "#{investigationItemController.removeInvestigationItemValue }" unresolved: action_expression_unsupported (source: src/main/webapp/lab/value_sets.xhtml@5274)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.investigationItemControllerApi.getAddingString().subscribe({
      next: (value) => { this.investigationItemController.addingString = value; if (value != null) { this.form.patchValue({ addingString: value }); } },
      error: (error: unknown) => { console.error('investigationItemController.addingString', error); },
    });
  }

  protected navigateToManageInvestigation(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/lab/value_sets.xhtml)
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

  protected addValueToIxItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: investigationItemController.addValueToIxItem
    // business logic not yet extracted for addValueToIxItem — see eir::uir's module docs
    console.warn("addValueToIxItem: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
