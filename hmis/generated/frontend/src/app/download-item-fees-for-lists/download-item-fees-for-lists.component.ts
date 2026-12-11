import { ChangeDetectionStrategy, Component, OnInit, OnDestroy } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { ConversationContext } from '../api/conversation';
import { CategoryControllerApi } from '../api/category-controller.api';
import { DataUploadControllerApi } from '../api/data-upload-controller.api';
import { ItemFeeManagerApi } from '../api/item-fee-manager.api';
import { ItemFeeManagerFillFeeListItemFeesRequest, ItemFeeManagerOnFeeListChangeRequest } from '../api/models';

@Component({
  selector: 'app-download-item-fees-for-lists',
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
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="feeListType" formControlName="feeListType" (change)="ajax_feeListType_change()">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of feeListTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to feeListType not reproduced: filter, filterMatchMode -->
      <button type="button" class="ui-button-primary ui-button-lg" (click)="fillFeeListItemFees()" [disabled]="submitting()">Fill List Fees </button>
      <button type="button" class="ui-button-warning ui-button-lg" (click)="updateFeesForListFees()" [disabled]="submitting()">Update Totals </button>
      <!-- TODO(widget): output bound to itemFeeManager.feeListType.name not emitted: endpoint_not_available -->
      <button type="button" class="ui-button-success ui-button-lg w-100" (click)="downloadBaseItemFeesAsExcel()" [disabled]="submitting()">Download List Fees Excel </button>
      <!-- TODO(widget): p:fileUpload bound to file not emitted: widget_not_proven -->
      <button type="button" class="ui-button-primary" (click)="uploadAddReplaceFeesFromId()" [disabled]="submitting()">Upload &amp; Replace </button>
      <!-- TODO(widget): p:dataTable bound to itemFeeManager.itemFees not emitted: table_attributes_unsupported (column:headerText, column:sortBy) -->
    </form>
  `,
})
export class DownloadItemFeesForListsComponent implements OnInit, OnDestroy {
  protected readonly submitting = signal(false);

  protected readonly feeListTypesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    feeListType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected categoryController: { feeListTypes: Record<string, string>[] } = { feeListTypes: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly conversation: ConversationContext,
    private readonly categoryControllerApi: CategoryControllerApi,
    private readonly dataUploadControllerApi: DataUploadControllerApi,
    private readonly itemFeeManagerApi: ItemFeeManagerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.categoryControllerApi.getFeeListTypes().subscribe({
      next: (value) => { this.categoryController.feeListTypes = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('categoryController.feeListTypes', error); },
    });
    this.categoryControllerApi.getFeeListTypes().subscribe({
      next: (value) => { this.feeListTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('categoryController.feeListTypes items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('feeListType', this.feeListTypesOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  ngOnDestroy(): void {
    this.conversation.endView();
  }

  protected fillFeeListItemFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { feeListType: this.form.getRawValue().feeListType } as unknown as ItemFeeManagerFillFeeListItemFeesRequest;
    this.itemFeeManagerApi.fillFeeListItemFees(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('fillFeeListItemFees', error);
        this.submitting.set(false);
      },
    });
  }

  protected updateFeesForListFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: itemFeeManager.updateFeesForListFees
    // business logic not yet extracted for updateFeesForListFees — see eir::uir's module docs
    console.warn("updateFeesForListFees: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected downloadBaseItemFeesAsExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemFeeManagerApi.downloadBaseItemFeesAsExcel().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('downloadBaseItemFeesAsExcel', error);
        this.submitting.set(false);
      },
    });
  }

  protected uploadAddReplaceFeesFromId(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.dataUploadControllerApi.uploadAddReplaceFeesFromId().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('uploadAddReplaceFeesFromId', error);
        this.submitting.set(false);
      },
    });
  }

  protected ajax_feeListType_change(): void {
    if (this.form.controls['feeListType'].invalid) {
      this.form.controls['feeListType'].markAsTouched();
      return;
    }
    const body = { feeListType: this.form.getRawValue().feeListType } as unknown as ItemFeeManagerOnFeeListChangeRequest;
    this.itemFeeManagerApi.onFeeListChange(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_dataForm();
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('onFeeListChange', error);
      },
    });
  }

  private reload_dataForm(): void {
  }
}
