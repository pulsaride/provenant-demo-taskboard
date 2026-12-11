import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { DepartmentControllerApi } from '../api/department-controller.api';

@Component({
  selector: 'app-department-management-all',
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
      <button type="button" (click)="ask(confirmDialog, 'Confirm Status Change', '', 'toggleDepartmentStatus')" [disabled]="submitting()">toggleDepartmentStatus</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="navigateToDepartmentAuditEvents()" [disabled]="submitting()">History </button>
      <!-- TODO(widget): p:autoComplete bound to selectedDepartmentDto not emitted: entity_converter_not_proven:source_shape (cache, converter) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="w-100" placeholder="Enter Department name" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="code" type="text" formControlName="code" class="w-100" placeholder="Enter code (optional)" />
      <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="departmentCode" type="text" formControlName="departmentCode" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to departmentCode not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="departmentCode" type="text" formControlName="departmentCode" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to departmentCode not reproduced: autocomplete -->
      <!-- TODO(widget): p:selectOneMenu bound to departmentType not emitted: widget_attributes_unsupported (disabled) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="w-100" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="institution" type="text" formControlName="institution" />
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class, inputStyleClass -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="superDepartment" formControlName="superDepartment">
        <option [ngValue]="null">Select the Department</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to superDepartment not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="site" type="text" formControlName="site" />
      <!-- TODO(widget-attributes): attributes bound to site not reproduced: class, inputStyleClass -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="printingName" type="text" formControlName="printingName" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to printingName not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="address" formControlName="address" class="w-100"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="telephone1" type="text" formControlName="telephone1" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to telephone1 not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="telephone2" type="text" formControlName="telephone2" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to telephone2 not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fax" type="text" formControlName="fax" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to fax not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="email" type="text" formControlName="email" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to email not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="description" type="text" formControlName="description" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to description not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="margin" type="text" formControlName="margin" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to margin not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyMarginFromPurchaseRate" type="text" formControlName="pharmacyMarginFromPurchaseRate" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to pharmacyMarginFromPurchaseRate not reproduced: autocomplete -->
      <button type="button" (click)="saveDepartment()" [disabled]="submitting()">Save</button>
      <button type="button" (click)="cancel()" [disabled]="submitting()">Cancel</button>
      <dialog id="provenant_confirm" #confirmDialog>
        <header>{{ confirmHeader }}</header>
        <p>{{ confirmMessage }}</p>
        <button type="button" (click)="answerConfirm(confirmDialog, true)">Yes</button>
        <button type="button" (click)="answerConfirm(confirmDialog, false)">No</button>
      </dialog>
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:hideEffect -->
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:showEffect -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acDept deptDetails statusFilterPanel actionButtons) bound to departmentController.setFilterToActive: ajax_update_target_static:statusFilterPanel -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acDept deptDetails statusFilterPanel actionButtons) bound to departmentController.setFilterToInactive: ajax_update_target_static:statusFilterPanel -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acDept deptDetails statusFilterPanel actionButtons) bound to departmentController.setFilterToAll: ajax_update_target_static:statusFilterPanel -->
      <!-- TODO(p:commandButton class=m-1 ui-button-success event=action process=&#64;this update=acDept gpDetail actionButtons statusFilterPanel deptDetails) bound to departmentController.prepareAdd: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=m-1 ui-button-info event=action process=&#64;this update=deptDetails acDept actionButtons statusFilterPanel) bound to departmentController.edit: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=m-1 ui-button-danger event=action process=&#64;this update=form:msg acDept gpDetail actionButtons statusFilterPanel deptDetails) bound to departmentController.delete: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=form:msg acDept gpDetail actionButtons statusFilterPanel deptDetails filterStatusLabel) bound to departmentController.toggleDepartmentStatus: ajax_update_target_static:statusFilterPanel -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=form:msg acDept gpDetail actionButtons statusFilterPanel deptDetails filterStatusLabel) bound to departmentController.toggleDepartmentStatus: ajax_update_target_static:filterStatusLabel -->
      <!-- TODO(p:ajax event=itemSelect process=&#64;this update=gpDetail actionButtons deptDetails) bound to departmentController.selectedDepartmentDto: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change process=&#64;this update=gpDetail actionButtons deptDetails) bound to departmentController.selectedDepartmentDto: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=acIns update=cmbSupDept pnlInstitution) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=acSite update=pnlSite) bound to site: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=m-1 ui-button-warning w-25 event=action oncomplete=try &#123; if (PF(&#39;acDept&#39;)) &#123; PF(&#39;acDept&#39;).cache = &#123;&#125;; &#125; &#125; catch(e) &#123;&#125; process=btnSave gpDetail update=acDept gpDetail form:msg actionButtons deptDetails statusFilterPanel) bound to departmentController.saveDepartment: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=m-1 ui-button-warning w-25 event=action oncomplete=try &#123; if (PF(&#39;acDept&#39;)) &#123; PF(&#39;acDept&#39;).cache = &#123;&#125;; &#125; &#125; catch(e) &#123;&#125; process=btnSave gpDetail update=acDept gpDetail form:msg actionButtons deptDetails statusFilterPanel) bound to departmentController.saveDepartment: ajax_script_not_carried:oncomplete -->
    </form>
  `,
})
export class DepartmentManagementAllComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(duplicate_control): name is bound by widgets of different kind or type (text(readonly=false):string:-:disabled=false / text(readonly=false):string:-:disabled=true); the first defines the form control
  protected readonly form = this.fb.nonNullable.group({
    name: [''],
    code: [''],
    departmentCode: [''],
    institution: [''],
    superDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [''],
    printingName: [''],
    address: [''],
    telephone1: [''],
    telephone2: [''],
    fax: [''],
    email: [''],
    description: [''],
    margin: [0],
    pharmacyMarginFromPurchaseRate: [0],
  });


  protected departmentController: { departmentType: Record<string, string>[] } = { departmentType: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly departmentControllerApi: DepartmentControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.departmentControllerApi.getDepartmentType().subscribe({
      next: (value) => { this.departmentController.departmentType = value;  },
      error: (error: unknown) => { console.error('departmentController.departmentType', error); },
    });
  }

  protected setFilterToActive(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.departmentControllerApi.setFilterToActive().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_acDept();
        this.reload_deptDetails();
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
    this.departmentControllerApi.setFilterToInactive().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_acDept();
        this.reload_deptDetails();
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
    this.departmentControllerApi.setFilterToAll().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_acDept();
        this.reload_deptDetails();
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
    // TODO(call): entity_converter_not_proven:converter_not_unique: departmentController.prepareAdd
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
    // TODO(call): entity_converter_not_proven:converter_not_unique: departmentController.edit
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
    // TODO(call): entity_converter_not_proven:converter_not_unique: departmentController.delete
    // business logic not yet extracted for delete — see eir::uir's module docs
    console.warn("delete: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected toggleDepartmentStatus(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.departmentControllerApi.toggleDepartmentStatus().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_acDept();
        this.reload_gpDetail();
        this.reload_actionButtons();
        this.reload_deptDetails();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('toggleDepartmentStatus', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDepartmentAuditEvents(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: departmentController.navigateToDepartmentAuditEvents
    // business logic not yet extracted for navigateToDepartmentAuditEvents — see eir::uir's module docs
    console.warn("navigateToDepartmentAuditEvents: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /department-audit-events; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/admin/institutions/department_management_all.xhtml)
    this.submitting.set(false);
  }

  protected saveDepartment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: departmentController.saveDepartment
    // business logic not yet extracted for saveDepartment — see eir::uir's module docs
    console.warn("saveDepartment: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected cancel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: departmentController.cancel
    // business logic not yet extracted for cancel — see eir::uir's module docs
    console.warn("cancel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  private reload_acDept(): void {
  }

  private reload_actionButtons(): void {
  }

  private reload_deptDetails(): void {
    this.departmentControllerApi.getDepartmentType().subscribe({
      next: (value) => { this.departmentController.departmentType = value;  },
      error: (error: unknown) => { console.error('departmentController.departmentType', error); },
    });
  }

  private reload_gpDetail(): void {
    this.departmentControllerApi.getDepartmentType().subscribe({
      next: (value) => { this.departmentController.departmentType = value;  },
      error: (error: unknown) => { console.error('departmentController.departmentType', error); },
    });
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
      case 'toggleDepartmentStatus':
        this.toggleDepartmentStatus();
        break;
      default:
        break;
    }
  }
}
