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
import { AppointmentScheduleTemplateControllerCurrentOverrideView, AppointmentScheduleTemplateControllerDateOverridesView } from '../api/models';

@Component({
  selector: 'app-appointment-schedule-date-overrides',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="saveDateOverride()" data-legacy-body>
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
        <input id="selectedTemplateForOverrides" type="text" formControlName="selectedTemplateForOverrides" placeholder="Search Template" />
        <!-- TODO(widget-attributes): attributes bound to selectedTemplateForOverrides not reproduced: class, inputStyleClass -->
        <!-- TODO(widget): p:datePicker bound to overrideDate not emitted: widget_type_unproven (inputStyleClass, showButtonBar) -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="overrideType" formControlName="overrideType">
          <!-- TODO(options): not emitted: literal_value_type_unproven -->
          @for (item of overrideTypesOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to overrideType not reproduced: class -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="reason" type="text" formControlName="reason" class="form-control w-100" placeholder="e.g. Vesak Poya Holiday" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="overriddenMaxCount" type="text" formControlName="overriddenMaxCount" class="form-control w-100" placeholder="Leave blank to use template default" />
        <!-- TODO(widget): p:datePicker bound to overriddenStartTime not emitted: widget_type_unproven (inputStyleClass, showTime, timeOnly) -->
        <!-- TODO(widget): p:datePicker bound to overriddenEndTime not emitted: widget_type_unproven (inputStyleClass, showTime, timeOnly) -->
        <button type="submit" [disabled]="submitting()">Save Override</button>
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Type</th>
              <th>Max Count</th>
              <th>Reason</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            @for (o of pageOf(appointmentScheduleTemplateController.dateOverrides, tablePage1(), tableSize1()); track $index) {
              <tr>
                <td>
                    <!-- TODO(ui_text): cell_value_type_not_proven:Date -->
                </td>
                <td>
      <!-- TODO(widget): output bound to o.overrideType.displayName not emitted: read_property_of_non_record -->
                </td>
                <td>
                    {{ o.overriddenMaxCount }}
                </td>
                <td>
                    {{ o.reason }}
                </td>
                <td>
      <!-- TODO(widget): p:command bound to editDateOverride not emitted: row_command_not_carried:row_argument -->
      <!-- TODO(widget): p:command bound to retireDateOverride not emitted: row_command_not_carried:row_argument -->
                </td>
              </tr>
            }
            @if ((appointmentScheduleTemplateController.dateOverrides ?? []).length === 0) {
              <tr>
                <td colspan="5">No date overrides found.</td>
              </tr>
            }
          </tbody>
        </table>
        <nav class="paginator">
          <button type="button" aria-label="first" (click)="goToPage(tablePage1, 0, pageCount(appointmentScheduleTemplateController.dateOverrides, tableSize1()))"></button>
          <button type="button" aria-label="previous" (click)="goToPage(tablePage1, tablePage1() - 1, pageCount(appointmentScheduleTemplateController.dateOverrides, tableSize1()))"></button>
          @for (n of pageNumbers(appointmentScheduleTemplateController.dateOverrides, tableSize1()); track n) {
            <span class="ui-paginator-page" role="button" tabindex="0" (click)="tablePage1.set(n - 1)" (keydown.enter)="tablePage1.set(n - 1)">{{ n }}</span>
          }
          <button type="button" aria-label="next" (click)="goToPage(tablePage1, tablePage1() + 1, pageCount(appointmentScheduleTemplateController.dateOverrides, tableSize1()))"></button>
          <button type="button" aria-label="last" (click)="goToPage(tablePage1, pageCount(appointmentScheduleTemplateController.dateOverrides, tableSize1()) - 1, pageCount(appointmentScheduleTemplateController.dateOverrides, tableSize1()))"></button>
        </nav>
        <dialog id="provenant_confirm" #confirmDialog>
          <header>{{ confirmHeader }}</header>
          <p>{{ confirmMessage }}</p>
          <button type="button" (click)="answerConfirm(confirmDialog, true)">Yes</button>
          <button type="button" (click)="answerConfirm(confirmDialog, false)">No</button>
        </dialog>
      }
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;appointmentScheduleTemplateController.onTemplateSelectedForOverrides()&#125; update=pnlOverrideForm pnlOverrideList) bound to selectedTemplateForOverrides: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:ajax event= process=&#64;this update=pnlOverrideExtra) bound to overrideType: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=ui-button-success event=action update=formOverrides) bound to appointmentScheduleTemplateController.saveDateOverride: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-warning ui-button-outlined event=action update=formOverrides) bound to appointmentScheduleTemplateController.editDateOverride: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger ui-button-outlined event=action update=formOverrides) bound to appointmentScheduleTemplateController.retireDateOverride: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class AppointmentScheduleDateOverridesComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly overrideTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    selectedTemplateForOverrides: [''],
    overrideType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    reason: [''],
    overriddenMaxCount: [0],
  });


  protected appointmentScheduleTemplateController: { currentOverride: AppointmentScheduleTemplateControllerCurrentOverrideView | null; overrideTypes: Record<string, string>[]; dateOverrides: AppointmentScheduleTemplateControllerDateOverridesView[] } = { currentOverride: null, overrideTypes: [], dateOverrides: [] };

  protected readonly tablePage1 = signal(0);
  protected readonly tableSize1 = signal(10);

  protected pageOf<T>(rows: readonly T[] | null | undefined, page: number, size: number): T[] {
    const all = rows ?? [];
    return size > 0 ? all.slice(page * size, page * size + size) : [...all];
  }

  protected pageCount(rows: readonly unknown[] | null | undefined, size: number): number {
    return size > 0 ? Math.max(1, Math.ceil((rows ?? []).length / size)) : 1;
  }

  protected pageNumbers(rows: readonly unknown[] | null | undefined, size: number): number[] {
    return Array.from({ length: this.pageCount(rows, size) }, (_, i) => i + 1);
  }

  protected goToPage(target: { set(value: number): void }, page: number, count: number): void {
    target.set(Math.min(Math.max(page, 0), count - 1));
  }

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly appointmentScheduleTemplateControllerApi: AppointmentScheduleTemplateControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-appointment-schedule-date-overrides-xhtml');
    this.appointmentScheduleTemplateControllerApi.getCurrentOverride().subscribe({
      next: (value) => { this.appointmentScheduleTemplateController.currentOverride = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('appointmentScheduleTemplateController.currentOverride', error); },
    });
    this.appointmentScheduleTemplateControllerApi.getOverrideTypes().subscribe({
      next: (value) => { this.appointmentScheduleTemplateController.overrideTypes = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('appointmentScheduleTemplateController.overrideTypes', error); },
    });
    this.appointmentScheduleTemplateControllerApi.getDateOverrides().subscribe({
      next: (value) => { this.appointmentScheduleTemplateController.dateOverrides = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('appointmentScheduleTemplateController.dateOverrides', error); },
    });
    this.appointmentScheduleTemplateControllerApi.getOverrideTypes().subscribe({
      next: (value) => { this.overrideTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('appointmentScheduleTemplateController.overrideTypes items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('overrideType', this.overrideTypesOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected saveDateOverride(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:currentOverride.overriddenEndTime:widget_type_unproven: appointmentScheduleTemplateController.saveDateOverride
    // business logic not yet extracted for saveDateOverride — see eir::uir's module docs
    console.warn("saveDateOverride: business logic not yet extracted — see eir::uir's module docs");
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
}
