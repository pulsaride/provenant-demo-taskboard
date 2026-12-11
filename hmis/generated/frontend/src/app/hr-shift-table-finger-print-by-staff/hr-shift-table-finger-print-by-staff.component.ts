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
import { ShiftFingerPrintAnalysisControllerApi } from '../api/shift-finger-print-analysis-controller.api';
import { ShiftFingerPrintAnalysisControllerMakeTableNullRequest } from '../api/models';

@Component({
  selector: 'app-hr-shift-table-finger-print-by-staff',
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
        <div class="sfa-wrapper">
          <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
          <!-- TODO(widget): ui:repeat bound to shiftFingerPrintAnalysisController.errorMessage not emitted: repeat_source_unproven -->
          <div class="sfa-toolbar">
            <div class="ui-panel">
              <div class="ui-panel-titlebar"><span class="ui-panel-title">Filters</span></div>
              <div class="ui-panel-content">
                <!-- TODO(ui_text): layout_attributes_unsupported:child -->
                <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
                <label>From Date</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="fromDate" type="text" formControlName="fromDate" />
                <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: pattern, showOn -->
                <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
                <label>To Date</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="toDate" type="text" formControlName="toDate" />
                <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: pattern, showOn -->
                <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
                <label>Staff</label>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(widget): hr:completeStaff bound to staff not emitted: widget_not_proven -->
                <div class="sfa-actions">
                  <button type="button" class="ui-button-info" (click)="makeTableNull()" [disabled]="submitting()">Fill</button>
                  <button type="button" (click)="createShiftTableByStaff()" [disabled]="submitting()">Fill</button>
                  <button type="button" class="ui-button-info" (click)="makeTableNull()" [disabled]="submitting()">Fill Additional Only</button>
                  <button type="button" (click)="createShiftTableAdditional()" [disabled]="submitting()">Fill Additional Only</button>
                  <button type="button" class="ui-button-success" (click)="save()" [disabled]="submitting()">Save</button>
                  <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                  <button type="button" (click)="back()" [disabled]="submitting()">Back</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="back()" [disabled]="submitting()">Back</button>
                  <span class="sfa-spacer"></span>
                  <button type="button" class="ui-button-danger" (click)="makeTableNull()" [disabled]="submitting()">Reset &amp; Fill</button>
                  <button type="button" (click)="createShiftTableResetByStaff()" [disabled]="submitting()">Reset &amp; Fill</button>
                </div>
              </div>
            </div>
            <div class="ui-panel">
              <div class="ui-panel-titlebar"><span class="ui-panel-title">Links</span></div>
              <div class="ui-panel-content">
                <table class="sfa-links-grid">
                  <tbody>
                    <tr>
                      <td>
                        <button type="button" (click)="toStaffLeaveApplicationFormController()" [disabled]="submitting()">Leave Forms</button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <button type="button" (click)="toStaffAdditionalFormController()" [disabled]="submitting()">Extra Time Forms</button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <button type="button" (click)="toStaffAdditionalFormController()" [disabled]="submitting()">Extra Shift Forms</button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <button type="button" (click)="toStaffAdditionalFormController()" [disabled]="submitting()">Holiday Forms</button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <button type="button" (click)="toShiftTableController()" [disabled]="submitting()">Roster</button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <!-- TODO(ui_text): data_component_not_modelled -->
      <!-- TODO(widget): p:dataGrid bound to shiftFingerPrintAnalysisController.shiftTables not emitted: data_component_not_modelled -->
        </div>
      }
      <button type="button" routerLink="/hr-form-staff-additional-extra">hr-form-staff-additional-extra</button>
      <button type="button" routerLink="/hr-form-staff-additional-shift">hr-form-staff-additional-shift</button>
      <button type="button" routerLink="/hr-form-staff-additional-shift-day-off">hr-form-staff-additional-shift-day-off</button>
      <button type="button" routerLink="/hr-form-staff-leave">hr-form-staff-leave</button>
      <button type="button" routerLink="/hr-shift-table-by-staff">hr-shift-table-by-staff</button>
      <!-- TODO(p:commandButton event=action process=&#64;this frmDate toDate roster update=lst) bound to shiftFingerPrintAnalysisController.createShiftTableByStaff: ajax_process_target_unresolved:roster -->
      <!-- TODO(p:commandButton event=action process=&#64;this frmDate toDate roster update=lst) bound to shiftFingerPrintAnalysisController.createShiftTableAdditional: ajax_process_target_unresolved:roster -->
      <!-- TODO(f:ajax event=change listener=#&#123;shiftFingerPrintAnalysisController.fingerPrintSelectListenerStartRecord(sts)&#125; process=&#64;this update=strRc) bound to startRecord: ajax_listener_unresolved -->
      <!-- TODO(f:ajax event=change listener=#&#123;shiftFingerPrintAnalysisController.fingerPrintSelectListenerEndRecord(sts)&#125; process=&#64;this update=endRc) bound to endRecord: ajax_listener_unresolved -->
      <!-- TODO(p:ajax event=dateSelect listener=#&#123;shiftFingerPrintAnalysisController.listenStart(sts)&#125; process=&#64;this update=&#64;this) bound to recordTimeStamp: ajax_listener_unresolved -->
      <!-- TODO(p:ajax event=change listener=#&#123;shiftFingerPrintAnalysisController.listenStart(sts)&#125; process=&#64;this update=&#64;this) bound to recordTimeStamp: ajax_listener_unresolved -->
      <!-- TODO(p:ajax event=dateSelect listener=#&#123;shiftFingerPrintAnalysisController.listenEnd(sts)&#125; process=&#64;this update=&#64;this) bound to recordTimeStamp: ajax_listener_unresolved -->
      <!-- TODO(p:ajax event=change listener=#&#123;shiftFingerPrintAnalysisController.listenEnd(sts)&#125; process=&#64;this update=&#64;this) bound to recordTimeStamp: ajax_listener_unresolved -->
    </form>
  `,
})
export class HrShiftTableFingerPrintByStaffComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected shiftFingerPrintAnalysisController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly shiftFingerPrintAnalysisControllerApi: ShiftFingerPrintAnalysisControllerApi,
  ) {}
  // TODO(nav): outcome "/hr/hr_report_leave_summery_by_staff" -> /hr-report-leave-summery-by-staff; action method fromStaffFingerprintAnalysisToStaffLeave(path, path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/hr/hr_shift_table_finger_print_by_staff.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-hr-hr-shift-table-finger-print-by-staff-xhtml');
    this.shiftFingerPrintAnalysisControllerApi.getFromDate().subscribe({
      next: (value) => { this.shiftFingerPrintAnalysisController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('shiftFingerPrintAnalysisController.fromDate', error); },
    });
    this.shiftFingerPrintAnalysisControllerApi.getToDate().subscribe({
      next: (value) => { this.shiftFingerPrintAnalysisController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('shiftFingerPrintAnalysisController.toDate', error); },
    });
  }

  protected makeTableNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as ShiftFingerPrintAnalysisControllerMakeTableNullRequest;
    this.shiftFingerPrintAnalysisControllerApi.makeTableNull(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('makeTableNull', error);
        this.submitting.set(false);
      },
    });
  }

  protected createShiftTableByStaff(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_target_unresolved:roster: shiftFingerPrintAnalysisController.createShiftTableByStaff
    // business logic not yet extracted for createShiftTableByStaff — see eir::uir's module docs
    console.warn("createShiftTableByStaff: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createShiftTableAdditional(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_target_unresolved:roster: shiftFingerPrintAnalysisController.createShiftTableAdditional
    // business logic not yet extracted for createShiftTableAdditional — see eir::uir's module docs
    console.warn("createShiftTableAdditional: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: shiftFingerPrintAnalysisController.save
    // business logic not yet extracted for save — see eir::uir's module docs
    console.warn("save: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected back(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: shiftFingerPrintAnalysisController.back
    // business logic not yet extracted for back — see eir::uir's module docs
    console.warn("back: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/hr/hr_shift_table_finger_print_by_staff.xhtml)
    this.submitting.set(false);
  }

  protected createShiftTableResetByStaff(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: shiftFingerPrintAnalysisController.createShiftTableResetByStaff
    // business logic not yet extracted for createShiftTableResetByStaff — see eir::uir's module docs
    console.warn("createShiftTableResetByStaff: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected toStaffLeaveApplicationFormController(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: shiftFingerPrintAnalysisController.toStaffLeaveApplicationFormController
    // business logic not yet extracted for toStaffLeaveApplicationFormController — see eir::uir's module docs
    console.warn("toStaffLeaveApplicationFormController: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected toStaffAdditionalFormController(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: shiftFingerPrintAnalysisController.toStaffAdditionalFormController
    // business logic not yet extracted for toStaffAdditionalFormController — see eir::uir's module docs
    console.warn("toStaffAdditionalFormController: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected toShiftTableController(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: shiftFingerPrintAnalysisController.toShiftTableController
    // business logic not yet extracted for toShiftTableController — see eir::uir's module docs
    console.warn("toShiftTableController: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
