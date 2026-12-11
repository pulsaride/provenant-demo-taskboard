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
import { AdmissionControllerApi } from '../api/admission-controller.api';
import { InwardSearchApi } from '../api/inward-search.api';
import { InwardSearchCancelProfessionalRequest, InwardSearchNavigateToProfessionalFeeListRequest } from '../api/models';

@Component({
  selector: 'app-inward-cancel-bill-professional',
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
      <input id="expectedBillId" type="hidden" formControlName="expectedBillId" />
      <dialog id="provenant_confirm" #confirmDialog>
        <header>{{ confirmHeader }}</header>
        <p>{{ confirmMessage }}</p>
        <button type="button" (click)="answerConfirm(confirmDialog, true)">Yes</button>
        <button type="button" (click)="answerConfirm(confirmDialog, false)">No</button>
      </dialog>
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:hideEffect -->
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:responsive -->
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:showEffect -->
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:width -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="comment" type="text" formControlName="comment" class="w-100" placeholder="Enter a Reason to Cancel" />
      <button type="button" (click)="ask(confirmDialog, 'Confirm Professional Fee Cancellation', 'Cancel this professional fee bill? This action cannot be undone.', 'cancelProfessional')" [disabled]="submitting()">cancelProfessional</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
      <label>Patient ​Name</label>
      <label>:</label>
      <span>{{ displayValues.nameWithTitle }}</span>
      <label>BHT No</label>
      <label>:</label>
      <span>{{ displayValues.bhtNo }}</span>
      <label>Age</label>
      <label>:</label>
      <span>{{ displayValues.age }}</span>
      <label>Sex</label>
      <label>:</label>
      <span>{{ displayValues.sex }}</span>
      <label>Phone</label>
      <label>:</label>
      <span>{{ displayValues.phone }}</span>
      <label>Bill No</label>
      <label>:</label>
      <span>{{ displayValues.deptId }}</span>
      <label>Total</label>
      <label>:</label>
      <span>{{ displayValues.total }}</span>
      <label>Discount</label>
      <label>:</label>
      <span>{{ displayValues.discount }}</span>
      <label>Net Total</label>
      <label>:</label>
      <span>{{ displayValues.netTotal }}</span>
      <!-- TODO(widget): p:dataTable bound to inwardSearch.billFees not emitted: endpoint_not_available -->
      <button type="button" (click)="navigateToProfessionalFeeList()" [disabled]="submitting()">Back to List</button>
      <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
      <dialog id="dlg_cancelProfessionalBillLoadingDlg">
        <header>Processing - Please Wait</header>
        <div style="padding: 20px;">
          <i class="pi pi-spin pi-spinner" style="font-size: 3rem; color: #4CAF50;"></i>
          <p style="margin-top: 15px; font-size: 1rem;">Cancelling the professional fee bill, please wait...</p>
          <p style="color: #888; font-size: 0.85rem;">Do not refresh or close this page.</p>
        </div>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:style -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;cancelProfessionalBillLoadingDlg&#39;).show();) bound to offset:961: ajax_owner_not_emitted -->
    </form>
  `,
})
export class InwardCancelBillProfessionalComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { nameWithTitle: string; bhtNo: string; age: string; sex: unknown; phone: string; deptId: string; total: number; discount: number; netTotal: number } = { nameWithTitle: '', bhtNo: '', age: '', sex: null, phone: '', deptId: '', total: 0, discount: 0, netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    expectedBillId: [''],
    comment: [''],
  });


  protected inwardSearch: { expectedBillId: string | null; comment: string | null } = { expectedBillId: null, comment: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly admissionControllerApi: AdmissionControllerApi,
    private readonly inwardSearchApi: InwardSearchApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_cancel_bill_professional.xhtml@11254)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-cancel-bill-professional-xhtml');
    this.inwardSearchApi.getExpectedBillId().subscribe({
      next: (value) => { this.inwardSearch.expectedBillId = value; if (value != null) { this.form.patchValue({ expectedBillId: value }); } },
      error: (error: unknown) => { console.error('inwardSearch.expectedBillId', error); },
    });
    this.inwardSearchApi.getComment().subscribe({
      next: (value) => { this.inwardSearch.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } },
      error: (error: unknown) => { console.error('inwardSearch.comment', error); },
    });
  }

  protected cancelProfessional(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { comment: this.form.getRawValue().comment, expectedBillId: this.form.getRawValue().expectedBillId } as unknown as InwardSearchCancelProfessionalRequest;
    this.inwardSearchApi.cancelProfessional(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('cancelProfessional', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAdmissionProfilePage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_cancel_bill_professional.xhtml)
    this.admissionControllerApi.navigateToAdmissionProfilePage().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAdmissionProfilePage', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToProfessionalFeeList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { comment: this.form.getRawValue().comment, expectedBillId: this.form.getRawValue().expectedBillId } as unknown as InwardSearchNavigateToProfessionalFeeListRequest;
    this.inwardSearchApi.navigateToProfessionalFeeList(body).subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-search-professional-estimate');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToProfessionalFeeList', error);
        this.submitting.set(false);
      },
    });
  }

  protected show_cancelProfessionalBillLoadingDlg(): void {
    (document.getElementById('dlg_cancelProfessionalBillLoadingDlg') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_cancelProfessionalBillLoadingDlg(): void {
    (document.getElementById('dlg_cancelProfessionalBillLoadingDlg') as HTMLDialogElement | null)?.close();
  }

  protected confirmHeader = '';
  protected confirmMessage = '';
  private confirmed = '';

  /** Opens the confirmation of a command; Yes runs the command, No closes. */
  protected ask(dialog: HTMLDialogElement, header: string, message: string, command: string): void {
    this.confirmHeader = header;
    this.confirmMessage = message;
    this.confirmed = command;
    dialog.showModal();
  }

  protected answerConfirm(dialog: HTMLDialogElement, yes: boolean): void {
    dialog.close();
    const command = this.confirmed;
    this.confirmed = '';
    if (!yes) {
      return;
    }
    switch (command) {
      case 'cancelProfessional':
        this.cancelProfessional();
        break;
      default:
        break;
    }
  }
}
