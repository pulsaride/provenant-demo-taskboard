import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { LabReportExportImportControllerApi } from '../api/lab-report-export-import-controller.api';
import { LabReportExportImportControllerUploadedSuccessItemsView } from '../api/models';

@Component({
  selector: 'app-import-report-format',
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
      <div class="ui-growl ui-widget">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
            </div>
          </div>
        }
      </div>
      <button type="button" (click)="makeNull()" [disabled]="submitting()">New Format Upload </button>
      <!-- TODO(widget): p:autoComplete bound to current not emitted: entity_converter_not_proven:converter_attribute (converter, maxResults) -->
      <!-- TODO(widget): p:fileUpload bound to file not emitted: widget_not_proven -->
      <button type="button" (click)="importFormat()" [disabled]="submitting()">Format Upload </button>
      <label>Item Name</label>
      <label>Item Type</label>
      <label>Item Value Type</label>
      <label>Retired</label>
      @for (ii of labReportExportImportController.uploadedSuccessItems; track $index) {
      <!-- TODO(widget): element bound to labReportExportImportController.uploadedSuccessItems not emitted: not_modelled_in_repeat -->
      <!-- TODO(widget): element bound to labReportExportImportController.uploadedSuccessItems not emitted: not_modelled_in_repeat -->
      <!-- TODO(widget): element bound to labReportExportImportController.uploadedSuccessItems not emitted: not_modelled_in_repeat -->
      <!-- TODO(widget): element bound to labReportExportImportController.uploadedSuccessItems not emitted: not_modelled_in_repeat -->
      }
    </form>
  `,
})
export class ImportReportFormatComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected labReportExportImportController: { uploadedSuccessItems: LabReportExportImportControllerUploadedSuccessItemsView[] } = { uploadedSuccessItems: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly labReportExportImportControllerApi: LabReportExportImportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.labReportExportImportControllerApi.getUploadedSuccessItems().subscribe({
      next: (value) => { this.labReportExportImportController.uploadedSuccessItems = value;  },
      error: (error: unknown) => { console.error('labReportExportImportController.uploadedSuccessItems', error); },
    });
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.labReportExportImportControllerApi.makeNull().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('makeNull', error);
        this.submitting.set(false);
      },
    });
  }

  protected importFormat(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: labReportExportImportController.importFormat
    // business logic not yet extracted for importFormat — see eir::uir's module docs
    console.warn("importFormat: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
