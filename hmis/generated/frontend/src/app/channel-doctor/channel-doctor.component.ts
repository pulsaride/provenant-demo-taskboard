import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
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
  selector: 'app-channel-doctor',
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
        <label>Doctor View</label>
        <!-- TODO(ui_text): command_text_not_carried -->
        <div class="ui-panel">
          <!-- TODO(ui_text): layout_id_not_carried -->
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <table>
                <tbody>
                  <tr>
                    <td><label>Consultant</label></td>
                    <td>
                      <span>{{ displayValues.nameWithTitle }}</span>
                    </td>
                  </tr>
                  <tr>
                    <td><label>Date</label></td>
                    <td>
                      <span>{{ displayValues.sessionAt }}</span>
                    </td>
                  </tr>
                  <tr>
                    <td><label>Session Name</label></td>
                    <td>
                      <span>{{ displayValues.name }}</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </span>
          </div>
          <div class="ui-panel-content">
      <!-- TODO(widget): p:dataTable bound to channelReportController.billSessionsDoctor not emitted: table_attributes_unsupported (sortBy, summaryRow) -->
          </div>
        </div>
      }
    </form>
  `,
})
export class ChannelDoctorComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { nameWithTitle: string; sessionAt: string; name: string } = { nameWithTitle: '', sessionAt: '', name: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected channelReportController: { billedTotalFee: number | null; repayTotalFee: number | null; taxTotal: number | null } = { billedTotalFee: null, repayTotalFee: null, taxTotal: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly channelReportControllerApi: ChannelReportControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/channel/channel_doctor.xhtml@558)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-doctor-xhtml');
    this.channelReportControllerApi.getBilledTotalFee().subscribe({
      next: (value) => { this.channelReportController.billedTotalFee = value;  },
      error: (error: unknown) => { console.error('channelReportController.billedTotalFee', error); },
    });
    this.channelReportControllerApi.getRepayTotalFee().subscribe({
      next: (value) => { this.channelReportController.repayTotalFee = value;  },
      error: (error: unknown) => { console.error('channelReportController.repayTotalFee', error); },
    });
    this.channelReportControllerApi.getTaxTotal().subscribe({
      next: (value) => { this.channelReportController.taxTotal = value;  },
      error: (error: unknown) => { console.error('channelReportController.taxTotal', error); },
    });
  }
}
