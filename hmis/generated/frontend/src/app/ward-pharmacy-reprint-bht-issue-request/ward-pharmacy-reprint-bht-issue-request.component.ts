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
import { PharmacyBillSearchApi } from '../api/pharmacy-bill-search.api';

@Component({
  selector: 'app-ward-pharmacy-reprint-bht-issue-request',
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <button type="button" class="ui-button-info ui-button-outlined" (click)="navigateBackFromInwardPharmacyRequestReprint()" [disabled]="submitting()">Back</button>
      <button type="button" class="ui-button-secondary" (click)="markInwardPharmacyRequestComplete()" [disabled]="submitting()">Mark as Complete </button>
      <button type="button" class="ui-button-warning" (click)="editInwardPharmacyRequestBill()" [disabled]="submitting()">Edit Request </button>
      <dialog id="dlg_confirmationDialog">
        <header>Confirmation</header>
        <p>Are you sure you want to cancel the request?</p>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="comment" type="text" formControlName="comment" class="w-100" placeholder="Cancellation comment (required)" />
        <button type="button" (click)="cancelInwardPharmacyRequestBill()" [disabled]="submitting()">Yes</button>
        <button type="button" (click)="hide_confirmationDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:minHeight -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <span>{{ displayValues.insId }}</span>
      <span>{{ displayValues.bhtNo }}</span>
      <span>{{ displayValues.nameWithTitle }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <span>{{ displayValues.comments }}</span>
      <!-- TODO(widget): p:dataTable bound to pharmacyBillSearch.bill.billItems not emitted: endpoint_not_available -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;confirmationDialog&#39;).show(); process=&#64;this update=txtCancelComment) bound to offset:3120: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;confirmationDialog&#39;).hide();) bound to offset:6518: ajax_owner_not_emitted -->
    </form>
  `,
})
export class WardPharmacyReprintBhtIssueRequestComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { insId: string; bhtNo: string; nameWithTitle: string; createdAt: string; comments: string } = { insId: '', bhtNo: '', nameWithTitle: '', createdAt: '', comments: '' };
  protected readonly form = this.fb.nonNullable.group({
    comment: [''],
  });


  protected pharmacyBillSearch: { comment: string | null } = { comment: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly pharmacyBillSearchApi: PharmacyBillSearchApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-ward-ward-pharmacy-reprint-bht-issue-request-xhtml');
    this.pharmacyBillSearchApi.getComment().subscribe({
      next: (value) => { this.pharmacyBillSearch.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } },
      error: (error: unknown) => { console.error('pharmacyBillSearch.comment', error); },
    });
  }

  protected navigateBackFromInwardPharmacyRequestReprint(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/ward/ward_pharmacy_reprint_bht_issue_request.xhtml)
    const body: string = this.form.getRawValue().comment;
    this.pharmacyBillSearchApi.navigateBackFromInwardPharmacyRequestReprint(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateBackFromInwardPharmacyRequestReprint', error);
        this.submitting.set(false);
      },
    });
  }

  protected markInwardPharmacyRequestComplete(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/ward/ward_pharmacy_reprint_bht_issue_request.xhtml)
    const body: string = this.form.getRawValue().comment;
    this.pharmacyBillSearchApi.markInwardPharmacyRequestComplete(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('markInwardPharmacyRequestComplete', error);
        this.submitting.set(false);
      },
    });
  }

  protected editInwardPharmacyRequestBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/ward/ward_pharmacy_reprint_bht_issue_request.xhtml)
    const body: string = this.form.getRawValue().comment;
    this.pharmacyBillSearchApi.editInwardPharmacyRequestBill(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('editInwardPharmacyRequestBill', error);
        this.submitting.set(false);
      },
    });
  }

  protected cancelInwardPharmacyRequestBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/ward/ward_pharmacy_reprint_bht_issue_request.xhtml)
    const body: string = this.form.getRawValue().comment;
    this.pharmacyBillSearchApi.cancelInwardPharmacyRequestBill(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('cancelInwardPharmacyRequestBill', error);
        this.submitting.set(false);
      },
    });
  }

  protected show_confirmationDialog(): void {
    (document.getElementById('dlg_confirmationDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_confirmationDialog(): void {
    (document.getElementById('dlg_confirmationDialog') as HTMLDialogElement | null)?.close();
  }
}
