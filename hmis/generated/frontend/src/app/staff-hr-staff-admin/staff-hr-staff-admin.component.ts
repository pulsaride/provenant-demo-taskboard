import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { BillControllerApi } from '../api/bill-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { FormFormatControllerApi } from '../api/form-format-controller.api';
import { RosterControllerApi } from '../api/roster-controller.api';
import { StaffControllerApi } from '../api/staff-controller.api';
import { Sex, StaffControllerFormItemsView, StaffControllerListFormItemsRequest } from '../api/models';

@Component({
  selector: 'app-staff-hr-staff-admin',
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
      <button type="button" (click)="prepareAdd()" [disabled]="submitting()">Add </button>
      <button type="button" (click)="delete()" [disabled]="submitting()">Delete </button>
      <!-- TODO(widget): p:selectOneListbox bound to current not emitted: widget_not_proven -->
      <button type="button" (click)="resetWorkingHour()" [disabled]="submitting()">Reset Working Hour</button>
      <button type="button" (click)="resetLateInEarlyOutLeaveAllowed()" [disabled]="submitting()">Reset Late and Early Allowed</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="title" formControlName="title">
        <option [ngValue]="null">Select Title</option>
        @for (item of titleOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to title not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="zoneCode" type="text" formControlName="zoneCode" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to zoneCode not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="initials" type="text" formControlName="initials" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to initials not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="surName" type="text" formControlName="surName" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to surName not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fullName" type="text" formControlName="fullName" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to fullName not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="nameWithInitials" type="text" formControlName="nameWithInitials" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to nameWithInitials not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="lastName" type="text" formControlName="lastName" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to lastName not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="nic" type="text" formControlName="nic" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to nic not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="mobile" type="text" formControlName="mobile" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to mobile not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="phone" type="text" formControlName="phone" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to phone not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="email" type="text" formControlName="email" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to email not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="address" formControlName="address" class="w-100 mx-2"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="dob" type="text" formControlName="dob" />
      <!-- TODO(widget-attributes): attributes bound to dob not reproduced: class, inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="sex" formControlName="sex">
        <option [ngValue]="null">Select Gender</option>
        <!-- TODO(options): not emitted: item_mapping_absent -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to sex not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="acNo" type="text" formControlName="acNo" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to acNo not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="code" type="text" formControlName="code" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="epfNo" type="text" formControlName="epfNo" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to epfNo not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="registration" type="text" formControlName="registration" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to registration not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="qualification" formControlName="qualification" class="w-100 mx-2"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="dateJoined" type="text" formControlName="dateJoined" />
      <!-- TODO(widget-attributes): attributes bound to dateJoined not reproduced: class, inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="tempRetireDate" type="text" formControlName="tempRetireDate" />
      <!-- TODO(widget-attributes): attributes bound to tempRetireDate not reproduced: class, inputStyleClass, pattern -->
      <span>{{ displayValues.dateLeft }}</span>
      <!-- TODO(widget): p:selectBooleanCheckbox bound to removeResign not emitted: widget_attributes_unsupported (disabled) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="withOutNotice" type="checkbox" formControlName="withOutNotice" (change)="ajax_withOutNotice_change()" />
      <!-- TODO(widget-attributes): attributes bound to withOutNotice not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="dateWithOutNotice" type="text" formControlName="dateWithOutNotice" />
      <!-- TODO(widget-attributes): attributes bound to dateWithOutNotice not reproduced: class, inputStyleClass, pattern -->
      <!-- TODO(widget): p:calendar bound to dateRetired not emitted: widget_type_unproven (disabled, inputStyleClass) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="speciality" formControlName="speciality">
        <option [ngValue]="null">Please select a speciality</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to speciality not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="formCategory" formControlName="formCategory" (change)="ajax_formCategory_change()">
        <option [ngValue]="null">Select Form</option>
        @for (item of itemsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to formCategory not reproduced: class -->
      @for (myIi of staffController.formItems; track $index) {
      <!-- TODO(widget): element bound to staffController.formItems not emitted: not_modelled_in_repeat -->
      }
      <!-- TODO(widget): ui:repeat bound to staffController.fivs not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="staffWelfarePeriod" formControlName="staffWelfarePeriod">
        <option [ngValue]="null">Please select</option>
        @for (item of staffWelfarePeriodsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to staffWelfarePeriod not reproduced: class -->
      <!-- TODO(widget): p:inputText bound to annualWelfareQualified not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <span>{{ displayValues.annualWelfareUtilized }}</span>
      <!-- TODO(widget): p:inputText bound to creditLimitQualified not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <!-- TODO(widget): p:inputText bound to currentCreditValue not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="institution" type="text" formControlName="institution" />
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class, inputStyleClass -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">Please select a Department</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="workingDepartment" formControlName="workingDepartment">
        <option [ngValue]="null">Please select a Department</option>
        @for (item of institutionDepatrmentsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to workingDepartment not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="employeeStatus" formControlName="employeeStatus">
        <option [ngValue]="null">Please select Employee Status</option>
        @for (item of employeeStatusesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to employeeStatus not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="staffCategory" formControlName="staffCategory">
        <option [ngValue]="null">Please Staff Category</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to staffCategory not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="grade" formControlName="grade">
        <option [ngValue]="null">Please Staff Grade</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to grade not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="designation" formControlName="designation">
        <option [ngValue]="null">Please Staff Designation</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to designation not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="roster" formControlName="roster">
        <option [ngValue]="null">Select Roster</option>
        @for (item of itemsOptions2(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to roster not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="payingMethod" formControlName="payingMethod">
        <option [ngValue]="null">Please select PayingMethod</option>
        @for (item of payingMethodOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to payingMethod not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="salaryPaymentMethod" formControlName="salaryPaymentMethod">
        <option [ngValue]="null">Please selectSalary Paymentmethod</option>
        @for (item of salaryPaymentMethodsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to salaryPaymentMethod not reproduced: class -->
      <!-- TODO(widget): autocomplete:completeBank_Branch bound to bankBranch not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="accountNo" type="text" formControlName="accountNo" class="mx-2" />
      <!-- TODO(widget-attributes): attributes bound to accountNo not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="description" formControlName="description" class="mx-2"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="workingTimeForOverTimePerWeek" type="text" formControlName="workingTimeForOverTimePerWeek" class="mx-2" />
      <!-- TODO(widget-attributes): attributes bound to workingTimeForOverTimePerWeek not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="workingTimeForNoPayPerWeek" type="text" formControlName="workingTimeForNoPayPerWeek" class="mx-2" />
      <!-- TODO(widget-attributes): attributes bound to workingTimeForNoPayPerWeek not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="allowedLateInLeave" type="checkbox" formControlName="allowedLateInLeave" />
      <!-- TODO(widget-attributes): attributes bound to allowedLateInLeave not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="allowedEarlyOutLeave" type="checkbox" formControlName="allowedEarlyOutLeave" />
      <!-- TODO(widget-attributes): attributes bound to allowedEarlyOutLeave not reproduced: class -->
      <span>{{ displayValues.id }}</span>
      <span>{{ displayValues.id }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <button type="button" (click)="saveSelected()" [disabled]="submitting()">Save</button>
      <span>{{ displayValues.title }}</span>
      <span>{{ displayValues.zoneCode }}</span>
      <span>{{ displayValues.initials }}</span>
      <span>{{ displayValues.surName }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.fullName }}</span>
      <span>{{ displayValues.nameWithInitials }}</span>
      <span>{{ displayValues.nic }}</span>
      <span>{{ displayValues.address }}</span>
      <span>{{ displayValues.dob }}</span>
      <span>{{ displayValues.sex }}</span>
      <span>{{ displayValues.acNo }}</span>
      <span>{{ displayValues.code }}</span>
      <span>{{ displayValues.epfNo }}</span>
      <span>{{ displayValues.registration }}</span>
      <span>{{ displayValues.qualification }}</span>
      <span>{{ displayValues.dateJoined }}</span>
      <span>{{ displayValues.dateLeft }}</span>
      <span>{{ displayValues.dateRetired }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.annualWelfareQualified }}</span>
      <span>{{ displayValues.annualWelfareUtilized }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.employeeStatus }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.payingMethod }}</span>
      <span>{{ displayValues.salaryPaymentMethod }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.accountNo }}</span>
      <span>{{ displayValues.workingTimeForOverTimePerWeek }}</span>
      <span>{{ displayValues.workingTimeForNoPayPerWeek }}</span>
      <!-- TODO(p:commandButton class=ui-button-success w-25 event=action process=btnAdd update=gpDetail) bound to staffController.prepareAdd: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=change listener=#&#123;staffController.changeStaff()&#125; process=lstSelect update=gpDetail panelPrint) bound to staffController.current: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=blur listener=#&#123;staffController.updateFormItem(myFiv)&#125; process=txtValue) bound to strValue: ajax_listener_unresolved -->
      <!-- TODO(f:ajax event=blur listener=#&#123;staffController.updateFormItem(myFiv)&#125; process=txtdValue) bound to doubleValue: ajax_listener_unresolved -->
      <!-- TODO(p:ajax event=itemSelect process=&#64;this update=somDept cmbDep) bound to institution: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:commandButton class=w-25 ui-button-warning event=action process=btnSave gpDetail &#64;this update=lstSelect gpDetail panelPrint msg &#64;all) bound to staffController.saveSelected: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class StaffHrStaffAdminComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly titleOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly staffWelfarePeriodsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly institutionDepatrmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly employeeStatusesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly itemsOptions2 = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly payingMethodOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly salaryPaymentMethodsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { dateLeft: string; annualWelfareUtilized: number; id: number; name: string; createdAt: string; title: unknown; zoneCode: string; initials: string; surName: string; fullName: string; nameWithInitials: string; nic: string; address: string; dob: string; sex: unknown; acNo: string; code: string; epfNo: string; registration: string; qualification: string; dateJoined: string; dateRetired: string; annualWelfareQualified: number; employeeStatus: unknown; payingMethod: unknown; salaryPaymentMethod: unknown; accountNo: string; workingTimeForOverTimePerWeek: number; workingTimeForNoPayPerWeek: number } = { dateLeft: '', annualWelfareUtilized: 0, id: 0, name: '', createdAt: '', title: null, zoneCode: '', initials: '', surName: '', fullName: '', nameWithInitials: '', nic: '', address: '', dob: '', sex: null, acNo: '', code: '', epfNo: '', registration: '', qualification: '', dateJoined: '', dateRetired: '', annualWelfareQualified: 0, employeeStatus: null, payingMethod: null, salaryPaymentMethod: null, accountNo: '', workingTimeForOverTimePerWeek: 0, workingTimeForNoPayPerWeek: 0 };
  protected readonly form = this.fb.nonNullable.group({
    title: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    zoneCode: [''],
    initials: [''],
    surName: [''],
    name: [''],
    fullName: [''],
    nameWithInitials: [''],
    lastName: [''],
    nic: [''],
    mobile: [''],
    phone: [''],
    email: [''],
    address: [''],
    dob: [null as string | null],
    sex: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    acNo: [''],
    code: [''],
    epfNo: [''],
    registration: [''],
    qualification: [''],
    dateJoined: [null as string | null],
    tempRetireDate: [null as string | null],
    withOutNotice: [false],
    dateWithOutNotice: [null as string | null],
    speciality: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    formCategory: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    staffWelfarePeriod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institution: [''],
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    workingDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    employeeStatus: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    staffCategory: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    grade: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    designation: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    roster: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    payingMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    salaryPaymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    accountNo: [''],
    description: [''],
    workingTimeForOverTimePerWeek: [0],
    workingTimeForNoPayPerWeek: [0],
    allowedLateInLeave: [false],
    allowedEarlyOutLeave: [false],
  });


  protected enumController: { gender: Sex[]; staffWelfarePeriods: Record<string, string>[] } = { gender: [], staffWelfarePeriods: [] };

  protected formFormatController: { items: Record<string, string>[] } = { items: [] };

  protected rosterController: { items: Record<string, string>[] } = { items: [] };

  protected staffController: { tempRetireDate: string | null; removeResign: boolean | null; institutionDepatrments: Record<string, string>[]; employeeStatuses: Record<string, string>[]; payingMethod: Record<string, string>[]; salaryPaymentMethods: Record<string, string>[]; formItems: StaffControllerFormItemsView[] } = { tempRetireDate: null, removeResign: null, institutionDepatrments: [], employeeStatuses: [], payingMethod: [], salaryPaymentMethods: [], formItems: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly billControllerApi: BillControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly formFormatControllerApi: FormFormatControllerApi,
    private readonly rosterControllerApi: RosterControllerApi,
    private readonly staffControllerApi: StaffControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.enumControllerApi.getGender().subscribe({
      next: (value) => { this.enumController.gender = value;  },
      error: (error: unknown) => { console.error('enumController.gender', error); },
    });
    this.staffControllerApi.getTempRetireDate().subscribe({
      next: (value) => { this.staffController.tempRetireDate = value; if (value != null) { this.form.patchValue({ tempRetireDate: value }); } },
      error: (error: unknown) => { console.error('staffController.tempRetireDate', error); },
    });
    this.staffControllerApi.getRemoveResign().subscribe({
      next: (value) => { this.staffController.removeResign = value; /* TODO(read): scalar_control_not_proven: staffController.removeResign */ },
      error: (error: unknown) => { console.error('staffController.removeResign', error); },
    });
    this.formFormatControllerApi.getItems().subscribe({
      next: (value) => { this.formFormatController.items = value;  },
      error: (error: unknown) => { console.error('formFormatController.items', error); },
    });
    this.enumControllerApi.getStaffWelfarePeriods().subscribe({
      next: (value) => { this.enumController.staffWelfarePeriods = value;  },
      error: (error: unknown) => { console.error('enumController.staffWelfarePeriods', error); },
    });
    this.staffControllerApi.getInstitutionDepatrments().subscribe({
      next: (value) => { this.staffController.institutionDepatrments = value;  },
      error: (error: unknown) => { console.error('staffController.institutionDepatrments', error); },
    });
    this.staffControllerApi.getEmployeeStatuses().subscribe({
      next: (value) => { this.staffController.employeeStatuses = value;  },
      error: (error: unknown) => { console.error('staffController.employeeStatuses', error); },
    });
    this.rosterControllerApi.getItems().subscribe({
      next: (value) => { this.rosterController.items = value;  },
      error: (error: unknown) => { console.error('rosterController.items', error); },
    });
    this.staffControllerApi.getPayingMethod().subscribe({
      next: (value) => { this.staffController.payingMethod = value;  },
      error: (error: unknown) => { console.error('staffController.payingMethod', error); },
    });
    this.staffControllerApi.getSalaryPaymentMethods().subscribe({
      next: (value) => { this.staffController.salaryPaymentMethods = value;  },
      error: (error: unknown) => { console.error('staffController.salaryPaymentMethods', error); },
    });
    this.staffControllerApi.getFormItems().subscribe({
      next: (value) => { this.staffController.formItems = value;  },
      error: (error: unknown) => { console.error('staffController.formItems', error); },
    });
    this.billControllerApi.getTitle$2().subscribe({
      next: (value) => { this.titleOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('billController.title~2 items', error); },
    });
    this.formFormatControllerApi.getItems().subscribe({
      next: (value) => { this.itemsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('formFormatController.items items', error); },
    });
    this.enumControllerApi.getStaffWelfarePeriods().subscribe({
      next: (value) => { this.staffWelfarePeriodsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.staffWelfarePeriods items', error); },
    });
    this.staffControllerApi.getInstitutionDepatrments().subscribe({
      next: (value) => { this.institutionDepatrmentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('staffController.institutionDepatrments items', error); },
    });
    this.staffControllerApi.getEmployeeStatuses().subscribe({
      next: (value) => { this.employeeStatusesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('staffController.employeeStatuses items', error); },
    });
    this.rosterControllerApi.getItems().subscribe({
      next: (value) => { this.itemsOptions2.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('rosterController.items items', error); },
    });
    this.staffControllerApi.getPayingMethod().subscribe({
      next: (value) => { this.payingMethodOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('staffController.payingMethod items', error); },
    });
    this.staffControllerApi.getSalaryPaymentMethods().subscribe({
      next: (value) => { this.salaryPaymentMethodsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('staffController.salaryPaymentMethods items', error); },
    });
  }

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: staffController.prepareAdd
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
    // TODO(call): form_body_not_proven:iteration_variable_written: staffController.delete
    // business logic not yet extracted for delete — see eir::uir's module docs
    console.warn("delete: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected resetWorkingHour(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: staffController.resetWorkingHour
    // business logic not yet extracted for resetWorkingHour — see eir::uir's module docs
    console.warn("resetWorkingHour: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected resetLateInEarlyOutLeaveAllowed(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: staffController.resetLateInEarlyOutLeaveAllowed
    // business logic not yet extracted for resetLateInEarlyOutLeaveAllowed — see eir::uir's module docs
    console.warn("resetLateInEarlyOutLeaveAllowed: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: staffController.saveSelected
    // business logic not yet extracted for saveSelected — see eir::uir's module docs
    console.warn("saveSelected: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_withOutNotice_change(): void {
    if (this.form.controls['withOutNotice'].invalid) {
      this.form.controls['withOutNotice'].markAsTouched();
      return;
    }
    this.staffControllerApi.listenerWithNotice().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_cal();
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('listenerWithNotice', error);
      },
    });
  }

  protected ajax_formCategory_change(): void {
    if (this.form.controls['formCategory'].invalid) {
      this.form.controls['formCategory'].markAsTouched();
      return;
    }
    const body = { formCategory: this.form.getRawValue().formCategory } as unknown as StaffControllerListFormItemsRequest;
    this.staffControllerApi.listFormItems(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_gpStaffForm();
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('listFormItems', error);
      },
    });
  }

  private reload_cal(): void {
  }

  private reload_gpStaffForm(): void {
    this.staffControllerApi.getFormItems().subscribe({
      next: (value) => { this.staffController.formItems = value;  },
      error: (error: unknown) => { console.error('staffController.formItems', error); },
    });
  }
}
