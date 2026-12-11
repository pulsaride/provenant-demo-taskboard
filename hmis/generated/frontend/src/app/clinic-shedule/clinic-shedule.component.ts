import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { ClinicScheduleControllerApi } from '../api/clinic-schedule-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { ItemControllerApi } from '../api/item-controller.api';
import { ClinicScheduleControllerAdditionalItemsAddedForCurrentSessionView } from '../api/models';

@Component({
  selector: 'app-clinic-shedule',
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
      <!-- TODO(widget): p:autoComplete bound to speciality not emitted: entity_converter_not_proven:force_selection_absent (onfocus) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="currentStaff" formControlName="currentStaff">
        <option [ngValue]="null">Please Select</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to currentStaff not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(widget): p:selectOneListbox bound to current not emitted: widget_not_proven -->
      <button type="button" (click)="prepareAdd()" [disabled]="submitting()">New </button>
      <button type="button" (click)="delete()" [disabled]="submitting()">Delete </button>
      <button type="button" (click)="createOnCallFeeOldSession()" [disabled]="submitting()">Fees</button>
      <button type="button" (click)="saveSelected()" [disabled]="submitting()">Save </button>
      <!-- TODO(widget): p:inputText bound to name not emitted: widget_attributes_unsupported (disabled) -->
      <!-- TODO(widget): p:autoComplete bound to category not emitted: entity_converter_not_proven:force_selection_absent (autocomplete) -->
      <!-- TODO(widget): p:inputText bound to sessionDate not emitted: converter_type_unproven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">Please select a Institution</option>
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">Please select a Department</option>
        @for (item of institutionDepatrmentsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: class -->
      <!-- TODO(widget): p:datePicker bound to startingTime not emitted: widget_type_unproven (timeOnly) -->
      <!-- TODO(widget): p:datePicker bound to endingTime not emitted: widget_type_unproven (timeOnly) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="maxNo" type="text" formControlName="maxNo" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to maxNo not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="duration" type="text" formControlName="duration" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to duration not reproduced: autocomplete -->
      <!-- TODO(widget): p:inputText bound to roomNo not emitted: widget_attributes_unsupported (disabled) -->
      <!-- TODO(widget): p:autoComplete bound to beforeSession not emitted: entity_converter_not_proven:converter_attribute (converter, rendered) -->
      <!-- TODO(widget): p:autoComplete bound to afterSession not emitted: entity_converter_not_proven:converter_attribute (converter, rendered) -->
      <!-- TODO(widget): p:inputText bound to numberOfDaysForAutomaticInstanceCreation not emitted: widget_attributes_unsupported (disabled) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="refundable" type="checkbox" formControlName="refundable" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="paidAppointmentsOnly" type="checkbox" formControlName="paidAppointmentsOnly" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="excludeFromPatientPortal" type="checkbox" formControlName="excludeFromPatientPortal" />
      <!-- TODO(widget): p:selectBooleanCheckbox bound to vatable not emitted: widget_attributes_unsupported (disabled) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="forBillType" formControlName="forBillType">
        <option [ngValue]="null">Please Select a Type</option>
        @for (item of channelTypeOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to forBillType not reproduced: class -->
      <!-- TODO(widget): p:inputTextarea bound to activities not emitted: widget_attributes_unsupported (completeMethod) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="actions" formControlName="actions" class="mx-2 w-100" rows="4"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="dataEntryForms" formControlName="dataEntryForms" class="mx-2 w-100" rows="4"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="specialNotice" formControlName="specialNotice" class="mx-2 w-100" rows="4"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="sessionWeekday" formControlName="sessionWeekday">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <option [ngValue]="1">Sunday</option>
        <option [ngValue]="2">Monday</option>
        <option [ngValue]="3">Tuesday</option>
        <option [ngValue]="4">Wednesday</option>
        <option [ngValue]="5">Thursday</option>
        <option [ngValue]="6">Friday</option>
        <option [ngValue]="7">Saturday</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to sessionWeekday not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="sessionDate" type="text" formControlName="sessionDate" />
      <!-- TODO(widget-attributes): attributes bound to sessionDate not reproduced: class, inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="reserveNumbers" type="text" formControlName="reserveNumbers" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to reserveNumbers not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="displayCount" type="text" formControlName="displayCount" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to displayCount not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="displayPercent" type="text" formControlName="displayPercent" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to displayPercent not reproduced: autocomplete -->
      <!-- TODO(widget): p:autoComplete bound to sessionNumberGenerator not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="creditNumbers" type="text" formControlName="creditNumbers" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to creditNumbers not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="cashNumbers" type="text" formControlName="cashNumbers" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to cashNumbers not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="agencyNumbers" type="text" formControlName="agencyNumbers" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to agencyNumbers not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="reserveName" type="text" formControlName="reserveName" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to reserveName not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="sessionStartingNumber" type="text" formControlName="sessionStartingNumber" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to sessionStartingNumber not reproduced: autocomplete -->
      <span>{{ displayValues.total }}</span>
      <span>{{ displayValues.totalForForeigner }}</span>
      <dialog id="dlg_dlg">
        <button type="button" (click)="addNewFee()" [disabled]="submitting()">Save</button>
        <!-- TODO(ui_text): layout_attributes_unsupported:class -->
        <label>Fee Name</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="name" type="text" formControlName="name" (keyup)="ajax_name_keyup()" class="w-100" />
        <label>Fee Type</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="feeType" formControlName="feeType">
          <option [ngValue]="null">Select Fee Type</option>
          @for (item of feeTypesOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to feeType not reproduced: class, filter, filterMatchMode -->
        <label>Discounts Allowed</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="discountAllowed" type="checkbox" formControlName="discountAllowed" />
      @if (form.get('discountAllowed')?.value) {<label for="discountAllowed">Discounts Allowed</label>} @else {<label for="discountAllowed">Discounts NOT Allowed</label>}
        <!-- TODO(widget-attributes): attributes bound to discountAllowed not reproduced: class -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(widget): p:autoComplete bound to institution not emitted: entity_converter_not_proven:force_selection_absent -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="department" formControlName="department">
          <option [ngValue]="null">Select</option>
          @for (item of departmentsOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to department not reproduced: class -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(widget): p:autoComplete bound to speciality not emitted: entity_converter_not_proven:force_selection_absent -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="staff" formControlName="staff">
          <option [ngValue]="null">Select</option>
          <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
        </select>
        <!-- TODO(widget-attributes): attributes bound to staff not reproduced: class -->
        <label>Fee</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="fee" type="text" formControlName="fee" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to fee not reproduced: onfocus -->
        <label>Foreigner Fee</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="ffee" type="text" formControlName="ffee" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to ffee not reproduced: onfocus -->
        <button type="button" (click)="hide_dlg()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(widget): p:dataTable bound to clinicScheduleController.itemFees not emitted: endpoint_not_available -->
      <span>{{ displayValues.professionalFee }}</span>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="additionalItemToAdd" type="text" autocomplete="off" [value]="label_additionalItemToAdd()" (input)="suggest_additionalItemToAdd($any($event.target).value)" (blur)="blur_additionalItemToAdd()" />
      <ul role="listbox" [hidden]="suggestions_additionalItemToAdd().length === 0">@for (suggestion of suggestions_additionalItemToAdd(); track suggestion['value']) {<li role="option" (mousedown)="pick_additionalItemToAdd(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to additionalItemToAdd not reproduced: autocomplete_columns_not_carried, class, inputStyleClass, widgetVar -->
      <button type="button" (click)="addAdditionalItems()" [disabled]="submitting()">Add Item to Session </button>
      <table>
        <thead>
          <tr>
            <th>Item</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          @for (ii of clinicScheduleController.additionalItemsAddedForCurrentSession; track $index) {
            <tr>
              <td>
                  {{ ii.childItem?.name }}
              </td>
              <td>
      <!-- TODO(widget): p:command bound to removeAdditionalItems not emitted: row_command_not_carried:property_action_listener -->
                  <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener -->
              </td>
            </tr>
          }
        </tbody>
      </table>
      <span>{{ displayValues.id }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.editedAt }}</span>
      <!-- TODO(p:ajax event=blur process=&#64;this update=scStaff) bound to clinicScheduleController.speciality: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=&#64;this update=scStaff) bound to clinicScheduleController.speciality: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=scStaff update=lstSelect gpDetail) bound to currentStaff: ajax_update_target_unresolved:gpDetail -->
      <!-- TODO(p:ajax event= listener=#&#123;clinicScheduleController.fillFees()&#125; process=lstSelect update=gpDetail) bound to clinicScheduleController.current: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=change process=cmbIns update=cmbDep) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=w-100 mt-2 ui-button-success event=action onclick=PF(&#39;dlg&#39;).show(); process=btnToAddFee) bound to offset:29818: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;dlg&#39;).hide(); process=gpDetail btnFeeSave update=tblFees :#&#123;p:resolveFirstComponentWithId(&#39;gpTotals&#39;,view).clientId&#125;) bound to clinicScheduleController.addNewFee: ajax_process_target_unresolved:gpDetail -->
      <!-- TODO(p:ajax event= process=&#64;this update=gpDetail) bound to feeType: ajax_update_target_unresolved:gpDetail -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;clinicScheduleController.fillDepartments()&#125; process=acIns update=gpSomDepartment) bound to clinicScheduleController.itemFee.institution: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;clinicScheduleController.fillStaff()&#125; process=&#64;this update=somEmployee) bound to clinicScheduleController.itemFee.speciality: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=tblFees btnRemoveFee update=tblFees :#&#123;p:resolveFirstComponentWithId(&#39;gpTotals&#39;,view).clientId&#125;) bound to clinicScheduleController.removeFee: ajax_process_target_unresolved:tblFees -->
      <!-- TODO(p:commandButton class=ui-button-success event=action process=btnAddAdditionalItem acAdditionalItem &#64;this update=:form:msg acAdditionalItem  :#&#123;p:resolveClientId(&#39;&#64;id(tblAdditionalItems)&#39;, view)&#125;) bound to clinicScheduleController.addAdditionalItems: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton event=action process=btnRemoveAdditionalItem &#64;this update=tblAdditionalItems tblAdditionalItems) bound to clinicScheduleController.removeAdditionalItems: ajax_process_target_unresolved:btnRemoveAdditionalItem -->
    </form>
  `,
})
export class ClinicSheduleComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly institutionDepatrmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly channelTypeOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly feeTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly departmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { total: number; totalForForeigner: number; professionalFee: number; id: number; name: string; createdAt: string; editedAt: string } = { total: 0, totalForForeigner: 0, professionalFee: 0, id: 0, name: '', createdAt: '', editedAt: '' };
  protected readonly form = this.fb.nonNullable.group({
    currentStaff: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    maxNo: [0],
    duration: [0],
    refundable: [false],
    paidAppointmentsOnly: [false],
    excludeFromPatientPortal: [false],
    forBillType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    actions: [''],
    dataEntryForms: [''],
    specialNotice: [''],
    sessionWeekday: [0],
    sessionDate: [null as string | null],
    reserveNumbers: [''],
    displayCount: [0],
    displayPercent: [0],
    creditNumbers: [''],
    cashNumbers: [''],
    agencyNumbers: [''],
    reserveName: [''],
    sessionStartingNumber: [''],
    name: [''],
    feeType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    discountAllowed: [false],
    staff: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    fee: [0],
    ffee: [0],
    additionalItemToAdd: [''],
  });


  protected clinicScheduleController: { institutionDepatrments: Record<string, string>[]; departments: Record<string, string>[]; additionalItemsAddedForCurrentSession: ClinicScheduleControllerAdditionalItemsAddedForCurrentSessionView[] } = { institutionDepatrments: [], departments: [], additionalItemsAddedForCurrentSession: [] };

  protected enumController: { channelType: Record<string, string>[] } = { channelType: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly clinicScheduleControllerApi: ClinicScheduleControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly itemControllerApi: ItemControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.clinicScheduleControllerApi.getInstitutionDepatrments().subscribe({
      next: (value) => { this.clinicScheduleController.institutionDepatrments = value;  },
      error: (error: unknown) => { console.error('clinicScheduleController.institutionDepatrments', error); },
    });
    this.enumControllerApi.getChannelType().subscribe({
      next: (value) => { this.enumController.channelType = value;  },
      error: (error: unknown) => { console.error('enumController.channelType', error); },
    });
    this.clinicScheduleControllerApi.getDepartments().subscribe({
      next: (value) => { this.clinicScheduleController.departments = value;  },
      error: (error: unknown) => { console.error('clinicScheduleController.departments', error); },
    });
    this.clinicScheduleControllerApi.getAdditionalItemsAddedForCurrentSession().subscribe({
      next: (value) => { this.clinicScheduleController.additionalItemsAddedForCurrentSession = value;  },
      error: (error: unknown) => { console.error('clinicScheduleController.additionalItemsAddedForCurrentSession', error); },
    });
    this.clinicScheduleControllerApi.getInstitutionDepatrments().subscribe({
      next: (value) => { this.institutionDepatrmentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('clinicScheduleController.institutionDepatrments items', error); },
    });
    this.enumControllerApi.getChannelType().subscribe({
      next: (value) => { this.channelTypeOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.channelType items', error); },
    });
    this.enumControllerApi.getFeeTypes$1().subscribe({
      next: (value) => { this.feeTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.feeTypes~1 items', error); },
    });
    this.clinicScheduleControllerApi.getDepartments().subscribe({
      next: (value) => { this.departmentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('clinicScheduleController.departments items', error); },
    });
  }

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: clinicScheduleController.prepareAdd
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
    // TODO(call): form_body_not_proven:iteration_variable_written: clinicScheduleController.delete
    // business logic not yet extracted for delete — see eir::uir's module docs
    console.warn("delete: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createOnCallFeeOldSession(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: clinicScheduleController.createOnCallFeeOldSession
    // business logic not yet extracted for createOnCallFeeOldSession — see eir::uir's module docs
    console.warn("createOnCallFeeOldSession: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: clinicScheduleController.saveSelected
    // business logic not yet extracted for saveSelected — see eir::uir's module docs
    console.warn("saveSelected: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addNewFee(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_target_unresolved:gpDetail: clinicScheduleController.addNewFee
    // business logic not yet extracted for addNewFee — see eir::uir's module docs
    console.warn("addNewFee: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addAdditionalItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: clinicScheduleController.addAdditionalItems
    // business logic not yet extracted for addAdditionalItems — see eir::uir's module docs
    console.warn("addAdditionalItems: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_name_keyup(): void {
    if (this.form.controls['name'].invalid) {
      this.form.controls['name'].markAsTouched();
      return;
    }
  }

  protected show_dlg(): void {
    (document.getElementById('dlg_dlg') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlg(): void {
    (document.getElementById('dlg_dlg') as HTMLDialogElement | null)?.close();
  }

  protected readonly suggestions_additionalItemToAdd = signal<readonly Record<string, string>[]>([]);
  protected readonly label_additionalItemToAdd = signal<string>('');

  protected suggest_additionalItemToAdd(text: string): void {
    this.label_additionalItemToAdd.set(text);
    this.form.get('additionalItemToAdd')?.setValue('');
    if (text.length < 1) {
      this.suggestions_additionalItemToAdd.set([]);
      return;
    }
    this.itemControllerApi.getCompleteAllServicesAndInvestigations({ query: text }).subscribe({
      next: (list) => this.suggestions_additionalItemToAdd.set(list ?? []),
      error: (error: unknown) => console.error('completeAllServicesAndInvestigations', error),
    });
  }

  protected pick_additionalItemToAdd(suggestion: Record<string, string>): void {
    this.label_additionalItemToAdd.set(suggestion['label']);
    this.form.get('additionalItemToAdd')?.setValue(suggestion['value']);
    this.suggestions_additionalItemToAdd.set([]);
  }

  protected blur_additionalItemToAdd(): void {
    this.suggestions_additionalItemToAdd.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('additionalItemToAdd')?.value === '') {
      this.label_additionalItemToAdd.set('');
    }
  }
}
