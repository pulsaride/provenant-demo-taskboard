import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { UploadControllerApi } from '../api/upload-controller.api';
import { UploadControllerSaveRequest, UploadControllerSelectedView, UploadControllerUploadRequest } from '../api/models';

@Component({
  selector: 'app-webcontent-upload',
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
      <button type="button" (click)="save()" [disabled]="submitting()">Save </button>
      <label for="name" class="form form-label">Name</label>
      <input id="name" type="text" formControlName="name" class="form form-control" />
      <label for="orderNo" class="form form-label">Order</label>
      <input id="orderNo" type="text" formControlName="orderNo" class="form form-control" />
      <!-- TODO(widget): p:graphicImage bound to imageByUploadId not emitted: widget_not_proven -->
      <!-- TODO(widget): f:param bound to idStr not emitted: widget_not_proven -->
      <!-- TODO(widget): p:fileUpload bound to file not emitted: widget_not_proven -->
      <button type="button" (click)="upload()" [disabled]="submitting()">Submit</button>
      <!-- TODO(p:commandButton class=form ui-button-warning my-2 event=action) bound to uploadController.save: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class WebcontentUploadComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    name: [''],
    orderNo: [0],
  });


  protected uploadController: { selected: UploadControllerSelectedView | null } = { selected: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly uploadControllerApi: UploadControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.uploadControllerApi.getSelected().subscribe({
      next: (value) => { this.uploadController.selected = value; if (value) { this.form.patchValue(value as unknown as typeof this.form.value); } },
      error: (error: unknown) => { console.error('uploadController.selected', error); },
    });
  }

  protected save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: uploadController.save
    // business logic not yet extracted for save — see eir::uir's module docs
    console.warn("save: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/webcontent/upload.xhtml)
    this.submitting.set(false);
  }

  protected upload(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/webcontent/upload.xhtml)
    const body = { selectedWebContentName: this.form.getRawValue().name, selectedWebContentOrderNo: this.form.getRawValue().orderNo } as unknown as UploadControllerUploadRequest;
    this.uploadControllerApi.upload(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('upload', error);
        this.submitting.set(false);
      },
    });
  }
}
