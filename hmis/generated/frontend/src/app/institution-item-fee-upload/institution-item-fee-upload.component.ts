import { ChangeDetectionStrategy, Component, OnInit, OnDestroy } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { DataUploadControllerApi } from '../api/data-upload-controller.api';
import { DataUploadControllerRejecteditemFeesView } from '../api/models';

@Component({
  selector: 'app-institution-item-fee-upload',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="uploadInstitutionItemFees()" data-legacy-body>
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
      <button type="submit" [disabled]="submitting()">Upload </button>
      <!-- TODO(widget): p:dataTable bound to dataUploadController.uploadeditemFees not emitted: endpoint_not_available -->
      <table>
        <thead>
          <tr>
            <th style="width: 5em;">#</th>
            <th style="width: 10em;">Code</th>
            <th>Name</th>
          </tr>
        </thead>
        <tbody>
          @for (rb of dataUploadController.rejecteditemFees; track $index) {
            <tr>
              <td>
                  <!-- TODO(ui_text): output_label_text_not_carried -->
              </td>
              <td>
      <!-- TODO(widget): element bound to dataUploadController.rejecteditemFees not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to dataUploadController.rejecteditemFees not emitted: not_modelled_in_repeat -->
              </td>
            </tr>
          }
        </tbody>
      </table>
    </form>
  `,
})
export class InstitutionItemFeeUploadComponent implements OnInit, OnDestroy {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected dataUploadController: { rejecteditemFees: DataUploadControllerRejecteditemFeesView[] } = { rejecteditemFees: [] };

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
    this.dataUploadControllerApi.getRejecteditemFees().subscribe({
      next: (value) => { this.dataUploadController.rejecteditemFees = value;  },
      error: (error: unknown) => { console.error('dataUploadController.rejecteditemFees', error); },
    });
  }

  ngOnDestroy(): void {
    this.conversation.endView();
  }

  protected uploadInstitutionItemFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.dataUploadControllerApi.uploadInstitutionItemFees().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('uploadInstitutionItemFees', error);
        this.submitting.set(false);
      },
    });
  }
}
