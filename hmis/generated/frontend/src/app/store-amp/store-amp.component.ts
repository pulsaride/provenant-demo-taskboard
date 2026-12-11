import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { DosageFormControllerApi } from '../api/dosage-form-controller.api';
import { StoreAmpControllerApi } from '../api/store-amp-controller.api';

@Component({
  selector: 'app-store-amp',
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
      <div class="ui-growl ui-widget" id="msg">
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
      <!-- TODO(widget): p:autoComplete bound to selectedAmpDto not emitted: entity_converter_not_proven:source_shape (converter, maxResults, queryDelay) -->
      <button type="button" class="ui-button-success m-1" (click)="prepareAdd()" [disabled]="submitting()">Add New</button>
      <button type="button" class="ui-button-warning m-1" (click)="edit()" [disabled]="submitting()">Edit Selected</button>
      <button type="button" class="ui-button-danger m-1" (click)="ask(confirmDialog, 'Confirm Delete', 'Are you sure you want to delete this Store AMP record?', 'delete')" [disabled]="submitting()">Delete Selected </button>
      <!-- TODO(widget): p:commandButton bound to toggleStatusButtonText not emitted: widget_not_proven -->
      <button type="button" (click)="ask(confirmDialog, 'Confirm Status Change', '', 'toggleAmpStatus')" [disabled]="submitting()">toggleAmpStatus</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" class="ui-button-info m-1" (click)="navigateToAmpAuditEvents()" [disabled]="submitting()">Audit History</button>
      <button type="button" class="ui-button-secondary m-1" (click)="navigateToStoreAmpList()" [disabled]="submitting()">All AMPs List</button>
      <button type="button" class="ui-button-success" (click)="save()" [disabled]="submitting()">Save</button>
      <button type="button" class="ui-button-secondary" (click)="cancel()" [disabled]="submitting()">Cancel</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="form-control" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: validation_message:requiredMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="code" type="text" formControlName="code" class="form-control" />
      <button type="button" (click)="generateCode()" [disabled]="submitting()">generateCode</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="barcode" type="text" formControlName="barcode" class="form-control" />
      <!-- TODO(widget): p:autoComplete bound to vmp not emitted: entity_converter_not_proven:converter_attribute (converter) -->
      <label>Dosage Form</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="dosageForm" formControlName="dosageForm">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of itemsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to dosageForm not reproduced: filter, validation_message:requiredMessage -->
      <!-- TODO(widget): p:autoComplete bound to category not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="numberOfDaysToMarkAsShortExpiary" type="text" formControlName="numberOfDaysToMarkAsShortExpiary" class="form-control" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="strengthOfAnIssueUnit" type="text" formControlName="strengthOfAnIssueUnit" class="form-control" placeholder="Enter strength value" />
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="strengthUnit" formControlName="strengthUnit">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to strengthUnit not reproduced: filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="issueUnit" formControlName="issueUnit">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to issueUnit not reproduced: filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="discountAllowed" type="checkbox" formControlName="discountAllowed" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="refundsAllowed" type="checkbox" formControlName="refundsAllowed" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="consumptionAllowed" type="checkbox" formControlName="consumptionAllowed" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="allowFractions" type="checkbox" formControlName="allowFractions" />
      <dialog id="provenant_confirm" #confirmDialog>
        <header>{{ confirmHeader }}</header>
        <p>{{ confirmMessage }}</p>
        <button type="button" (click)="answerConfirm(confirmDialog, true)">Yes</button>
        <button type="button" (click)="answerConfirm(confirmDialog, false)">No</button>
      </dialog>
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:hideEffect -->
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:showEffect -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acAmp detailPanel statusFilterPanel actionButtons) bound to storeAmpController.setFilterToActive: ajax_update_target_static:statusFilterPanel -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acAmp detailPanel statusFilterPanel actionButtons) bound to storeAmpController.setFilterToInactive: ajax_update_target_static:statusFilterPanel -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acAmp detailPanel statusFilterPanel actionButtons) bound to storeAmpController.setFilterToAll: ajax_update_target_static:statusFilterPanel -->
      <!-- TODO(p:ajax event=itemSelect process=&#64;this update=detailPanel actionButtons) bound to storeAmpController.selectedAmpDto: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acAmp detailPanel actionButtons statusFilterPanel) bound to storeAmpController.prepareAdd: ajax_update_target_static:statusFilterPanel -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=detailPanel acAmp actionButtons statusFilterPanel) bound to storeAmpController.edit: ajax_update_target_static:statusFilterPanel -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=form:msg acAmp detailPanel actionButtons statusFilterPanel) bound to storeAmpController.delete: ajax_update_target_static:statusFilterPanel -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=form:msg acAmp detailPanel actionButtons statusFilterPanel filterStatusLabel) bound to storeAmpController.toggleAmpStatus: ajax_update_target_static:statusFilterPanel -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=form:msg acAmp detailPanel actionButtons statusFilterPanel filterStatusLabel) bound to storeAmpController.toggleAmpStatus: ajax_update_target_static:filterStatusLabel -->
      <!-- TODO(p:commandButton event=action process=&#64;form update=form:msg acAmp detailPanel actionButtons statusFilterPanel) bound to storeAmpController.save: ajax_update_target_static:statusFilterPanel -->
      <!-- TODO(p:commandButton event=action process=&#64;form update=form:msg acAmp detailPanel actionButtons statusFilterPanel) bound to storeAmpController.save: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acAmp detailPanel actionButtons statusFilterPanel) bound to storeAmpController.cancel: ajax_update_target_static:statusFilterPanel -->
      <!-- TODO(p:ajax event=itemSelect update=dosageInfo txtShortExpiary) bound to storeAmpController.current.vmp: ajax_owner_not_emitted -->
    </form>
  `,
})
export class StoreAmpComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    code: [''],
    barcode: [''],
    dosageForm: [null, [Validators.required]], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    numberOfDaysToMarkAsShortExpiary: [0],
    strengthOfAnIssueUnit: [0],
    strengthUnit: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    issueUnit: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    discountAllowed: [null as boolean | null],
    refundsAllowed: [false],
    consumptionAllowed: [false],
    allowFractions: [false],
  });


  protected dosageFormController: { items: Record<string, string>[] } = { items: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly dosageFormControllerApi: DosageFormControllerApi,
    private readonly storeAmpControllerApi: StoreAmpControllerApi,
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
    this.dosageFormControllerApi.getItems().subscribe({
      next: (value) => { this.itemsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('dosageFormController.items items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('dosageForm', this.itemsOptions(), (item) => item.value);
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
    this.storeAmpControllerApi.setFilterToActive().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_acAmp();
        this.reload_detailPanel();
        this.reload_actionButtons();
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
    this.storeAmpControllerApi.setFilterToInactive().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_acAmp();
        this.reload_detailPanel();
        this.reload_actionButtons();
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
    this.storeAmpControllerApi.setFilterToAll().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_acAmp();
        this.reload_detailPanel();
        this.reload_actionButtons();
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
    this.storeAmpControllerApi.prepareAdd().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_acAmp();
        this.reload_detailPanel();
        this.reload_actionButtons();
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
    this.storeAmpControllerApi.edit().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_detailPanel();
        this.reload_acAmp();
        this.reload_actionButtons();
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
    this.storeAmpControllerApi.delete().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_acAmp();
        this.reload_detailPanel();
        this.reload_actionButtons();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('delete', error);
        this.submitting.set(false);
      },
    });
  }

  protected toggleAmpStatus(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.storeAmpControllerApi.toggleAmpStatus().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_acAmp();
        this.reload_detailPanel();
        this.reload_actionButtons();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('toggleAmpStatus', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAmpAuditEvents(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: storeAmpController.navigateToAmpAuditEvents
    // business logic not yet extracted for navigateToAmpAuditEvents — see eir::uir's module docs
    console.warn("navigateToAmpAuditEvents: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /store-amp-audit-events; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/pharmacy/admin/store_amp.xhtml)
    this.submitting.set(false);
  }

  protected navigateToStoreAmpList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: storeAmpController.navigateToStoreAmpList
    // business logic not yet extracted for navigateToStoreAmpList — see eir::uir's module docs
    console.warn("navigateToStoreAmpList: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /store-amp-list; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/pharmacy/admin/store_amp.xhtml)
    this.submitting.set(false);
  }

  protected save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: storeAmpController.save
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
    this.storeAmpControllerApi.cancel().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_acAmp();
        this.reload_detailPanel();
        this.reload_actionButtons();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('cancel', error);
        this.submitting.set(false);
      },
    });
  }

  protected generateCode(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.storeAmpControllerApi.generateCode().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_ampCode();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('generateCode', error);
        this.submitting.set(false);
      },
    });
  }

  private reload_acAmp(): void {
  }

  private reload_actionButtons(): void {
  }

  private reload_ampCode(): void {
  }

  private reload_detailPanel(): void {
    this.dosageFormControllerApi.getItems().subscribe({
      next: (value) => { this.dosageFormController.items = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('dosageFormController.items', error); },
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
      case 'toggleAmpStatus':
        this.toggleAmpStatus();
        break;
      default:
        break;
    }
  }
}
