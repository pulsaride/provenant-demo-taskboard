import { ChangeDetectionStrategy, Component, OnInit, OnDestroy } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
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
  selector: 'app-corporate-membership-search',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="searchCorporateFamilyMember()" data-legacy-body>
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
        <label>Membership Card No / Phone No / Name / NIC</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="searchText" type="text" formControlName="searchText" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to searchText not reproduced: autocomplete -->
        <button type="submit" [disabled]="submitting()">Search</button>
      <!-- TODO(widget): p:dataTable bound to patientController.familyMembers not emitted: table_attributes_unsupported (column:sortBy, filteredValue) -->
      }
    </form>
  `,
})
export class CorporateMembershipSearchComponent implements OnInit, OnDestroy {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    searchText: [''],
  });


  protected patientController: { searchText: string | null } = { searchText: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly patientControllerApi: PatientControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToBillingForCashierFromMembership(path, path): argument binding unproven, no call emitted (source: src/main/webapp/membership/corporate_membership_search.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToChannelBookingFromMembershipByDate(path, path): argument binding unproven, no call emitted (source: src/main/webapp/membership/corporate_membership_search.xhtml)
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method navigateToManageFamily(path): argument binding unproven, no call emitted (source: src/main/webapp/membership/corporate_membership_search.xhtml)
  // TODO(nav): outcome "/membership/family_membership_manage?faces-redirect=true" -> /family-membership-manage; action method navigateToManageFamily(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/membership/corporate_membership_search.xhtml)
  // TODO(nav): outcome "/opd/opd_bill?faces-redirect=true" -> /opd-opd-bill; action method navigateToNewOpdBillWithPaymentScheme(path, path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/membership/corporate_membership_search.xhtml)
  // TODO(nav): outcome "/opd/opd_bill_ac?faces-redirect=true" -> /opd-bill-ac; action method navigateToNewOpdBillWithPaymentScheme(path, path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/membership/corporate_membership_search.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-membership-corporate-membership-search-xhtml');
    this.patientControllerApi.getSearchText().subscribe({
      next: (value) => { this.patientController.searchText = value; if (value != null) { this.form.patchValue({ searchText: value }); } },
      error: (error: unknown) => { console.error('patientController.searchText', error); },
    });
  }

  ngOnDestroy(): void {
    this.conversation.endView();
  }

  protected searchCorporateFamilyMember(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/membership/corporate_membership_search.xhtml)
    const body: string = this.form.getRawValue().searchText;
    this.patientControllerApi.searchCorporateFamilyMember(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('searchCorporateFamilyMember', error);
        this.submitting.set(false);
      },
    });
  }
}
