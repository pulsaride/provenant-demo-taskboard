import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { DirectPurchaseReturnWorkflowControllerApi } from '../api/direct-purchase-return-workflow-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';
import { UserSettingsControllerApi } from '../api/user-settings-controller.api';

@Component({
  selector: 'app-pharmacy-direct-purchase-return-list-to-approve',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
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
      <div class="ui-messages ui-widget" aria-live="polite" id="messages">
        @for (message of facesMessages.list(); track $index) {
          <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
            <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-messages-' + message.severity.toLowerCase() + '-detail'">{{ message.detail }}</span>}</li></ul>
          </div>
        }
      </div>
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (placeholder, showSeconds, showTime) -->
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (placeholder, showSeconds, showTime) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toInstitution" type="text" formControlName="toInstitution" class="form-control" placeholder="Enter supplier name" />
      <!-- TODO(widget-attributes): attributes bound to toInstitution not reproduced: autocomplete -->
      <button type="button" (click)="fillDirectPurchaseReturnsToApprove()" [disabled]="submitting()">Search To Approve Requests</button>
      <button type="button" (click)="fillApprovedDirectPurchaseReturns()" [disabled]="submitting()">Search Approved Requests</button>
      <button type="button" (click)="fillAllFinalizedDirectPurchaseReturns()" [disabled]="submitting()">Search All Requests</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="creator" type="text" formControlName="creator" class="form-control" placeholder="Enter user name" />
      <!-- TODO(widget-attributes): attributes bound to creator not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="department" type="text" formControlName="department" class="form-control" placeholder="Enter department" />
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="refBillNo" type="text" formControlName="refBillNo" class="form-control" placeholder="Enter return number" />
      <!-- TODO(widget-attributes): attributes bound to refBillNo not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="total" type="text" formControlName="total" class="form-control" placeholder="Enter amount" />
      <!-- TODO(widget-attributes): attributes bound to total not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="netTotal" type="text" formControlName="netTotal" class="form-control" placeholder="Enter approved amount" />
      <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="maxResult" type="text" formControlName="maxResult" class="form-control" placeholder="Max number of results" />
      <!-- TODO(widget-attributes): attributes bound to maxResult not reproduced: autocomplete -->
      <!-- TODO(widget): p:dataTable bound to directPurchaseReturnWorkflowController.directPurchaseReturnsToApprove not emitted: table_attributes_unsupported (column:headerStyle, column:rendered, column:sortBy, filteredValue, sortMode) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDirectPurchaseReturnListToApproveRequestedAtVisible" type="checkbox" formControlName="pharmacyDirectPurchaseReturnListToApproveRequestedAtVisible" />
      <label for="pharmacyDirectPurchaseReturnListToApproveRequestedAtVisible">Requested At</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDirectPurchaseReturnListToApproveRequestedByVisible" type="checkbox" formControlName="pharmacyDirectPurchaseReturnListToApproveRequestedByVisible" />
      <label for="pharmacyDirectPurchaseReturnListToApproveRequestedByVisible">Requested By</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDirectPurchaseReturnListToApproveSupplierVisible" type="checkbox" formControlName="pharmacyDirectPurchaseReturnListToApproveSupplierVisible" />
      <label for="pharmacyDirectPurchaseReturnListToApproveSupplierVisible">Supplier</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDirectPurchaseReturnListToApproveReturnNoVisible" type="checkbox" formControlName="pharmacyDirectPurchaseReturnListToApproveReturnNoVisible" />
      <label for="pharmacyDirectPurchaseReturnListToApproveReturnNoVisible">Return No</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDirectPurchaseReturnListToApproveOriginalPurchaseVisible" type="checkbox" formControlName="pharmacyDirectPurchaseReturnListToApproveOriginalPurchaseVisible" />
      <label for="pharmacyDirectPurchaseReturnListToApproveOriginalPurchaseVisible">Original Purchase</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDirectPurchaseReturnListToApproveRequestedDepartmentVisible" type="checkbox" formControlName="pharmacyDirectPurchaseReturnListToApproveRequestedDepartmentVisible" />
      <label for="pharmacyDirectPurchaseReturnListToApproveRequestedDepartmentVisible">Requested Department</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDirectPurchaseReturnListToApproveRequestedValueVisible" type="checkbox" formControlName="pharmacyDirectPurchaseReturnListToApproveRequestedValueVisible" />
      <label for="pharmacyDirectPurchaseReturnListToApproveRequestedValueVisible">Requested Value</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDirectPurchaseReturnListToApproveApprovedPersonVisible" type="checkbox" formControlName="pharmacyDirectPurchaseReturnListToApproveApprovedPersonVisible" />
      <label for="pharmacyDirectPurchaseReturnListToApproveApprovedPersonVisible">Approved Person</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDirectPurchaseReturnListToApproveApprovedValueVisible" type="checkbox" formControlName="pharmacyDirectPurchaseReturnListToApproveApprovedValueVisible" />
      <label for="pharmacyDirectPurchaseReturnListToApproveApprovedValueVisible">Approved Value</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDirectPurchaseReturnListToApproveStatusVisible" type="checkbox" formControlName="pharmacyDirectPurchaseReturnListToApproveStatusVisible" />
      <label for="pharmacyDirectPurchaseReturnListToApproveStatusVisible">Status</label>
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
    </form>
  `,
})
export class PharmacyDirectPurchaseReturnListToApproveComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    toInstitution: [''],
    creator: [''],
    department: [''],
    refBillNo: [''],
    total: [''],
    netTotal: [''],
    maxResult: [0],
    pharmacyDirectPurchaseReturnListToApproveRequestedAtVisible: [false],
    pharmacyDirectPurchaseReturnListToApproveRequestedByVisible: [false],
    pharmacyDirectPurchaseReturnListToApproveSupplierVisible: [false],
    pharmacyDirectPurchaseReturnListToApproveReturnNoVisible: [false],
    pharmacyDirectPurchaseReturnListToApproveOriginalPurchaseVisible: [false],
    pharmacyDirectPurchaseReturnListToApproveRequestedDepartmentVisible: [false],
    pharmacyDirectPurchaseReturnListToApproveRequestedValueVisible: [false],
    pharmacyDirectPurchaseReturnListToApproveApprovedPersonVisible: [false],
    pharmacyDirectPurchaseReturnListToApproveApprovedValueVisible: [false],
    pharmacyDirectPurchaseReturnListToApproveStatusVisible: [false],
  });


  protected searchController: { fromDate: string | null; toDate: string | null; maxResult: number | null } = { fromDate: null, toDate: null, maxResult: null };

  protected userSettingsController: { pharmacyDirectPurchaseReturnListToApproveRequestedAtVisible: boolean | null; pharmacyDirectPurchaseReturnListToApproveRequestedByVisible: boolean | null; pharmacyDirectPurchaseReturnListToApproveSupplierVisible: boolean | null; pharmacyDirectPurchaseReturnListToApproveReturnNoVisible: boolean | null; pharmacyDirectPurchaseReturnListToApproveOriginalPurchaseVisible: boolean | null; pharmacyDirectPurchaseReturnListToApproveRequestedDepartmentVisible: boolean | null; pharmacyDirectPurchaseReturnListToApproveRequestedValueVisible: boolean | null; pharmacyDirectPurchaseReturnListToApproveApprovedPersonVisible: boolean | null; pharmacyDirectPurchaseReturnListToApproveApprovedValueVisible: boolean | null; pharmacyDirectPurchaseReturnListToApproveStatusVisible: boolean | null } = { pharmacyDirectPurchaseReturnListToApproveRequestedAtVisible: null, pharmacyDirectPurchaseReturnListToApproveRequestedByVisible: null, pharmacyDirectPurchaseReturnListToApproveSupplierVisible: null, pharmacyDirectPurchaseReturnListToApproveReturnNoVisible: null, pharmacyDirectPurchaseReturnListToApproveOriginalPurchaseVisible: null, pharmacyDirectPurchaseReturnListToApproveRequestedDepartmentVisible: null, pharmacyDirectPurchaseReturnListToApproveRequestedValueVisible: null, pharmacyDirectPurchaseReturnListToApproveApprovedPersonVisible: null, pharmacyDirectPurchaseReturnListToApproveApprovedValueVisible: null, pharmacyDirectPurchaseReturnListToApproveStatusVisible: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly directPurchaseReturnWorkflowControllerApi: DirectPurchaseReturnWorkflowControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
    private readonly userSettingsControllerApi: UserSettingsControllerApi,
  ) {}
  // TODO(nav): outcome "pharmacy_reprint_direct_purchase_return_request" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/pharmacy_direct_purchase_return_list_to_approve.xhtml@11084)
  // TODO(nav): outcome "pharmacy_reprint_direct_purchase_return_request" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/pharmacy_direct_purchase_return_list_to_approve.xhtml@12584)
  // TODO(nav): outcome "pharmacy_reprint_direct_purchase_return_request" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/pharmacy_direct_purchase_return_list_to_approve.xhtml@13844)
  // TODO(nav): outcome "pharmacy_reprint_direct_purchase_return_request" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/pharmacy_direct_purchase_return_list_to_approve.xhtml@15176)
  // TODO(nav): outcome "pharmacy_reprint_direct_purchase_return_request" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/pharmacy_direct_purchase_return_list_to_approve.xhtml@16650)
  // TODO(nav): outcome "/pharmacy/pharmacy_reprint_direct_purchase_return?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/pharmacy_direct_purchase_return_list_to_approve.xhtml@20301)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; /* TODO(read): scalar_control_not_proven: searchController.fromDate */ },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; /* TODO(read): scalar_control_not_proven: searchController.toDate */ },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
    this.searchControllerApi.getMaxResult().subscribe({
      next: (value) => { this.searchController.maxResult = value; /* TODO(read): scalar_control_not_proven: searchController.maxResult */ },
      error: (error: unknown) => { console.error('searchController.maxResult', error); },
    });
    this.userSettingsControllerApi.getPharmacyDirectPurchaseReturnListToApproveRequestedAtVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDirectPurchaseReturnListToApproveRequestedAtVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDirectPurchaseReturnListToApproveRequestedAtVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDirectPurchaseReturnListToApproveRequestedAtVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDirectPurchaseReturnListToApproveRequestedByVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDirectPurchaseReturnListToApproveRequestedByVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDirectPurchaseReturnListToApproveRequestedByVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDirectPurchaseReturnListToApproveRequestedByVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDirectPurchaseReturnListToApproveSupplierVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDirectPurchaseReturnListToApproveSupplierVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDirectPurchaseReturnListToApproveSupplierVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDirectPurchaseReturnListToApproveSupplierVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDirectPurchaseReturnListToApproveReturnNoVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDirectPurchaseReturnListToApproveReturnNoVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDirectPurchaseReturnListToApproveReturnNoVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDirectPurchaseReturnListToApproveReturnNoVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDirectPurchaseReturnListToApproveOriginalPurchaseVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDirectPurchaseReturnListToApproveOriginalPurchaseVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDirectPurchaseReturnListToApproveOriginalPurchaseVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDirectPurchaseReturnListToApproveOriginalPurchaseVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDirectPurchaseReturnListToApproveRequestedDepartmentVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDirectPurchaseReturnListToApproveRequestedDepartmentVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDirectPurchaseReturnListToApproveRequestedDepartmentVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDirectPurchaseReturnListToApproveRequestedDepartmentVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDirectPurchaseReturnListToApproveRequestedValueVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDirectPurchaseReturnListToApproveRequestedValueVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDirectPurchaseReturnListToApproveRequestedValueVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDirectPurchaseReturnListToApproveRequestedValueVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDirectPurchaseReturnListToApproveApprovedPersonVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDirectPurchaseReturnListToApproveApprovedPersonVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDirectPurchaseReturnListToApproveApprovedPersonVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDirectPurchaseReturnListToApproveApprovedPersonVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDirectPurchaseReturnListToApproveApprovedValueVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDirectPurchaseReturnListToApproveApprovedValueVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDirectPurchaseReturnListToApproveApprovedValueVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDirectPurchaseReturnListToApproveApprovedValueVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDirectPurchaseReturnListToApproveStatusVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDirectPurchaseReturnListToApproveStatusVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDirectPurchaseReturnListToApproveStatusVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDirectPurchaseReturnListToApproveStatusVisible', error); },
    });
  }

  protected fillDirectPurchaseReturnsToApprove(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.directPurchaseReturnWorkflowControllerApi.fillDirectPurchaseReturnsToApprove().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('fillDirectPurchaseReturnsToApprove', error);
        this.submitting.set(false);
      },
    });
  }

  protected fillApprovedDirectPurchaseReturns(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.directPurchaseReturnWorkflowControllerApi.fillApprovedDirectPurchaseReturns().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('fillApprovedDirectPurchaseReturns', error);
        this.submitting.set(false);
      },
    });
  }

  protected fillAllFinalizedDirectPurchaseReturns(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.directPurchaseReturnWorkflowControllerApi.fillAllFinalizedDirectPurchaseReturns().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('fillAllFinalizedDirectPurchaseReturns', error);
        this.submitting.set(false);
      },
    });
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
