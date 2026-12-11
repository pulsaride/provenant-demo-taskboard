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
import { RoomFacilityChargeControllerApi } from '../api/room-facility-charge-controller.api';
import { RoomFacilityChargeControllerRoomFacilityChargesView } from '../api/models';

@Component({
  selector: 'app-inward-room-facility-1',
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Room Details</span></div>
          <div class="ui-panel-content">
            <div class="ui-panel">
              <div class="ui-panel-content">
                <button type="button" class="buttons" (click)="fillRoomFacilityCharge()" [disabled]="submitting()">fill </button>
              </div>
            </div>
            <div class="ui-panel">
              <div class="ui-panel-content">
                <table>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Department</th>
                      <th>Administration Charge</th>
                      <th>Madical Care Charge</th>
                      <th>Room Charge</th>
                      <th>Maintanace Charge</th>
                      <th>Nursing Charge</th>
                      <th>MO Charge</th>
                      <th>Linen Charge Per Day</th>
                      <th>Linen Charge Per Day</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (r of roomFacilityChargeController.roomFacilityCharges; track $index) {
                      <tr>
                        <td>
      <!-- TODO(widget): element bound to roomFacilityChargeController.roomFacilityCharges not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to roomFacilityChargeController.roomFacilityCharges not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to roomFacilityChargeController.roomFacilityCharges not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to roomFacilityChargeController.roomFacilityCharges not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to roomFacilityChargeController.roomFacilityCharges not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to roomFacilityChargeController.roomFacilityCharges not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to roomFacilityChargeController.roomFacilityCharges not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to roomFacilityChargeController.roomFacilityCharges not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to roomFacilityChargeController.roomFacilityCharges not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): p:command bound to updateRoomFacilityCharge not emitted: row_command_not_carried:row_argument -->
                        </td>
                      </tr>
                    }
                  </tbody>
                </table>
              </div>
            </div>
            <div class="ui-panel">
              <div class="ui-panel-content">
                <table class="ui-panelgrid">
                  <tbody>
                    <tr>
                      <td class="ui-panelgrid-cell"><label>Administration Charge</label></td>
                      <td class="ui-panelgrid-cell">
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="adminstrationCharge" type="text" formControlName="adminstrationCharge" />
                        <!-- TODO(widget-attributes): attributes bound to adminstrationCharge not reproduced: autocomplete -->
                      </td>
                    </tr>
                    <tr>
                      <td class="ui-panelgrid-cell"><label>Madical Care Charge</label></td>
                      <td class="ui-panelgrid-cell">
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="medicalCareCharge" type="text" formControlName="medicalCareCharge" />
                        <!-- TODO(widget-attributes): attributes bound to medicalCareCharge not reproduced: autocomplete -->
                      </td>
                    </tr>
                    <tr>
                      <td class="ui-panelgrid-cell"><label>Room Charge</label></td>
                      <td class="ui-panelgrid-cell">
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="roomCharge" type="text" formControlName="roomCharge" />
                        <!-- TODO(widget-attributes): attributes bound to roomCharge not reproduced: autocomplete -->
                      </td>
                    </tr>
                    <tr>
                      <td class="ui-panelgrid-cell"><label>Maintanace Charge</label></td>
                      <td class="ui-panelgrid-cell">
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="maintananceCharge" type="text" formControlName="maintananceCharge" />
                        <!-- TODO(widget-attributes): attributes bound to maintananceCharge not reproduced: autocomplete -->
                      </td>
                    </tr>
                    <tr>
                      <td class="ui-panelgrid-cell"><label>Nursing Charge</label></td>
                      <td class="ui-panelgrid-cell">
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="nursingCharge" type="text" formControlName="nursingCharge" />
                        <!-- TODO(widget-attributes): attributes bound to nursingCharge not reproduced: autocomplete -->
                      </td>
                    </tr>
                    <tr>
                      <td class="ui-panelgrid-cell"><label>MO Charge</label></td>
                      <td class="ui-panelgrid-cell">
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="moCharge" type="text" formControlName="moCharge" />
                        <!-- TODO(widget-attributes): attributes bound to moCharge not reproduced: autocomplete -->
                      </td>
                    </tr>
                    <tr>
                      <td class="ui-panelgrid-cell"><label>Linen Charge Per Day</label></td>
                      <td class="ui-panelgrid-cell">
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="linenCharge" type="text" formControlName="linenCharge" />
                        <!-- TODO(widget-attributes): attributes bound to linenCharge not reproduced: autocomplete -->
                      </td>
                    </tr>
                  </tbody>
                </table>
                <button type="button" (click)="updateAllCharges()" [disabled]="submitting()">Update All Charge</button>
              </div>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class InwardRoomFacility1Component implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    adminstrationCharge: [0],
    medicalCareCharge: [0],
    roomCharge: [0],
    maintananceCharge: [0],
    nursingCharge: [0],
    moCharge: [0],
    linenCharge: [0],
  });


  protected roomFacilityChargeController: { adminstrationCharge: number | null; medicalCareCharge: number | null; roomCharge: number | null; maintananceCharge: number | null; nursingCharge: number | null; moCharge: number | null; linenCharge: number | null; roomFacilityCharges: RoomFacilityChargeControllerRoomFacilityChargesView[] } = { adminstrationCharge: null, medicalCareCharge: null, roomCharge: null, maintananceCharge: null, nursingCharge: null, moCharge: null, linenCharge: null, roomFacilityCharges: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly roomFacilityChargeControllerApi: RoomFacilityChargeControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-room-facility-1-xhtml');
    this.roomFacilityChargeControllerApi.getAdminstrationCharge().subscribe({
      next: (value) => { this.roomFacilityChargeController.adminstrationCharge = value; /* TODO(read): scalar_control_not_proven: roomFacilityChargeController.adminstrationCharge */ },
      error: (error: unknown) => { console.error('roomFacilityChargeController.adminstrationCharge', error); },
    });
    this.roomFacilityChargeControllerApi.getMedicalCareCharge().subscribe({
      next: (value) => { this.roomFacilityChargeController.medicalCareCharge = value; /* TODO(read): scalar_control_not_proven: roomFacilityChargeController.medicalCareCharge */ },
      error: (error: unknown) => { console.error('roomFacilityChargeController.medicalCareCharge', error); },
    });
    this.roomFacilityChargeControllerApi.getRoomCharge().subscribe({
      next: (value) => { this.roomFacilityChargeController.roomCharge = value; /* TODO(read): scalar_control_not_proven: roomFacilityChargeController.roomCharge */ },
      error: (error: unknown) => { console.error('roomFacilityChargeController.roomCharge', error); },
    });
    this.roomFacilityChargeControllerApi.getMaintananceCharge().subscribe({
      next: (value) => { this.roomFacilityChargeController.maintananceCharge = value; /* TODO(read): scalar_control_not_proven: roomFacilityChargeController.maintananceCharge */ },
      error: (error: unknown) => { console.error('roomFacilityChargeController.maintananceCharge', error); },
    });
    this.roomFacilityChargeControllerApi.getNursingCharge().subscribe({
      next: (value) => { this.roomFacilityChargeController.nursingCharge = value; /* TODO(read): scalar_control_not_proven: roomFacilityChargeController.nursingCharge */ },
      error: (error: unknown) => { console.error('roomFacilityChargeController.nursingCharge', error); },
    });
    this.roomFacilityChargeControllerApi.getMoCharge().subscribe({
      next: (value) => { this.roomFacilityChargeController.moCharge = value; /* TODO(read): scalar_control_not_proven: roomFacilityChargeController.moCharge */ },
      error: (error: unknown) => { console.error('roomFacilityChargeController.moCharge', error); },
    });
    this.roomFacilityChargeControllerApi.getLinenCharge().subscribe({
      next: (value) => { this.roomFacilityChargeController.linenCharge = value; /* TODO(read): scalar_control_not_proven: roomFacilityChargeController.linenCharge */ },
      error: (error: unknown) => { console.error('roomFacilityChargeController.linenCharge', error); },
    });
    this.roomFacilityChargeControllerApi.getRoomFacilityCharges().subscribe({
      next: (value) => { this.roomFacilityChargeController.roomFacilityCharges = value;  },
      error: (error: unknown) => { console.error('roomFacilityChargeController.roomFacilityCharges', error); },
    });
  }

  protected fillRoomFacilityCharge(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: roomFacilityChargeController.fillRoomFacilityCharge
    // business logic not yet extracted for fillRoomFacilityCharge — see eir::uir's module docs
    console.warn("fillRoomFacilityCharge: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected updateAllCharges(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: roomFacilityChargeController.updateAllCharges
    // business logic not yet extracted for updateAllCharges — see eir::uir's module docs
    console.warn("updateAllCharges: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
