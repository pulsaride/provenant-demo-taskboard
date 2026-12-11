import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { ConversationContext } from '../api/conversation';
import { DataUploadControllerApi } from '../api/data-upload-controller.api';
import { ItemFeeManagerApi } from '../api/item-fee-manager.api';

@Component({
  selector: 'app-download-item-fees-for-collecting-centres',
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
      <!-- TODO(widget): p:autoComplete bound to collectingCentre not emitted: widget_attributes_unsupported (maxResults) -->
      <button type="button" class="ui-button-primary m-2" (click)="fillForCollectingCentreItemFees()" [disabled]="submitting()">Fill</button>
      <button type="button" class="ui-button-primary m-2" (click)="updateFeesForListFees()" [disabled]="submitting()">Update Fee Totals</button>
      <button type="button" class="ui-button-success m-2" (click)="downloadBaseItemFeesAsExcel()" [disabled]="submitting()">Download Collecting Centre Specific Fees as Excel</button>
      <!-- TODO(widget): p:fileUpload bound to file not emitted: widget_not_proven -->
      <button type="button" (click)="uploadAddReplaceFeesFromId()" [disabled]="submitting()">Upload and Replace Fee Values</button>
      <button type="button" class="ui-button-primary m-2" (click)="updateFeesForCcFees()" [disabled]="submitting()">Update Fee Totals</button>
      <!-- TODO(widget): p:dataTable bound to itemFeeManager.itemFees not emitted: table_attributes_unsupported (column:sortBy) -->
    </form>
  `,
})
export class DownloadItemFeesForCollectingCentresComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly conversation: ConversationContext,
    private readonly dataUploadControllerApi: DataUploadControllerApi,
    private readonly itemFeeManagerApi: ItemFeeManagerApi,
  ) {}

  protected fillForCollectingCentreItemFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: itemFeeManager.fillForCollectingCentreItemFees
    // business logic not yet extracted for fillForCollectingCentreItemFees — see eir::uir's module docs
    console.warn("fillForCollectingCentreItemFees: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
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

  protected updateFeesForCcFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemFeeManagerApi.updateFeesForCcFees().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('updateFeesForCcFees', error);
        this.submitting.set(false);
      },
    });
  }
}
