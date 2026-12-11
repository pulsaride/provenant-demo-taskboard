import { ChangeDetectionStrategy, Component, OnInit, OnDestroy } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { DataUploadControllerApi } from '../api/data-upload-controller.api';

@Component({
  selector: 'app-pharmacy-item-import-with-stock',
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
      <!-- TODO(widget): p:fileUpload bound to file not emitted: widget_not_proven -->
      <button type="button" (click)="importToExcelWithStock()" [disabled]="submitting()">Submit</button>
      <button type="button" class="ui-button-success ml-2" (click)="importToExcelWithStockNewDirectPurchase()" [disabled]="submitting()">Submit to New Direct Purchase</button>
      <button type="button" class="ui-button-warning ml-2" (click)="checkStockUploadErrors()" [disabled]="submitting()">Check Errors</button>
      <button type="button" class="ui-button-success ml-2" (click)="uploadStockSkipErrors()" [disabled]="submitting()">Upload Stock</button>
      <span>{{ displayValues.uploadErrorDetails }}</span>
      <!-- TODO(widget): p:fileDownload bound to templateForPharmacyItemImportWithStock not emitted: widget_not_proven -->
    </form>
  `,
})
export class PharmacyItemImportWithStockComponent implements OnInit, OnDestroy {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { uploadErrorDetails: string } = { uploadErrorDetails: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected dataUploadController: { uploadErrorDetails: string | null } = { uploadErrorDetails: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly dataUploadControllerApi: DataUploadControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.dataUploadControllerApi.getUploadErrorDetails().subscribe({
      next: (value) => { this.dataUploadController.uploadErrorDetails = value;  },
      error: (error: unknown) => { console.error('dataUploadController.uploadErrorDetails', error); },
    });
  }

  ngOnDestroy(): void {
    this.conversation.endView();
  }

  protected importToExcelWithStock(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/pharmacy/pharmacy_item_import_with_stock.xhtml)
    this.dataUploadControllerApi.importToExcelWithStock().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('importToExcelWithStock', error);
        this.submitting.set(false);
      },
    });
  }

  protected importToExcelWithStockNewDirectPurchase(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/pharmacy/pharmacy_item_import_with_stock.xhtml)
    this.dataUploadControllerApi.importToExcelWithStockNewDirectPurchase().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('importToExcelWithStockNewDirectPurchase', error);
        this.submitting.set(false);
      },
    });
  }

  protected checkStockUploadErrors(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/pharmacy/pharmacy_item_import_with_stock.xhtml)
    this.dataUploadControllerApi.checkStockUploadErrors().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('checkStockUploadErrors', error);
        this.submitting.set(false);
      },
    });
  }

  protected uploadStockSkipErrors(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/pharmacy/pharmacy_item_import_with_stock.xhtml)
    this.dataUploadControllerApi.uploadStockSkipErrors().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('uploadStockSkipErrors', error);
        this.submitting.set(false);
      },
    });
  }
}
