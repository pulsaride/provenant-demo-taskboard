import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { DirectPurchaseReturnWorkflowControllerApi } from '../api/direct-purchase-return-workflow-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';
import { UserSettingsControllerApi } from '../api/user-settings-controller.api';

@Component({
  selector: 'app-pharmacy-direct-purchase-return-list-to-finalize',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillDirectPurchaseReturnsToFinalize()" data-legacy-body>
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
      <button type="submit" [disabled]="submitting()">Search Direct Purchase Return Requests</button>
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
      <input id="maxResult" type="text" formControlName="maxResult" class="form-control" placeholder="Max number of results" />
      <!-- TODO(widget-attributes): attributes bound to maxResult not reproduced: autocomplete -->
      <!-- TODO(widget): p:dataTable bound to directPurchaseReturnWorkflowController.directPurchaseReturnsToFinalize not emitted: table_attributes_unsupported (column:rendered, column:sortBy, filteredValue, sortMode) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDirectPurchaseReturnListToFinalizeRequestedAtVisible" type="checkbox" formControlName="pharmacyDirectPurchaseReturnListToFinalizeRequestedAtVisible" />
      <label for="pharmacyDirectPurchaseReturnListToFinalizeRequestedAtVisible">Requested At</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDirectPurchaseReturnListToFinalizeRequestedByVisible" type="checkbox" formControlName="pharmacyDirectPurchaseReturnListToFinalizeRequestedByVisible" />
      <label for="pharmacyDirectPurchaseReturnListToFinalizeRequestedByVisible">Requested By</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDirectPurchaseReturnListToFinalizeSupplierVisible" type="checkbox" formControlName="pharmacyDirectPurchaseReturnListToFinalizeSupplierVisible" />
      <label for="pharmacyDirectPurchaseReturnListToFinalizeSupplierVisible">Supplier</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDirectPurchaseReturnListToFinalizeReturnNoVisible" type="checkbox" formControlName="pharmacyDirectPurchaseReturnListToFinalizeReturnNoVisible" />
      <label for="pharmacyDirectPurchaseReturnListToFinalizeReturnNoVisible">Return No</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDirectPurchaseReturnListToFinalizeOriginalPurchaseVisible" type="checkbox" formControlName="pharmacyDirectPurchaseReturnListToFinalizeOriginalPurchaseVisible" />
      <label for="pharmacyDirectPurchaseReturnListToFinalizeOriginalPurchaseVisible">Original GRN</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDirectPurchaseReturnListToFinalizeDepartmentVisible" type="checkbox" formControlName="pharmacyDirectPurchaseReturnListToFinalizeDepartmentVisible" />
      <label for="pharmacyDirectPurchaseReturnListToFinalizeDepartmentVisible">Department</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDirectPurchaseReturnListToFinalizeReturnValueVisible" type="checkbox" formControlName="pharmacyDirectPurchaseReturnListToFinalizeReturnValueVisible" />
      <label for="pharmacyDirectPurchaseReturnListToFinalizeReturnValueVisible">Return Value</label>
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
export class PharmacyDirectPurchaseReturnListToFinalizeComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    toInstitution: [''],
    creator: [''],
    department: [''],
    refBillNo: [''],
    total: [''],
    maxResult: [0],
    pharmacyDirectPurchaseReturnListToFinalizeRequestedAtVisible: [false],
    pharmacyDirectPurchaseReturnListToFinalizeRequestedByVisible: [false],
    pharmacyDirectPurchaseReturnListToFinalizeSupplierVisible: [false],
    pharmacyDirectPurchaseReturnListToFinalizeReturnNoVisible: [false],
    pharmacyDirectPurchaseReturnListToFinalizeOriginalPurchaseVisible: [false],
    pharmacyDirectPurchaseReturnListToFinalizeDepartmentVisible: [false],
    pharmacyDirectPurchaseReturnListToFinalizeReturnValueVisible: [false],
  });


  protected searchController: { fromDate: string | null; toDate: string | null; maxResult: number | null } = { fromDate: null, toDate: null, maxResult: null };

  protected userSettingsController: { pharmacyDirectPurchaseReturnListToFinalizeRequestedAtVisible: boolean | null; pharmacyDirectPurchaseReturnListToFinalizeRequestedByVisible: boolean | null; pharmacyDirectPurchaseReturnListToFinalizeSupplierVisible: boolean | null; pharmacyDirectPurchaseReturnListToFinalizeReturnNoVisible: boolean | null; pharmacyDirectPurchaseReturnListToFinalizeOriginalPurchaseVisible: boolean | null; pharmacyDirectPurchaseReturnListToFinalizeDepartmentVisible: boolean | null; pharmacyDirectPurchaseReturnListToFinalizeReturnValueVisible: boolean | null } = { pharmacyDirectPurchaseReturnListToFinalizeRequestedAtVisible: null, pharmacyDirectPurchaseReturnListToFinalizeRequestedByVisible: null, pharmacyDirectPurchaseReturnListToFinalizeSupplierVisible: null, pharmacyDirectPurchaseReturnListToFinalizeReturnNoVisible: null, pharmacyDirectPurchaseReturnListToFinalizeOriginalPurchaseVisible: null, pharmacyDirectPurchaseReturnListToFinalizeDepartmentVisible: null, pharmacyDirectPurchaseReturnListToFinalizeReturnValueVisible: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly directPurchaseReturnWorkflowControllerApi: DirectPurchaseReturnWorkflowControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
    private readonly userSettingsControllerApi: UserSettingsControllerApi,
  ) {}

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
    this.userSettingsControllerApi.getPharmacyDirectPurchaseReturnListToFinalizeRequestedAtVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDirectPurchaseReturnListToFinalizeRequestedAtVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDirectPurchaseReturnListToFinalizeRequestedAtVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDirectPurchaseReturnListToFinalizeRequestedAtVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDirectPurchaseReturnListToFinalizeRequestedByVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDirectPurchaseReturnListToFinalizeRequestedByVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDirectPurchaseReturnListToFinalizeRequestedByVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDirectPurchaseReturnListToFinalizeRequestedByVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDirectPurchaseReturnListToFinalizeSupplierVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDirectPurchaseReturnListToFinalizeSupplierVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDirectPurchaseReturnListToFinalizeSupplierVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDirectPurchaseReturnListToFinalizeSupplierVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDirectPurchaseReturnListToFinalizeReturnNoVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDirectPurchaseReturnListToFinalizeReturnNoVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDirectPurchaseReturnListToFinalizeReturnNoVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDirectPurchaseReturnListToFinalizeReturnNoVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDirectPurchaseReturnListToFinalizeOriginalPurchaseVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDirectPurchaseReturnListToFinalizeOriginalPurchaseVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDirectPurchaseReturnListToFinalizeOriginalPurchaseVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDirectPurchaseReturnListToFinalizeOriginalPurchaseVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDirectPurchaseReturnListToFinalizeDepartmentVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDirectPurchaseReturnListToFinalizeDepartmentVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDirectPurchaseReturnListToFinalizeDepartmentVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDirectPurchaseReturnListToFinalizeDepartmentVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDirectPurchaseReturnListToFinalizeReturnValueVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDirectPurchaseReturnListToFinalizeReturnValueVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDirectPurchaseReturnListToFinalizeReturnValueVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDirectPurchaseReturnListToFinalizeReturnValueVisible', error); },
    });
  }

  protected fillDirectPurchaseReturnsToFinalize(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.directPurchaseReturnWorkflowControllerApi.fillDirectPurchaseReturnsToFinalize().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('fillDirectPurchaseReturnsToFinalize', error);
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
