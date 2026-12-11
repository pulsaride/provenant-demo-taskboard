import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { AreaControllerApi } from '../api/area-controller.api';
import { PatientControllerApi } from '../api/patient-controller.api';
import { PatientControllerReportKeyWordView, PatientControllerYearMonthDayView } from '../api/models';

@Component({
  selector: 'app-manage-patients',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g59') && gates.gate('g1')) {
        <app-ezcomp-login></app-ezcomp-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g61')) {
        <app-menu></app-menu>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g60')) {
        <app-admin-change-password></app-admin-change-password>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1521')) {
        <app-my-authenticator></app-my-authenticator>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1518')) {
        <app-select-department></app-select-department>
      }
      @if (gates.gate('g66') && gates.gate('g1515')) {
        <app-first-login></app-first-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520')) {
        <div class="ui-panel alignTop" style="height: 600px;">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Manage Patients</span></div>
          <div class="ui-panel-content">
            <table>
              <tbody>
                <tr>
                  <td>
                    <!-- TODO(ui_text): layout_attributes_unsupported:header -->
                    <button type="button" (click)="prepareAddReg()" [disabled]="submitting()">Add New Patient</button>
                    <button type="button" (click)="delete()" [disabled]="submitting()">Delete</button>
                    <table>
                      <tbody>
                        <tr>
                          <td>
                            <!-- TODO(ui_text): label_not_extracted -->
                            <input id="additionalDetails" type="checkbox" formControlName="additionalDetails" />
      <label for="additionalDetails">Serch Only Registed Patient</label>
                          </td>
                        </tr>
                        <tr>
                          <td><label>Search by Name/Code/Phone/NIC / Passport/PHN</label></td>
                        </tr>
                        <tr>
                          <td>
                            <!-- TODO(widget): p:autoComplete bound to current not emitted: entity_converter_not_proven:source_shape -->
                            <!-- TODO(ui_text): output_label_text_not_carried -->
                            <!-- TODO(ui_text): output_label_text_not_carried -->
                            <!-- TODO(ui_text): output_label_text_not_carried -->
                            <!-- TODO(ui_text): output_label_text_not_carried -->
                            <!-- TODO(ui_text): output_label_text_not_carried -->
                            <!-- TODO(ui_text): output_label_text_not_carried -->
                            <!-- TODO(ui_text): output_label_text_not_carried -->
                            <!-- TODO(ui_text): output_label_text_not_carried -->
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <button type="button" (click)="patientSelected()" [disabled]="submitting()">View Patient Details</button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </td>
                  <td>
                    <div class="ui-panel">
                      <!-- TODO(ui_text): layout_id_not_carried -->
                      <div class="ui-panel-titlebar">
                        <span class="ui-panel-title">
                          <label>&#160;&#160;&#160;&#160;&#160;&#160;</label>
                          <button type="button" (click)="saveSelected()" [disabled]="submitting()">Save</button>
                        </span>
                      </div>
                      <div class="ui-panel-content">
                        <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                        <label>Membership</label>
                        <!-- TODO(widget): p:selectOneMenu bound to membershipScheme not emitted: widget_attributes_unsupported (disabled) -->
                        <label>Membership From</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="fromDate" type="text" formControlName="fromDate" />
                        <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: pattern -->
                        <label>Membership To</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="toDate" type="text" formControlName="toDate" />
                        <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: pattern -->
                        <label>Title</label>
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                        <!-- TODO(ui_text): label_not_extracted -->
                        <select id="title" formControlName="title">
                          @for (item of titlesOptions(); track $index) {
                            <option [ngValue]="item.value">{{ item.label }}</option>
                          }
                        </select>
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                        <label>Name</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="name" type="text" formControlName="name" />
                        <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
                        <label>Code</label>
                        <!-- TODO(widget): p:inputText bound to code not emitted: widget_attributes_unsupported (disabled) -->
                        <label>PHN</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="phn" type="text" formControlName="phn" class="form-control" />
                        <button type="button" (click)="generateNewPhnAndAssignToCurrentPatient()" [disabled]="submitting()">Generate</button>
                        <label>Sex</label>
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                        <!-- TODO(ui_text): label_not_extracted -->
                        <select id="sex" formControlName="sex">
                          <option [ngValue]="null">Select Sex</option>
                          @for (item of sexsOptions(); track $index) {
                            <option [ngValue]="item.value">{{ item.label }}</option>
                          }
                        </select>
                        <label>Date of Birth</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="dob" type="text" formControlName="dob" (change)="ajax_dob_dateSelect()" />
                        <!-- TODO(widget-attributes): attributes bound to dob not reproduced: navigator, pattern -->
                        <label>Age</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="year" type="text" formControlName="year" (keyup)="ajax_year_keyup()" />
                        <!-- TODO(widget-attributes): attributes bound to year not reproduced: autocomplete -->
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="month" type="text" formControlName="month" (keyup)="ajax_month_keyup()" />
                        <!-- TODO(widget-attributes): attributes bound to month not reproduced: autocomplete -->
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="day" type="text" formControlName="day" (keyup)="ajax_day_keyup()" />
                        <!-- TODO(widget-attributes): attributes bound to day not reproduced: autocomplete -->
                        <label>Address</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <textarea id="address" formControlName="address"></textarea>
                        <label>Area</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="area" type="text" autocomplete="off" [value]="label_area()" (input)="suggest_area($any($event.target).value)" (blur)="blur_area()" />
      <ul role="listbox" [hidden]="suggestions_area().length === 0">@for (suggestion of suggestions_area(); track suggestion['value']) {<li role="option" (mousedown)="pick_area(suggestion)">{{ suggestion['label'] }}</li>}</ul>
                        <!-- TODO(widget-attributes): attributes bound to area not reproduced: widgetVar -->
                        <label>Phone</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="phone" type="text" formControlName="phone" />
                        <!-- TODO(widget-attributes): attributes bound to phone not reproduced: autocomplete, maxlength -->
                        <label>NIC / Passport</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="nic" type="text" formControlName="nic" />
                        <!-- TODO(widget-attributes): attributes bound to nic not reproduced: maxlength -->
                        <label>Email</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="email" type="text" formControlName="email" />
                        <!-- TODO(widget-attributes): attributes bound to email not reproduced: autocomplete -->
                        <label>P/F/M No </label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="description" type="text" formControlName="description" />
                        <!-- TODO(widget-attributes): attributes bound to description not reproduced: autocomplete -->
                        <label>Comments</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <textarea id="comments" formControlName="comments"></textarea>
                        <!-- TODO(widget): p:dataTable bound to patientEncounterController.currentPatientEncounters not emitted: repeat_source_unproven -->
                        <!-- TODO(widget): p:graphicImage bound to image not emitted: widget_not_proven -->
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      }
      <!-- TODO(f:ajax event= process=&#64;this update=acPt) bound to additionalDetails: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=change listener=#&#123;patientController.membershipChangeListner&#125; process=&#64;this update=txtCode) bound to patientController.current.person.membershipScheme: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=mx-1 event=action process=btnPhn update=txtPhn) bound to patientController.generateNewPhnAndAssignToCurrentPatient: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class ManagePatientsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly titlesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly sexsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    additionalDetails: [false],
    fromDate: [null as string | null],
    toDate: [null as string | null],
    title: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    name: [''],
    phn: [''],
    sex: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    dob: [null as string | null],
    year: [''],
    month: [''],
    day: [''],
    address: [''],
    area: [''],
    phone: [''],
    nic: [''],
    email: [''],
    description: [''],
    comments: [''],
  });


  protected patientController: { reportKeyWord: PatientControllerReportKeyWordView | null; titles: Record<string, string>[]; sexs: Record<string, string>[]; yearMonthDay: PatientControllerYearMonthDayView | null } = { reportKeyWord: null, titles: [], sexs: [], yearMonthDay: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly areaControllerApi: AreaControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-membership-manage-patients-xhtml');
    this.patientControllerApi.getReportKeyWord().subscribe({
      next: (value) => { this.patientController.reportKeyWord = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientController.reportKeyWord', error); },
    });
    this.patientControllerApi.getTitles().subscribe({
      next: (value) => { this.patientController.titles = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientController.titles', error); },
    });
    this.patientControllerApi.getSexs().subscribe({
      next: (value) => { this.patientController.sexs = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientController.sexs', error); },
    });
    this.patientControllerApi.getYearMonthDay().subscribe({
      next: (value) => { this.patientController.yearMonthDay = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientController.yearMonthDay', error); },
    });
    this.patientControllerApi.getTitles().subscribe({
      next: (value) => { this.titlesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientController.titles items', error); },
    });
    this.patientControllerApi.getSexs().subscribe({
      next: (value) => { this.sexsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientController.sexs items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('title', this.titlesOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected prepareAddReg(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: patientController.prepareAddReg
    // business logic not yet extracted for prepareAddReg — see eir::uir's module docs
    console.warn("prepareAddReg: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected delete(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: patientController.delete
    // business logic not yet extracted for delete — see eir::uir's module docs
    console.warn("delete: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected patientSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: patientController.patientSelected
    // business logic not yet extracted for patientSelected — see eir::uir's module docs
    console.warn("patientSelected: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): return_type_unsupported: patientController.saveSelected
    // business logic not yet extracted for saveSelected — see eir::uir's module docs
    console.warn("saveSelected: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_return_type_not_string (source: src/main/webapp/membership/manage_patients.xhtml)
    this.submitting.set(false);
  }

  protected generateNewPhnAndAssignToCurrentPatient(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:current.phoneNumberStringTransient:widget_attributes_unsupported: patientController.generateNewPhnAndAssignToCurrentPatient
    // business logic not yet extracted for generateNewPhnAndAssignToCurrentPatient — see eir::uir's module docs
    console.warn("generateNewPhnAndAssignToCurrentPatient: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_dob_dateSelect(): void {
    if (this.form.controls['dob'].invalid) {
      this.form.controls['dob'].markAsTouched();
      return;
    }
    this.patientControllerApi.dobChangeListen().subscribe({
      next: () => {
        this.reload_year();
        this.reload_month();
        this.reload_day();
      },
      error: (error: unknown) => {
        console.error('dobChangeListen', error);
      },
    });
  }

  protected ajax_year_keyup(): void {
    if (this.form.controls['year'].invalid) {
      this.form.controls['year'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for patientController.dateChangeListen
  }

  protected ajax_month_keyup(): void {
    if (this.form.controls['month'].invalid) {
      this.form.controls['month'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for patientController.dateChangeListen
  }

  protected ajax_day_keyup(): void {
    if (this.form.controls['day'].invalid) {
      this.form.controls['day'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for patientController.dateChangeListen
  }

  private reload_day(): void {
    this.patientControllerApi.getYearMonthDay().subscribe({
      next: (value) => { this.patientController.yearMonthDay = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientController.yearMonthDay', error); },
    });
  }

  private reload_month(): void {
    this.patientControllerApi.getYearMonthDay().subscribe({
      next: (value) => { this.patientController.yearMonthDay = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientController.yearMonthDay', error); },
    });
  }

  private reload_year(): void {
    this.patientControllerApi.getYearMonthDay().subscribe({
      next: (value) => { this.patientController.yearMonthDay = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientController.yearMonthDay', error); },
    });
  }

  protected readonly suggestions_area = signal<readonly Record<string, string>[]>([]);
  protected readonly label_area = signal<string>('');

  protected suggest_area(text: string): void {
    this.label_area.set(text);
    this.form.get('area')?.setValue('');
    if (text.length < 1) {
      this.suggestions_area.set([]);
      return;
    }
    this.areaControllerApi.getCompleteArea({ query: text }).subscribe({
      next: (list) => this.suggestions_area.set(list ?? []),
      error: (error: unknown) => console.error('completeArea', error),
    });
  }

  protected pick_area(suggestion: Record<string, string>): void {
    this.label_area.set(suggestion['label']);
    this.form.get('area')?.setValue(suggestion['value']);
    this.suggestions_area.set([]);
  }

  protected blur_area(): void {
    this.suggestions_area.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('area')?.value === '') {
      this.label_area.set('');
    }
  }
}
