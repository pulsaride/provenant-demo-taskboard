import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { OnlineBookingAgentControllerApi } from '../api/online-booking-agent-controller.api';

@Component({
  selector: 'app-ob-agent-management',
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
      <button type="button" (click)="prepareAdd()" [disabled]="submitting()">Add New </button>
      <dialog id="dlg_cancelDialog">
        <header>Confirmation</header>
        <p>Are you sure you want to cancel the selected sessions?</p>
        <!-- TODO(ui_text): command_attribute_not_carried:oncomplete -->
        <button type="button" (click)="delete()" [disabled]="submitting()">Yes</button>
        <!-- TODO(ui_text): command_text_not_carried -->
        <button type="button" (click)="hide_cancelDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:hideEffect -->
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:id -->
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:responsive -->
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:severity -->
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:showEffect -->
      <!-- TODO(widget): p:selectOneListbox bound to current not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="w-100 form-control m-1" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="chequePrintingName" type="text" formControlName="chequePrintingName" class="w-100 form-control m-1" />
      <!-- TODO(widget-attributes): attributes bound to chequePrintingName not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="institutionCode" type="text" formControlName="institutionCode" class="w-100 form-control m-1" />
      <!-- TODO(widget-attributes): attributes bound to institutionCode not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="code" type="text" formControlName="code" class="w-100 form-control m-1" />
      <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="descreption" formControlName="descreption" class="w-100 form-control m-1"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="institutionType" type="text" formControlName="institutionType" class="w-100 form-control m-1" />
      <!-- TODO(widget-attributes): attributes bound to institutionType not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inactive" type="checkbox" formControlName="inactive" />
      <label for="inactive">(Select and Update to deactivate)</label>
      <!-- TODO(widget-attributes): attributes bound to inactive not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="phone" type="text" formControlName="phone" class="w-100 form-control m-1" />
      <!-- TODO(widget-attributes): attributes bound to phone not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fax" type="text" formControlName="fax" class="w-100 form-control m-1" />
      <!-- TODO(widget-attributes): attributes bound to fax not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="email" type="text" formControlName="email" class="w-100 form-control m-1" />
      <!-- TODO(widget-attributes): attributes bound to email not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="address" formControlName="address" class="w-100 form-control m-1"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="web" type="text" formControlName="web" class="w-100 form-control m-1" />
      <!-- TODO(widget-attributes): attributes bound to web not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pointOfIssueNo" type="text" formControlName="pointOfIssueNo" class="w-100 form-control m-1" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="bankBranch" type="text" formControlName="bankBranch" placeholder="Branch" />
      <!-- TODO(widget-attributes): attributes bound to bankBranch not reproduced: class, inputStyleClass -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="accountNo" type="text" formControlName="accountNo" class="w-100 form-control m-1" />
      <!-- TODO(widget-attributes): attributes bound to accountNo not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="allowedCreditLimit" type="text" formControlName="allowedCreditLimit" class="w-100 form-control m-1" />
      <!-- TODO(widget-attributes): attributes bound to allowedCreditLimit not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="ownerEmail" type="text" formControlName="ownerEmail" class="w-100 form-control m-1" />
      <!-- TODO(widget-attributes): attributes bound to ownerEmail not reproduced: autocomplete -->
      <!-- TODO(widget): call bound to onlineBookingAgentController.saveSelected not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to onlineBookingAgentController.saveSelected not emitted: endpoint_not_available -->
      <!-- TODO(p:commandButton class=ui-button-success event=action process=btnAdd update=lstSelect gpDetail activeStatus) bound to onlineBookingAgentController.prepareAdd: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class= m-1 ui-button-danger w-25 event=action onclick=PF(&#39;cancelDialog&#39;).show(); process=btnDelete update=lstSelect gpDetail msg activeStatus) bound to offset:1472: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;cancelDialog&#39;).hide(); process=&#64;this update=lstSelect gpDetail msg activeStatus) bound to onlineBookingAgentController.delete: ajax_update_target_static:activeStatus -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;cancelDialog&#39;).hide(); return false;) bound to offset:3074: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;cancelDialog&#39;).hide(); return false;) bound to offset:3074: ajax_script_not_carried:onclick -->
      <!-- TODO(p:ajax event= process=lstSelect update=gpDetail) bound to onlineBookingAgentController.current: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class= m-1 ui-button-warning w-25 event=action process=btnSave gpDetail update=lstSelect msg btnUpdate btnSave activeStatus) bound to onlineBookingAgentController.saveSelected: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class= m-1 ui-button-warning w-25 event=action process=btnUpdate gpDetail update=lstSelect msg activeStatus) bound to onlineBookingAgentController.saveSelected: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class ObAgentManagementComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    name: [''],
    chequePrintingName: [''],
    institutionCode: [''],
    code: [''],
    descreption: [''],
    institutionType: [{ value: null, disabled: true }], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    inactive: [false],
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
    private readonly onlineBookingAgentControllerApi: OnlineBookingAgentControllerApi,
  ) {}

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: onlineBookingAgentController.prepareAdd
    // business logic not yet extracted for prepareAdd — see eir::uir's module docs
    console.warn("prepareAdd: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected delete(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.onlineBookingAgentControllerApi.delete().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.hide_cancelDialog();
        this.reload_lstSelect();
        this.reload_gpDetail();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('delete', error);
        this.submitting.set(false);
      },
    });
  }

  private reload_gpDetail(): void {
  }

  private reload_lstSelect(): void {
  }

  protected show_cancelDialog(): void {
    (document.getElementById('dlg_cancelDialog') as HTMLDialogElement | null)?.show();
  }

  protected hide_cancelDialog(): void {
    (document.getElementById('dlg_cancelDialog') as HTMLDialogElement | null)?.close();
  }
}
