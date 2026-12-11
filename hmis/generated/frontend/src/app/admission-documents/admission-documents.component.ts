import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { BhtSummeryControllerApi } from '../api/bht-summery-controller.api';
import { InwardDocumentUploadControllerApi } from '../api/inward-document-upload-controller.api';
import { InwardDocumentUploadControllerSelectedDocumentView, InwardDocumentUploadControllerUploadDocumentRequest, UploadType } from '../api/models';

@Component({
  selector: 'app-admission-documents',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g59') && gates.gate('g1')) {
        <app-ezcomp-login></app-ezcomp-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g61')) {
        <app-menu></app-menu>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g60')) {
        <app-admin-change-password></app-admin-change-password>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1521')) {
        <app-my-authenticator></app-my-authenticator>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1518')) {
        <app-select-department></app-select-department>
      }
      @if (gates.gate('g66') && gates.gate('g1515')) {
        <app-first-login></app-first-login>
      }
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <button type="button" (click)="navigateToInpatientProfile()" [disabled]="submitting()">Back</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="selectedUploadType" formControlName="selectedUploadType">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of inwardUploadTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to selectedUploadType not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="comments" formControlName="comments" class="w-100" placeholder="Enter any notes about this document..." rows="2"></textarea>
      <!-- TODO(widget-attributes): attributes bound to comments not reproduced: autoResize -->
      <!-- TODO(widget): p:fileUpload bound to file not emitted: widget_not_proven -->
      <button type="button" (click)="uploadDocument()" [disabled]="submitting()">Upload</button>
      <!-- TODO(widget): p:dataTable bound to inwardDocumentUploadController.documents not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dialog bound to  not emitted: dialog_attributes_unsupported:header -->
      <dialog id="provenant_confirm" #confirmDialog>
        <header>{{ confirmHeader }}</header>
        <p>{{ confirmMessage }}</p>
        <button type="button" (click)="answerConfirm(confirmDialog, true)">Yes</button>
        <button type="button" (click)="answerConfirm(confirmDialog, false)">No</button>
      </dialog>
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:hideEffect -->
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:showEffect -->
      <dialog id="dlg_emailDocDialog">
        <header>Send Document by Email</header>
        <div class="p-3">
          <div class="mb-3">
            <label>Document: </label>
            <span>{{ displayValues.fileName }}</span>
          </div>
          <div class="mb-3">
            <label for="emailRecipient" class="form-label">Email Address:</label>
            <input id="emailRecipient" type="text" formControlName="emailRecipient" class="w-100" placeholder="Enter email address" />
            <!-- TODO(widget-attributes): attributes bound to emailRecipient not reproduced: validation_message:requiredMessage -->
          </div>
          <div class="mb-3"><small class="text-muted">The document will be attached to the email along with a cover note.</small></div>
          <div class="d-flex justify-content-end gap-2">
            <!-- TODO(ui_text): command_text_not_carried -->
            <!-- TODO(ui_text): command_attribute_not_carried:oncomplete -->
            <button type="button" (click)="sendDocumentEmail()" [disabled]="submitting()">Send Email</button>
          </div>
        </div>
        <button type="button" (click)="hide_emailDocDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(p:commandButton class=ui-button-success me-1 event=action oncomplete=PF(&#39;dlgView&#39;).show() process=&#64;this update=:formDocuments:dlgViewContent) bound to inwardDocumentUploadController.viewDocument: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-success me-1 event=action oncomplete=PF(&#39;dlgView&#39;).show() process=&#64;this update=:formDocuments:dlgViewContent) bound to inwardDocumentUploadController.viewDocument: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton class=ui-button-secondary me-1 event=action oncomplete=PF(&#39;emailDocDialog&#39;).show(); process=&#64;this update=:emailDocDialogForm) bound to inwardDocumentUploadController.prepareEmailDialog: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action process=&#64;this update=tblDocuments growl) bound to inwardDocumentUploadController.removeDocument: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;emailDocDialog&#39;).hide();) bound to offset:12963: ajax_owner_not_emitted -->
    </form>
  `,
})
export class AdmissionDocumentsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly inwardUploadTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fileName: string } = { fileName: '' };
  protected readonly form = this.fb.nonNullable.group({
    selectedUploadType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    comments: [''],
    emailRecipient: ['', [Validators.required]],
  });


  protected inwardDocumentUploadController: { selectedUploadType: UploadType | null; inwardUploadTypes: Record<string, string>[]; comments: string | null; selectedDocument: InwardDocumentUploadControllerSelectedDocumentView | null; emailRecipient: string | null } = { selectedUploadType: null, inwardUploadTypes: [], comments: null, selectedDocument: null, emailRecipient: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly bhtSummeryControllerApi: BhtSummeryControllerApi,
    private readonly inwardDocumentUploadControllerApi: InwardDocumentUploadControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-admission-documents-xhtml');
    this.inwardDocumentUploadControllerApi.getSelectedUploadType().subscribe({
      next: (value) => { this.inwardDocumentUploadController.selectedUploadType = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardDocumentUploadController.selectedUploadType', error); },
    });
    this.inwardDocumentUploadControllerApi.getInwardUploadTypes().subscribe({
      next: (value) => { this.inwardDocumentUploadController.inwardUploadTypes = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardDocumentUploadController.inwardUploadTypes', error); },
    });
    this.inwardDocumentUploadControllerApi.getComments().subscribe({
      next: (value) => { this.inwardDocumentUploadController.comments = value; if (value != null) { this.form.patchValue({ comments: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardDocumentUploadController.comments', error); },
    });
    this.inwardDocumentUploadControllerApi.getSelectedDocument().subscribe({
      next: (value) => { this.inwardDocumentUploadController.selectedDocument = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardDocumentUploadController.selectedDocument', error); },
    });
    this.inwardDocumentUploadControllerApi.getEmailRecipient().subscribe({
      next: (value) => { this.inwardDocumentUploadController.emailRecipient = value; if (value != null) { this.form.patchValue({ emailRecipient: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardDocumentUploadController.emailRecipient', error); },
    });
    this.inwardDocumentUploadControllerApi.getInwardUploadTypes().subscribe({
      next: (value) => { this.inwardUploadTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardDocumentUploadController.inwardUploadTypes items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('selectedUploadType', this.inwardUploadTypesOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected navigateToInpatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/admission_documents.xhtml)
    this.bhtSummeryControllerApi.navigateToInpatientProfile().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInpatientProfile', error);
        this.submitting.set(false);
      },
    });
  }

  protected uploadDocument(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { comments: this.form.getRawValue().comments, selectedUploadType: this.form.getRawValue().selectedUploadType } as unknown as InwardDocumentUploadControllerUploadDocumentRequest;
    this.inwardDocumentUploadControllerApi.uploadDocument(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('uploadDocument', error);
        this.submitting.set(false);
      },
    });
  }

  protected sendDocumentEmail(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body: string = this.form.getRawValue().emailRecipient;
    this.inwardDocumentUploadControllerApi.sendDocumentEmail(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('sendDocumentEmail', error);
        this.submitting.set(false);
      },
    });
  }

  protected show_emailDocDialog(): void {
    (document.getElementById('dlg_emailDocDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_emailDocDialog(): void {
    (document.getElementById('dlg_emailDocDialog') as HTMLDialogElement | null)?.close();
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
      default:
        break;
    }
  }
}
