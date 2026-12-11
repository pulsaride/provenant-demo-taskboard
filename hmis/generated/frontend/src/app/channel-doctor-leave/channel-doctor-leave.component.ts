import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';

@Component({
  selector: 'app-channel-doctor-leave',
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
                            <!-- TODO(widget): p:selectOneListbox bound to currentStaff not emitted: widget_not_proven -->
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </td>
            </tr>
            <tr>
              <td>
      <!-- TODO(widget): p:dataTable bound to serviceSessionLeaveController.serviceSessionLeaves not emitted: endpoint_not_available -->
              </td>
              <td>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="sessionDate" type="text" formControlName="sessionDate" (change)="ajax_sessionDate_dateSelect()" />
                <!-- TODO(widget-attributes): attributes bound to sessionDate not reproduced: mode, pattern -->
              </td>
            </tr>
            <tr>
              <td></td>
              <td><!-- TODO(ui_text): command_text_not_carried --></td>
            </tr>
          </tbody>
        </table>
      }
      <!-- TODO(p:ajax event=change process=&#64;this update=tbl scStaff) bound to serviceSessionLeaveController.speciality: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change process=&#64;this update=tbl) bound to serviceSessionLeaveController.currentStaff: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ChannelDoctorLeaveComponent {
  protected readonly form = this.fb.nonNullable.group({
    sessionDate: [null as string | null],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-doctor-leave-xhtml');
  }

  protected ajax_sessionDate_dateSelect(): void {
    if (this.form.controls['sessionDate'].invalid) {
      this.form.controls['sessionDate'].markAsTouched();
      return;
    }
  }
}
