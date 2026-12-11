import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { InwardTimedItemControllerApi } from '../api/inward-timed-item-controller.api';

@Component({
  selector: 'app-inward-inward-timed-service-consume-surgery',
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
              <!-- TODO(ui_text): layout_incomplete_row -->
              <label>Inward Timed Service</label>
              <button type="button" (click)="makeNull()" [disabled]="submitting()">Clear</button>
            </span>
          </div>
          <div class="ui-panel-content">
            <table>
              <tbody>
                <tr>
                  <td>
                    <div class="ui-panel">
                      <div class="ui-panel-titlebar"><span class="ui-panel-title">Patient Details</span></div>
                      <div class="ui-panel-content">
                        <label>Type Surgery Name or BHT : </label>
                        <!-- TODO(widget): p:autoComplete bound to batchBill not emitted: entity_converter_not_proven:source_shape -->
                        <!-- TODO(ui_text): output_label_text_not_carried -->
                        <!-- TODO(ui_text): output_label_text_not_carried -->
                        <!-- TODO(ui_text): output_label_text_not_carried -->
                        <br>
                        <!-- TODO(ui_text): panel_group_attribute:id -->
                        <!-- TODO(ui_text): component_library_not_modelled -->
                        <br>
                        <!-- TODO(ui_text): panel_group_attribute:id -->
                        <!-- TODO(ui_text): component_library_not_modelled -->
                      </div>
                    </div>
                  </td>
                  <td>
                    <div class="ui-panel">
                      <div class="ui-panel-titlebar"><span class="ui-panel-title">Timed Item</span></div>
                      <div class="ui-panel-content">
                        <!-- TODO(ui_text): layout_incomplete_row -->
                        <label>Timed Item</label>
                        <!-- TODO(widget): p:autoComplete bound to item not emitted: entity_converter_not_proven:force_selection_absent -->
                        <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                        <label>StartTime:</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="fromTime" type="text" formControlName="fromTime" />
                        <!-- TODO(widget-attributes): attributes bound to fromTime not reproduced: pattern -->
                        <button type="button" (click)="addTimedService()" [disabled]="submitting()">Add Time Service</button>
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
            <div class="ui-panel">
              <div class="ui-panel-titlebar"><span class="ui-panel-title"><!-- TODO(ui_text): layout_id_not_carried --></span></div>
              <div class="ui-panel-content">
      <!-- TODO(widget): p:dataTable bound to inwardTimedItemController.timedEncounterComponents not emitted: endpoint_not_available -->
              </div>
            </div>
          </div>
        </div>
      }
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;inwardTimedItemController.selectSurgeryBillListener()&#125; process=&#64;this update=panSearch1 panSearch2) bound to inwardTimedItemController.batchBill: ajax_owner_not_emitted -->
    </form>
  `,
})
export class InwardInwardTimedServiceConsumeSurgeryComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromTime: [null as string | null],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly inwardTimedItemControllerApi: InwardTimedItemControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-timed-service-consume-surgery-xhtml');
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inwardTimedItemControllerApi.makeNull().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('makeNull', error);
        this.submitting.set(false);
      },
    });
  }

  protected addTimedService(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: inwardTimedItemController.addTimedService
    // business logic not yet extracted for addTimedService — see eir::uir's module docs
    console.warn("addTimedService: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
