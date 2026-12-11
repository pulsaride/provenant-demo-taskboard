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
import { ConversationContext } from '../api/conversation';
import { ChannelReportTempControllerApi } from '../api/channel-report-temp-controller.api';
import { CommonFunctionsProxyApi } from '../api/common-functions-proxy.api';

@Component({
  selector: 'app-report-agency-balance',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="createCollectingcenterBalanceTable()" data-legacy-body>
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
        <!-- TODO(ui_text): layout_attributes_unsupported:header -->
        <table>
          <tbody>
            <tr>
              <td>
                <table>
                  <tbody>
                    <tr>
                      <td>
                        <button type="submit" [disabled]="submitting()">Fill</button>
                      </td>
                      <td><!-- TODO(ui_text): command_text_not_carried --></td>
                      <td><!-- TODO(ui_text): command_text_not_carried --></td>
                    </tr>
                  </tbody>
                </table>
              </td>
            </tr>
          </tbody>
        </table>
        <div class="ui-panel summeryBorder noBorder">
          <div class="ui-panel-content">
            <!-- TODO(ui_text): layout_id_not_carried -->
      <!-- TODO(widget): p:dataTable bound to channelReportTempController.agencies not emitted: table_attributes_unsupported (column:headerText, column:sortBy) -->
          </div>
        </div>
      }
    </form>
  `,
})
export class ReportAgencyBalanceComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected commonFunctionsProxy: { currentDateTime: string | null } = { currentDateTime: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly channelReportTempControllerApi: ChannelReportTempControllerApi,
    private readonly commonFunctionsProxyApi: CommonFunctionsProxyApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-report-lab-report-agency-balance-xhtml');
    this.commonFunctionsProxyApi.getCurrentDateTime().subscribe({
      next: (value) => { this.commonFunctionsProxy.currentDateTime = value;  },
      error: (error: unknown) => { console.error('commonFunctionsProxy.currentDateTime', error); },
    });
  }

  protected createCollectingcenterBalanceTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.channelReportTempControllerApi.createCollectingcenterBalanceTable().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('createCollectingcenterBalanceTable', error);
        this.submitting.set(false);
      },
    });
  }
}
