import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { WebUserControllerApi } from '../api/web-user-controller.api';
import { LoginPage } from '../api/models';

@Component({
  selector: 'app-user-add-new',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="saveNewUser()" data-legacy-body>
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
      <button type="submit" [disabled]="submitting()">Save User</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="createOnlyUser" type="checkbox" formControlName="createOnlyUser" (change)="ajax_createOnlyUser_valueChange()" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="createOnlyUserForExsistingUser" type="checkbox" formControlName="createOnlyUserForExsistingUser" (change)="ajax_createOnlyUserForExsistingUser_valueChange()" />
      <!-- TODO(widget): autocomplete:completeStaff bound to staff not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="title" formControlName="title">
        <option [ngValue]="null">Title</option>
        @for (item of titleDoctorOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to title not reproduced: filter, filterMatchMode, validation_message:requiredMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="flex-grow-1" placeholder="Full name" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete, validation_message:requiredMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="address" type="text" formControlName="address" />
      <!-- TODO(widget-attributes): attributes bound to address not reproduced: autocomplete, validation_message:requiredMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="mobile" type="text" formControlName="mobile" />
      <!-- TODO(widget-attributes): attributes bound to mobile not reproduced: validation_message:requiredMessage -->
      <!-- TODO(widget): p:autoComplete bound to speciality not emitted: entity_converter_not_proven:source_shape (placeholder) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">Select Institution</option>
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="site" formControlName="site">
        <option [ngValue]="null">Select Site</option>
        @for (item of sitesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to site not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">Select Department</option>
        @for (item of departmentsOfInstitutionAndSiteOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">Select Department</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">Select Department</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">Select Department</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="loginPage" formControlName="loginPage">
        <!-- TODO(options): not emitted: literal_value_type_unproven -->
        @for (item of loginPagesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to loginPage not reproduced: filterMatchMode -->
      <!-- TODO(widget): p:selectOneMenu bound to webUserRole not emitted: widget_attributes_unsupported (child:f:attribute) -->
      <!-- TODO(widget): f:attribute bound to institution not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete, maxlength -->
      <!-- TODO(widget): p:password bound to webUserPassword not emitted: widget_attributes_unsupported (feedback, inputStyleClass, match, validatorMessage) -->
      <!-- TODO(widget): p:password bound to webUserPassword not emitted: widget_attributes_unsupported (inputStyleClass) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="code" type="text" formControlName="code" />
      <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete, maxlength -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="activated" type="checkbox" formControlName="activated" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="restrictLoginByIp" type="checkbox" formControlName="restrictLoginByIp" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="allowedIpAddresses" type="text" formControlName="allowedIpAddresses" placeholder="e.g. 192.168.1.10, 192.168.1.11" />
      <!-- TODO(widget-attributes): attributes bound to allowedIpAddresses not reproduced: title -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="twoFactorRequired" type="checkbox" formControlName="twoFactorRequired" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="twoFactorSmsAllowed" type="checkbox" formControlName="twoFactorSmsAllowed" />
      <!-- TODO(p:ajax event= process=&#64;this update=userSite userDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=&#64;this update=userDept) bound to site: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=&#64;this update=allowedIpAddressesBlock) bound to restrictLoginByIp: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class UserAddNewComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly titleDoctorOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly loginPagesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    createOnlyUser: [false],
    createOnlyUserForExsistingUser: [false],
    title: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    name: ['', [Validators.required]],
    address: ['', [Validators.required]],
    mobile: ['', [Validators.required]],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    loginPage: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    code: [''],
    activated: [false],
    restrictLoginByIp: [false],
    allowedIpAddresses: [''],
    twoFactorRequired: [false],
    twoFactorSmsAllowed: [false],
  });


  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected enumController: { titleDoctor: Record<string, string>[]; loginPages: Record<string, string>[] } = { titleDoctor: [], loginPages: [] };

  protected webUserController: { createOnlyUser: boolean | null; createOnlyUserForExsistingUser: boolean | null; loginPage: LoginPage | null } = { createOnlyUser: null, createOnlyUserForExsistingUser: null, loginPage: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly webUserControllerApi: WebUserControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.webUserControllerApi.getCreateOnlyUser().subscribe({
      next: (value) => { this.webUserController.createOnlyUser = value; /* TODO(read): scalar_control_not_proven: webUserController.createOnlyUser */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('webUserController.createOnlyUser', error); },
    });
    this.webUserControllerApi.getCreateOnlyUserForExsistingUser().subscribe({
      next: (value) => { this.webUserController.createOnlyUserForExsistingUser = value; /* TODO(read): scalar_control_not_proven: webUserController.createOnlyUserForExsistingUser */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('webUserController.createOnlyUserForExsistingUser', error); },
    });
    this.enumControllerApi.getTitleDoctor().subscribe({
      next: (value) => { this.enumController.titleDoctor = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.titleDoctor', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.webUserControllerApi.getLoginPage().subscribe({
      next: (value) => { this.webUserController.loginPage = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('webUserController.loginPage', error); },
    });
    this.enumControllerApi.getLoginPages().subscribe({
      next: (value) => { this.enumController.loginPages = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.loginPages', error); },
    });
    this.enumControllerApi.getTitleDoctor().subscribe({
      next: (value) => { this.titleDoctorOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.titleDoctor items', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentsOfInstitutionAndSiteOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite items', error); },
    });
    this.enumControllerApi.getLoginPages().subscribe({
      next: (value) => { this.loginPagesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.loginPages items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('loginPage', this.loginPagesOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected saveNewUser(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:current.webUserPassword:widget_attributes_unsupported: webUserController.saveNewUser
    // business logic not yet extracted for saveNewUser — see eir::uir's module docs
    console.warn("saveNewUser: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/users/user_add_new.xhtml)
    this.submitting.set(false);
  }

  protected ajax_createOnlyUser_valueChange(): void {
    if (this.form.controls['createOnlyUser'].invalid) {
      this.form.controls['createOnlyUser'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for webUserController.onlyAddStaffListner
  }

  protected ajax_createOnlyUserForExsistingUser_valueChange(): void {
    if (this.form.controls['createOnlyUserForExsistingUser'].invalid) {
      this.form.controls['createOnlyUserForExsistingUser'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for webUserController.onlyAddStaffForExsistingUserListner
  }
}
