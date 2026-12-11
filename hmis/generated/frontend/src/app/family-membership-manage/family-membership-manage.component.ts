import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ConversationContext } from '../api/conversation';
import { PatientControllerApi } from '../api/patient-controller.api';

@Component({
  selector: 'app-family-membership-manage',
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
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <button type="button" (click)="saveFamily()" [disabled]="submitting()">Save Family</button>
        <button type="button" (click)="saveAndClearForNewFamilyMembership()" [disabled]="submitting()">Save &amp; Clear for New Family</button>
        <button type="button" (click)="deleteFamilyMembership()" [disabled]="submitting()">Delete Family</button>
        <button type="button" (click)="deleteFamilyMembershipAndMembers()" [disabled]="submitting()">Delete Family &amp; Members</button>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="membershipCardNo" type="text" formControlName="membershipCardNo" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to membershipCardNo not reproduced: autocomplete, title -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="phoneNo" type="text" formControlName="phoneNo" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to phoneNo not reproduced: autocomplete, title -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="membershipScheme" formControlName="membershipScheme">
          <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
        </select>
        <!-- TODO(widget-attributes): attributes bound to membershipScheme not reproduced: class -->
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="comments" formControlName="comments" class="w-100" cols="30" rows="4" title="Comments"></textarea>
        <label class="w-100 m-2">Relationship to Chief House Holder</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="currentRelation" formControlName="currentRelation">
          <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
        </select>
        <!-- TODO(widget-attributes): attributes bound to currentRelation not reproduced: class -->
        <button type="button" (click)="clearPatientToAddNewMemberToFamily()" [disabled]="submitting()">Clear</button>
        <button type="button" (click)="addNewMemberToFamily()" [disabled]="submitting()">Add as Family Member</button>
      <!-- TODO(widget): p:dataTable bound to patientController.currentFamily.familyMembers not emitted: table_attributes_unsupported (column:rendered, rowIndexVar) -->
      }
      <button type="button" routerLink="/webapp-membership-patient" [queryParams]="conversation.carried()">webapp-membership-patient</button>
      <!-- TODO(p:ajax event= listener=#&#123;patientController.updateFamilyMemberRelation(fm)&#125; process=&#64;this update=&#64;this :growl) bound to relationToChh: ajax_listener_unresolved -->
    </form>
  `,
})
export class FamilyMembershipManageComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    membershipCardNo: [0],
    phoneNo: [''],
    membershipScheme: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    comments: [''],
    currentRelation: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly patientControllerApi: PatientControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToBillingForCashierFromMembership(path, path): argument binding unproven, no call emitted (source: src/main/webapp/membership/family_membership_manage.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToChannelBookingFromMembershipByDate(path, path): argument binding unproven, no call emitted (source: src/main/webapp/membership/family_membership_manage.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToNewOpdBillWithPaymentScheme(path, path, path): argument binding unproven, no call emitted (source: src/main/webapp/membership/family_membership_manage.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method navigateToPharmacyRetailSale(path, path): argument binding unproven, no call emitted (source: src/main/webapp/membership/family_membership_manage.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method navigateToPharmacyRetailSaleForCashier(path, path): argument binding unproven, no call emitted (source: src/main/webapp/membership/family_membership_manage.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-membership-family-membership-manage-xhtml');
  }

  protected saveFamily(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: patientController.saveFamily
    // business logic not yet extracted for saveFamily — see eir::uir's module docs
    console.warn("saveFamily: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveAndClearForNewFamilyMembership(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: patientController.saveAndClearForNewFamilyMembership
    // business logic not yet extracted for saveAndClearForNewFamilyMembership — see eir::uir's module docs
    console.warn("saveAndClearForNewFamilyMembership: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/membership/family_membership_manage.xhtml)
    this.submitting.set(false);
  }

  protected deleteFamilyMembership(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/membership/family_membership_manage.xhtml)
    this.patientControllerApi.deleteFamilyMembership().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('deleteFamilyMembership', error);
        this.submitting.set(false);
      },
    });
  }

  protected deleteFamilyMembershipAndMembers(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/membership/family_membership_manage.xhtml)
    this.patientControllerApi.deleteFamilyMembershipAndMembers().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('deleteFamilyMembershipAndMembers', error);
        this.submitting.set(false);
      },
    });
  }

  protected clearPatientToAddNewMemberToFamily(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: patientController.clearPatientToAddNewMemberToFamily
    // business logic not yet extracted for clearPatientToAddNewMemberToFamily — see eir::uir's module docs
    console.warn("clearPatientToAddNewMemberToFamily: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addNewMemberToFamily(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: patientController.addNewMemberToFamily
    // business logic not yet extracted for addNewMemberToFamily — see eir::uir's module docs
    console.warn("addNewMemberToFamily: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
