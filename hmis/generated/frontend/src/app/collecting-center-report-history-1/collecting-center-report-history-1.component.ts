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
import { ChannelReportTemplateControllerApi } from '../api/channel-report-template-controller.api';

@Component({
  selector: 'app-collecting-center-report-history-1',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="createCollectingCenterHistorySubTable()" data-legacy-body>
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
        <div class="ui-panel">
          <div class="ui-panel-content">
            <table>
              <tbody>
                <tr>
                  <td><label>From Date</label></td>
                  <td>
                    <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven -->
                  </td>
                </tr>
                <tr>
                  <td><label>To Date</label></td>
                  <td>
                    <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven -->
                  </td>
                </tr>
                <tr>
                  <td><label>Agent Name</label></td>
                  <td>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="institution" type="text" formControlName="institution" />
                    <!-- TODO(widget-attributes): attributes bound to institution not reproduced: autocomplete_columns_not_carried -->
                    <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                  </td>
                </tr>
                <tr>
                  <td><label>Show Patient Name</label></td>
                  <td>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="showPatient" type="checkbox" formControlName="showPatient" />
                  </td>
                </tr>
                <tr>
                  <td>
                    <button type="submit" [disabled]="submitting()">Fill</button>
                  </td>
                  <td>
                    <table>
                      <tbody>
                        <tr>
                          <td><!-- TODO(ui_text): command_text_not_carried --></td>
                          <td><!-- TODO(ui_text): command_text_not_carried --></td>
                        </tr>
                      </tbody>
                    </table>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div class="ui-panel noBorder summeryBorder">
          <div class="ui-panel-content">
            <!-- TODO(ui_text): layout_id_not_carried -->
            <!-- TODO(widget): p:dataTable bound to channelReportTemplateController.agentHistoryWithDate not emitted: repeat_source_unproven -->
          </div>
        </div>
      }
      <!-- TODO(f:ajax event=itemSelect process=creditCom) bound to institution: ajax_event_unsupported:itemSelect -->
    </form>
  `,
})
export class CollectingCenterReportHistory1Component implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    institution: [''],
    showPatient: [false],
  });


  protected channelReportTemplateController: { fromDate: string | null; toDate: string | null; showPatient: boolean | null } = { fromDate: null, toDate: null, showPatient: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly channelReportTemplateControllerApi: ChannelReportTemplateControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-report-lab-collecting-center-report-history-1-xhtml');
    this.channelReportTemplateControllerApi.getFromDate().subscribe({
      next: (value) => { this.channelReportTemplateController.fromDate = value; /* TODO(read): scalar_control_not_proven: channelReportTemplateController.fromDate */ },
      error: (error: unknown) => { console.error('channelReportTemplateController.fromDate', error); },
    });
    this.channelReportTemplateControllerApi.getToDate().subscribe({
      next: (value) => { this.channelReportTemplateController.toDate = value; /* TODO(read): scalar_control_not_proven: channelReportTemplateController.toDate */ },
      error: (error: unknown) => { console.error('channelReportTemplateController.toDate', error); },
    });
    this.channelReportTemplateControllerApi.getShowPatient().subscribe({
      next: (value) => { this.channelReportTemplateController.showPatient = value; /* TODO(read): scalar_control_not_proven: channelReportTemplateController.showPatient */ },
      error: (error: unknown) => { console.error('channelReportTemplateController.showPatient', error); },
    });
  }

  protected createCollectingCenterHistorySubTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: channelReportTemplateController.createCollectingCenterHistorySubTable
    // business logic not yet extracted for createCollectingCenterHistorySubTable — see eir::uir's module docs
    console.warn("createCollectingCenterHistorySubTable: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
