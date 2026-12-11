import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { AppointmentControllerApi } from '../api/appointment-controller.api';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { InwardReservationControllerApi } from '../api/inward-reservation-controller.api';
import { ItemControllerApi } from '../api/item-controller.api';
import { InwardAppointmentCategory } from '../api/models';

@Component({
  selector: 'app-inward-appointment',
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
        <span class="opdPanel">
          <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
          <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
          <button type="button" (click)="settleBill()" [disabled]="submitting()">Make Appointment</button>
          <button type="button" (click)="navigateToReservationCalendarFromMenu()" [disabled]="submitting()">To Appointment Calendar</button>
          <!-- TODO(ui_text): label_not_extracted -->
          <select id="appointmentCategory" formControlName="appointmentCategory" (change)="ajax_appointmentCategory_valueChange()">
            @for (item of appointmentCategoriesOptions(); track $index) {
              <option [ngValue]="item.value">{{ item.label }}</option>
            }
          </select>
          <!-- TODO(widget): p:autoComplete bound to selectedConsultant not emitted: entity_converter_not_proven:source_shape -->
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="selectedProcedure" type="text" autocomplete="off" placeholder="Select Procedure" [value]="label_selectedProcedure()" (input)="suggest_selectedProcedure($any($event.target).value)" (blur)="blur_selectedProcedure()" />
      <ul role="listbox" [hidden]="suggestions_selectedProcedure().length === 0">@for (suggestion of suggestions_selectedProcedure(); track suggestion['value']) {<li role="option" (mousedown)="pick_selectedProcedure(suggestion)">{{ suggestion['label'] }}</li>}</ul>
          <!-- TODO(widget-attributes): attributes bound to selectedProcedure not reproduced: class, inputStyleClass -->
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="selectedDepartment" type="text" autocomplete="off" placeholder="Select Department" [value]="label_selectedDepartment()" (input)="suggest_selectedDepartment($any($event.target).value)" (blur)="blur_selectedDepartment()" />
      <ul role="listbox" [hidden]="suggestions_selectedDepartment().length === 0">@for (suggestion of suggestions_selectedDepartment(); track suggestion['value']) {<li role="option" (mousedown)="pick_selectedDepartment(suggestion)">{{ suggestion['label'] }}</li>}</ul>
          <!-- TODO(widget-attributes): attributes bound to selectedDepartment not reproduced: class, inputStyleClass -->
      <!-- TODO(widget): p:dataTable bound to appointmentController.availableInstances not emitted: table_attributes_unsupported (ajax, selection, selectionMode) -->
          <!-- TODO(widget): p:autoComplete bound to reservedRoom not emitted: widget_attributes_unsupported (maxResults) -->
          <!-- TODO(widget): p:datePicker bound to reservedFromDate not emitted: widget_type_unproven (inputStyleClass, placeholder, showButtonBar, showTime, timeInput) -->
          <!-- TODO(widget): p:datePicker bound to reservedToDate not emitted: widget_type_unproven (inputStyleClass, placeholder, showButtonBar, showTime, timeInput) -->
          <label>Payment Method </label>
          <label class="mx-4"> : </label>
          <!-- TODO(ui_text): label_not_extracted -->
          <select id="paymentMethod" formControlName="paymentMethod">
            <option [ngValue]="null">Select</option>
            @for (item of paymentMethodsForIwardDepositOptions(); track $index) {
              <option [ngValue]="item.value">{{ item.label }}</option>
            }
          </select>
          <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class -->
          <label class="mt-2">Amount</label>
          <label class="mt-2 mx-2"> : </label>
          <!-- TODO(widget): p:inputText bound to total not emitted: converter_number_unsupported (child:f:convertNumber) -->
          <label class="form-label">Referring Doctor</label>
          <!-- TODO(widget): p:autoComplete bound to referredBy not emitted: entity_converter_not_proven:source_shape (maxResults) -->
          <label>Appointment Date</label>
          <!-- TODO(widget): p:datePicker bound to appointmentDate not emitted: widget_type_unproven (inputStyleClass, placeholder, showButtonBar, showTime, timeInput) -->
          <label>Appointment Time From</label>
          <!-- TODO(widget): p:datePicker bound to appointmentTimeFrom not emitted: widget_type_unproven (inputStyleClass, showTime, timeOnly) -->
          <label>Appointment Time To</label>
          <!-- TODO(widget): p:datePicker bound to appointmentTimeTo not emitted: widget_type_unproven (inputStyleClass, showTime, timeOnly) -->
          <button type="button" (click)="navigateToInwardAppointmentFromMenu()" [disabled]="submitting()">New Appointment</button>
          <button type="button" (click)="navigateToSearchPatients()" [disabled]="submitting()">Patient Lookup</button>
        </span>
      }
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;appointmentController.onScheduleFilterChanged()&#125; update=pnlScheduleInfo) bound to appointmentController.selectedConsultant: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;appointmentController.onScheduleFilterChanged()&#125; update=pnlScheduleInfo) bound to selectedProcedure: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;appointmentController.onScheduleFilterChanged()&#125; update=pnlScheduleInfo) bound to selectedDepartment: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:ajax event=rowSelect) bound to appointmentController.availableInstances: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=dateSelect listener=#&#123;appointmentController.onReservedFromDateChanged()&#125; process=&#64;this update=appointmentDate) bound to appointmentController.reservedFromDate: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change listener=#&#123;appointmentController.updatePaymentData()&#125; process=cmbPs &#64;this update=paymentMethods) bound to paymentMethod: ajax_process_search_expression:cmbPs &#64;this -->
      <!-- TODO(p:ajax event=dateSelect listener=#&#123;appointmentController.onScheduleFilterChanged()&#125; process=&#64;this update=pnlScheduleInfo) bound to appointmentController.currentAppointment.appointmentDate: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=dateSelect listener=#&#123;appointmentController.onAppointmentTimeFromChanged()&#125; process=&#64;this update=appointmentTimeTo) bound to appointmentController.currentAppointment.appointmentTimeFrom: ajax_owner_not_emitted -->
    </form>
  `,
})
export class InwardAppointmentComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly appointmentCategoriesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly paymentMethodsForIwardDepositOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    appointmentCategory: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    selectedProcedure: [''],
    selectedDepartment: [''],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected appointmentController: { appointmentCategory: InwardAppointmentCategory | null; appointmentCategories: Record<string, string>[]; reservedFromDate: string | null; reservedToDate: string | null } = { appointmentCategory: null, appointmentCategories: [], reservedFromDate: null, reservedToDate: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly appointmentControllerApi: AppointmentControllerApi,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly inwardReservationControllerApi: InwardReservationControllerApi,
    private readonly itemControllerApi: ItemControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-appointment-xhtml');
    this.appointmentControllerApi.getAppointmentCategory().subscribe({
      next: (value) => { this.appointmentController.appointmentCategory = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('appointmentController.appointmentCategory', error); },
    });
    this.appointmentControllerApi.getAppointmentCategories().subscribe({
      next: (value) => { this.appointmentController.appointmentCategories = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('appointmentController.appointmentCategories', error); },
    });
    this.appointmentControllerApi.getReservedFromDate().subscribe({
      next: (value) => { this.appointmentController.reservedFromDate = value; /* TODO(read): scalar_control_not_proven: appointmentController.reservedFromDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('appointmentController.reservedFromDate', error); },
    });
    this.appointmentControllerApi.getReservedToDate().subscribe({
      next: (value) => { this.appointmentController.reservedToDate = value; /* TODO(read): scalar_control_not_proven: appointmentController.reservedToDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('appointmentController.reservedToDate', error); },
    });
    this.appointmentControllerApi.getAppointmentCategories().subscribe({
      next: (value) => { this.appointmentCategoriesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('appointmentController.appointmentCategories items', error); },
    });
    this.enumControllerApi.getPaymentMethodsForIwardDeposit$2().subscribe({
      next: (value) => { this.paymentMethodsForIwardDepositOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForIwardDeposit~2 items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('appointmentCategory', this.appointmentCategoriesOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected settleBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:currentAppointment.appointmentDate:widget_type_unproven: appointmentController.settleBill
    // business logic not yet extracted for settleBill — see eir::uir's module docs
    console.warn("settleBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToReservationCalendarFromMenu(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inwardReservationControllerApi.navigateToReservationCalendarFromMenu().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-reservations-schedule-calendar');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToReservationCalendarFromMenu', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInwardAppointmentFromMenu(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.appointmentControllerApi.navigateToInwardAppointmentFromMenu().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-appointment');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInwardAppointmentFromMenu', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSearchPatients(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: opdBillController.navigateToSearchPatients
    // business logic not yet extracted for navigateToSearchPatients — see eir::uir's module docs
    console.warn("navigateToSearchPatients: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /opd-patient-search; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/inward/inward_appointment.xhtml)
    this.submitting.set(false);
  }

  protected ajax_appointmentCategory_valueChange(): void {
    if (this.form.controls['appointmentCategory'].invalid) {
      this.form.controls['appointmentCategory'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_needs_form_body for appointmentController.onAppointmentCategoryChanged
  }

  protected readonly suggestions_selectedProcedure = signal<readonly Record<string, string>[]>([]);
  protected readonly label_selectedProcedure = signal<string>('');

  protected suggest_selectedProcedure(text: string): void {
    this.label_selectedProcedure.set(text);
    this.form.get('selectedProcedure')?.setValue('');
    if (text.length < 1) {
      this.suggestions_selectedProcedure.set([]);
      return;
    }
    this.itemControllerApi.getCompleteItem({ query: text }).subscribe({
      next: (list) => this.suggestions_selectedProcedure.set(list ?? []),
      error: (error: unknown) => console.error('completeItem', error),
    });
  }

  protected pick_selectedProcedure(suggestion: Record<string, string>): void {
    this.label_selectedProcedure.set(suggestion['label']);
    this.form.get('selectedProcedure')?.setValue(suggestion['value']);
    this.suggestions_selectedProcedure.set([]);
  }

  protected blur_selectedProcedure(): void {
    this.suggestions_selectedProcedure.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('selectedProcedure')?.value === '') {
      this.label_selectedProcedure.set('');
    }
  }

  protected readonly suggestions_selectedDepartment = signal<readonly Record<string, string>[]>([]);
  protected readonly label_selectedDepartment = signal<string>('');

  protected suggest_selectedDepartment(text: string): void {
    this.label_selectedDepartment.set(text);
    this.form.get('selectedDepartment')?.setValue('');
    if (text.length < 1) {
      this.suggestions_selectedDepartment.set([]);
      return;
    }
    this.departmentControllerApi.getCompleteDepartments({ query: text }).subscribe({
      next: (list) => this.suggestions_selectedDepartment.set(list ?? []),
      error: (error: unknown) => console.error('completeDepartments', error),
    });
  }

  protected pick_selectedDepartment(suggestion: Record<string, string>): void {
    this.label_selectedDepartment.set(suggestion['label']);
    this.form.get('selectedDepartment')?.setValue(suggestion['value']);
    this.suggestions_selectedDepartment.set([]);
  }

  protected blur_selectedDepartment(): void {
    this.suggestions_selectedDepartment.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('selectedDepartment')?.value === '') {
      this.label_selectedDepartment.set('');
    }
  }
}
