import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { AtmControllerApi } from '../api/atm-controller.api';

@Component({
  selector: 'app-atm-dto',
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
      <!-- TODO(widget): p:autoComplete bound to selectedAtmDto not emitted: entity_converter_not_proven:source_shape (converter) -->
      <button type="button" (click)="prepareAdd()" [disabled]="submitting()">Add New <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --></button>
      <button type="button" (click)="edit()" [disabled]="submitting()">Edit </button>
      <button type="button" (click)="delete()" [disabled]="submitting()">Delete </button>
      <!-- TODO(widget): p:commandButton bound to toggleStatusButtonText not emitted: widget_not_proven -->
      <button type="button" (click)="ask(confirmDialog, 'Confirm Status Change', '', 'toggleAtmStatus')" [disabled]="submitting()">toggleAtmStatus</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="navigateToAuditEvents()" [disabled]="submitting()">History </button>
      <button type="button" (click)="navigateToAtmList()" [disabled]="submitting()">All ATMs List</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="w-100" placeholder="Enter ATM name" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete, validation_message:requiredMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="code" type="text" formControlName="code" class="w-100" placeholder="Enter ATM code (optional)" />
      <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="descreption" formControlName="descreption" class="form-control" rows="3"></textarea>
      <button type="button" (click)="saveSelected()" [disabled]="submitting()">Save </button>
      <button type="button" (click)="cancel()" [disabled]="submitting()">Cancel <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --></button>
      <dialog id="provenant_confirm" #confirmDialog>
        <header>{{ confirmHeader }}</header>
        <p>{{ confirmMessage }}</p>
        <button type="button" (click)="answerConfirm(confirmDialog, true)">Yes</button>
        <button type="button" (click)="answerConfirm(confirmDialog, false)">No</button>
      </dialog>
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:hideEffect -->
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:showEffect -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acAtm gpDetail atmDetails statusFilterPanel actionButtons) bound to atmController.setFilterToActive: ajax_update_target_static:statusFilterPanel -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acAtm gpDetail atmDetails statusFilterPanel actionButtons) bound to atmController.setFilterToInactive: ajax_update_target_static:statusFilterPanel -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acAtm gpDetail atmDetails statusFilterPanel actionButtons) bound to atmController.setFilterToAll: ajax_update_target_static:statusFilterPanel -->
      <!-- TODO(p:ajax event=itemSelect process=&#64;this update=:form:gpDetail :form:actionButtons :form:atmDetails) bound to atmController.selectedAtmDto: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=m-1 ui-button-success event=action process=btnAdd update=:form:acAtm :form:gpDetail :form:actionButtons :form:atmDetails :form:statusFilterPanel) bound to atmController.prepareAdd: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=m-1 ui-button-info event=action process=btnEdit update=:form:acAtm :form:gpDetail :form:actionButtons :form:atmDetails :form:statusFilterPanel) bound to atmController.edit: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=m-1 ui-button-danger event=action process=btnDelete update=:form:acAtm :form:gpDetail :form:msg :form:actionButtons :form:atmDetails :form:statusFilterPanel) bound to atmController.delete: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=:form:msg :form:acAtm :form:gpDetail :form:actionButtons :form:atmDetails :form:statusFilterPanel) bound to atmController.toggleAtmStatus: ajax_update_target_static:statusFilterPanel -->
      <!-- TODO(p:commandButton class=m-1 ui-button-warning w-25 event=action process=btnSave gpDetail update=:form:acAtm :form:gpDetail :form:msg :form:actionButtons :form:atmDetails :form:statusFilterPanel) bound to atmController.saveSelected: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=m-1 ui-button-secondary w-25 event=action process=btnCancel update=:form:acAtm :form:gpDetail :form:actionButtons :form:atmDetails :form:statusFilterPanel) bound to atmController.cancel: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class AtmDtoComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    code: [''],
    descreption: [''],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly atmControllerApi: AtmControllerApi,
  ) {}

  protected setFilterToActive(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.atmControllerApi.setFilterToActive().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_acAtm();
        this.reload_gpDetail();
        this.reload_atmDetails();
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
    this.atmControllerApi.setFilterToInactive().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_acAtm();
        this.reload_gpDetail();
        this.reload_atmDetails();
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
    this.atmControllerApi.setFilterToAll().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_acAtm();
        this.reload_gpDetail();
        this.reload_atmDetails();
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
    // TODO(call): dto_not_derivable: entity_relation: atmController.prepareAdd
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
    // TODO(call): dto_not_derivable: entity_relation: atmController.edit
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
    // TODO(call): dto_not_derivable: entity_relation: atmController.delete
    // business logic not yet extracted for delete — see eir::uir's module docs
    console.warn("delete: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected toggleAtmStatus(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.atmControllerApi.toggleAtmStatus().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_acAtm();
        this.reload_gpDetail();
        this.reload_actionButtons();
        this.reload_atmDetails();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('toggleAtmStatus', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAuditEvents(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): control_condition_not_proven: disabled_with_required: atmController.navigateToAuditEvents
    // business logic not yet extracted for navigateToAuditEvents — see eir::uir's module docs
    console.warn("navigateToAuditEvents: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/pharmacy/admin/atm_dto.xhtml)
    // TODO(nav): outcome "/pharmacy/admin/atm_audit_events?faces-redirect=true" -> /atm-audit-events; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/admin/atm_dto.xhtml)
    this.submitting.set(false);
  }

  protected navigateToAtmList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): control_condition_not_proven: disabled_with_required: atmController.navigateToAtmList
    // business logic not yet extracted for navigateToAtmList — see eir::uir's module docs
    console.warn("navigateToAtmList: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /atm-list; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/pharmacy/admin/atm_dto.xhtml)
    this.submitting.set(false);
  }

  protected saveSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: atmController.saveSelected
    // business logic not yet extracted for saveSelected — see eir::uir's module docs
    console.warn("saveSelected: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected cancel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: atmController.cancel
    // business logic not yet extracted for cancel — see eir::uir's module docs
    console.warn("cancel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  private reload_acAtm(): void {
  }

  private reload_actionButtons(): void {
  }

  private reload_atmDetails(): void {
  }

  private reload_gpDetail(): void {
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
      case 'toggleAtmStatus':
        this.toggleAtmStatus();
        break;
      default:
        break;
    }
  }
}
