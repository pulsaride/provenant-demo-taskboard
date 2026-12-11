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
import { CommonReportApi } from '../api/common-report.api';

@Component({
  selector: 'app-channel-report-cashier-all-summery',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="createChannelCashierSummeryTable()" data-legacy-body>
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
        <div class="ui-panel noBorder summeryBorder">
          <div class="ui-panel-titlebar"><span class="ui-panel-title"><!-- TODO(ui_text): layout_id_not_carried --></span></div>
          <div class="ui-panel-content">
            <div class="ui-panel">
              <div class="ui-panel-titlebar">
                <span class="ui-panel-title">
                  <span>{{ displayValues.name }}</span>
                  <br>
                  <!-- TODO(ui_text): output_label_text_not_carried -->
                </span>
              </div>
              <div class="ui-panel-content">
                <!-- TODO(ui_text): layout_incomplete_row -->
                <label>From Date</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="fromDate" type="text" formControlName="fromDate" />
                <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: navigator, pattern -->
                <label>To Date</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="toDate" type="text" formControlName="toDate" />
                <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: navigator, pattern -->
                <button type="submit" class="noPrintButton" [disabled]="submitting()">Process</button>
                <!-- TODO(ui_text): command_text_not_carried -->
      <!-- TODO(widget): p:dataTable bound to channelReportController.channelReportColumnModels not emitted: table_attributes_unsupported (column:headerText) -->
                <table class="ui-panelgrid">
                  <tbody>
                    <tr>
                      <td class="ui-panelgrid-cell"><label>Doctor Fees</label></td>
                      <td class="ui-panelgrid-cell">
                        <span>{{ displayValues.doctorFeeTotal }}</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <table class="ui-panelgrid">
                  <tbody>
                    <tr>
                      <td class="ui-panelgrid-cell"><label>Net Total</label></td>
                      <td class="ui-panelgrid-cell"><!-- TODO(ui_text): output_label_text_not_carried --></td>
                    </tr>
                  </tbody>
                </table>
                <table>
                  <tbody>
                    <tr>
                      <td><!-- TODO(ui_text): output_label_text_not_carried --></td>
                    </tr>
                    <tr>
                      <td>
                        <br>
                      </td>
                    </tr>
                    <tr>
                      <td><label>............................</label></td>
                    </tr>
                  </tbody>
                </table>
                <div style="page-break-after: always;">
                  <br>
                </div>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
              </div>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class ChannelReportCashierAllSummeryComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; doctorFeeTotal: number } = { name: '', doctorFeeTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected channelReportController: { grantTotalBilled: number | null; grantTotalCancel: number | null; grantTotalRefund: number | null; grantNetTotal: number | null; doctorFeeTotal: number | null } = { grantTotalBilled: null, grantTotalCancel: null, grantTotalRefund: null, grantNetTotal: null, doctorFeeTotal: null };

  protected commonReport: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly channelReportControllerApi: ChannelReportControllerApi,
    private readonly commonReportApi: CommonReportApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-report-cashier-all-summery-xhtml');
    this.commonReportApi.getFromDate().subscribe({
      next: (value) => { this.commonReport.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('commonReport.fromDate', error); },
    });
    this.commonReportApi.getToDate().subscribe({
      next: (value) => { this.commonReport.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('commonReport.toDate', error); },
    });
    this.channelReportControllerApi.getGrantTotalBilled().subscribe({
      next: (value) => { this.channelReportController.grantTotalBilled = value;  },
      error: (error: unknown) => { console.error('channelReportController.grantTotalBilled', error); },
    });
    this.channelReportControllerApi.getGrantTotalCancel().subscribe({
      next: (value) => { this.channelReportController.grantTotalCancel = value;  },
      error: (error: unknown) => { console.error('channelReportController.grantTotalCancel', error); },
    });
    this.channelReportControllerApi.getGrantTotalRefund().subscribe({
      next: (value) => { this.channelReportController.grantTotalRefund = value;  },
      error: (error: unknown) => { console.error('channelReportController.grantTotalRefund', error); },
    });
    this.channelReportControllerApi.getGrantNetTotal().subscribe({
      next: (value) => { this.channelReportController.grantNetTotal = value;  },
      error: (error: unknown) => { console.error('channelReportController.grantNetTotal', error); },
    });
    this.channelReportControllerApi.getDoctorFeeTotal().subscribe({
      next: (value) => { this.channelReportController.doctorFeeTotal = value;  },
      error: (error: unknown) => { console.error('channelReportController.doctorFeeTotal', error); },
    });
  }

  protected createChannelCashierSummeryTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.channelReportControllerApi.createChannelCashierSummeryTable().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('createChannelCashierSummeryTable', error);
        this.submitting.set(false);
      },
    });
  }
}
