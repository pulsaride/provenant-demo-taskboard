import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';

@Component({
  selector: 'app-report-entered-data',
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
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Check Entered Data</span></div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-md-3"><!-- TODO(ui_text): static_text_not_carried:inside_component --><!-- TODO(ui_text): command_text_not_carried --><!-- TODO(ui_text): command_text_not_carried --><!-- TODO(ui_text): command_text_not_carried --><!-- TODO(ui_text): command_text_not_carried --><!-- TODO(ui_text): static_text_not_carried:inside_component --><!-- TODO(ui_text): command_text_not_carried --><!-- TODO(ui_text): command_text_not_carried --><!-- TODO(ui_text): static_text_not_carried:inside_component --><!-- TODO(ui_text): command_text_not_carried --><!-- TODO(ui_text): command_text_not_carried --><!-- TODO(ui_text): static_text_not_carried:inside_component --><!-- TODO(ui_text): command_text_not_carried --><!-- TODO(ui_text): command_text_not_carried --><!-- TODO(ui_text): command_text_not_carried --><!-- TODO(ui_text): static_text_not_carried:inside_component --><!-- TODO(ui_text): command_text_not_carried --><!-- TODO(ui_text): static_text_not_carried:inside_component --><!-- TODO(ui_text): command_text_not_carried --><!-- TODO(ui_text): static_text_not_carried:inside_component --><!-- TODO(ui_text): command_text_not_carried --><!-- TODO(ui_text): command_text_not_carried --><!-- TODO(ui_text): static_text_not_carried:inside_component --><!-- TODO(ui_text): command_text_not_carried --><!-- TODO(ui_text): command_text_not_carried --></div>
              <div class="col-md-9"></div>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/credit-companies">credit-companies</button>
      <button type="button" routerLink="/data-admin-investigation-list">data-admin-investigation-list</button>
      <button type="button" routerLink="/deleted-admission-book">deleted-admission-book</button>
      <button type="button" routerLink="/deleted-distributors">deleted-distributors</button>
      <button type="button" routerLink="/department-by-department-type">department-by-department-type</button>
      <button type="button" routerLink="/instituton-by-institution-type">instituton-by-institution-type</button>
      <button type="button" routerLink="/opd-service-and-investgation-department-list">opd-service-and-investgation-department-list</button>
      <button type="button" routerLink="/opd-service-department-list">opd-service-department-list</button>
      <button type="button" routerLink="/opd-service-list">opd-service-list</button>
      <button type="button" routerLink="/pharmacy-item-list">pharmacy-item-list</button>
      <button type="button" routerLink="/store-item-list">store-item-list</button>
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:726: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ReportEnteredDataComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
  ) {}
  // TODO(nav): outcome "/dataAdmin/investigation_list_fee" unresolved: target_view_not_captured (source: src/main/webapp/dataAdmin/report_entered_data.xhtml@1252)
  // TODO(nav): outcome "/dataAdmin/investigation_list_fee_1" unresolved: target_view_not_captured (source: src/main/webapp/dataAdmin/report_entered_data.xhtml@1441)
  // TODO(nav): outcome "opd_service_Investigation_list" unresolved: target_view_not_captured (source: src/main/webapp/dataAdmin/report_entered_data.xhtml@4132)
  // TODO(nav): outcome "/patient_registration_1" unresolved: target_view_not_captured (source: src/main/webapp/dataAdmin/report_entered_data.xhtml@4590)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-data-admin-report-entered-data-xhtml');
  }
}
