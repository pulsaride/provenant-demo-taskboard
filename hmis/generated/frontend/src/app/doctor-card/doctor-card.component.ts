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
import { ChannelReportControllerApi } from '../api/channel-report-controller.api';

@Component({
  selector: 'app-doctor-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillSessionsForChannelDoctorCard()" data-legacy-body>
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
        <table>
          <tbody>
            <tr>
              <td>
                <div class="ui-panel" style="margin: 15px clamp(0.5rem, 5vw, 75px); border-radius: 6px;">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title">Channel Session Report (Doctor Card)</span></div>
                  <div class="ui-panel-content">
                    <div class="container-fluid px-0">
                      <div class="row">
                        <div class="col-12 col-xl-6 mb-3 pr-xl-4">
                          <div class="row align-items-center">
                            <div class="col-12 col-sm-3 font-weight-bold" style="white-space: nowrap;"><i class="fas fa-calendar-alt" style="margin-right: 8px;"></i><!-- TODO(ui_text): label_for_not_carried:label_target_not_a_field --><label>From Date</label></div>
                            <div class="col-12 col-sm-9">
                              <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (hideOnDateTimeSelect, inputStyleClass, monthNavigator, showTime, timeInput, yearNavigator) -->
                            </div>
                          </div>
                        </div>
                        <div class="col-12 col-xl-6 mb-3 pl-xl-4">
                          <div class="row align-items-center">
                            <div class="col-12 col-sm-3 font-weight-bold" style="white-space: nowrap;"><i class="fas fa-calendar-alt" style="margin-right: 8px;"></i><!-- TODO(ui_text): label_for_not_carried:label_target_not_a_field --><label>To Date</label></div>
                            <div class="col-12 col-sm-9">
                              <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (hideOnDateTimeSelect, inputStyleClass, monthNavigator, showTime, timeInput, yearNavigator) -->
                            </div>
                          </div>
                        </div>
                        <div class="col-12 col-xl-6 mb-3 pr-xl-4">
                          <div class="row align-items-center">
                            <div class="col-12 col-sm-3 font-weight-bold" style="white-space: nowrap;"><i class="fas fa-stethoscope" style="margin-right: 8px;"></i>&ngsp;<label>Speciality</label></div>
                            <div class="col-12 col-sm-9">
                              <!-- TODO(widget): p:autoComplete bound to speciality not emitted: entity_converter_not_proven:force_selection_absent (onfocus) -->
                            </div>
                          </div>
                        </div>
                        <div class="col-12 col-xl-6 mb-3 pl-xl-4">
                          <div class="row align-items-center">
                            <div class="col-12 col-sm-3 font-weight-bold" style="white-space: nowrap;"><i class="fas fa-user-md" style="margin-right: 8px;"></i>&ngsp;<label>Doctor</label></div>
                            <div class="col-12 col-sm-9">
                              <!-- TODO(ui_text): label_not_extracted -->
                              <select id="staff" formControlName="staff">
                                <option [ngValue]="null">Please Select</option>
                                <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
                              </select>
                              <!-- TODO(widget-attributes): attributes bound to staff not reproduced: filter, filterMatchMode -->
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div class="d-flex flex-wrap align-items-center my-2">
                      <button type="submit" class="ui-button-warning my-4 mx-2" [disabled]="submitting()">Fill</button>
                      <!-- TODO(ui_text): command_text_not_carried -->
                      <!-- TODO(ui_text): command_text_not_carried -->
                    </div>
                  </div>
                </div>
              </td>
            </tr>
            <tr>
              <td>
                <div class="ui-panel" style="margin: 15px clamp(0.5rem, 5vw, 75px); border-radius: 6px;">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title"><!-- TODO(ui_text): layout_id_not_carried --></span></div>
                  <div class="ui-panel-content">
      <!-- TODO(widget): p:dataTable bound to channelReportController.sessioninstances not emitted: table_attributes_unsupported (column:headerText, column:sortBy, column:sortOrder, sortMode) -->
                  </div>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      }
      <!-- TODO(p:ajax event=blur process=&#64;this update=scStaff) bound to channelReportController.speciality: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=&#64;this update=scStaff) bound to channelReportController.speciality: ajax_owner_not_emitted -->
    </form>
  `,
})
export class DoctorCardComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    staff: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected channelReportController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly channelReportControllerApi: ChannelReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-doctor-card-xhtml');
    this.channelReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.channelReportController.fromDate = value; /* TODO(read): scalar_control_not_proven: channelReportController.fromDate */ },
      error: (error: unknown) => { console.error('channelReportController.fromDate', error); },
    });
    this.channelReportControllerApi.getToDate().subscribe({
      next: (value) => { this.channelReportController.toDate = value; /* TODO(read): scalar_control_not_proven: channelReportController.toDate */ },
      error: (error: unknown) => { console.error('channelReportController.toDate', error); },
    });
  }

  protected fillSessionsForChannelDoctorCard(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: channelReportController.fillSessionsForChannelDoctorCard
    // business logic not yet extracted for fillSessionsForChannelDoctorCard — see eir::uir's module docs
    console.warn("fillSessionsForChannelDoctorCard: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
