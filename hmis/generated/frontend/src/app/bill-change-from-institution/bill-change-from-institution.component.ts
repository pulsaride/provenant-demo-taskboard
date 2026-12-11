import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { BillSearchApi } from '../api/bill-search.api';
import { DepartmentControllerApi } from '../api/department-controller.api';

@Component({
  selector: 'app-bill-change-from-institution',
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
              <div class="d-flex justify-content-between">
                <label class="mt-2">Change From Institution</label>
                <button type="button" class="ui-button-secondary" (click)="navigateToAdminBill()" [disabled]="submitting()">Back to Bill Admin</button>
              </div>
            </span>
          </div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-12">
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title">Bill Summary</span></div>
                  <div class="ui-panel-content"><!-- TODO(ui_text): layout_attributes_unsupported:layout --><label>Bill Number:</label> <!-- TODO(widget): output bound to billSearch.bill.deptId not emitted: endpoint_not_available --> <label>Bill Type:</label> <!-- TODO(widget): output bound to billSearch.bill.billTypeAtomic not emitted: endpoint_not_available --> <label>Net Total:</label> <!-- TODO(widget): output bound to billSearch.bill.netTotal not emitted: endpoint_not_available --> <label>Created At:</label> <!-- TODO(widget): output bound to billSearch.bill.createdAt not emitted: endpoint_not_available --> <label>Patient:</label><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(widget): output bound to billSearch.bill.patient.person.name not emitted: endpoint_not_available --> <label>Created By:</label> <!-- TODO(widget): output bound to billSearch.bill.creater.webUserPerson.name not emitted: endpoint_not_available --> </div>
                </div>
                <div class="ui-panel mt-3">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title">Current From Institution Details</span></div>
                  <div class="ui-panel-content"><!-- TODO(ui_text): layout_attributes_unsupported:layout --><label>Current From Institution:</label><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(widget): output bound to billSearch.bill.fromInstitution.name not emitted: endpoint_not_available --> <!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><label>Current From Department:</label><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(widget): output bound to billSearch.bill.fromDepartment.name not emitted: endpoint_not_available --> <!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></div>
                </div>
                <div class="ui-panel mt-3">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title">Change From Institution</span></div>
                  <div class="ui-panel-content">
                    <div class="ui-fluid">
                      <div class="p-field mb-3">
                        <label for="newFromInstitution">Select New From Institution:</label>
                        <input id="newFromInstitution" type="text" formControlName="newFromInstitution" />
                        <!-- TODO(widget-attributes): attributes bound to newFromInstitution not reproduced: class, inputStyleClass -->
                      </div>
                      <div class="p-field mb-3">
                        <label for="newFromDepartment">Select New From Department (Optional):</label>
                        <input id="newFromDepartment" type="text" autocomplete="off" [value]="label_newFromDepartment()" (input)="suggest_newFromDepartment($any($event.target).value)" (blur)="blur_newFromDepartment()" />
      <ul role="listbox" [hidden]="suggestions_newFromDepartment().length === 0">@for (suggestion of suggestions_newFromDepartment(); track suggestion['value']) {<li role="option" (mousedown)="pick_newFromDepartment(suggestion)">{{ suggestion['label'] }}</li>}</ul>
                        <!-- TODO(widget-attributes): attributes bound to newFromDepartment not reproduced: class, inputStyleClass -->
                      </div>
                      <div class="p-field mb-3">
                        <label for="changeFromInstitutionReason">Reason for Change:</label>
                        <textarea id="changeFromInstitutionReason" formControlName="changeFromInstitutionReason" class="w-100" placeholder="Please provide a reason for this change..." rows="3"></textarea>
                        <!-- TODO(widget-attributes): attributes bound to changeFromInstitutionReason not reproduced: validation_message:requiredMessage -->
                      </div>
                      <div class="p-field text-center mt-4">
                        <button type="button" class="ui-button-success m-1" (click)="changeFromInstitution()" [disabled]="submitting()">Confirm Change </button>
                        <!-- TODO(ui_text): command_attribute_not_carried:immediate -->
                        <button type="button" class="ui-button-secondary m-1" (click)="navigateToAdminBill()" [disabled]="submitting()">Cancel</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      }
      <!-- TODO(p:ajax event=itemSelect) bound to newFromInstitution: ajax_event_unsupported:itemSelect -->
    </form>
  `,
})
export class BillChangeFromInstitutionComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    newFromInstitution: [''],
    newFromDepartment: [''],
    changeFromInstitutionReason: ['', [Validators.required]],
  });


  protected billSearch: { changeFromInstitutionReason: string | null } = { changeFromInstitutionReason: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly billSearchApi: BillSearchApi,
    private readonly departmentControllerApi: DepartmentControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-opd-view-bill-change-from-institution-xhtml');
    this.billSearchApi.getChangeFromInstitutionReason().subscribe({
      next: (value) => { this.billSearch.changeFromInstitutionReason = value; if (value != null) { this.form.patchValue({ changeFromInstitutionReason: value }); } },
      error: (error: unknown) => { console.error('billSearch.changeFromInstitutionReason', error); },
    });
  }

  protected navigateToAdminBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: billSearch.navigateToAdminBill
    // business logic not yet extracted for navigateToAdminBill — see eir::uir's module docs
    console.warn("navigateToAdminBill: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/opd/view/bill_change_from_institution.xhtml)
    this.submitting.set(false);
  }

  protected changeFromInstitution(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: billSearch.changeFromInstitution
    // business logic not yet extracted for changeFromInstitution — see eir::uir's module docs
    console.warn("changeFromInstitution: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/opd/view/bill_change_from_institution.xhtml)
    this.submitting.set(false);
  }

  protected readonly suggestions_newFromDepartment = signal<readonly Record<string, string>[]>([]);
  protected readonly label_newFromDepartment = signal<string>('');

  protected suggest_newFromDepartment(text: string): void {
    this.label_newFromDepartment.set(text);
    this.form.get('newFromDepartment')?.setValue('');
    if (text.length < 1) {
      this.suggestions_newFromDepartment.set([]);
      return;
    }
    this.departmentControllerApi.getCompleteDept({ query: text }).subscribe({
      next: (list) => this.suggestions_newFromDepartment.set(list ?? []),
      error: (error: unknown) => console.error('completeDept', error),
    });
  }

  protected pick_newFromDepartment(suggestion: Record<string, string>): void {
    this.label_newFromDepartment.set(suggestion['label']);
    this.form.get('newFromDepartment')?.setValue(suggestion['value']);
    this.suggestions_newFromDepartment.set([]);
  }

  protected blur_newFromDepartment(): void {
    this.suggestions_newFromDepartment.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('newFromDepartment')?.value === '') {
      this.label_newFromDepartment.set('');
    }
  }
}
