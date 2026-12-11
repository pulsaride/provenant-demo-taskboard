import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { FamilyControllerApi } from '../api/family-controller.api';

@Component({
  selector: 'app-membership-analytics-index',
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
        <div class="container-fluid" style="height: 100vh;">
          <div class="row">
            <div class="col-2 p-1">
              <!-- TODO(ui_text): static_text_not_carried:inside_component -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToListFamilies()" [disabled]="submitting()">Families</button>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToListFamilyMembers()" [disabled]="submitting()">Members</button>
              <!-- TODO(ui_text): static_text_not_carried:inside_component -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToListFamilies()" [disabled]="submitting()">Families</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <button type="button" (click)="navigateToListFamilyMembers()" [disabled]="submitting()">Members</button>
              <!-- TODO(ui_text): component_library_not_modelled -->
            </div>
            <div class="col-10"></div>
          </div>
        </div>
      }
    </form>
  `,
})
export class MembershipAnalyticsIndexComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly familyControllerApi: FamilyControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-membership-analytics-index-xhtml');
  }

  protected navigateToListFamilies(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.familyControllerApi.navigateToListFamilies().subscribe({
      next: () => {
        void this.router.navigateByUrl('/families');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListFamilies', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListFamilyMembers(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.familyControllerApi.navigateToListFamilyMembers().subscribe({
      next: () => {
        void this.router.navigateByUrl('/members');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListFamilyMembers', error);
        this.submitting.set(false);
      },
    });
  }
}
