import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ItemControllerApi } from '../api/item-controller.api';

@Component({
  selector: 'app-create-items-for-new-institution',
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
      <!-- TODO(ui_text): define_not_inserted:subcontent -->
      <!-- TODO(widget): p:dataTable bound to itemController.allItems not emitted: table_attributes_unsupported (column:headerText, column:selectionBox, column:sortBy, selection, selectionMode) -->
      <button type="button" (click)="makeSelectedAsMasterItems()" [disabled]="submitting()">Make Selected Items as Master Items </button>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">Select Institution</option>
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">Select Department</option>
        @for (item of departmentsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <button type="button" (click)="createNewItemsFromMasterItems()" [disabled]="submitting()">Create New Items for Selected Master Items</button>
      <button type="button" (click)="updateItemsFromMasterItems()" [disabled]="submitting()">Update Items</button>
      <!-- TODO(f:ajax event= process=&#64;this update=cmbDept) bound to institution: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class CreateItemsForNewInstitutionComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected itemController: { departments: Record<string, string>[] } = { departments: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly itemControllerApi: ItemControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.itemControllerApi.getDepartments().subscribe({
      next: (value) => { this.itemController.departments = value;  },
      error: (error: unknown) => { console.error('itemController.departments', error); },
    });
    this.itemControllerApi.getDepartments().subscribe({
      next: (value) => { this.departmentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('itemController.departments items', error); },
    });
  }

  protected makeSelectedAsMasterItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: itemController.makeSelectedAsMasterItems
    // business logic not yet extracted for makeSelectedAsMasterItems — see eir::uir's module docs
    console.warn("makeSelectedAsMasterItems: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createNewItemsFromMasterItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: itemController.createNewItemsFromMasterItems
    // business logic not yet extracted for createNewItemsFromMasterItems — see eir::uir's module docs
    console.warn("createNewItemsFromMasterItems: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected updateItemsFromMasterItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: itemController.updateItemsFromMasterItems
    // business logic not yet extracted for updateItemsFromMasterItems — see eir::uir's module docs
    console.warn("updateItemsFromMasterItems: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
