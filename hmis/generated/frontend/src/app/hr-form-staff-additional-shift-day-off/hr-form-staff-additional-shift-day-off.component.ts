import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { StaffAdditionalFormControllerApi } from '../api/staff-additional-form-controller.api';

@Component({
  selector: 'app-hr-form-staff-additional-shift-day-off',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
        <!-- TODO(ui_text): html_element_not_carried:style -->
        <div class="ui-panel ui-fluid">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Extra Shift Day Off / PH</span></div>
          <div class="ui-panel-content">
            <div class="ui-g">
              <div class="ui-g-12 ui-lg-10">
                <!-- TODO(ui_text): layout_attributes_unsupported:toggleable -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="code" type="text" formControlName="code" />
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(widget): au:completeStaff bound to staff not emitted: widget_not_proven -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(widget): p:calendar bound to date not emitted: widget_type_unproven (showIcon) -->
                <button type="button" class="ui-button-secondary" (click)="fetchStaffShiftNotNormal()" [disabled]="submitting()">Process Staff Shift</button>
                <!-- TODO(ui_text): label_not_extracted -->
                <select id="staffShift" formControlName="staffShift">
                  <option [ngValue]="null">Select Staff Shift</option>
                  <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
                </select>
                <!-- TODO(widget-attributes): attributes bound to staffShift not reproduced: child:p:column, var -->
                <!-- TODO(ui_text): text_expression_not_carried -->
                <!-- TODO(ui_text): text_expression_not_carried -->
                <!-- TODO(ui_text): text_expression_not_carried -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(widget): au:completeStaff bound to approvedStaff not emitted: widget_not_proven -->
                <!-- TODO(widget): p:calendar bound to approvedAt not emitted: widget_type_unproven (showIcon) -->
                <!-- TODO(ui_text): label_not_extracted -->
                <textarea id="comments" formControlName="comments" rows="3"></textarea>
                <!-- TODO(widget-attributes): attributes bound to comments not reproduced: autoResize -->
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="retireComments" type="text" formControlName="retireComments" />
                <div class="ui-toolbar" style="margin-top:1rem;">
                  <div class="ui-toolbar-group-left">
                    <button type="button" class="ui-button-primary" (click)="saveAdditionalFormShiftDayOff()" [disabled]="submitting()">Save</button>
                    <span style="display:inline-block;width:0.5rem;"></span>
                    <button type="button" class="ui-button-secondary" (click)="clear()" [disabled]="submitting()">Clear</button>
                  </div>
                  <div class="ui-toolbar-group-right">
                    <button type="button" class="ui-button-danger" (click)="deleteAdditionalForm()" [disabled]="submitting()">Delete </button>
                  </div>
                </div>
              </div>
              <div class="ui-g-12 ui-lg-2">
                <!-- TODO(ui_text): layout_attributes_unsupported:toggleable -->
                <div class="ui-g">
                  <div class="ui-g-12"><!-- TODO(ui_text): command_text_not_carried --></div>
                </div>
              </div>
              <div class="ui-g-12">
                <!-- TODO(ui_text): layout_attributes_unsupported:toggleable -->
                <div class="ui-g">
                  <div class="ui-g-12 ui-md-3"><!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown --><label>From Date</label></div>
                  <div class="ui-g-12 ui-md-3">
                    <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven (showIcon) -->
                  </div>
                  <div class="ui-g-12 ui-md-3"><!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown --><label>To Date</label></div>
                  <div class="ui-g-12 ui-md-3">
                    <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven (showIcon) -->
                  </div>
                  <div class="ui-g-12 ui-md-3"><!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown --><label>Staff</label></div>
                  <div class="ui-g-12 ui-md-3">
                    <!-- TODO(ui_text): component_library_not_modelled -->
                    <!-- TODO(widget): au:completeStaff bound to staff not emitted: widget_not_proven -->
                  </div>
                  <div class="ui-g-12 ui-md-3"><!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown --><label>Approved Person</label></div>
                  <div class="ui-g-12 ui-md-3">
                    <!-- TODO(ui_text): component_library_not_modelled -->
                    <!-- TODO(widget): au:completeStaff bound to approvedStaff not emitted: widget_not_proven -->
                  </div>
                  <div class="ui-g-12">
                    <button type="button" class="ui-button-primary" (click)="createAmmendmentTableShiftDateAdditionalShiftDayOff()" [disabled]="submitting()">Search Shift Date</button>
                  </div>
                </div>
      <!-- TODO(widget): p:dataTable bound to staffAdditionalFormController.additionalForms not emitted: endpoint_not_available -->
              </div>
            </div>
          </div>
        </div>
        <dialog id="provenant_confirm" #confirmDialog>
          <header>{{ confirmHeader }}</header>
          <p>{{ confirmMessage }}</p>
          <button type="button" (click)="answerConfirm(confirmDialog, true)">Yes</button>
          <button type="button" (click)="answerConfirm(confirmDialog, false)">No</button>
        </dialog>
        <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:hideEffect -->
        <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:showEffect -->
      }
      <a routerLink="/hr-shift-table-finger-print-by-staff">hr-shift-table-finger-print-by-staff</a>
      <!-- TODO(f:ajax event=dateSelect listener=#&#123;staffAdditionalFormController.onDateSelect&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;fromDate&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;toDate&#39;,view).clientId&#125;) bound to staffAdditionalFormController.date: ajax_owner_not_emitted -->
    </form>
  `,
})
export class HrFormStaffAdditionalShiftDayOffComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    code: [''],
    staffShift: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    comments: [''],
    retireComments: [''],
  });


  protected staffAdditionalFormController: { date: string | null; fromDate: string | null; toDate: string | null } = { date: null, fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly staffAdditionalFormControllerApi: StaffAdditionalFormControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-hr-hr-form-staff-additional-shift-day-off-xhtml');
    this.staffAdditionalFormControllerApi.getDate().subscribe({
      next: (value) => { this.staffAdditionalFormController.date = value; /* TODO(read): scalar_control_not_proven: staffAdditionalFormController.date */ },
      error: (error: unknown) => { console.error('staffAdditionalFormController.date', error); },
    });
    this.staffAdditionalFormControllerApi.getFromDate().subscribe({
      next: (value) => { this.staffAdditionalFormController.fromDate = value; /* TODO(read): scalar_control_not_proven: staffAdditionalFormController.fromDate */ },
      error: (error: unknown) => { console.error('staffAdditionalFormController.fromDate', error); },
    });
    this.staffAdditionalFormControllerApi.getToDate().subscribe({
      next: (value) => { this.staffAdditionalFormController.toDate = value; /* TODO(read): scalar_control_not_proven: staffAdditionalFormController.toDate */ },
      error: (error: unknown) => { console.error('staffAdditionalFormController.toDate', error); },
    });
  }

  protected fetchStaffShiftNotNormal(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:currentAdditionalForm.approvedAt:widget_type_unproven: staffAdditionalFormController.fetchStaffShiftNotNormal
    // business logic not yet extracted for fetchStaffShiftNotNormal — see eir::uir's module docs
    console.warn("fetchStaffShiftNotNormal: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveAdditionalFormShiftDayOff(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:currentAdditionalForm.approvedAt:widget_type_unproven: staffAdditionalFormController.saveAdditionalFormShiftDayOff
    // business logic not yet extracted for saveAdditionalFormShiftDayOff — see eir::uir's module docs
    console.warn("saveAdditionalFormShiftDayOff: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected clear(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:date:widget_type_unproven: staffAdditionalFormController.clear
    // business logic not yet extracted for clear — see eir::uir's module docs
    console.warn("clear: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected deleteAdditionalForm(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:date:widget_type_unproven: staffAdditionalFormController.deleteAdditionalForm
    // business logic not yet extracted for deleteAdditionalForm — see eir::uir's module docs
    console.warn("deleteAdditionalForm: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createAmmendmentTableShiftDateAdditionalShiftDayOff(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:currentAdditionalForm.approvedAt:widget_type_unproven: staffAdditionalFormController.createAmmendmentTableShiftDateAdditionalShiftDayOff
    // business logic not yet extracted for createAmmendmentTableShiftDateAdditionalShiftDayOff — see eir::uir's module docs
    console.warn("createAmmendmentTableShiftDateAdditionalShiftDayOff: business logic not yet extracted — see eir::uir's module docs");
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
