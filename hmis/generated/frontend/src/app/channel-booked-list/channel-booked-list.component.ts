import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { BookingPastControllerApi } from '../api/booking-past-controller.api';

@Component({
  selector: 'app-channel-booked-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" data-legacy-body>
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
          <!-- TODO(ui_text): layout_id_not_carried -->
          <tbody>
            <tr>
              <td>
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title">Speciality</span></div>
                  <div class="ui-panel-content">
                    <table>
                      <tbody>
                        <tr>
                          <td>
                            <!-- TODO(widget): p:selectOneListbox bound to speciality not emitted: widget_not_proven -->
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </td>
              <td>
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title">Consultant</span></div>
                  <div class="ui-panel-content">
                    <table>
                      <tbody>
                        <tr>
                          <td>
                            <!-- TODO(widget): p:selectOneListbox bound to staff not emitted: widget_not_proven -->
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </td>
              <td>
                <div class="ui-panel">
                  <div class="ui-panel-content">
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="date" type="text" formControlName="date" />
                    <!-- TODO(widget-attributes): attributes bound to date not reproduced: navigator, pattern -->
                  </div>
                </div>
              </td>
              <td>
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title">Session</span></div>
                  <div class="ui-panel-content">
                    <table>
                      <tbody>
                        <tr>
                          <td>
                            <!-- TODO(widget): p:selectOneListbox bound to selectedServiceSession not emitted: widget_not_proven -->
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
        <div class="ui-panel">
          <div class="ui-panel-content">
      <!-- TODO(widget): p:dataTable bound to bookingPastController.billSessions not emitted: table_attributes_unsupported (filteredValue, sortBy, summaryRow) -->
          </div>
        </div>
      }
      <!-- TODO(f:ajax event=change process=&#64;this update=scStaff tbl bSession ) bound to bookingPastController.speciality: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=change process=&#64;this update=tbl bSession) bound to bookingPastController.staff: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=dateSelect process=scStaff update=tbl bSession) bound to date: ajax_process_target_unresolved:scStaff -->
      <!-- TODO(f:ajax event=change process=&#64;this scStaff date update=:#&#123;p:resolveFirstComponentWithId(&#39;bSession&#39;,view).clientId&#125; ) bound to bookingPastController.selectedServiceSession: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ChannelBookedListComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
    date: [null as string | null],
  });


  protected bookingPastController: { date: string | null; doctorTotal: number | null; hospitalTotal: number | null; agentTotal: number | null; taxTotal: number | null; doctorTotalR: number | null; hospitalTotalR: number | null; agentTotalR: number | null; taxTotalR: number | null } = { date: null, doctorTotal: null, hospitalTotal: null, agentTotal: null, taxTotal: null, doctorTotalR: null, hospitalTotalR: null, agentTotalR: null, taxTotalR: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly bookingPastControllerApi: BookingPastControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-booked-list-xhtml');
    this.bookingPastControllerApi.getDate().subscribe({
      next: (value) => { this.bookingPastController.date = value; if (value != null) { this.form.patchValue({ date: value }); } },
      error: (error: unknown) => { console.error('bookingPastController.date', error); },
    });
    this.bookingPastControllerApi.getDoctorTotal().subscribe({
      next: (value) => { this.bookingPastController.doctorTotal = value;  },
      error: (error: unknown) => { console.error('bookingPastController.doctorTotal', error); },
    });
    this.bookingPastControllerApi.getHospitalTotal().subscribe({
      next: (value) => { this.bookingPastController.hospitalTotal = value;  },
      error: (error: unknown) => { console.error('bookingPastController.hospitalTotal', error); },
    });
    this.bookingPastControllerApi.getAgentTotal().subscribe({
      next: (value) => { this.bookingPastController.agentTotal = value;  },
      error: (error: unknown) => { console.error('bookingPastController.agentTotal', error); },
    });
    this.bookingPastControllerApi.getTaxTotal().subscribe({
      next: (value) => { this.bookingPastController.taxTotal = value;  },
      error: (error: unknown) => { console.error('bookingPastController.taxTotal', error); },
    });
    this.bookingPastControllerApi.getDoctorTotalR().subscribe({
      next: (value) => { this.bookingPastController.doctorTotalR = value;  },
      error: (error: unknown) => { console.error('bookingPastController.doctorTotalR', error); },
    });
    this.bookingPastControllerApi.getHospitalTotalR().subscribe({
      next: (value) => { this.bookingPastController.hospitalTotalR = value;  },
      error: (error: unknown) => { console.error('bookingPastController.hospitalTotalR', error); },
    });
    this.bookingPastControllerApi.getAgentTotalR().subscribe({
      next: (value) => { this.bookingPastController.agentTotalR = value;  },
      error: (error: unknown) => { console.error('bookingPastController.agentTotalR', error); },
    });
    this.bookingPastControllerApi.getTaxTotalR().subscribe({
      next: (value) => { this.bookingPastController.taxTotalR = value;  },
      error: (error: unknown) => { console.error('bookingPastController.taxTotalR', error); },
    });
  }
}
