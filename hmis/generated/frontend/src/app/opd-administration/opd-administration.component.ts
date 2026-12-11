import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { NavigationControllerApi } from '../api/navigation-controller.api';

@Component({
  selector: 'app-opd-administration',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
        <table>
          <tbody>
            <tr>
              <td class="grid1 grid1">
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title">Manage Institution</span></div>
                  <div class="ui-panel-content">
                    <table>
                      <tbody>
                        <tr>
                          <td><!-- TODO(ui_text): command_text_not_carried --></td>
                        </tr>
                        <tr>
                          <td><!-- TODO(ui_text): command_text_not_carried --></td>
                        </tr>
                        <tr>
                          <td>
                            <button type="button" class="linkButton" (click)="navigateToCollectingCenter()" [disabled]="submitting()">Collecting Centres</button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <button type="button" class="linkButton" (click)="navigateToCreditCompany()" [disabled]="submitting()">Credit Companies</button>
                          </td>
                        </tr>
                        <tr>
                          <td><!-- TODO(ui_text): command_text_not_carried --></td>
                        </tr>
                        <tr>
                          <td><!-- TODO(ui_text): command_text_not_carried --></td>
                        </tr>
                        <tr>
                          <td><!-- TODO(ui_text): command_text_not_carried --></td>
                        </tr>
                        <tr>
                          <td><!-- TODO(ui_text): command_text_not_carried --></td>
                        </tr>
                        <tr>
                          <td><!-- TODO(ui_text): command_text_not_carried --></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </td>
              <td class="grid1 grid1">
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title">Manage Service</span></div>
                  <div class="ui-panel-content">
                    <table>
                      <tbody>
                        <tr>
                          <td><!-- TODO(ui_text): command_text_not_carried --></td>
                        </tr>
                        <tr>
                          <td><!-- TODO(ui_text): command_text_not_carried --></td>
                        </tr>
                        <tr>
                          <td><!-- TODO(ui_text): command_text_not_carried --></td>
                        </tr>
                        <tr>
                          <td><!-- TODO(ui_text): command_text_not_carried --></td>
                        </tr>
                        <tr>
                          <td><!-- TODO(ui_text): command_text_not_carried --></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </td>
              <td class="grid1 grid1">
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title">Manage Financial Activities</span></div>
                  <div class="ui-panel-content">
                    <table>
                      <tbody>
                        <tr>
                          <td><!-- TODO(ui_text): command_text_not_carried --></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      }
      <button type="button" routerLink="/lab-institution">lab-institution</button>
      <button type="button" routerLink="/opd-service-fee">opd-service-fee</button>
    </form>
  `,
})
export class OpdAdministrationComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly navigationControllerApi: NavigationControllerApi,
  ) {}
  // TODO(nav): outcome "/management/department" unresolved: target_view_not_captured (source: src/main/webapp/opd_administration.xhtml@859)
  // TODO(nav): outcome "doctor_speciality" unresolved: target_view_not_captured (source: src/main/webapp/opd_administration.xhtml@1352)
  // TODO(nav): outcome "doctor" unresolved: target_view_not_captured (source: src/main/webapp/opd_administration.xhtml@1496)
  // TODO(nav): outcome "speciality" unresolved: target_view_not_captured (source: src/main/webapp/opd_administration.xhtml@1618)
  // TODO(nav): outcome "staff" unresolved: target_view_not_captured (source: src/main/webapp/opd_administration.xhtml@1752)
  // TODO(nav): outcome "area" unresolved: target_view_not_captured (source: src/main/webapp/opd_administration.xhtml@1870)
  // TODO(nav): outcome "opd_service_category" unresolved: target_view_not_captured (source: src/main/webapp/opd_administration.xhtml@2183)
  // TODO(nav): outcome "opd_service_subcategory" unresolved: target_view_not_captured (source: src/main/webapp/opd_administration.xhtml@2329)
  // TODO(nav): outcome "opd_service" unresolved: target_view_not_captured (source: src/main/webapp/opd_administration.xhtml@2481)
  // TODO(nav): outcome "inward_service" unresolved: target_view_not_captured (source: src/main/webapp/opd_administration.xhtml@2607)
  // TODO(nav): outcome "payment_scheme" unresolved: target_view_not_captured (source: src/main/webapp/opd_administration.xhtml@3083)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-opd-administration-xhtml');
  }

  protected navigateToCollectingCenter(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToCollectingCenter().subscribe({
      next: () => {
        void this.router.navigateByUrl('/collecting-centre');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCollectingCenter', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCreditCompany(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToCreditCompany().subscribe({
      next: () => {
        void this.router.navigateByUrl('/credit-company');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCreditCompany', error);
        this.submitting.set(false);
      },
    });
  }
}
