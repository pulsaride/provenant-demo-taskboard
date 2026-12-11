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
import { EnumControllerApi } from '../api/enum-controller.api';
import { HrReportControllerApi } from '../api/hr-report-controller.api';
import { StaffAdditionalFormControllerApi } from '../api/staff-additional-form-controller.api';
import { DayType } from '../api/models';

@Component({
  selector: 'app-hr-form-staff-additional-report',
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
        <!-- TODO(ui_text): stylesheet_not_carried -->
        <div class="page-header">
          <p class="page-title">Additional Working Shift Sheet</p>
          <p class="page-subtitle">Filter by date range, employee, department or time type and process to generate</p>
        </div>
        <div class="ui-panel controls-panel">
          <div class="ui-panel-content">
            <div class="controls-grid">
              <div class="fields-grid">
                <div class="field-group">
                  <!-- TODO(ui_text): label_for_not_carried:label_target_not_a_field -->
                  <label class="field-label">From date</label>
                  <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven -->
                </div>
                <div class="field-group">
                  <!-- TODO(ui_text): label_for_not_carried:label_target_not_a_field -->
                  <label class="field-label">To date</label>
                  <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven -->
                </div>
                <div class="field-group">
                  <label class="field-label">Institution</label>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(widget): hr:institution bound to institution not emitted: widget_not_proven -->
                </div>
                <div class="field-group">
                  <label class="field-label">Department</label>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(widget): hr:department bound to department not emitted: widget_not_proven -->
                </div>
                <div class="field-group">
                  <label class="field-label">Employee</label>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(widget): hr:completeStaff bound to staff not emitted: widget_not_proven -->
                </div>
                <div class="field-group">
                  <label class="field-label">Staff category</label>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(widget): hr:completeStaffCategory bound to staffCategory not emitted: widget_not_proven -->
                </div>
                <div class="field-group">
                  <label class="field-label">Staff designation</label>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(widget): hr:completeDesignation bound to designation not emitted: widget_not_proven -->
                </div>
                <div class="field-group">
                  <label class="field-label">Staff roster</label>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(widget): hr:completeRoster bound to roster not emitted: widget_not_proven -->
                </div>
                <div class="field-group">
                  <label for="times" class="field-label">Time type</label>
                  <select id="times" formControlName="times">
                    <option [ngValue]="null">Select time type</option>
                    @for (item of timesesOptions(); track $index) {
                      <option [ngValue]="item.value">{{ item.label }}</option>
                    }
                  </select>
                  <!-- TODO(widget-attributes): attributes bound to times not reproduced: appendTo, autoWidth -->
                </div>
              </div>
              <!-- TODO(ui_text): label_not_extracted -->
              <select id="dayTypes" formControlName="dayTypes" multiple>
                <!-- TODO(options): not emitted: enum_options_not_proven:label_default_unread -->
              </select>
              <!-- TODO(widget-attributes): attributes bound to dayTypes not reproduced: columns, layout -->
              <div class="controls-actions">
                <button type="button" class="btn-action" (click)="searchByCreatedDate()" [disabled]="submitting()">Search By Created Date</button>
                <button type="button" class="btn-action" (click)="searchByShiftDate()" [disabled]="submitting()">Search By Shift Date</button>
                <button type="button" class="btn-action" (click)="searchByApproveDate()" [disabled]="submitting()">Search By Approve Date</button>
              </div>
              <div class="controls-actions-secondary"><!-- TODO(ui_text): command_text_not_carried --><!-- TODO(ui_text): command_text_not_carried --></div>
            </div>
          </div>
        </div>
        <div class="ui-panel report-panel noBorder summeryBorder">
          <!-- TODO(ui_text): layout_id_not_carried -->
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <div class="report-header-wrap">
                <span class="report-title-label">Additional Working Shift Sheet</span>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <span>{{ displayValues.fromDate }}</span>
                <span>{{ displayValues.toDate }}</span>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to hrReportController.reportKeyWord.institution.name not emitted: endpoint_not_available -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to hrReportController.reportKeyWord.department.name not emitted: endpoint_not_available -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to hrReportController.reportKeyWord.staff.person.name not emitted: endpoint_not_available -->
              </div>
            </span>
          </div>
          <div class="ui-panel-content">
      <!-- TODO(widget): p:dataTable bound to staffAdditionalFormController.additionalForms not emitted: table_attributes_unsupported (column:headerText, column:rendered, column:sortBy) -->
          </div>
        </div>
      }
    </form>
  `,
})
export class HrFormStaffAdditionalReportComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly timesesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string } = { fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    times: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    dayTypes: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected enumController: { timeses: Record<string, string>[]; dayTypes: DayType[] } = { timeses: [], dayTypes: [] };

  protected hrReportController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  protected staffAdditionalFormController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly hrReportControllerApi: HrReportControllerApi,
    private readonly staffAdditionalFormControllerApi: StaffAdditionalFormControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-hr-hr-form-staff-additional-report-xhtml');
    this.staffAdditionalFormControllerApi.getFromDate().subscribe({
      next: (value) => { this.staffAdditionalFormController.fromDate = value; /* TODO(read): scalar_control_not_proven: staffAdditionalFormController.fromDate */ },
      error: (error: unknown) => { console.error('staffAdditionalFormController.fromDate', error); },
    });
    this.staffAdditionalFormControllerApi.getToDate().subscribe({
      next: (value) => { this.staffAdditionalFormController.toDate = value; /* TODO(read): scalar_control_not_proven: staffAdditionalFormController.toDate */ },
      error: (error: unknown) => { console.error('staffAdditionalFormController.toDate', error); },
    });
    this.enumControllerApi.getTimeses().subscribe({
      next: (value) => { this.enumController.timeses = value;  },
      error: (error: unknown) => { console.error('enumController.timeses', error); },
    });
    this.enumControllerApi.getDayTypes().subscribe({
      next: (value) => { this.enumController.dayTypes = value;  },
      error: (error: unknown) => { console.error('enumController.dayTypes', error); },
    });
    this.hrReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.hrReportController.fromDate = value;  },
      error: (error: unknown) => { console.error('hrReportController.fromDate', error); },
    });
    this.hrReportControllerApi.getToDate().subscribe({
      next: (value) => { this.hrReportController.toDate = value;  },
      error: (error: unknown) => { console.error('hrReportController.toDate', error); },
    });
    this.enumControllerApi.getTimeses().subscribe({
      next: (value) => { this.timesesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.timeses items', error); },
    });
  }

  protected searchByCreatedDate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: staffAdditionalFormController.searchByCreatedDate
    // business logic not yet extracted for searchByCreatedDate — see eir::uir's module docs
    console.warn("searchByCreatedDate: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected searchByShiftDate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: staffAdditionalFormController.searchByShiftDate
    // business logic not yet extracted for searchByShiftDate — see eir::uir's module docs
    console.warn("searchByShiftDate: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected searchByApproveDate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: staffAdditionalFormController.searchByApproveDate
    // business logic not yet extracted for searchByApproveDate — see eir::uir's module docs
    console.warn("searchByApproveDate: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
