import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { AmppControllerApi } from '../api/ampp-controller.api';

@Component({
  selector: 'app-ampp',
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
      <div class="ui-growl ui-widget" id="messages">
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
      <!-- TODO(widget): p:autoComplete bound to selectedAmppDto not emitted: entity_converter_not_proven:source_shape (cache, converter, maxResults, queryDelay) -->
      <button type="button" (click)="prepareAdd()" [disabled]="submitting()">Add New </button>
      <button type="button" (click)="edit()" [disabled]="submitting()">Edit </button>
      <button type="button" (click)="delete()" [disabled]="submitting()">Delete </button>
      <!-- TODO(widget): p:commandButton bound to toggleStatusButtonText not emitted: widget_not_proven -->
      <button type="button" (click)="ask(confirmDialog, 'Confirm Status Change', '', 'toggleAmppStatus')" [disabled]="submitting()">toggleAmppStatus</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="navigateToAmppAuditEvents()" [disabled]="submitting()">History</button>
      <button type="button" (click)="navigateToAmppList()" [disabled]="submitting()">All AMPPs List</button>
      <label for="name" class="fw-bold">Pack Name</label>
      <input id="name" type="text" formControlName="name" class="w-100" placeholder="Enter AMPP pack name" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete, maxlength, validation_message:requiredMessage -->
      <!-- TODO(widget): p:autoComplete bound to amp not emitted: entity_converter_not_proven:source_shape (queryDelay, scrollHeight) -->
      <label for="dblValue" class="fw-bold">Pack Size</label>
      <input id="dblValue" type="text" formControlName="dblValue" class="w-100" placeholder="Enter pack size (numeric)" />
      <!-- TODO(widget-attributes): attributes bound to dblValue not reproduced: autocomplete, onfocus, validation_message:requiredMessage -->
      <label for="packUnit" class="fw-bold">Pack Unit</label>
      <select id="packUnit" formControlName="packUnit">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to packUnit not reproduced: filter, filterMatchMode, validation_message:requiredMessage -->
      <label for="comments" class="fw-bold">Description</label>
      <textarea id="comments" formControlName="comments" class="form-control" maxlength="1000" rows="3"></textarea>
      <!-- TODO(widget-attributes): attributes bound to comments not reproduced: placeholder -->
      <label for="allowFractions" class="fw-bold">Allow Fractions</label>
      <input id="allowFractions" type="checkbox" formControlName="allowFractions" />
      @if (form.get('allowFractions')?.value) {<label for="allowFractions">Yes</label>} @else {<label for="allowFractions">No</label>}
      <button type="button" (click)="saveSelected()" [disabled]="submitting()">Save</button>
      <button type="button" (click)="cancel()" [disabled]="submitting()">Cancel</button>
      <dialog id="provenant_confirm" #confirmDialog>
        <header>{{ confirmHeader }}</header>
        <p>{{ confirmMessage }}</p>
        <button type="button" (click)="answerConfirm(confirmDialog, true)">Yes</button>
        <button type="button" (click)="answerConfirm(confirmDialog, false)">No</button>
      </dialog>
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:hideEffect -->
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:showEffect -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acAmpp detailPanel statusFilterPanel actionButtons) bound to amppController.setFilterToActive: ajax_update_target_static:statusFilterPanel -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acAmpp detailPanel statusFilterPanel actionButtons) bound to amppController.setFilterToInactive: ajax_update_target_static:statusFilterPanel -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acAmpp detailPanel statusFilterPanel actionButtons) bound to amppController.setFilterToAll: ajax_update_target_static:statusFilterPanel -->
      <!-- TODO(p:ajax event=itemSelect process=&#64;this update=detailPanel actionButtons) bound to amppController.selectedAmppDto: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change process=&#64;this update=detailPanel actionButtons) bound to amppController.selectedAmppDto: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=m-1 ui-button-success event=action process=&#64;this update=acAmpp detailPanel actionButtons statusFilterPanel) bound to amppController.prepareAdd: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=m-1 ui-button-info event=action process=&#64;this update=detailPanel acAmpp actionButtons statusFilterPanel) bound to amppController.edit: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=m-1 ui-button-danger event=action process=&#64;this update=amppForm:messages acAmpp detailPanel actionButtons statusFilterPanel) bound to amppController.delete: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=amppForm:messages acAmpp detailPanel actionButtons statusFilterPanel) bound to amppController.toggleAmppStatus: ajax_update_target_static:statusFilterPanel -->
      <!-- TODO(p:commandButton class=m-1 ui-button-warning w-25 event=action process=&#64;form update=amppForm:messages acAmpp detailPanel actionButtons statusFilterPanel) bound to amppController.saveSelected: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=m-1 ui-button-secondary w-25 event=action process=btnCancel update=acAmpp detailPanel actionButtons statusFilterPanel) bound to amppController.cancel: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class AmppComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    dblValue: [0, [Validators.required]],
    packUnit: [null, [Validators.required]], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    comments: [''],
    allowFractions: [false],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly amppControllerApi: AmppControllerApi,
  ) {}

  protected setFilterToActive(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.amppControllerApi.setFilterToActive().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_acAmpp();
        this.reload_detailPanel();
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
    this.amppControllerApi.setFilterToInactive().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_acAmpp();
        this.reload_detailPanel();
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
    this.amppControllerApi.setFilterToAll().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_acAmpp();
        this.reload_detailPanel();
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
    // TODO(call): dto_not_derivable: entity_relation: amppController.prepareAdd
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
    // TODO(call): dto_not_derivable: entity_relation: amppController.edit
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
    // TODO(call): dto_not_derivable: entity_relation: amppController.delete
    // business logic not yet extracted for delete — see eir::uir's module docs
    console.warn("delete: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected toggleAmppStatus(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.amppControllerApi.toggleAmppStatus().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_acAmpp();
        this.reload_detailPanel();
        this.reload_actionButtons();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('toggleAmppStatus', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAmppAuditEvents(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: amppController.navigateToAmppAuditEvents
    // business logic not yet extracted for navigateToAmppAuditEvents — see eir::uir's module docs
    console.warn("navigateToAmppAuditEvents: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /ampp-audit-events; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/pharmacy/admin/ampp.xhtml)
    this.submitting.set(false);
  }

  protected navigateToAmppList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: amppController.navigateToAmppList
    // business logic not yet extracted for navigateToAmppList — see eir::uir's module docs
    console.warn("navigateToAmppList: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /ampp-list; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/pharmacy/admin/ampp.xhtml)
    this.submitting.set(false);
  }

  protected saveSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: amppController.saveSelected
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
    // TODO(call): dto_not_derivable: entity_relation: amppController.cancel
    // business logic not yet extracted for cancel — see eir::uir's module docs
    console.warn("cancel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  private reload_acAmpp(): void {
  }

  private reload_actionButtons(): void {
  }

  private reload_detailPanel(): void {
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
      case 'toggleAmppStatus':
        this.toggleAmppStatus();
        break;
      default:
        break;
    }
  }
}
