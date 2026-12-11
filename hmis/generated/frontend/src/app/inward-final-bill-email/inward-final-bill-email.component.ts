import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { InwardSearchApi } from '../api/inward-search.api';

@Component({
  selector: 'app-inward-final-bill-email',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="navigateToManageFinalBills()" data-legacy-body>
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
        <button type="submit" [disabled]="submitting()">Back to Final Bill Versions</button>
        <label>Bill Number</label>
      <!-- TODO(widget): output bound to inwardSearch.bill.deptId not emitted: endpoint_not_available -->
        <label>Patient</label>
      <!-- TODO(widget): output bound to inwardSearch.bill.patientEncounter.patient.person.nameWithTitle not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="emailRecipient" type="text" formControlName="emailRecipient" />
        <!-- TODO(widget-attributes): attributes bound to emailRecipient not reproduced: title -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="emailSubject" type="text" formControlName="emailSubject" />
        <!-- TODO(widget-attributes): attributes bound to emailSubject not reproduced: title -->
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="emailBody" formControlName="emailBody" rows="6" title="Email Message Body"></textarea>
        <label class="text-muted">The final bill (PDF) is always attached automatically. Add any additional supporting documents below.</label>
      <!-- TODO(widget): p:dataTable bound to inwardSearch.pendingEmailAttachments not emitted: endpoint_not_available -->
      }
      <!-- TODO(p:commandButton class=ui-button-danger event=action update=tblEmailAttachments) bound to offset:5463: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-help event=action update=:growl emailFormMessages tblEmailAttachments) bound to offset:6109: ajax_owner_not_emitted -->
    </form>
  `,
})
export class InwardFinalBillEmailComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    emailRecipient: [''],
    emailSubject: [''],
    emailBody: [''],
  });


  protected inwardSearch: { emailRecipient: string | null; emailSubject: string | null; emailBody: string | null } = { emailRecipient: null, emailSubject: null, emailBody: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly inwardSearchApi: InwardSearchApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-final-bill-email-xhtml');
    this.inwardSearchApi.getEmailRecipient().subscribe({
      next: (value) => { this.inwardSearch.emailRecipient = value; if (value != null) { this.form.patchValue({ emailRecipient: value }); } },
      error: (error: unknown) => { console.error('inwardSearch.emailRecipient', error); },
    });
    this.inwardSearchApi.getEmailSubject().subscribe({
      next: (value) => { this.inwardSearch.emailSubject = value; if (value != null) { this.form.patchValue({ emailSubject: value }); } },
      error: (error: unknown) => { console.error('inwardSearch.emailSubject', error); },
    });
    this.inwardSearchApi.getEmailBody().subscribe({
      next: (value) => { this.inwardSearch.emailBody = value; if (value != null) { this.form.patchValue({ emailBody: value }); } },
      error: (error: unknown) => { console.error('inwardSearch.emailBody', error); },
    });
  }

  protected navigateToManageFinalBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_final_bill_email.xhtml)
    this.inwardSearchApi.navigateToManageFinalBills().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageFinalBills', error);
        this.submitting.set(false);
      },
    });
  }
}
