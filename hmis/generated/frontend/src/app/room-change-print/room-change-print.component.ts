import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ConversationContext } from '../api/conversation';
import { RoomChangeReportControllerApi } from '../api/room-change-report-controller.api';
import { RoomChangeReportControllerRoomChangeReportDtoListView } from '../api/models';

@Component({
  selector: 'app-room-change-print',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
        <!-- TODO(ui_text): html_element_not_carried:style -->
        <!-- TODO(ui_text): layout_attributes_unsupported:header -->
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <div class="paper">
          <div class="header">
            <div class="d-flex justify-content-center" style="font-weight:700; font-size:18px;"> <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available --> </div>
            <div class="d-flex justify-content-center" style="font-weight:700; font-size:15px;"> Room Change Report </div>
            <div class="d-flex justify-content-center m-2">
              <table class="report-header-table" style="font-size:10px; width:90%;">
                <tbody>
                  <tr>
                    <td class="label"><span class="label">From Date:</span></td>
                    <td class="value">
                      <span>{{ displayValues.fromDate }}</span>
                    </td>
                    <td class="label"><span class="label">To Date:</span></td>
                    <td class="value">
                      <span>{{ displayValues.toDate }}</span>
                    </td>
                    <td class="label"><span class="label">From Ward:</span></td>
                    <td class="value"><!-- TODO(ui_text): text_expression_not_carried --></td>
                  </tr>
                  <tr>
                    <td class="label"><span class="label">To Ward:</span></td>
                    <td class="value"><!-- TODO(ui_text): text_expression_not_carried --></td>
                    <td class="label"><span class="label">Patient:</span></td>
                    <td class="value"><!-- TODO(ui_text): text_expression_not_carried --></td>
                    <td class="label"><span class="label">Visit No:</span></td>
                    <td class="value"><!-- TODO(ui_text): text_expression_not_carried --></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <!-- TODO(ui_text): conditional_rendering:content_not_static -->
          @for (detail of roomChangeReportController.roomChangeReportDtoList; track $index) {
            <span>{{ detail.patientPhn }}</span>
            <span>{{ detail.patientName }}</span>
            <span>{{ detail.patientAge }}</span>
            <span>{{ detail.patientSex }}</span>
            <span>{{ detail.bhtNo }}</span>
            <!-- TODO(ui_text): cell_value_type_not_proven:Date -->
            <!-- TODO(ui_text): cell_value_type_not_proven:Date -->
            <span>{{ detail.transferRequestId }}</span>
            <!-- TODO(ui_text): cell_value_type_not_proven:TransferRequestStatus -->
            <span>{{ detail.fromHospital }}</span>
            <span>{{ detail.fromDepartment }}</span>
            <span>{{ detail.fromPrimaryConsultant }}</span>
            <span>{{ detail.fromWardRoomName }}</span>
            <span>{{ detail.fromBedType }}</span>
            <span>{{ detail.toHospital }}</span>
            <span>{{ detail.toDepartment }}</span>
            <span>{{ detail.toPrimaryConsultant }}</span>
            <span>{{ detail.toWardRoomName }}</span>
            <span>{{ detail.toBedType }}</span>
            <!-- TODO(ui_text): cell_value_type_not_proven:Date -->
            <!-- TODO(ui_text): cell_value_type_not_proven:Date -->
            <span>{{ detail.acceptedByName }}</span>
            <span>{{ detail.notes }}</span>
          }
          <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        </div>
      }
      <button type="button" routerLink="/room-change" [queryParams]="conversation.carried()">room-change</button>
    </form>
  `,
})
export class RoomChangePrintComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string } = { fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected roomChangeReportController: { fromDate: string | null; toDate: string | null; roomChangeReportDtoList: RoomChangeReportControllerRoomChangeReportDtoListView[] } = { fromDate: null, toDate: null, roomChangeReportDtoList: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly roomChangeReportControllerApi: RoomChangeReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-reports-inpatient-reports-room-change-print-xhtml');
    this.roomChangeReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.roomChangeReportController.fromDate = value;  },
      error: (error: unknown) => { console.error('roomChangeReportController.fromDate', error); },
    });
    this.roomChangeReportControllerApi.getToDate().subscribe({
      next: (value) => { this.roomChangeReportController.toDate = value;  },
      error: (error: unknown) => { console.error('roomChangeReportController.toDate', error); },
    });
    this.roomChangeReportControllerApi.getRoomChangeReportDtoList().subscribe({
      next: (value) => { this.roomChangeReportController.roomChangeReportDtoList = value;  },
      error: (error: unknown) => { console.error('roomChangeReportController.roomChangeReportDtoList', error); },
    });
  }
}
