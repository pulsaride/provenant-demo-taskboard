import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { ConversationContext } from '../api/conversation';
import { BhtSummeryControllerApi } from '../api/bht-summery-controller.api';
import { PatientControllerApi } from '../api/patient-controller.api';

@Component({
  selector: 'app-inward-bill-intrim',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution" (change)="ajax_institution_valueChange()">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of loggableInstitutionsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: label -->
      <!-- TODO(widget): p:autoComplete bound to admissionToOpen not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(widget): output bound to bhtSummeryController.admissionToOpen.patient.person.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to bhtSummeryController.admissionToOpen.bhtNo not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to bhtSummeryController.admissionToOpen.patient.phn not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to bhtSummeryController.admissionToOpen.currentPatientRoom.roomFacilityCharge.name not emitted: endpoint_not_available -->
      <button type="button" (click)="createIntrimBillTable()" [disabled]="submitting()">Continue</button>
      <button type="button" (click)="navigateToSearchPatients()" [disabled]="submitting()">navigateToSearchPatients</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="navigateToOpdPatientProfile()" [disabled]="submitting()">navigateToOpdPatientProfile</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(widget): f:setPropertyActionListener bound to patient not emitted: widget_not_proven -->
      <button type="button" (click)="navigateToInpatientProfile()" [disabled]="submitting()">Inpatient Dashboard</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
      <button type="button" (click)="clear()" [disabled]="submitting()">Clear</button>
      <button type="button" (click)="toPrintItrim()" [disabled]="submitting()">Print Interim Bill</button>
      <button type="button" (click)="toSettle()" [disabled]="submitting()">Create Final Bill</button>
      <label>Gross Total</label>
      <label>:</label>
      <span>{{ displayValues.grossTotal }}</span>
      <label>Service Charge (Margin)</label>
      <label>:</label>
      <span>{{ displayValues.marginTotal }}</span>
      <label>Item Discounts</label>
      <label>:</label>
      <span>{{ displayValues.itemDiscountTotal }}</span>
      <label>Charge Type Discounts</label>
      <label>:</label>
      <span>{{ displayValues.chargeTypeDiscountTotal }}</span>
      <label>Bill Level Discount</label>
      <label>:</label>
      <span>{{ displayValues.billLevelDiscount }}</span>
      <label>Total Discount</label>
      <label>:</label>
      <span>{{ displayValues.discount }}</span>
      <label>VAT</label>
      <label>:</label>
      <span>{{ displayValues.vatTotal }}</span>
      <label>Total Charges</label>
      <label>:</label>
      <span>{{ displayValues.grantTotal }}</span>
      <label>Paid By Patient</label>
      <label>:</label>
      <span>{{ displayValues.paid }}</span>
      <span>{{ displayValues.due }}</span>
      <label>Discharge Time</label>
      <!-- TODO(widget): p:datePicker bound to date not emitted: widget_type_unproven (inputStyleClass, showButtonBar, showTime, timeInput) -->
      <button type="button" (click)="createTables()" [disabled]="submitting()">Recalculate</button>
      <button type="button" (click)="addVat()" [disabled]="submitting()">Add Vat</button>
      <button type="button" (click)="discharge()" [disabled]="submitting()">Discharge</button>
      <button type="button" (click)="dischargeCancel()" [disabled]="submitting()">Discharge Cancel</button>
      <!-- TODO(widget): p:dataTable bound to bhtSummeryController.chargeItemTotals not emitted: table_attributes_unsupported (column:rendered, column:sortBy, scrollRows) -->
      <button type="button" (click)="navigateToPatientRoomDetails()" [disabled]="submitting()">View / Edit Room Details</button>
      <!-- TODO(widget): p:dataTable bound to bhtSummeryController.theatrePatientRooms not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryController.patientItems not emitted: table_attributes_unsupported (column:class) -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryController.departmentBillItems not emitted: table_attributes_unsupported (columnGroup, subTable) -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryController.pharmacyIssues not emitted: table_attributes_unsupported (column:class, column:exportValue) -->
      <!-- TODO(widget): ui:param bound to etuMedicineIssues not emitted: widget_not_proven -->
      <!-- TODO(widget): ui:param bound to pharmacyMedicineIssues not emitted: widget_not_proven -->
      <!-- TODO(widget): ui:param bound to inwardMedicineIssues not emitted: widget_not_proven -->
      <!-- TODO(widget): ui:param bound to theatreMedicineIssues not emitted: widget_not_proven -->
      <!-- TODO(widget): ui:param bound to storeMedicineIssues not emitted: widget_not_proven -->
      <!-- TODO(widget): ui:param bound to inventryMedicineIssues not emitted: widget_not_proven -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryController.additionalChargeBill not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryController.allStaffFees not emitted: table_attributes_unsupported (column:class, column:rendered) -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryController.doctorAndNurseFee not emitted: table_attributes_unsupported (column:class, column:rendered) -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryController.paymentBill not emitted: table_attributes_unsupported (column:class) -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryController.postFinalPaymentBill not emitted: table_attributes_unsupported (column:class) -->
      <div class="ui-messages ui-widget" aria-live="polite" id="pageMessages">
        @for (message of facesMessages.list(); track $index) {
          <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
            <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span></li></ul>
          </div>
        }
      </div>
      <dialog id="dlg_settleBillLoadingDlg">
        <header>Processing - Please Wait</header>
        <div style="padding: 20px;">
          <i class="pi pi-spin pi-spinner" style="font-size: 3rem; color: #4CAF50;"></i>
          <p style="margin-top: 15px; font-size: 1rem;">Settling the bill, please wait...</p>
          <p style="color: #888; font-size: 0.85rem;">Do not refresh or close this page.</p>
        </div>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:style -->
      <dialog id="provenant_confirm" #confirmDialog>
        <header>{{ confirmHeader }}</header>
        <p>{{ confirmMessage }}</p>
        <button type="button" (click)="answerConfirm(confirmDialog, true)">Yes</button>
        <button type="button" (click)="answerConfirm(confirmDialog, false)">No</button>
      </dialog>
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:hideEffect -->
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:showEffect -->
      <button type="button" routerLink="/inward-edit-bill-item-view" [queryParams]="conversation.carried()">inward-edit-bill-item-view</button>
      <button type="button" routerLink="/inward-pharmacy-reprint-bill-return-bht" [queryParams]="conversation.carried()">inward-pharmacy-reprint-bill-return-bht</button>
      <button type="button" routerLink="/inward-reprint-bill" [queryParams]="conversation.carried()">inward-reprint-bill</button>
      <button type="button" routerLink="/inward-reprint-bill-post-final-payment" [queryParams]="conversation.carried()">inward-reprint-bill-post-final-payment</button>
      <button type="button" routerLink="/inward-reprint-bill-professional" [queryParams]="conversation.carried()">inward-reprint-bill-professional</button>
      <button type="button" routerLink="/inward-reprint-bill-service" [queryParams]="conversation.carried()">inward-reprint-bill-service</button>
      <button type="button" routerLink="/pharmacy-reprint-bill-sale-bht" [queryParams]="conversation.carried()">pharmacy-reprint-bill-sale-bht</button>
      <!-- TODO(p:ajax event=itemSelect update=pnlPatientPreview) bound to bhtSummeryController.admissionToOpen: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=col-3 event=action process=commentContainer update=pageForm:pageMessages) bound to billController.save: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class InwardBillIntrimComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly loggableInstitutionsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { grossTotal: number; marginTotal: number; itemDiscountTotal: number; chargeTypeDiscountTotal: number; billLevelDiscount: number; discount: number; vatTotal: number; grantTotal: number; paid: number; due: number } = { grossTotal: 0, marginTotal: 0, itemDiscountTotal: 0, chargeTypeDiscountTotal: 0, billLevelDiscount: 0, discount: 0, vatTotal: 0, grantTotal: 0, paid: 0, due: 0 };
  protected readonly form = this.fb.nonNullable.group({
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected bhtSummeryController: { grossTotal: number | null; marginTotal: number | null; itemDiscountTotal: number | null; chargeTypeDiscountTotal: number | null; billLevelDiscount: number | null; discount: number | null; vatTotal: number | null; grantTotal: number | null; paid: number | null; due: number | null; date: string | null } = { grossTotal: null, marginTotal: null, itemDiscountTotal: null, chargeTypeDiscountTotal: null, billLevelDiscount: null, discount: null, vatTotal: null, grantTotal: null, paid: null, due: null, date: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly facesMessages: FacesMessages,
    protected readonly conversation: ConversationContext,
    private readonly bhtSummeryControllerApi: BhtSummeryControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToPaymentOrDepositReprint(path): argument binding unproven, no call emitted (source: src/main/webapp/inward/inward_bill_intrim.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.bhtSummeryControllerApi.getGrossTotal().subscribe({
      next: (value) => { this.bhtSummeryController.grossTotal = value;  },
      error: (error: unknown) => { console.error('bhtSummeryController.grossTotal', error); },
    });
    this.bhtSummeryControllerApi.getMarginTotal().subscribe({
      next: (value) => { this.bhtSummeryController.marginTotal = value;  },
      error: (error: unknown) => { console.error('bhtSummeryController.marginTotal', error); },
    });
    this.bhtSummeryControllerApi.getItemDiscountTotal().subscribe({
      next: (value) => { this.bhtSummeryController.itemDiscountTotal = value;  },
      error: (error: unknown) => { console.error('bhtSummeryController.itemDiscountTotal', error); },
    });
    this.bhtSummeryControllerApi.getChargeTypeDiscountTotal().subscribe({
      next: (value) => { this.bhtSummeryController.chargeTypeDiscountTotal = value;  },
      error: (error: unknown) => { console.error('bhtSummeryController.chargeTypeDiscountTotal', error); },
    });
    this.bhtSummeryControllerApi.getBillLevelDiscount().subscribe({
      next: (value) => { this.bhtSummeryController.billLevelDiscount = value;  },
      error: (error: unknown) => { console.error('bhtSummeryController.billLevelDiscount', error); },
    });
    this.bhtSummeryControllerApi.getDiscount().subscribe({
      next: (value) => { this.bhtSummeryController.discount = value;  },
      error: (error: unknown) => { console.error('bhtSummeryController.discount', error); },
    });
    this.bhtSummeryControllerApi.getVatTotal().subscribe({
      next: (value) => { this.bhtSummeryController.vatTotal = value;  },
      error: (error: unknown) => { console.error('bhtSummeryController.vatTotal', error); },
    });
    this.bhtSummeryControllerApi.getGrantTotal().subscribe({
      next: (value) => { this.bhtSummeryController.grantTotal = value;  },
      error: (error: unknown) => { console.error('bhtSummeryController.grantTotal', error); },
    });
    this.bhtSummeryControllerApi.getPaid().subscribe({
      next: (value) => { this.bhtSummeryController.paid = value;  },
      error: (error: unknown) => { console.error('bhtSummeryController.paid', error); },
    });
    this.bhtSummeryControllerApi.getDue().subscribe({
      next: (value) => { this.bhtSummeryController.due = value;  },
      error: (error: unknown) => { console.error('bhtSummeryController.due', error); },
    });
    this.bhtSummeryControllerApi.getDate().subscribe({
      next: (value) => { this.bhtSummeryController.date = value; /* TODO(read): scalar_control_not_proven: bhtSummeryController.date */ },
      error: (error: unknown) => { console.error('bhtSummeryController.date', error); },
    });
  }

  protected createIntrimBillTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bhtSummeryController.createIntrimBillTable
    // business logic not yet extracted for createIntrimBillTable — see eir::uir's module docs
    console.warn("createIntrimBillTable: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_bill_intrim.xhtml)
    this.submitting.set(false);
  }

  protected navigateToSearchPatients(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientControllerApi.navigateToSearchPatients().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/opd-patient-search');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToSearchPatients', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToOpdPatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_bill_intrim.xhtml)
    this.patientControllerApi.navigateToOpdPatientProfile().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToOpdPatientProfile', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInpatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_bill_intrim.xhtml)
    this.bhtSummeryControllerApi.navigateToInpatientProfile().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToInpatientProfile', error);
        this.submitting.set(false);
      },
    });
  }

  protected clear(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bhtSummeryController.clear
    // business logic not yet extracted for clear — see eir::uir's module docs
    console.warn("clear: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected toPrintItrim(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bhtSummeryController.toPrintItrim
    // business logic not yet extracted for toPrintItrim — see eir::uir's module docs
    console.warn("toPrintItrim: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_bill_intrim.xhtml)
    this.submitting.set(false);
  }

  protected toSettle(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bhtSummeryController.toSettle
    // business logic not yet extracted for toSettle — see eir::uir's module docs
    console.warn("toSettle: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_bill_intrim.xhtml)
    this.submitting.set(false);
  }

  protected createTables(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bhtSummeryController.createTables
    // business logic not yet extracted for createTables — see eir::uir's module docs
    console.warn("createTables: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addVat(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bhtSummeryController.addVat
    // business logic not yet extracted for addVat — see eir::uir's module docs
    console.warn("addVat: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected discharge(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bhtSummeryController.discharge
    // business logic not yet extracted for discharge — see eir::uir's module docs
    console.warn("discharge: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected dischargeCancel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bhtSummeryController.dischargeCancel
    // business logic not yet extracted for dischargeCancel — see eir::uir's module docs
    console.warn("dischargeCancel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToPatientRoomDetails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bhtSummeryController.navigateToPatientRoomDetails
    // business logic not yet extracted for navigateToPatientRoomDetails — see eir::uir's module docs
    console.warn("navigateToPatientRoomDetails: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_bill_intrim.xhtml)
    this.submitting.set(false);
  }

  protected ajax_institution_valueChange(): void {
    if (this.form.controls['institution'].invalid) {
      this.form.controls['institution'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for bhtSummeryController.onInstitutionChange
  }

  protected show_settleBillLoadingDlg(): void {
    (document.getElementById('dlg_settleBillLoadingDlg') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_settleBillLoadingDlg(): void {
    (document.getElementById('dlg_settleBillLoadingDlg') as HTMLDialogElement | null)?.close();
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
