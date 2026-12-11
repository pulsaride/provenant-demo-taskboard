import { ChangeDetectionStrategy, Component, OnInit, OnDestroy } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { DataUploadControllerApi } from '../api/data-upload-controller.api';

@Component({
  selector: 'app-collecting-centre-special-fee-upload',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="uploadCollectingCentreSpecialFeeUpload()" data-legacy-body>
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
      <button type="submit" [disabled]="submitting()">Upload</button>
      <dialog id="dlg_statusDialog">
        <header>Status</header>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:draggable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(widget): p:autoComplete bound to institution not emitted: entity_converter_not_proven:force_selection_absent -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: class, filter, filterMatchMode -->
      <span>{{ displayValues.outputString }}</span>
      <!-- TODO(widget): p:dataTable bound to dataUploadController.itemFees not emitted: endpoint_not_available -->
      <!-- TODO(p:ajax event=itemSelect process=acInstitution update=gpDepartment) bound to dataUploadController.institution: ajax_owner_not_emitted -->
    </form>
  `,
})
export class CollectingCentreSpecialFeeUploadComponent implements OnInit, OnDestroy {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { outputString: string } = { outputString: '' };
  protected readonly form = this.fb.nonNullable.group({
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected dataUploadController: { outputString: string | null } = { outputString: null };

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
    this.dataUploadControllerApi.getOutputString().subscribe({
      next: (value) => { this.dataUploadController.outputString = value;  },
      error: (error: unknown) => { console.error('dataUploadController.outputString', error); },
    });
  }

  ngOnDestroy(): void {
    this.conversation.endView();
  }

  protected uploadCollectingCentreSpecialFeeUpload(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.dataUploadControllerApi.uploadCollectingCentreSpecialFeeUpload().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('uploadCollectingCentreSpecialFeeUpload', error);
        this.submitting.set(false);
      },
    });
  }

  protected show_statusDialog(): void {
    (document.getElementById('dlg_statusDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_statusDialog(): void {
    (document.getElementById('dlg_statusDialog') as HTMLDialogElement | null)?.close();
  }
}
