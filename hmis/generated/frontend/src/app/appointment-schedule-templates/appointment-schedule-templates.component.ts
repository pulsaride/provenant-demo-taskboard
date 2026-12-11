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
import { AppointmentScheduleTemplateControllerApi } from '../api/appointment-schedule-template-controller.api';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { ItemControllerApi } from '../api/item-controller.api';
import { RoomFacilityChargeControllerApi } from '../api/room-facility-charge-controller.api';

@Component({
  selector: 'app-appointment-schedule-templates',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="saveTemplate()" data-legacy-body>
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
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="name" type="text" formControlName="name" class="form-control w-100" placeholder="Template Name" />
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="description" formControlName="description" class="form-control w-100" placeholder="Description" rows="2"></textarea>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="scheduleType" formControlName="scheduleType">
          <!-- TODO(options): not emitted: literal_value_type_unproven -->
          @for (item of scheduleTypesOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to scheduleType not reproduced: class -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="procedure" type="text" autocomplete="off" placeholder="Select Procedure" [value]="label_procedure()" (input)="suggest_procedure($any($event.target).value)" (blur)="blur_procedure()" />
      <ul role="listbox" [hidden]="suggestions_procedure().length === 0">@for (suggestion of suggestions_procedure(); track suggestion['value']) {<li role="option" (mousedown)="pick_procedure(suggestion)">{{ suggestion['label'] }}</li>}</ul>
        <!-- TODO(widget-attributes): attributes bound to procedure not reproduced: class, inputStyleClass -->
        <!-- TODO(widget): p:autoComplete bound to consultant not emitted: entity_converter_not_proven:source_shape -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="department" type="text" autocomplete="off" placeholder="Select Department" [value]="label_department()" (input)="suggest_department($any($event.target).value)" (blur)="blur_department()" />
      <ul role="listbox" [hidden]="suggestions_department().length === 0">@for (suggestion of suggestions_department(); track suggestion['value']) {<li role="option" (mousedown)="pick_department(suggestion)">{{ suggestion['label'] }}</li>}</ul>
        <!-- TODO(widget-attributes): attributes bound to department not reproduced: class, inputStyleClass -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="room" type="text" autocomplete="off" placeholder="Select Room" [value]="label_room()" (input)="suggest_room($any($event.target).value)" (blur)="blur_room()" />
      <ul role="listbox" [hidden]="suggestions_room().length === 0">@for (suggestion of suggestions_room(); track suggestion['value']) {<li role="option" (mousedown)="pick_room(suggestion)">{{ suggestion['label'] }}</li>}</ul>
        <!-- TODO(widget-attributes): attributes bound to room not reproduced: class, inputStyleClass -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="sessionWeekday" formControlName="sessionWeekday">
          <!-- TODO(options): not emitted: literal_value_type_unproven -->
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
        <input id="maxCount" type="text" formControlName="maxCount" class="form-control w-100" placeholder="Max Appointments" />
        <!-- TODO(widget): p:datePicker bound to startTime not emitted: widget_type_unproven (inputStyleClass, showTime, timeOnly) -->
        <!-- TODO(widget): p:datePicker bound to endTime not emitted: widget_type_unproven (inputStyleClass, showTime, timeOnly) -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="defaultDurationMinutes" type="text" formControlName="defaultDurationMinutes" class="form-control w-100" placeholder="e.g. 90" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="allowOverlap" type="checkbox" formControlName="allowOverlap" />
        <!-- TODO(widget): p:datePicker bound to effectiveFrom not emitted: widget_type_unproven (inputStyleClass, showButtonBar) -->
        <!-- TODO(widget): p:datePicker bound to effectiveTo not emitted: widget_type_unproven (inputStyleClass, showButtonBar) -->
        <button type="submit" [disabled]="submitting()">Save Template</button>
      <!-- TODO(widget): p:dataTable bound to appointmentScheduleTemplateController.templates not emitted: endpoint_not_available -->
        <dialog id="provenant_confirm" #confirmDialog>
          <header>{{ confirmHeader }}</header>
          <p>{{ confirmMessage }}</p>
          <button type="button" (click)="answerConfirm(confirmDialog, true)">Yes</button>
          <button type="button" (click)="answerConfirm(confirmDialog, false)">No</button>
        </dialog>
      }
      <!-- TODO(p:ajax event= process=&#64;this update=pnlTimeBased) bound to scheduleType: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=ui-button-success event=action update=formTemplates) bound to appointmentScheduleTemplateController.saveTemplate: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-warning ui-button-outlined event=action update=formTemplates) bound to appointmentScheduleTemplateController.editTemplate: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger ui-button-outlined event=action update=formTemplates) bound to appointmentScheduleTemplateController.retireTemplate: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class AppointmentScheduleTemplatesComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly scheduleTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    name: [''],
    description: [''],
    scheduleType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    procedure: [''],
    department: [''],
    room: [''],
    sessionWeekday: [0],
    maxCount: [0],
    defaultDurationMinutes: [0],
    allowOverlap: [false],
  });


  protected appointmentScheduleTemplateController: { scheduleTypes: Record<string, string>[] } = { scheduleTypes: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly appointmentScheduleTemplateControllerApi: AppointmentScheduleTemplateControllerApi,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly itemControllerApi: ItemControllerApi,
    private readonly roomFacilityChargeControllerApi: RoomFacilityChargeControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-appointment-schedule-templates-xhtml');
    this.appointmentScheduleTemplateControllerApi.getScheduleTypes().subscribe({
      next: (value) => { this.appointmentScheduleTemplateController.scheduleTypes = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('appointmentScheduleTemplateController.scheduleTypes', error); },
    });
    this.appointmentScheduleTemplateControllerApi.getScheduleTypes().subscribe({
      next: (value) => { this.scheduleTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('appointmentScheduleTemplateController.scheduleTypes items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('scheduleType', this.scheduleTypesOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected saveTemplate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:currentTemplate.effectiveFrom:widget_type_unproven: appointmentScheduleTemplateController.saveTemplate
    // business logic not yet extracted for saveTemplate — see eir::uir's module docs
    console.warn("saveTemplate: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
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
      default:
        break;
    }
  }

  protected readonly suggestions_procedure = signal<readonly Record<string, string>[]>([]);
  protected readonly label_procedure = signal<string>('');

  protected suggest_procedure(text: string): void {
    this.label_procedure.set(text);
    this.form.get('procedure')?.setValue('');
    if (text.length < 1) {
      this.suggestions_procedure.set([]);
      return;
    }
    this.itemControllerApi.getCompleteItem({ query: text }).subscribe({
      next: (list) => this.suggestions_procedure.set(list ?? []),
      error: (error: unknown) => console.error('completeItem', error),
    });
  }

  protected pick_procedure(suggestion: Record<string, string>): void {
    this.label_procedure.set(suggestion['label']);
    this.form.get('procedure')?.setValue(suggestion['value']);
    this.suggestions_procedure.set([]);
  }

  protected blur_procedure(): void {
    this.suggestions_procedure.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('procedure')?.value === '') {
      this.label_procedure.set('');
    }
  }

  protected readonly suggestions_department = signal<readonly Record<string, string>[]>([]);
  protected readonly label_department = signal<string>('');

  protected suggest_department(text: string): void {
    this.label_department.set(text);
    this.form.get('department')?.setValue('');
    if (text.length < 1) {
      this.suggestions_department.set([]);
      return;
    }
    this.departmentControllerApi.getCompleteDepartments({ query: text }).subscribe({
      next: (list) => this.suggestions_department.set(list ?? []),
      error: (error: unknown) => console.error('completeDepartments', error),
    });
  }

  protected pick_department(suggestion: Record<string, string>): void {
    this.label_department.set(suggestion['label']);
    this.form.get('department')?.setValue(suggestion['value']);
    this.suggestions_department.set([]);
  }

  protected blur_department(): void {
    this.suggestions_department.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('department')?.value === '') {
      this.label_department.set('');
    }
  }

  protected readonly suggestions_room = signal<readonly Record<string, string>[]>([]);
  protected readonly label_room = signal<string>('');

  protected suggest_room(text: string): void {
    this.label_room.set(text);
    this.form.get('room')?.setValue('');
    if (text.length < 1) {
      this.suggestions_room.set([]);
      return;
    }
    this.roomFacilityChargeControllerApi.getCompleteRoomChargeAll({ query: text }).subscribe({
      next: (list) => this.suggestions_room.set(list ?? []),
      error: (error: unknown) => console.error('completeRoomChargeAll', error),
    });
  }

  protected pick_room(suggestion: Record<string, string>): void {
    this.label_room.set(suggestion['label']);
    this.form.get('room')?.setValue(suggestion['value']);
    this.suggestions_room.set([]);
  }

  protected blur_room(): void {
    this.suggestions_room.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('room')?.value === '') {
      this.label_room.set('');
    }
  }
}
