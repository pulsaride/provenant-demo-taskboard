import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { InwardFormControllerApi } from '../api/inward-form-controller.api';
import { InwardFormControllerCurrentEntryView } from '../api/models';

@Component({
  selector: 'app-admission-forms',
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
      <div class="ui-growl ui-widget" id="growl">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-growl' + '-detail'">{{ message.detail }}</span>}</div>
            </div>
          </div>
        }
      </div>
      <!-- TODO(widget): output bound to inwardFormController.patientEncounter.patient.person.nameWithTitle not emitted: endpoint_not_available -->
      <button type="button" class="ui-button-flat" (click)="navigateBackToAdmissionProfile()" [disabled]="submitting()">Back to Dashboard</button>
      <!-- TODO(widget): p:dataTable bound to inwardFormController.formEntries not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="selectedTemplate" formControlName="selectedTemplate">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of availableTemplatesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to selectedTemplate not reproduced: filter, filterMatchMode -->
      <button type="button" (click)="startNewForm()" [disabled]="submitting()">Load Form</button>
      <button type="button" (click)="toggleViewMode()" [disabled]="submitting()">toggleViewMode</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(widget): c:forEach bound to inwardFormController.currentCaptureComponents not emitted: data_component_not_modelled -->
      <!-- TODO(widget): c:forEach bound to inwardFormController.currentCaptureComponents not emitted: data_component_not_modelled -->
      <label class="form-label d-block">Comments</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="comments" formControlName="comments" class="w-100" rows="2"></textarea>
      <button type="button" (click)="saveForm()" [disabled]="submitting()">Save</button>
      <button type="button" (click)="cancelForm()" [disabled]="submitting()">Cancel</button>
      <dialog id="provenant_confirm" #confirmDialog>
        <header>{{ confirmHeader }}</header>
        <p>{{ confirmMessage }}</p>
        <button type="button" (click)="answerConfirm(confirmDialog, true)">Yes</button>
        <button type="button" (click)="answerConfirm(confirmDialog, false)">No</button>
      </dialog>
      <dialog id="dlg_emailFormDialog">
        <header>Send Form by Email</header>
        <div class="p-3">
          <div class="mb-3">
            <label>Form: </label>
            <span>{{ displayValues.name }}</span>
          </div>
          <div class="mb-3">
            <label for="emailRecipient" class="form-label">Email Address:</label>
            <input id="emailRecipient" type="text" formControlName="emailRecipient" class="w-100" placeholder="Enter email address" />
            <!-- TODO(widget-attributes): attributes bound to emailRecipient not reproduced: validation_message:requiredMessage -->
          </div>
          <div class="d-flex justify-content-end gap-2">
            <!-- TODO(ui_text): command_text_not_carried -->
            <!-- TODO(ui_text): command_attribute_not_carried:oncomplete -->
            <button type="button" (click)="sendFormEmail()" [disabled]="submitting()">Send Email</button>
          </div>
        </div>
        <button type="button" (click)="hide_emailFormDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(p:commandButton class=me-1 event=action process=&#64;this update=&#64;form) bound to inwardFormController.editForm: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=me-1 event=action oncomplete=PF(&#39;emailFormDialog&#39;).show(); process=&#64;this update=:emailFormDialogForm) bound to inwardFormController.prepareFormEmailDialog: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=&#64;form) bound to inwardFormController.deleteForm: ajax_update_search_expression:&#64;form -->
      <!-- TODO(p:commandButton event=action process=&#64;this &#64;parent update=&#64;form) bound to inwardFormController.startNewForm: ajax_process_search_expression:&#64;parent -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=&#64;form) bound to inwardFormController.toggleViewMode: ajax_update_search_expression:&#64;form -->
      <!-- TODO(p:commandButton event=action process=&#64;form update=&#64;form) bound to inwardFormController.saveForm: ajax_update_search_expression:&#64;form -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=&#64;form) bound to inwardFormController.cancelForm: ajax_update_search_expression:&#64;form -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;emailFormDialog&#39;).hide();) bound to offset:17615: ajax_owner_not_emitted -->
    </form>
  `,
})
export class AdmissionFormsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly availableTemplatesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string } = { name: '' };
  protected readonly form = this.fb.nonNullable.group({
    selectedTemplate: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    comments: [''],
    emailRecipient: ['', [Validators.required]],
  });


  protected inwardFormController: { availableTemplates: Record<string, string>[]; currentEntry: InwardFormControllerCurrentEntryView | null; emailRecipient: string | null } = { availableTemplates: [], currentEntry: null, emailRecipient: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly inwardFormControllerApi: InwardFormControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-admission-forms-xhtml');
    this.inwardFormControllerApi.getAvailableTemplates().subscribe({
      next: (value) => { this.inwardFormController.availableTemplates = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardFormController.availableTemplates', error); },
    });
    this.inwardFormControllerApi.getCurrentEntry().subscribe({
      next: (value) => { this.inwardFormController.currentEntry = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardFormController.currentEntry', error); },
    });
    this.inwardFormControllerApi.getEmailRecipient().subscribe({
      next: (value) => { this.inwardFormController.emailRecipient = value; if (value != null) { this.form.patchValue({ emailRecipient: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardFormController.emailRecipient', error); },
    });
    this.inwardFormControllerApi.getAvailableTemplates().subscribe({
      next: (value) => { this.availableTemplatesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardFormController.availableTemplates items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('selectedTemplate', this.availableTemplatesOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected navigateBackToAdmissionProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: inwardFormController.navigateBackToAdmissionProfile
    // business logic not yet extracted for navigateBackToAdmissionProfile — see eir::uir's module docs
    console.warn("navigateBackToAdmissionProfile: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/inward/admission_forms.xhtml)
    this.submitting.set(false);
  }

  protected startNewForm(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_search_expression:@parent: inwardFormController.startNewForm
    // business logic not yet extracted for startNewForm — see eir::uir's module docs
    console.warn("startNewForm: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected toggleViewMode(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: inwardFormController.toggleViewMode
    // business logic not yet extracted for toggleViewMode — see eir::uir's module docs
    console.warn("toggleViewMode: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveForm(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: inwardFormController.saveForm
    // business logic not yet extracted for saveForm — see eir::uir's module docs
    console.warn("saveForm: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected cancelForm(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: inwardFormController.cancelForm
    // business logic not yet extracted for cancelForm — see eir::uir's module docs
    console.warn("cancelForm: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected sendFormEmail(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body: string = this.form.getRawValue().emailRecipient;
    this.inwardFormControllerApi.sendFormEmail(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('sendFormEmail', error);
        this.submitting.set(false);
      },
    });
  }

  protected show_emailFormDialog(): void {
    (document.getElementById('dlg_emailFormDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_emailFormDialog(): void {
    (document.getElementById('dlg_emailFormDialog') as HTMLDialogElement | null)?.close();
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
