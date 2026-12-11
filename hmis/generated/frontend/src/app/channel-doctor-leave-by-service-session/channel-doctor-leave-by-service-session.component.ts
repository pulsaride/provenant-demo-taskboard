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
import { BookingControllerApi } from '../api/booking-controller.api';
import { DoctorSpecialityControllerApi } from '../api/doctor-speciality-controller.api';

@Component({
  selector: 'app-channel-doctor-leave-by-service-session',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="addLeaveForServiceSession()" data-legacy-body>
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
        <table class="alignTop">
          <!-- TODO(ui_text): layout_id_not_carried -->
          <tbody>
            <tr>
              <td>
                <table class="noBorderGrid1">
                  <!-- TODO(ui_text): layout_id_not_carried -->
                  <tbody>
                    <tr>
                      <td>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="selectText" type="text" formControlName="selectText" placeholder="Specialities" />
                        <!-- TODO(widget-attributes): attributes bound to selectText not reproduced: autocomplete -->
                      </td>
                    </tr>
                    <tr>
                      <td>
      <!-- TODO(widget): p:dataTable bound to doctorSpecialityController.selectedItems not emitted: table_attributes_unsupported (ajax, selection, selectionMode) -->
                      </td>
                    </tr>
                  </tbody>
                </table>
              </td>
              <td>
                <!-- TODO(ui_text): panel_group_attribute:id -->
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="selectTextSpeciality" type="text" formControlName="selectTextSpeciality" placeholder="Consultant" />
                <!-- TODO(widget-attributes): attributes bound to selectTextSpeciality not reproduced: autocomplete -->
      <!-- TODO(widget): p:dataTable bound to bookingController.consultants not emitted: table_attributes_unsupported (ajax, selection, selectionMode) -->
              </td>
              <td>
                <!-- TODO(ui_text): panel_group_attribute:id -->
                <!-- TODO(ui_text): static_attribute_not_carried:not_listed -->
                <tr>
                  <th><label>Date From</label></th>
                </tr>
                <tr>
                  <td>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="sessionStartingDate" type="text" formControlName="sessionStartingDate" />
                    <!-- TODO(widget-attributes): attributes bound to sessionStartingDate not reproduced: navigator, pattern -->
                  </td>
                </tr>
                <tr>
                  <td></td>
                </tr>
              </td>
              <td>
                <table style="min-height: 300px;  padding: 2px; margin: auto;position:relative ;">
                  <tr>
                    <th>
                      <label>Sessions From - </label>
                      <span>{{ displayValues.sessionStartingDate }}</span>
                    </th>
                  </tr>
                  <tr>
                    <td>
      <!-- TODO(widget): p:dataTable bound to bookingController.serviceSessions not emitted: table_attributes_unsupported (column:rendered, selection, selectionMode) -->
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <!-- TODO(ui_text): label_not_extracted -->
                      <input id="deactivateComment" type="text" formControlName="deactivateComment" />
                      <button type="submit" [disabled]="submitting()">Add</button>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </tbody>
        </table>
        <table>
          <!-- TODO(ui_text): layout_id_not_carried -->
          <tbody>
            <tr>
              <td>
      <!-- TODO(widget): p:dataTable bound to serviceSessionLeaveController.serviceSessionLeaves not emitted: table_attributes_unsupported (column:headerText) -->
              </td>
            </tr>
          </tbody>
        </table>
      }
      <!-- TODO(f:ajax event=keyup process=txtSearch update=acSpeciality) bound to selectText: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;bookingController.listnerStaffListForSpecilitySelectedText&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;scStaff&#39;,view).clientId&#125;  :#&#123;p:resolveFirstComponentWithId(&#39;tblSessionsOfSelectedConsultant&#39;,view).clientId&#125;) bound to selectText: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;scStaff&#39; -->
      <!-- TODO(p:ajax event=rowSelect listener=#&#123;bookingController.listnerStaffListForRowSelect&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;scStaff&#39;,view).clientId&#125;  :#&#123;p:resolveFirstComponentWithId(&#39;tblSessionsOfSelectedConsultant&#39;,view).clientId&#125;) bound to doctorSpecialityController.selectedItems: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowSelect listener=#&#123;bookingController.generateSessions&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;scStaff&#39;,view).clientId&#125;  :#&#123;p:resolveFirstComponentWithId(&#39;tblSessionsOfSelectedConsultant&#39;,view).clientId&#125;) bound to doctorSpecialityController.selectedItems: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=keyup listener=#&#123;bookingController.listnerStaffRowSelect&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tblCon&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;panSpeciality&#39;,view).clientId&#125;  :#&#123;p:resolveFirstComponentWithId(&#39;tblSessionsOfSelectedConsultant&#39;,view).clientId&#125;) bound to selectTextSpeciality: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;tblCon&#39; -->
      <!-- TODO(p:ajax event=rowSelect listener=#&#123;serviceSessionLeaveController.fillLeaveItems&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tblSessionsOfSelectedConsultant&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;spec&#39;,view).clientId&#125;) bound to bookingController.consultants: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=dateSelect listener=#&#123;serviceSessionLeaveController.fillLeaveItems&#125; process=&#64;this date update=:#&#123;p:resolveFirstComponentWithId(&#39;tblSessionsOfSelectedConsultant&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;spec&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;a&#39;,view).clientId&#125; tbl) bound to sessionStartingDate: ajax_process_search_expression:&#64;this date -->
    </form>
  `,
})
export class ChannelDoctorLeaveByServiceSessionComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { sessionStartingDate: string } = { sessionStartingDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    selectText: [''],
    selectTextSpeciality: [''],
    sessionStartingDate: [null as string | null],
    deactivateComment: [''],
  });


  protected bookingController: { selectTextSpeciality: string | null; sessionStartingDate: string | null } = { selectTextSpeciality: null, sessionStartingDate: null };

  protected doctorSpecialityController: { selectText: string | null } = { selectText: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly bookingControllerApi: BookingControllerApi,
    private readonly doctorSpecialityControllerApi: DoctorSpecialityControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-doctor-leave-by-service-session-xhtml');
    this.doctorSpecialityControllerApi.getSelectText().subscribe({
      next: (value) => { this.doctorSpecialityController.selectText = value; if (value != null) { this.form.patchValue({ selectText: value }); } },
      error: (error: unknown) => { console.error('doctorSpecialityController.selectText', error); },
    });
    this.bookingControllerApi.getSelectTextSpeciality().subscribe({
      next: (value) => { this.bookingController.selectTextSpeciality = value; if (value != null) { this.form.patchValue({ selectTextSpeciality: value }); } },
      error: (error: unknown) => { console.error('bookingController.selectTextSpeciality', error); },
    });
    this.bookingControllerApi.getSessionStartingDate().subscribe({
      next: (value) => { this.bookingController.sessionStartingDate = value; if (value != null) { this.form.patchValue({ sessionStartingDate: value }); } },
      error: (error: unknown) => { console.error('bookingController.sessionStartingDate', error); },
    });
  }

  protected addLeaveForServiceSession(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: serviceSessionLeaveController.addLeaveForServiceSession
    // business logic not yet extracted for addLeaveForServiceSession — see eir::uir's module docs
    console.warn("addLeaveForServiceSession: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
