import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ReorderControllerApi } from '../api/reorder-controller.api';
import { ServiceControllerApi } from '../api/service-controller.api';
import { ReorderControllerItemsView } from '../api/models';

@Component({
  selector: 'app-pharmacy-set-reorder-manage',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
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
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">Please select a Institution</option>
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">Please select a Department</option>
        @for (item of institutionDepatrmentsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget): p:dataTable bound to ampController.items not emitted: table_attributes_unsupported (column:selectionMode, selection) -->
      <!-- TODO(widget): p:dataTable bound to reorderController.items not emitted: table_attributes_unsupported (ajax, editable) -->
      <!-- TODO(f:ajax event=change process=cmbIns update=cmbDep) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=rowEdit listener=#&#123;reorderController.onEdit&#125;) bound to reorderController.items: ajax_owner_not_emitted -->
    </form>
  `,
})
export class PharmacySetReorderManageComponent implements OnInit {
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly institutionDepatrmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected reorderController: { items: ReorderControllerItemsView[] } = { items: [] };

  protected serviceController: { institutionDepatrments: Record<string, string>[] } = { institutionDepatrments: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly reorderControllerApi: ReorderControllerApi,
    private readonly serviceControllerApi: ServiceControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.serviceControllerApi.getInstitutionDepatrments().subscribe({
      next: (value) => { this.serviceController.institutionDepatrments = value;  },
      error: (error: unknown) => { console.error('serviceController.institutionDepatrments', error); },
    });
    this.reorderControllerApi.getItems().subscribe({
      next: (value) => { this.reorderController.items = value;  },
      error: (error: unknown) => { console.error('reorderController.items', error); },
    });
    this.serviceControllerApi.getInstitutionDepatrments().subscribe({
      next: (value) => { this.institutionDepatrmentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('serviceController.institutionDepatrments items', error); },
    });
  }
}
