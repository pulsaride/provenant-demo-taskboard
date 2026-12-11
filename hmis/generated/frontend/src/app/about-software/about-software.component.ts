import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ConversationContext } from '../api/conversation';
import { VersionControllerApi } from '../api/version-controller.api';

@Component({
  selector: 'app-about-software',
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
        <div class="d-flex justify-content-center min-vh-100 p-3">
          <div class="ui-panel w-100" style="max-width: 1200px;">
            <div class="ui-panel-titlebar"><span class="ui-panel-title"><label>About Software</label></span></div>
            <div class="ui-panel-content">
              <div class="container-fluid">
                <div class="row g-3">
                  <div class="col-md-3 col-sm-4 text-center"></div>
                  <div class="col-md-9 col-sm-8">
                    <div class="mb-3"><span class="h3 fw-bold d-block">Hospital Management Information System</span>&ngsp;<span class="h5 text-muted">Powered by CareCode (Pvt) Ltd.</span></div>
                    <div class="d-flex flex-wrap gap-2 mb-4"></div>
                    <table class="table table-borderless">
                      <tbody>
                        <tr>
                          <td><span class="mx-2 fw-semibold">Current version</span></td>
                          <td><span class="mx-2">:</span></td>
                          <td>
                            <!-- TODO(ui_text): static_attribute_not_carried:class -->
                            <span>{{ displayValues.systemVersion }}</span>
                          </td>
                        </tr>
                        <tr>
                          <td><span class="mx-2 fw-semibold">Build time</span></td>
                          <td><span class="mx-2">:</span></td>
                          <td><!-- TODO(ui_text): text_expression_not_carried --></td>
                        </tr>
                        <tr>
                          <td><span class="mx-2 fw-semibold">Last Restart Time</span></td>
                          <td><span class="mx-2">:</span></td>
                          <td><!-- TODO(ui_text): text_expression_not_carried --></td>
                        </tr>
                        <tr>
                          <td><span class="mx-2 fw-semibold">Last commit</span></td>
                          <td><span class="mx-2">:</span></td>
                          <td><!-- TODO(ui_text): text_expression_not_carried --></td>
                        </tr>
                      </tbody>
                    </table>
                    <div class="mt-4 mb-3"><span class="h4 fw-bold text-primary">Current User Information</span></div>
                    <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): output bound to sessionController.loggedUser.webUserPerson.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to sessionController.loggedUser.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to sessionController.loggedUser.code not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to sessionController.department.site.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to sessionController.department.name not emitted: endpoint_not_available -->
                    <!-- TODO(ui_text): static_attribute_not_carried:rendered -->
                    <span class="h4 fw-bold text-primary">Available Department Types for Pharmacy Transactions</span>
                    <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): p:dataList bound to sessionController.availableDepartmentTypesForPharmacyTransactions not emitted: data_component_not_modelled -->
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class AboutSoftwareComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { systemVersion: string } = { systemVersion: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected versionController: { systemVersion: string | null } = { systemVersion: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly versionControllerApi: VersionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-about-software-xhtml');
    this.versionControllerApi.getSystemVersion().subscribe({
      next: (value) => { this.versionController.systemVersion = value;  },
      error: (error: unknown) => { console.error('versionController.systemVersion', error); },
    });
  }
}
