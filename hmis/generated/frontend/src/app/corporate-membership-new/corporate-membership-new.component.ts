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

@Component({
  selector: 'app-corporate-membership-new',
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
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <button type="button" (click)="saveIndividualMembershipAndNavigateToManageIndividual()" [disabled]="submitting()">Save &amp; Manage</button>
        <button type="button" (click)="saveAndClearForNewCorporateMembership()" [disabled]="submitting()">Save &amp; Clear for New</button>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="membershipCardNo" type="text" formControlName="membershipCardNo" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to membershipCardNo not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="membershipScheme" formControlName="membershipScheme">
          <!-- TODO(options): not emitted: item_attributes_unsupported -->
          <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
        </select>
        <!-- TODO(widget-attributes): attributes bound to membershipScheme not reproduced: class, filter, filterMatchMode -->
        <!-- TODO(widget): p:autoComplete bound to createdInstitution not emitted: entity_converter_not_proven:force_selection_absent -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="createdDepartment" formControlName="createdDepartment">
          <option [ngValue]="null">Select</option>
          <!-- TODO(options): not emitted: item_attributes_unsupported -->
        </select>
        <!-- TODO(widget-attributes): attributes bound to createdDepartment not reproduced: class -->
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="comments" formControlName="comments" class="w-100" cols="30" rows="4"></textarea>
      }
      <!-- TODO(p:ajax event= process=institution update=department) bound to patientController.currentFamily.createdInstitution: ajax_owner_not_emitted -->
    </form>
  `,
})
export class CorporateMembershipNewComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    membershipCardNo: [0],
    membershipScheme: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    createdDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    comments: [''],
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
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-membership-corporate-membership-new-xhtml');
  }

  protected saveIndividualMembershipAndNavigateToManageIndividual(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: patientController.saveIndividualMembershipAndNavigateToManageIndividual
    // business logic not yet extracted for saveIndividualMembershipAndNavigateToManageIndividual — see eir::uir's module docs
    console.warn("saveIndividualMembershipAndNavigateToManageIndividual: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/membership/corporate_membership_new.xhtml)
    this.submitting.set(false);
  }

  protected saveAndClearForNewCorporateMembership(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: patientController.saveAndClearForNewCorporateMembership
    // business logic not yet extracted for saveAndClearForNewCorporateMembership — see eir::uir's module docs
    console.warn("saveAndClearForNewCorporateMembership: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/membership/corporate_membership_new.xhtml)
    this.submitting.set(false);
  }
}
