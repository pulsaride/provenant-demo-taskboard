import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { EnumControllerApi } from '../api/enum-controller.api';
import { StaffControllerApi } from '../api/staff-controller.api';

@Component({
  selector: 'app-staff-staff',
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
      <button type="button" (click)="saveCurrentStaff()" [disabled]="submitting()">Save</button>
      <button type="button" (click)="navigateToListStaff()" [disabled]="submitting()">Back</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="form-control" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="code" type="text" formControlName="code" class="form-control" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="nic" type="text" formControlName="nic" class="form-control" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fullName" type="text" formControlName="fullName" class="form-control" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="nameWithInitials" type="text" formControlName="nameWithInitials" class="form-control" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="initials" type="text" formControlName="initials" class="form-control" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="surName" type="text" formControlName="surName" class="form-control" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="lastName" type="text" formControlName="lastName" class="form-control" />
      <!-- TODO(widget): p:calendar bound to dob not emitted: widget_type_unproven (inputStyleClass, yearRange) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="description" formControlName="description" class="form-control"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="address" formControlName="address" class="form-control"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fax" type="text" formControlName="fax" class="form-control" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="email" type="text" formControlName="email" class="form-control" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="mobile" type="text" formControlName="mobile" class="form-control" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="phone" type="text" formControlName="phone" class="form-control" />
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="employeeStatus" formControlName="employeeStatus">
        <option [ngValue]="null">Please select a speciality</option>
        @for (item of employmentStatusesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to employeeStatus not reproduced: class -->
      <!-- TODO(widget): p:calendar bound to dateJoined not emitted: widget_type_unproven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="registration" type="text" formControlName="registration" class="form-control" />
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="qualification" formControlName="qualification" class="form-control"></textarea>
      <!-- TODO(widget): p:autoComplete bound to designation not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(widget): p:autoComplete bound to staffCategory not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="orderNo" type="text" formControlName="orderNo" class="form-control" />
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="description" formControlName="description" class="form-control"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="speciality" formControlName="speciality">
        <option [ngValue]="null">Please select a speciality</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to speciality not reproduced: class -->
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
      <input id="creditLimitQualified" type="text" formControlName="creditLimitQualified" class="form-control text-end" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="currentCreditValue" type="text" formControlName="currentCreditValue" class="form-control text-danger text-end" readonly />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="annualWelfareQualified" type="text" formControlName="annualWelfareQualified" class="form-control text-end" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="annualWelfareUtilized" type="text" formControlName="annualWelfareUtilized" class="form-control text-danger text-end" readonly />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="workingTimeForOverTimePerWeek" type="text" formControlName="workingTimeForOverTimePerWeek" class="form-control" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="workingTimeForNoPayPerWeek" type="text" formControlName="workingTimeForNoPayPerWeek" class="form-control" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="allowedLateInLeave" type="checkbox" formControlName="allowedLateInLeave" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="allowedEarlyOutLeave" type="checkbox" formControlName="allowedEarlyOutLeave" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="staffCode" type="text" formControlName="staffCode" class="form-control" />
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="bankBranch" formControlName="bankBranch">
        @for (item of itemsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to bankBranch not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="acNo" type="text" formControlName="acNo" class="form-control" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="epfAccountNo" type="text" formControlName="epfAccountNo" class="form-control" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="accountNo" type="text" formControlName="accountNo" class="form-control" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="epfNo" type="text" formControlName="epfNo" class="form-control" />
      <!-- TODO(p:ajax event=itemSelect process=&#64;this update=somDept) bound to institution: ajax_event_unsupported:itemSelect -->
    </form>
  `,
})
export class StaffStaffComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly employmentStatusesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    name: [''],
    code: [''],
    nic: [''],
    fullName: [''],
    nameWithInitials: [''],
    initials: [''],
    surName: [''],
    lastName: [''],
    description: [''],
    address: [''],
    fax: [''],
    email: [''],
    mobile: [''],
    phone: [''],
    employeeStatus: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    registration: [''],
    qualification: [''],
    orderNo: [0],
    speciality: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institution: [''],
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    creditLimitQualified: [0],
    currentCreditValue: [0],
    annualWelfareQualified: [0],
    annualWelfareUtilized: [0],
    workingTimeForOverTimePerWeek: [0],
    workingTimeForNoPayPerWeek: [0],
    allowedLateInLeave: [false],
    allowedEarlyOutLeave: [false],
    staffCode: [''],
    bankBranch: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    acNo: [''],
    epfAccountNo: [''],
    accountNo: [''],
    epfNo: [''],
  });


  protected enumController: { employmentStatuses: Record<string, string>[] } = { employmentStatuses: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly staffControllerApi: StaffControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.enumControllerApi.getEmploymentStatuses().subscribe({
      next: (value) => { this.enumController.employmentStatuses = value;  },
      error: (error: unknown) => { console.error('enumController.employmentStatuses', error); },
    });
    this.enumControllerApi.getEmploymentStatuses().subscribe({
      next: (value) => { this.employmentStatusesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.employmentStatuses items', error); },
    });
  }

  protected saveCurrentStaff(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:current.dateJoined:widget_type_unproven: staffController.saveCurrentStaff
    // business logic not yet extracted for saveCurrentStaff — see eir::uir's module docs
    console.warn("saveCurrentStaff: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToListStaff(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffControllerApi.navigateToListStaff().subscribe({
      next: () => {
        void this.router.navigateByUrl('/staff-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListStaff', error);
        this.submitting.set(false);
      },
    });
  }
}
