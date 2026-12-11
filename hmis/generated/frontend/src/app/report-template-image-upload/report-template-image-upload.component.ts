import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ReportFormatControllerApi } from '../api/report-format-controller.api';

@Component({
  selector: 'app-report-template-image-upload',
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
      <label>Template</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="current" formControlName="current">
        <option [ngValue]="null">Select Format</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to current not reproduced: class -->
      <label class="w-100">Page</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="uploadPage" formControlName="uploadPage">
        <!-- TODO(options): not emitted: item_mapping_unresolved -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to uploadPage not reproduced: class -->
      <label class="w-100">Type</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="viewImageType" formControlName="viewImageType">
        <option value="UPLOADIMAGE">Upload Image</option>
        <option value="URL">URL Image</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to viewImageType not reproduced: class -->
      <label>Image</label>
      <!-- TODO(widget): p:fileUpload bound to uploadedFile not emitted: widget_not_proven -->
      <label>Image URL</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="fileUrl" formControlName="fileUrl" class="w-100"></textarea>
      <button type="button" (click)="saveFileUrl()" [disabled]="submitting()">Upload URL Image</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="viewImageType" formControlName="viewImageType">
        <option value="UPLOADIMAGE">Upload Image</option>
        <option value="URL">URL Image</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to viewImageType not reproduced: class -->
      <button type="button" (click)="removeUrlFile()" [disabled]="submitting()">Remove URL Format</button>
      <!-- TODO(widget): p:graphicImage bound to fileUrl not emitted: widget_not_proven -->
      <button type="button" (click)="removeUploadedFile()" [disabled]="submitting()">Remove Upload Format</button>
      <!-- TODO(widget): p:graphicImage bound to image not emitted: widget_not_proven -->
      <!-- TODO(p:ajax event= process=lstSelect update=priview) bound to current: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=&#64;this update=priview option) bound to uploadPage: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=&#64;this update=option) bound to viewImageType: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=&#64;this update=view) bound to viewImageType: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class ReportTemplateImageUploadComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    current: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    uploadPage: [0],
    viewImageType: [''],
    fileUrl: [''],
  });


  protected reportFormatController: { items: Record<string, string>[]; uploadPage: number | null; uploadPageChoices: number[]; viewImageType: string | null; fileUrl: string | null } = { items: [], uploadPage: null, uploadPageChoices: [], viewImageType: null, fileUrl: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly reportFormatControllerApi: ReportFormatControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.reportFormatControllerApi.getItems().subscribe({
      next: (value) => { this.reportFormatController.items = value;  },
      error: (error: unknown) => { console.error('reportFormatController.items', error); },
    });
    this.reportFormatControllerApi.getUploadPage().subscribe({
      next: (value) => { this.reportFormatController.uploadPage = value; /* TODO(read): scalar_control_not_proven: reportFormatController.uploadPage */ },
      error: (error: unknown) => { console.error('reportFormatController.uploadPage', error); },
    });
    this.reportFormatControllerApi.getUploadPageChoices().subscribe({
      next: (value) => { this.reportFormatController.uploadPageChoices = value;  },
      error: (error: unknown) => { console.error('reportFormatController.uploadPageChoices', error); },
    });
    this.reportFormatControllerApi.getViewImageType().subscribe({
      next: (value) => { this.reportFormatController.viewImageType = value; if (value != null) { this.form.patchValue({ viewImageType: value }); } },
      error: (error: unknown) => { console.error('reportFormatController.viewImageType', error); },
    });
    this.reportFormatControllerApi.getFileUrl().subscribe({
      next: (value) => { this.reportFormatController.fileUrl = value; if (value != null) { this.form.patchValue({ fileUrl: value }); } },
      error: (error: unknown) => { console.error('reportFormatController.fileUrl', error); },
    });
  }

  protected saveFileUrl(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: reportFormatController.saveFileUrl
    // business logic not yet extracted for saveFileUrl — see eir::uir's module docs
    console.warn("saveFileUrl: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected removeUrlFile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: reportFormatController.removeUrlFile
    // business logic not yet extracted for removeUrlFile — see eir::uir's module docs
    console.warn("removeUrlFile: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected removeUploadedFile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: reportFormatController.removeUploadedFile
    // business logic not yet extracted for removeUploadedFile — see eir::uir's module docs
    console.warn("removeUploadedFile: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
