import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { DosageFormControllerApi } from '../api/dosage-form-controller.api';
import { PharmaceuticalItemCategoryControllerApi } from '../api/pharmaceutical-item-category-controller.api';
import { VmpControllerApi } from '../api/vmp-controller.api';

@Component({
  selector: 'app-vmp',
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
      <div class="ui-growl ui-widget" id="messages">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
            </div>
          </div>
        }
      </div>
      <button type="button" (click)="setFilterToActive()" [disabled]="submitting()">Active</button>
      <button type="button" (click)="setFilterToInactive()" [disabled]="submitting()">Inactive</button>
      <button type="button" (click)="setFilterToAll()" [disabled]="submitting()">All</button>
      <!-- TODO(widget): p:autoComplete bound to selectedVmpDto not emitted: entity_converter_not_proven:source_shape (converter, maxResults) -->
      <button type="button" class="ui-button-success m-1" (click)="prepareAdd()" [disabled]="submitting()">Add New </button>
      <button type="button" class="ui-button-warning m-1" (click)="edit()" [disabled]="submitting()">Edit </button>
      <button type="button" class="ui-button-danger m-1" (click)="ask(confirmDialog, 'Confirm Delete', 'Are you sure you want to delete this VMP record?', 'delete')" [disabled]="submitting()">Delete </button>
      <!-- TODO(widget): p:commandButton bound to toggleStatusButtonText not emitted: widget_not_proven -->
      <button type="button" (click)="ask(confirmDialog, 'Confirm Status Change', '', 'toggleVmpStatus')" [disabled]="submitting()">toggleVmpStatus</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" class="ui-button-info" (click)="navigateToVmpAuditEvents()" [disabled]="submitting()">History</button>
      <button type="button" class="ui-button-secondary" (click)="navigateToVmpList()" [disabled]="submitting()">All VMPs List</button>
      <label for="name" class="fw-bold">Name</label>
      <input id="name" type="text" formControlName="name" class="w-100" placeholder="Enter VMP name" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete, maxlength, validation_message:requiredMessage -->
      <!-- TODO(widget): p:autoComplete bound to vtm not emitted: entity_converter_not_proven:source_shape -->
      <label for="dosageForm" class="fw-bold">Dosage Form</label>
      <select id="dosageForm" formControlName="dosageForm">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of itemsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to dosageForm not reproduced: filter, validation_message:requiredMessage -->
      <label for="category" class="fw-bold">Category</label>
      <select id="category" formControlName="category">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of itemsOptions2(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to category not reproduced: filter, validation_message:requiredMessage -->
      <label for="strengthOfAnIssueUnit" class="fw-bold">Strength</label>
      <input id="strengthOfAnIssueUnit" type="text" formControlName="strengthOfAnIssueUnit" class="w-100" placeholder="Enter strength value" />
      <!-- TODO(widget-attributes): attributes bound to strengthOfAnIssueUnit not reproduced: autocomplete -->
      <label for="strengthUnit" class="fw-bold">Strength Unit</label>
      <select id="strengthUnit" formControlName="strengthUnit">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to strengthUnit not reproduced: filter, validation_message:requiredMessage -->
      <label for="issueUnit" class="fw-bold">Issue Unit</label>
      <select id="issueUnit" formControlName="issueUnit">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to issueUnit not reproduced: filter, validation_message:requiredMessage -->
      <label for="comments" class="fw-bold">Description</label>
      <textarea id="comments" formControlName="comments" class="w-100" maxlength="1000" placeholder="Enter description or comments" rows="3"></textarea>
      <label for="instructions" class="fw-bold">Instructions</label>
      <textarea id="instructions" formControlName="instructions" class="w-100" maxlength="1000" placeholder="Enter usage instructions" rows="3"></textarea>
      <button type="button" class="ui-button-success" (click)="save()" [disabled]="submitting()">Save</button>
      <button type="button" class="ui-button-secondary" (click)="cancel()" [disabled]="submitting()">Cancel</button>
      <dialog id="provenant_confirm" #confirmDialog>
        <header>{{ confirmHeader }}</header>
        <p>{{ confirmMessage }}</p>
        <button type="button" (click)="answerConfirm(confirmDialog, true)">Yes</button>
        <button type="button" (click)="answerConfirm(confirmDialog, false)">No</button>
      </dialog>
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:hideEffect -->
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:showEffect -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acVmp detailPanel filterStatusLabel btnFilterActive btnFilterInactive btnFilterAll btnAdd btnEdit btnDelete) bound to vmpController.setFilterToActive: ajax_update_target_static:filterStatusLabel -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acVmp detailPanel filterStatusLabel btnFilterActive btnFilterInactive btnFilterAll btnAdd btnEdit btnDelete) bound to vmpController.setFilterToActive: ajax_update_target_static:btnAdd -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acVmp detailPanel filterStatusLabel btnFilterActive btnFilterInactive btnFilterAll btnAdd btnEdit btnDelete) bound to vmpController.setFilterToActive: ajax_update_target_static:btnDelete -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acVmp detailPanel filterStatusLabel btnFilterActive btnFilterInactive btnFilterAll btnAdd btnEdit btnDelete) bound to vmpController.setFilterToActive: ajax_update_target_static:btnFilterActive -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acVmp detailPanel filterStatusLabel btnFilterActive btnFilterInactive btnFilterAll btnAdd btnEdit btnDelete) bound to vmpController.setFilterToActive: ajax_update_target_static:btnFilterInactive -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acVmp detailPanel filterStatusLabel btnFilterActive btnFilterInactive btnFilterAll btnAdd btnEdit btnDelete) bound to vmpController.setFilterToActive: ajax_update_target_static:btnFilterAll -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acVmp detailPanel filterStatusLabel btnFilterActive btnFilterInactive btnFilterAll btnAdd btnEdit btnDelete) bound to vmpController.setFilterToActive: ajax_update_target_static:btnEdit -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acVmp detailPanel filterStatusLabel btnFilterActive btnFilterInactive btnFilterAll btnAdd btnEdit btnDelete) bound to vmpController.setFilterToInactive: ajax_update_target_static:filterStatusLabel -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acVmp detailPanel filterStatusLabel btnFilterActive btnFilterInactive btnFilterAll btnAdd btnEdit btnDelete) bound to vmpController.setFilterToInactive: ajax_update_target_static:btnAdd -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acVmp detailPanel filterStatusLabel btnFilterActive btnFilterInactive btnFilterAll btnAdd btnEdit btnDelete) bound to vmpController.setFilterToInactive: ajax_update_target_static:btnDelete -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acVmp detailPanel filterStatusLabel btnFilterActive btnFilterInactive btnFilterAll btnAdd btnEdit btnDelete) bound to vmpController.setFilterToInactive: ajax_update_target_static:btnFilterActive -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acVmp detailPanel filterStatusLabel btnFilterActive btnFilterInactive btnFilterAll btnAdd btnEdit btnDelete) bound to vmpController.setFilterToInactive: ajax_update_target_static:btnFilterInactive -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acVmp detailPanel filterStatusLabel btnFilterActive btnFilterInactive btnFilterAll btnAdd btnEdit btnDelete) bound to vmpController.setFilterToInactive: ajax_update_target_static:btnFilterAll -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acVmp detailPanel filterStatusLabel btnFilterActive btnFilterInactive btnFilterAll btnAdd btnEdit btnDelete) bound to vmpController.setFilterToInactive: ajax_update_target_static:btnEdit -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acVmp detailPanel filterStatusLabel btnFilterActive btnFilterInactive btnFilterAll btnAdd btnEdit btnDelete) bound to vmpController.setFilterToAll: ajax_update_target_static:filterStatusLabel -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acVmp detailPanel filterStatusLabel btnFilterActive btnFilterInactive btnFilterAll btnAdd btnEdit btnDelete) bound to vmpController.setFilterToAll: ajax_update_target_static:btnAdd -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acVmp detailPanel filterStatusLabel btnFilterActive btnFilterInactive btnFilterAll btnAdd btnEdit btnDelete) bound to vmpController.setFilterToAll: ajax_update_target_static:btnDelete -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acVmp detailPanel filterStatusLabel btnFilterActive btnFilterInactive btnFilterAll btnAdd btnEdit btnDelete) bound to vmpController.setFilterToAll: ajax_update_target_static:btnFilterActive -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acVmp detailPanel filterStatusLabel btnFilterActive btnFilterInactive btnFilterAll btnAdd btnEdit btnDelete) bound to vmpController.setFilterToAll: ajax_update_target_static:btnFilterInactive -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acVmp detailPanel filterStatusLabel btnFilterActive btnFilterInactive btnFilterAll btnAdd btnEdit btnDelete) bound to vmpController.setFilterToAll: ajax_update_target_static:btnFilterAll -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acVmp detailPanel filterStatusLabel btnFilterActive btnFilterInactive btnFilterAll btnAdd btnEdit btnDelete) bound to vmpController.setFilterToAll: ajax_update_target_static:btnEdit -->
      <!-- TODO(p:ajax event=itemSelect process=&#64;this update=detailPanel btnAdd btnEdit btnDelete btnToggleStatus btnAuditEventsDetail) bound to vmpController.selectedVmpDto: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acVmp detailPanel btnAdd btnEdit btnDelete btnSave btnCancel) bound to vmpController.prepareAdd: ajax_update_target_static:btnAdd -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acVmp detailPanel btnAdd btnEdit btnDelete btnSave btnCancel) bound to vmpController.prepareAdd: ajax_update_target_static:btnDelete -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acVmp detailPanel btnAdd btnEdit btnDelete btnSave btnCancel) bound to vmpController.prepareAdd: ajax_update_target_static:btnSave -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acVmp detailPanel btnAdd btnEdit btnDelete btnSave btnCancel) bound to vmpController.prepareAdd: ajax_update_target_static:btnEdit -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acVmp detailPanel btnAdd btnEdit btnDelete btnSave btnCancel) bound to vmpController.prepareAdd: ajax_update_target_static:btnCancel -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=detailPanel btnAdd btnEdit btnDelete btnSave btnCancel acVmp) bound to vmpController.edit: ajax_update_target_static:btnAdd -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=detailPanel btnAdd btnEdit btnDelete btnSave btnCancel acVmp) bound to vmpController.edit: ajax_update_target_static:btnDelete -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=detailPanel btnAdd btnEdit btnDelete btnSave btnCancel acVmp) bound to vmpController.edit: ajax_update_target_static:btnSave -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=detailPanel btnAdd btnEdit btnDelete btnSave btnCancel acVmp) bound to vmpController.edit: ajax_update_target_static:btnEdit -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=detailPanel btnAdd btnEdit btnDelete btnSave btnCancel acVmp) bound to vmpController.edit: ajax_update_target_static:btnCancel -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=vmpForm:messages acVmp detailPanel btnAdd btnEdit btnDelete btnSave btnCancel) bound to vmpController.delete: ajax_update_target_static:btnAdd -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=vmpForm:messages acVmp detailPanel btnAdd btnEdit btnDelete btnSave btnCancel) bound to vmpController.delete: ajax_update_target_static:btnDelete -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=vmpForm:messages acVmp detailPanel btnAdd btnEdit btnDelete btnSave btnCancel) bound to vmpController.delete: ajax_update_target_static:btnSave -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=vmpForm:messages acVmp detailPanel btnAdd btnEdit btnDelete btnSave btnCancel) bound to vmpController.delete: ajax_update_target_static:btnEdit -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=vmpForm:messages acVmp detailPanel btnAdd btnEdit btnDelete btnSave btnCancel) bound to vmpController.delete: ajax_update_target_static:btnCancel -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=vmpForm:messages acVmp detailPanel btnAdd btnEdit btnDelete btnSave btnCancel btnToggleStatus btnAuditEventsDetail filterStatusLabel) bound to vmpController.toggleVmpStatus: ajax_update_target_static:filterStatusLabel -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=vmpForm:messages acVmp detailPanel btnAdd btnEdit btnDelete btnSave btnCancel btnToggleStatus btnAuditEventsDetail filterStatusLabel) bound to vmpController.toggleVmpStatus: ajax_update_target_static:btnAdd -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=vmpForm:messages acVmp detailPanel btnAdd btnEdit btnDelete btnSave btnCancel btnToggleStatus btnAuditEventsDetail filterStatusLabel) bound to vmpController.toggleVmpStatus: ajax_update_target_static:btnDelete -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=vmpForm:messages acVmp detailPanel btnAdd btnEdit btnDelete btnSave btnCancel btnToggleStatus btnAuditEventsDetail filterStatusLabel) bound to vmpController.toggleVmpStatus: ajax_update_target_static:btnSave -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=vmpForm:messages acVmp detailPanel btnAdd btnEdit btnDelete btnSave btnCancel btnToggleStatus btnAuditEventsDetail filterStatusLabel) bound to vmpController.toggleVmpStatus: ajax_update_target_static:btnEdit -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=vmpForm:messages acVmp detailPanel btnAdd btnEdit btnDelete btnSave btnCancel btnToggleStatus btnAuditEventsDetail filterStatusLabel) bound to vmpController.toggleVmpStatus: ajax_update_target_static:btnCancel -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=vmpForm:messages acVmp detailPanel btnAdd btnEdit btnDelete btnSave btnCancel btnToggleStatus btnAuditEventsDetail filterStatusLabel) bound to vmpController.toggleVmpStatus: ajax_update_target_static:btnAuditEventsDetail -->
      <!-- TODO(p:commandButton event=action process=&#64;form update=vmpForm:messages acVmp detailPanel btnAdd btnEdit btnDelete btnSave btnCancel) bound to vmpController.save: ajax_update_target_static:btnAdd -->
      <!-- TODO(p:commandButton event=action process=&#64;form update=vmpForm:messages acVmp detailPanel btnAdd btnEdit btnDelete btnSave btnCancel) bound to vmpController.save: ajax_update_target_static:btnDelete -->
      <!-- TODO(p:commandButton event=action process=&#64;form update=vmpForm:messages acVmp detailPanel btnAdd btnEdit btnDelete btnSave btnCancel) bound to vmpController.save: ajax_update_target_static:btnSave -->
      <!-- TODO(p:commandButton event=action process=&#64;form update=vmpForm:messages acVmp detailPanel btnAdd btnEdit btnDelete btnSave btnCancel) bound to vmpController.save: ajax_update_target_static:btnEdit -->
      <!-- TODO(p:commandButton event=action process=&#64;form update=vmpForm:messages acVmp detailPanel btnAdd btnEdit btnDelete btnSave btnCancel) bound to vmpController.save: ajax_update_target_static:btnCancel -->
      <!-- TODO(p:commandButton event=action process=&#64;form update=vmpForm:messages acVmp detailPanel btnAdd btnEdit btnDelete btnSave btnCancel) bound to vmpController.save: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acVmp detailPanel btnAdd btnEdit btnDelete btnSave btnCancel) bound to vmpController.cancel: ajax_update_target_static:btnAdd -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acVmp detailPanel btnAdd btnEdit btnDelete btnSave btnCancel) bound to vmpController.cancel: ajax_update_target_static:btnDelete -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acVmp detailPanel btnAdd btnEdit btnDelete btnSave btnCancel) bound to vmpController.cancel: ajax_update_target_static:btnSave -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acVmp detailPanel btnAdd btnEdit btnDelete btnSave btnCancel) bound to vmpController.cancel: ajax_update_target_static:btnEdit -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acVmp detailPanel btnAdd btnEdit btnDelete btnSave btnCancel) bound to vmpController.cancel: ajax_update_target_static:btnCancel -->
    </form>
  `,
})
export class VmpComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly itemsOptions2 = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    dosageForm: [null, [Validators.required]], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    category: [null, [Validators.required]], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    strengthOfAnIssueUnit: [0],
    strengthUnit: [null, [Validators.required]], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    issueUnit: [null, [Validators.required]], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    comments: [''],
    instructions: [''],
  });


  protected dosageFormController: { items: Record<string, string>[] } = { items: [] };

  protected pharmaceuticalItemCategoryController: { items: Record<string, string>[] } = { items: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly dosageFormControllerApi: DosageFormControllerApi,
    private readonly pharmaceuticalItemCategoryControllerApi: PharmaceuticalItemCategoryControllerApi,
    private readonly vmpControllerApi: VmpControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.dosageFormControllerApi.getItems().subscribe({
      next: (value) => { this.dosageFormController.items = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('dosageFormController.items', error); },
    });
    this.pharmaceuticalItemCategoryControllerApi.getItems().subscribe({
      next: (value) => { this.pharmaceuticalItemCategoryController.items = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmaceuticalItemCategoryController.items', error); },
    });
    this.dosageFormControllerApi.getItems().subscribe({
      next: (value) => { this.itemsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('dosageFormController.items items', error); },
    });
    this.pharmaceuticalItemCategoryControllerApi.getItems().subscribe({
      next: (value) => { this.itemsOptions2.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmaceuticalItemCategoryController.items items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('dosageForm', this.itemsOptions(), (item) => item.value);
    this.defaultFirstOption('category', this.itemsOptions2(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected setFilterToActive(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.vmpControllerApi.setFilterToActive().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_acVmp();
        this.reload_detailPanel();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('setFilterToActive', error);
        this.submitting.set(false);
      },
    });
  }

  protected setFilterToInactive(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.vmpControllerApi.setFilterToInactive().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_acVmp();
        this.reload_detailPanel();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('setFilterToInactive', error);
        this.submitting.set(false);
      },
    });
  }

  protected setFilterToAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.vmpControllerApi.setFilterToAll().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_acVmp();
        this.reload_detailPanel();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('setFilterToAll', error);
        this.submitting.set(false);
      },
    });
  }

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.vmpControllerApi.prepareAdd().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_acVmp();
        this.reload_detailPanel();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('prepareAdd', error);
        this.submitting.set(false);
      },
    });
  }

  protected edit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.vmpControllerApi.edit().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_detailPanel();
        this.reload_acVmp();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('edit', error);
        this.submitting.set(false);
      },
    });
  }

  protected delete(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.vmpControllerApi.delete().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_acVmp();
        this.reload_detailPanel();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('delete', error);
        this.submitting.set(false);
      },
    });
  }

  protected toggleVmpStatus(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.vmpControllerApi.toggleVmpStatus().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_acVmp();
        this.reload_detailPanel();
        this.reload_btnToggleStatus();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('toggleVmpStatus', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToVmpAuditEvents(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): control_condition_not_proven: disabled_with_required: vmpController.navigateToVmpAuditEvents
    // business logic not yet extracted for navigateToVmpAuditEvents — see eir::uir's module docs
    console.warn("navigateToVmpAuditEvents: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /vmp-audit-events; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/pharmacy/admin/vmp.xhtml)
    this.submitting.set(false);
  }

  protected navigateToVmpList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): control_condition_not_proven: disabled_with_required: vmpController.navigateToVmpList
    // business logic not yet extracted for navigateToVmpList — see eir::uir's module docs
    console.warn("navigateToVmpList: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /vmp-list; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/pharmacy/admin/vmp.xhtml)
    this.submitting.set(false);
  }

  protected save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): control_condition_not_proven: disabled_with_required: vmpController.save
    // business logic not yet extracted for save — see eir::uir's module docs
    console.warn("save: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected cancel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.vmpControllerApi.cancel().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_acVmp();
        this.reload_detailPanel();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('cancel', error);
        this.submitting.set(false);
      },
    });
  }

  private reload_acVmp(): void {
  }

  private reload_btnToggleStatus(): void {
  }

  private reload_detailPanel(): void {
    this.dosageFormControllerApi.getItems().subscribe({
      next: (value) => { this.dosageFormController.items = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('dosageFormController.items', error); },
    });
    this.pharmaceuticalItemCategoryControllerApi.getItems().subscribe({
      next: (value) => { this.pharmaceuticalItemCategoryController.items = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmaceuticalItemCategoryController.items', error); },
    });
  }

  protected confirmHeader = '';
  protected confirmMessage = '';
  private confirmed = '';

  /** Opens the confirmation of a command; Yes runs the command, No closes. */
  protected ask(dialog: HTMLDialogElement, header: string, message: string, command: string): void {
    this.confirmHeader = header;
    this.confirmMessage = message;
    this.confirmed = command;
    dialog.showModal();
  }

  protected answerConfirm(dialog: HTMLDialogElement, yes: boolean): void {
    dialog.close();
    const command = this.confirmed;
    this.confirmed = '';
    if (!yes) {
      return;
    }
    switch (command) {
      case 'delete':
        this.delete();
        break;
      case 'toggleVmpStatus':
        this.toggleVmpStatus();
        break;
      default:
        break;
    }
  }
}
