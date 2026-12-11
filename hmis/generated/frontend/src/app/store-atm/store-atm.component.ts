import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { StoreAtmControllerApi } from '../api/store-atm-controller.api';

@Component({
  selector: 'app-store-atm',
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
      <button type="button" (click)="ask(confirmDialog, 'Confirm Status Change', '', 'toggleAtmStatus')" [disabled]="submitting()">toggleAtmStatus</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="navigateToAuditEvents()" [disabled]="submitting()">History </button>
      <button type="button" class="ui-button-secondary m-1" (click)="navigateToStoreAtmList()" [disabled]="submitting()">All ATMs List</button>
      <!-- TODO(widget): p:autoComplete bound to selectedAtmDto not emitted: entity_converter_not_proven:source_shape (cache, converter) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="w-100" placeholder="Enter Store ATM name" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete, validation_message:requiredMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="code" type="text" formControlName="code" class="w-100" placeholder="Enter Store ATM code (optional)" />
      <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="descreption" formControlName="descreption" class="form-control" rows="3"></textarea>
      <button type="button" (click)="save()" [disabled]="submitting()">Save </button>
      <button type="button" (click)="cancel()" [disabled]="submitting()">Cancel <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --></button>
      <dialog id="provenant_confirm" #confirmDialog>
        <header>{{ confirmHeader }}</header>
        <p>{{ confirmMessage }}</p>
        <button type="button" (click)="answerConfirm(confirmDialog, true)">Yes</button>
        <button type="button" (click)="answerConfirm(confirmDialog, false)">No</button>
      </dialog>
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:hideEffect -->
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:showEffect -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acAtm atmDetails statusFilterPanel actionButtons) bound to storeAtmController.setFilterToActive: ajax_update_target_static:statusFilterPanel -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acAtm atmDetails statusFilterPanel actionButtons) bound to storeAtmController.setFilterToInactive: ajax_update_target_static:statusFilterPanel -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acAtm atmDetails statusFilterPanel actionButtons) bound to storeAtmController.setFilterToAll: ajax_update_target_static:statusFilterPanel -->
      <!-- TODO(p:commandButton class=m-1 ui-button-success event=action process=&#64;this update=acAtm gpDetail actionButtons statusFilterPanel atmDetails) bound to storeAtmController.prepareAdd: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=m-1 ui-button-info event=action process=&#64;this update=atmDetails acAtm actionButtons statusFilterPanel) bound to storeAtmController.edit: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=m-1 ui-button-danger event=action process=&#64;this update=form:msg acAtm gpDetail actionButtons statusFilterPanel atmDetails) bound to storeAtmController.delete: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=form:msg acAtm gpDetail actionButtons statusFilterPanel atmDetails filterStatusLabel) bound to storeAtmController.toggleAtmStatus: ajax_update_target_static:statusFilterPanel -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=form:msg acAtm gpDetail actionButtons statusFilterPanel atmDetails filterStatusLabel) bound to storeAtmController.toggleAtmStatus: ajax_update_target_static:filterStatusLabel -->
      <!-- TODO(p:ajax event=itemSelect process=&#64;this update=gpDetail actionButtons atmDetails) bound to storeAtmController.selectedAtmDto: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change process=&#64;this update=gpDetail actionButtons atmDetails) bound to storeAtmController.selectedAtmDto: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=m-1 ui-button-warning w-25 event=action oncomplete=try &#123; if (PF(&#39;acAtm&#39;)) &#123; PF(&#39;acAtm&#39;).cache = &#123;&#125;; &#125; &#125; catch(e) &#123;&#125; process=btnSave gpDetail update=acAtm gpDetail form:msg actionButtons atmDetails statusFilterPanel) bound to storeAtmController.save: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=m-1 ui-button-warning w-25 event=action oncomplete=try &#123; if (PF(&#39;acAtm&#39;)) &#123; PF(&#39;acAtm&#39;).cache = &#123;&#125;; &#125; &#125; catch(e) &#123;&#125; process=btnSave gpDetail update=acAtm gpDetail form:msg actionButtons atmDetails statusFilterPanel) bound to storeAtmController.save: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton class=m-1 ui-button-secondary w-25 event=action process=btnCancel update=acAtm gpDetail actionButtons atmDetails statusFilterPanel) bound to storeAtmController.cancel: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class StoreAtmComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    code: [''],
    descreption: [''],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly storeAtmControllerApi: StoreAtmControllerApi,
  ) {}

  protected setFilterToActive(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.storeAtmControllerApi.setFilterToActive().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_acAtm();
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
    this.storeAtmControllerApi.setFilterToInactive().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_acAtm();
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
    this.storeAtmControllerApi.setFilterToAll().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_acAtm();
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
    // TODO(call): dto_not_derivable: entity_relation: storeAtmController.prepareAdd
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
    // TODO(call): dto_not_derivable: entity_relation: storeAtmController.edit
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
    // TODO(call): dto_not_derivable: entity_relation: storeAtmController.delete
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
    this.storeAtmControllerApi.toggleAtmStatus().subscribe({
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
    // TODO(call): control_condition_not_proven: disabled_with_required: storeAtmController.navigateToAuditEvents
    // business logic not yet extracted for navigateToAuditEvents — see eir::uir's module docs
    console.warn("navigateToAuditEvents: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/pharmacy/admin/store_atm.xhtml)
    // TODO(nav): outcome "/pharmacy/admin/store_atm_audit_events?faces-redirect=true" -> /store-atm-audit-events; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/admin/store_atm.xhtml)
    this.submitting.set(false);
  }

  protected navigateToStoreAtmList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): control_condition_not_proven: disabled_with_required: storeAtmController.navigateToStoreAtmList
    // business logic not yet extracted for navigateToStoreAtmList — see eir::uir's module docs
    console.warn("navigateToStoreAtmList: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /store-atm-list; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/pharmacy/admin/store_atm.xhtml)
    this.submitting.set(false);
  }

  protected save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: storeAtmController.save
    // business logic not yet extracted for save — see eir::uir's module docs
    console.warn("save: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected cancel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: storeAtmController.cancel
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
