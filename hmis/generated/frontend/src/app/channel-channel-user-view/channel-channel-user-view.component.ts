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
import { ChannelReportControllerApi } from '../api/channel-report-controller.api';

@Component({
  selector: 'app-channel-channel-user-view',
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
        <div class="ui-panel">
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <div class="d-flex justify-content-between align-items-center">
                <label>Nurse View</label>
                <div class="d-flex gap-1">
                  <button type="button" (click)="fillDoctorView()" [disabled]="submitting()">Process </button>
                  <button type="button" (click)="navigateBackToBookings()" [disabled]="submitting()">Back to Channel Booking </button>
                  <button type="button" (click)="navigateToViewSessionData()" [disabled]="submitting()">Back to Sesion Data </button>
                </div>
              </div>
            </span>
          </div>
          <div class="ui-panel-content">
            <div class="d-flex justify-content-end gap-2 mb-4"><!-- TODO(ui_text): command_text_not_carried --></div>
      <!-- TODO(widget): p:dataTable bound to channelReportController.doctorViewSessions not emitted: table_attributes_unsupported (sortBy, summaryRow) -->
          </div>
        </div>
      }
      <!-- TODO(p:commandButton class=ui-button-info event=action) bound to offset:2157: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ChannelChannelUserViewComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected channelReportController: { billedTotalFee: number | null; repayTotalFee: number | null; taxTotal: number | null } = { billedTotalFee: null, repayTotalFee: null, taxTotal: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly channelReportControllerApi: ChannelReportControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/channel/channel_user_view.xhtml@2157)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-user-view-xhtml');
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

  protected fillDoctorView(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.channelReportControllerApi.fillDoctorView().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillDoctorView', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateBackToBookings(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:paymentMethodData.cheque.date:widget_type_unproven: bookingController.navigateBackToBookings
    // business logic not yet extracted for navigateBackToBookings — see eir::uir's module docs
    console.warn("navigateBackToBookings: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /channel-booking; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/channel/channel_user_view.xhtml)
    this.submitting.set(false);
  }

  protected navigateToViewSessionData(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:paymentMethodData.cheque.date:widget_type_unproven: bookingController.navigateToViewSessionData
    // business logic not yet extracted for navigateToViewSessionData — see eir::uir's module docs
    console.warn("navigateToViewSessionData: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /session-data; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/channel/channel_user_view.xhtml)
    this.submitting.set(false);
  }
}
