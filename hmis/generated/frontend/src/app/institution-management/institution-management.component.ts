import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { InstitutionControllerApi } from '../api/institution-controller.api';

@Component({
  selector: 'app-institution-management',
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
      <button type="button" (click)="setFilterToActive()" [disabled]="submitting()">Active</button>
      <button type="button" (click)="setFilterToInactive()" [disabled]="submitting()">Inactive</button>
      <button type="button" (click)="setFilterToAll()" [disabled]="submitting()">All</button>
      <button type="button" (click)="prepareAdd()" [disabled]="submitting()">Add New <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --></button>
      <button type="button" (click)="edit()" [disabled]="submitting()">Edit </button>
      <button type="button" (click)="delete()" [disabled]="submitting()">Delete </button>
      <!-- TODO(widget): p:commandButton bound to toggleStatusButtonText not emitted: widget_not_proven -->
      <button type="button" (click)="ask(confirmDialog, 'Confirm Status Change', '', 'toggleInstitutionStatus')" [disabled]="submitting()">toggleInstitutionStatus</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="navigateToInstitutionAuditEvents()" [disabled]="submitting()">History </button>
      <!-- TODO(widget): p:autoComplete bound to selectedInstitutionDto not emitted: entity_converter_not_proven:source_shape (cache, converter) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="w-100" placeholder="Enter Institution name" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="chequePrintingName" type="text" formControlName="chequePrintingName" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to chequePrintingName not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="institutionCode" type="text" formControlName="institutionCode" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to institutionCode not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="code" type="text" formControlName="code" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institutionType" formControlName="institutionType">
        <option [ngValue]="null">Select Institution Type</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to institutionType not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="parentInstitution" type="text" formControlName="parentInstitution" />
      <!-- TODO(widget-attributes): attributes bound to parentInstitution not reproduced: class, inputStyleClass -->
      <!-- TODO(widget): p:autoComplete bound to route not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="descreption" formControlName="descreption" class="w-100"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="phone" type="text" formControlName="phone" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to phone not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fax" type="text" formControlName="fax" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to fax not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="email" type="text" formControlName="email" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to email not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="address" formControlName="address" class="w-100"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="web" type="text" formControlName="web" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to web not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pointOfIssueNo" type="text" formControlName="pointOfIssueNo" class="w-100" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="bankBranch" type="text" formControlName="bankBranch" placeholder="Branch" />
      <!-- TODO(widget-attributes): attributes bound to bankBranch not reproduced: class, inputStyleClass -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="accountNo" type="text" formControlName="accountNo" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to accountNo not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="allowedCreditLimit" type="text" formControlName="allowedCreditLimit" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to allowedCreditLimit not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="ownerEmail" type="text" formControlName="ownerEmail" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to ownerEmail not reproduced: autocomplete -->
      <button type="button" (click)="saveInstitution()" [disabled]="submitting()">Save</button>
      <button type="button" (click)="cancel()" [disabled]="submitting()">Cancel</button>
      <dialog id="provenant_confirm" #confirmDialog>
        <header>{{ confirmHeader }}</header>
        <p>{{ confirmMessage }}</p>
        <button type="button" (click)="answerConfirm(confirmDialog, true)">Yes</button>
        <button type="button" (click)="answerConfirm(confirmDialog, false)">No</button>
      </dialog>
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:hideEffect -->
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:showEffect -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acInst instDetails statusFilterPanel actionButtons) bound to institutionController.setFilterToActive: ajax_update_target_static:statusFilterPanel -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acInst instDetails statusFilterPanel actionButtons) bound to institutionController.setFilterToInactive: ajax_update_target_static:statusFilterPanel -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acInst instDetails statusFilterPanel actionButtons) bound to institutionController.setFilterToAll: ajax_update_target_static:statusFilterPanel -->
      <!-- TODO(p:commandButton class=m-1 ui-button-success event=action process=&#64;this update=acInst gpDetail actionButtons statusFilterPanel instDetails) bound to institutionController.prepareAdd: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=m-1 ui-button-info event=action process=&#64;this update=instDetails acInst actionButtons statusFilterPanel) bound to institutionController.edit: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=m-1 ui-button-danger event=action process=&#64;this update=form:msg acInst gpDetail actionButtons statusFilterPanel instDetails) bound to institutionController.delete: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=form:msg acInst gpDetail actionButtons statusFilterPanel instDetails filterStatusLabel) bound to institutionController.toggleInstitutionStatus: ajax_update_target_static:statusFilterPanel -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=form:msg acInst gpDetail actionButtons statusFilterPanel instDetails filterStatusLabel) bound to institutionController.toggleInstitutionStatus: ajax_update_target_static:filterStatusLabel -->
      <!-- TODO(p:ajax event=itemSelect process=&#64;this update=gpDetail actionButtons instDetails) bound to institutionController.selectedInstitutionDto: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change process=&#64;this update=gpDetail actionButtons instDetails) bound to institutionController.selectedInstitutionDto: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=m-1 ui-button-warning w-25 event=action oncomplete=try &#123; if (PF(&#39;acInst&#39;)) &#123; PF(&#39;acInst&#39;).cache = &#123;&#125;; &#125; &#125; catch(e) &#123;&#125; process=btnSave gpDetail update=acInst gpDetail form:msg actionButtons instDetails statusFilterPanel) bound to institutionController.saveInstitution: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=m-1 ui-button-warning w-25 event=action oncomplete=try &#123; if (PF(&#39;acInst&#39;)) &#123; PF(&#39;acInst&#39;).cache = &#123;&#125;; &#125; &#125; catch(e) &#123;&#125; process=btnSave gpDetail update=acInst gpDetail form:msg actionButtons instDetails statusFilterPanel) bound to institutionController.saveInstitution: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton class=m-1 ui-button-secondary w-25 event=action process=btnCancel update=acInst actionButtons instDetails statusFilterPanel) bound to institutionController.cancel: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class InstitutionManagementComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    name: [''],
    chequePrintingName: [''],
    institutionCode: [''],
    code: [''],
    institutionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    parentInstitution: [''],
    descreption: [''],
    phone: [''],
    fax: [''],
    email: [''],
    address: [''],
    web: [''],
    pointOfIssueNo: [''],
    bankBranch: [''],
    accountNo: [''],
    allowedCreditLimit: [0],
    ownerEmail: [''],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly institutionControllerApi: InstitutionControllerApi,
  ) {}

  protected setFilterToActive(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.institutionControllerApi.setFilterToActive().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_acInst();
        this.reload_instDetails();
        this.reload_actionButtons();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('setFilterToActive', error);
        this.submitting.set(false);
      },
    });
  }

  protected setFilterToInactive(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.institutionControllerApi.setFilterToInactive().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_acInst();
        this.reload_instDetails();
        this.reload_actionButtons();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('setFilterToInactive', error);
        this.submitting.set(false);
      },
    });
  }

  protected setFilterToAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.institutionControllerApi.setFilterToAll().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_acInst();
        this.reload_instDetails();
        this.reload_actionButtons();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('setFilterToAll', error);
        this.submitting.set(false);
      },
    });
  }

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: institutionController.prepareAdd
    // business logic not yet extracted for prepareAdd — see eir::uir's module docs
    console.warn("prepareAdd: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected edit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: institutionController.edit
    // business logic not yet extracted for edit — see eir::uir's module docs
    console.warn("edit: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected delete(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: institutionController.delete
    // business logic not yet extracted for delete — see eir::uir's module docs
    console.warn("delete: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected toggleInstitutionStatus(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.institutionControllerApi.toggleInstitutionStatus().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_acInst();
        this.reload_gpDetail();
        this.reload_actionButtons();
        this.reload_instDetails();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('toggleInstitutionStatus', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInstitutionAuditEvents(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: institutionController.navigateToInstitutionAuditEvents
    // business logic not yet extracted for navigateToInstitutionAuditEvents — see eir::uir's module docs
    console.warn("navigateToInstitutionAuditEvents: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /institution-audit-events; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/admin/institutions/institution_management.xhtml)
    this.submitting.set(false);
  }

  protected saveInstitution(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: institutionController.saveInstitution
    // business logic not yet extracted for saveInstitution — see eir::uir's module docs
    console.warn("saveInstitution: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected cancel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: institutionController.cancel
    // business logic not yet extracted for cancel — see eir::uir's module docs
    console.warn("cancel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  private reload_acInst(): void {
  }

  private reload_actionButtons(): void {
  }

  private reload_gpDetail(): void {
  }

  private reload_instDetails(): void {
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
      case 'toggleInstitutionStatus':
        this.toggleInstitutionStatus();
        break;
      default:
        break;
    }
  }
}
