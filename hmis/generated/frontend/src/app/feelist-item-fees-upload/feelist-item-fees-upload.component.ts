import { ChangeDetectionStrategy, Component, OnInit, OnDestroy } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { ConversationContext } from '../api/conversation';
import { CategoryControllerApi } from '../api/category-controller.api';
import { DataUploadControllerApi } from '../api/data-upload-controller.api';
import { DataUploadControllerClearUploadErrorsRequest, DataUploadControllerUploadFeeListItemFeesRequest } from '../api/models';

@Component({
  selector: 'app-feelist-item-fees-upload',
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
      <label for="selectedFeeList" class="fw-bold">Select Fee List:</label>
      <select id="selectedFeeList" formControlName="selectedFeeList">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of feeListTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to selectedFeeList not reproduced: filter, filterMatchMode -->
      <!-- TODO(widget): output bound to dataUploadController.selectedFeeList.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:fileUpload bound to file not emitted: widget_not_proven -->
      <button type="button" class="ui-button-success ui-button-lg w-100" (click)="uploadFeeListItemFees()" [disabled]="submitting()">Upload &amp; Process</button>
      <label class="form-label fw-bold">Error Details:</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="uploadErrorDetails" formControlName="uploadErrorDetails" class="form-control" cols="100" readonly rows="15"></textarea>
      <button type="button" (click)="clearUploadErrors()" [disabled]="submitting()">Clear Errors</button>
      <!-- TODO(p:ajax event=change update=uploadSection) bound to selectedFeeList: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class FeelistItemFeesUploadComponent implements OnInit, OnDestroy {
  protected readonly submitting = signal(false);

  protected readonly feeListTypesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    selectedFeeList: [null, [Validators.required]], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    uploadErrorDetails: [''],
  });


  protected categoryController: { feeListTypes: Record<string, string>[] } = { feeListTypes: [] };

  protected dataUploadController: { uploadErrorDetails: string | null } = { uploadErrorDetails: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly conversation: ConversationContext,
    private readonly categoryControllerApi: CategoryControllerApi,
    private readonly dataUploadControllerApi: DataUploadControllerApi,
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
    this.dataUploadControllerApi.getUploadErrorDetails().subscribe({
      next: (value) => { this.dataUploadController.uploadErrorDetails = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('dataUploadController.uploadErrorDetails', error); },
    });
    this.categoryControllerApi.getFeeListTypes().subscribe({
      next: (value) => { this.feeListTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('categoryController.feeListTypes items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('selectedFeeList', this.feeListTypesOptions(), (item) => item.value);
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

  protected uploadFeeListItemFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { selectedFeeList: this.form.getRawValue().selectedFeeList } as unknown as DataUploadControllerUploadFeeListItemFeesRequest;
    this.dataUploadControllerApi.uploadFeeListItemFees(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_errorSection();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('uploadFeeListItemFees', error);
        this.submitting.set(false);
      },
    });
  }

  protected clearUploadErrors(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { selectedFeeList: this.form.getRawValue().selectedFeeList } as unknown as DataUploadControllerClearUploadErrorsRequest;
    this.dataUploadControllerApi.clearUploadErrors(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_errorSection();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('clearUploadErrors', error);
        this.submitting.set(false);
      },
    });
  }

  private reload_errorSection(): void {
    this.dataUploadControllerApi.getUploadErrorDetails().subscribe({
      next: (value) => { this.dataUploadController.uploadErrorDetails = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('dataUploadController.uploadErrorDetails', error); },
    });
  }
}
