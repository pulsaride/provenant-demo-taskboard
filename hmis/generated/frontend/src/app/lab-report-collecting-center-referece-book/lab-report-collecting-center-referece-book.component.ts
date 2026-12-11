import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ChannelReportTempControllerApi } from '../api/channel-report-temp-controller.api';

@Component({
  selector: 'app-lab-report-collecting-center-referece-book',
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
        <!-- TODO(ui_text): layout_attributes_unsupported:header -->
        <div class="ui-panel">
          <div class="ui-panel-content">
            <table>
              <tbody>
                <tr>
                  <td><label>From Date</label></td>
                  <td>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="fromDate" type="text" formControlName="fromDate" />
                    <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: navigator, pattern -->
                  </td>
                  <td><label>To Date</label></td>
                  <td>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="toDate" type="text" formControlName="toDate" />
                    <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: navigator, pattern -->
                  </td>
                  <td><label>Agent Name</label></td>
                  <td>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="ins" type="text" formControlName="ins" />
                    <!-- TODO(widget-attributes): attributes bound to ins not reproduced: autocomplete_columns_not_carried -->
                    <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                  </td>
                </tr>
              </tbody>
            </table>
            <table>
              <tbody>
                <tr>
                  <td><label>With Deleted Books</label></td>
                  <td>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="withRetiered" type="checkbox" formControlName="withRetiered" />
                  </td>
                </tr>
                <tr>
                  <td><label>Activate Advance Search</label></td>
                  <td>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="activeAdvanceOption" type="checkbox" formControlName="activeAdvanceOption" />
                  </td>
                </tr>
              </tbody>
            </table>
            <!-- TODO(ui_text): layout_attributes_unsupported:child_rendered -->
            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
            <label>Book No</label>
            <label>Starting Ref. No</label>
            <label>Ending Ref. No</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="val1" type="text" formControlName="val1" />
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="val2" type="text" formControlName="val2" />
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="val3" type="text" formControlName="val3" />
            <!-- TODO(ui_text): command_text_not_carried -->
            <!-- TODO(ui_text): command_text_not_carried -->
            <!-- TODO(ui_text): command_text_not_carried -->
          </div>
        </div>
        <div class="ui-panel">
          <div class="ui-panel-content">
            <!-- TODO(ui_text): layout_id_not_carried -->
      <!-- TODO(widget): p:dataTable bound to channelReportTempController.agentReferenceBooks not emitted: table_attributes_unsupported (column:headerText) -->
          </div>
        </div>
      }
      <!-- TODO(f:ajax event=itemSelect process=creditCom) bound to ins: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:ajax event=change process=&#64;this update=val1 val2 val3 pgAdvan) bound to activeAdvanceOption: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class LabReportCollectingCenterRefereceBookComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    ins: [''],
    withRetiered: [false],
    activeAdvanceOption: [false],
    val1: [''],
    val2: [''],
    val3: [''],
  });


  protected channelReportTempController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly channelReportTempControllerApi: ChannelReportTempControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_not_found; action method channelReportTempController.updateDecactivateCCBook(path): argument binding unproven, no call emitted (source: src/main/webapp/reportLab/lab_report_collecting_center_referece_book.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-report-lab-lab-report-collecting-center-referece-book-xhtml');
    this.channelReportTempControllerApi.getFromDate().subscribe({
      next: (value) => { this.channelReportTempController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('channelReportTempController.fromDate', error); },
    });
    this.channelReportTempControllerApi.getToDate().subscribe({
      next: (value) => { this.channelReportTempController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('channelReportTempController.toDate', error); },
    });
  }
}
