import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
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
import { CoveringLetterControllerApi } from '../api/covering-letter-controller.api';
import { CoveringLetterControllerCurrentView } from '../api/models';

@Component({
  selector: 'app-covering-letter-print',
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
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <span>{{ coveringLetterController.current?.referenceNo }}</span>
        <button type="button" (click)="navigateBackFromPrint()" [disabled]="submitting()">Back to Batch</button>
        <button type="button" (click)="navigateToCoveringLetterList()" [disabled]="submitting()">Saved Letters</button>
        <span>{{ coveringLetterController.current?.generatedHtml }}</span>
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      }
    </form>
  `,
})
export class CoveringLetterPrintComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected coveringLetterController: { current: CoveringLetterControllerCurrentView | null } = { current: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly coveringLetterControllerApi: CoveringLetterControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-covering-letters-covering-letter-print-xhtml');
    this.coveringLetterControllerApi.getCurrent().subscribe({
      next: (value) => { this.coveringLetterController.current = value;  },
      error: (error: unknown) => { console.error('coveringLetterController.current', error); },
    });
  }

  protected navigateBackFromPrint(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.coveringLetterControllerApi.navigateBackFromPrint().subscribe({
      next: () => {
        void this.router.navigateByUrl('/covering-letter-batch');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateBackFromPrint', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCoveringLetterList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: coveringLetterController.navigateToCoveringLetterList
    // business logic not yet extracted for navigateToCoveringLetterList — see eir::uir's module docs
    console.warn("navigateToCoveringLetterList: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /covering-letter-list; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/covering_letters/covering_letter_print.xhtml)
    this.submitting.set(false);
  }
}
