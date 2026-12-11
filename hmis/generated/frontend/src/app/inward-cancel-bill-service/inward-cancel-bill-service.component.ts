import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { AdmissionControllerApi } from '../api/admission-controller.api';
import { InwardSearchApi } from '../api/inward-search.api';

@Component({
  selector: 'app-inward-cancel-bill-service',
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <input id="expectedBillId" type="hidden" formControlName="expectedBillId" />
      <div class="ui-growl ui-widget" id="growl">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
            </div>
          </div>
        }
      </div>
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
      <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="comment" type="text" formControlName="comment" placeholder="Enter a reason to cancel" />
      <!-- TODO(widget-attributes): attributes bound to comment not reproduced: title -->
      <button type="button" (click)="cancelBillService()" [disabled]="submitting()">cancelBillService</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <label>Patient Name</label>
      <!-- TODO(widget): output bound to inwardSearch.bill.patient.person.nameWithTitle not emitted: endpoint_not_available -->
      <label>BHT No</label>
      <!-- TODO(widget): output bound to inwardSearch.bill.patientEncounter.bhtNo not emitted: endpoint_not_available -->
      <label>Age</label>
      <!-- TODO(widget): output bound to inwardSearch.bill.patient.age not emitted: endpoint_not_available -->
      <label>Sex</label>
      <!-- TODO(widget): output bound to inwardSearch.bill.patient.person.sex not emitted: endpoint_not_available -->
      <label>Phone</label>
      <!-- TODO(widget): output bound to inwardSearch.bill.patient.person.phone not emitted: endpoint_not_available -->
      <label>Bill No</label>
      <!-- TODO(widget): output bound to inwardSearch.bill.deptId not emitted: endpoint_not_available -->
      <label>Total</label>
      <!-- TODO(widget): output bound to inwardSearch.bill.netTotal not emitted: endpoint_not_available -->
      <label>Discount</label>
      <!-- TODO(widget): output bound to inwardSearch.bill.discount not emitted: endpoint_not_available -->
      <label>Net Total</label>
      <!-- TODO(widget): output bound to inwardSearch.bill.netTotal not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to inwardSearch.billItems not emitted: table_attributes_unsupported (stripedRows) -->
      <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
      <!-- TODO(widget): ui:repeat bound to inwardSearch.bill.cancelledBill not emitted: repeat_source_unproven -->
      <!-- TODO(widget): ui:repeat bound to inwardSearch.bill.cancelledBill not emitted: repeat_source_unproven -->
      <!-- TODO(widget): ui:repeat bound to inwardSearch.bill.cancelledBill not emitted: repeat_source_unproven -->
      <!-- TODO(widget): ui:repeat bound to inwardSearch.bill.cancelledBill not emitted: repeat_source_unproven -->
      <dialog id="dlg_cancelServiceBillLoadingDlg">
        <header>Processing - Please Wait</header>
        <div style="padding: 20px;">
          <i class="pi pi-spin pi-spinner" style="font-size: 3rem; color: #4CAF50;"></i>
          <p style="margin-top: 15px; font-size: 1rem;">Cancelling the service bill, please wait...</p>
          <p style="color: #888; font-size: 0.85rem;">Do not refresh or close this page.</p>
        </div>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:style -->
      <button type="button" routerLink="/lab-inward-search-service">lab-inward-search-service</button>
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;cancelServiceBillLoadingDlg&#39;).show();) bound to offset:1112: ajax_owner_not_emitted -->
    </form>
  `,
})
export class InwardCancelBillServiceComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    expectedBillId: [''],
    comment: [''],
  });


  protected inwardSearch: { expectedBillId: string | null; comment: string | null } = { expectedBillId: null, comment: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly admissionControllerApi: AdmissionControllerApi,
    private readonly inwardSearchApi: InwardSearchApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-cancel-bill-service-xhtml');
    this.inwardSearchApi.getExpectedBillId().subscribe({
      next: (value) => { this.inwardSearch.expectedBillId = value; if (value != null) { this.form.patchValue({ expectedBillId: value }); } },
      error: (error: unknown) => { console.error('inwardSearch.expectedBillId', error); },
    });
    this.inwardSearchApi.getComment().subscribe({
      next: (value) => { this.inwardSearch.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } },
      error: (error: unknown) => { console.error('inwardSearch.comment', error); },
    });
  }

  protected navigateToAdmissionProfilePage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_cancel_bill_service.xhtml)
    this.admissionControllerApi.navigateToAdmissionProfilePage().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToAdmissionProfilePage', error);
        this.submitting.set(false);
      },
    });
  }

  protected cancelBillService(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): control_condition_not_proven: accessor_not_proven: inwardSearch.cancelBillService
    // business logic not yet extracted for cancelBillService — see eir::uir's module docs
    console.warn("cancelBillService: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_cancelServiceBillLoadingDlg(): void {
    (document.getElementById('dlg_cancelServiceBillLoadingDlg') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_cancelServiceBillLoadingDlg(): void {
    (document.getElementById('dlg_cancelServiceBillLoadingDlg') as HTMLDialogElement | null)?.close();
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
      default:
        break;
    }
  }
}
