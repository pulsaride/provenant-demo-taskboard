import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { GrnReturnWorkflowControllerApi } from '../api/grn-return-workflow-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';
import { UserSettingsControllerApi } from '../api/user-settings-controller.api';

@Component({
  selector: 'app-pharmacy-grn-return-list-to-approve',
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
      <button type="button" (click)="fillAllGrnReturns()" [disabled]="submitting()">Search All Requests</button>
      <button type="button" (click)="fillApprovedGrnReturns()" [disabled]="submitting()">Search Approved Requests</button>
      <button type="button" (click)="fillGrnReturnsToApprove()" [disabled]="submitting()">Search To Approve Requests</button>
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
      <!-- TODO(widget): p:dataTable bound to grnReturnWorkflowController.grnReturnsToApprove not emitted: table_attributes_unsupported (column:headerStyle, column:sortBy, filteredValue, sortMode) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyGrnReturnListToApproveRequestedAtVisible" type="checkbox" formControlName="pharmacyGrnReturnListToApproveRequestedAtVisible" />
      <label for="pharmacyGrnReturnListToApproveRequestedAtVisible">Requested At</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyGrnReturnListToApproveRequestedByVisible" type="checkbox" formControlName="pharmacyGrnReturnListToApproveRequestedByVisible" />
      <label for="pharmacyGrnReturnListToApproveRequestedByVisible">Requested By</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyGrnReturnListToApproveSupplierVisible" type="checkbox" formControlName="pharmacyGrnReturnListToApproveSupplierVisible" />
      <label for="pharmacyGrnReturnListToApproveSupplierVisible">Supplier</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyGrnReturnListToApproveReturnNoVisible" type="checkbox" formControlName="pharmacyGrnReturnListToApproveReturnNoVisible" />
      <label for="pharmacyGrnReturnListToApproveReturnNoVisible">Return No</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyGrnReturnListToApproveOriginalGrnVisible" type="checkbox" formControlName="pharmacyGrnReturnListToApproveOriginalGrnVisible" />
      <label for="pharmacyGrnReturnListToApproveOriginalGrnVisible">Original GRN</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyGrnReturnListToApproveRequestedDepartmentVisible" type="checkbox" formControlName="pharmacyGrnReturnListToApproveRequestedDepartmentVisible" />
      <label for="pharmacyGrnReturnListToApproveRequestedDepartmentVisible">Requested Department</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyGrnReturnListToApproveRequestedValueVisible" type="checkbox" formControlName="pharmacyGrnReturnListToApproveRequestedValueVisible" />
      <label for="pharmacyGrnReturnListToApproveRequestedValueVisible">Requested Value</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyGrnReturnListToApproveApprovedPersonVisible" type="checkbox" formControlName="pharmacyGrnReturnListToApproveApprovedPersonVisible" />
      <label for="pharmacyGrnReturnListToApproveApprovedPersonVisible">Approved Person</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyGrnReturnListToApproveApprovedValueVisible" type="checkbox" formControlName="pharmacyGrnReturnListToApproveApprovedValueVisible" />
      <label for="pharmacyGrnReturnListToApproveApprovedValueVisible">Approved Value</label>
    </form>
  `,
})
export class PharmacyGrnReturnListToApproveComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    toInstitution: [''],
    creator: [''],
    department: [''],
    refBillNo: [''],
    total: [''],
    netTotal: [''],
    maxResult: [0],
    pharmacyGrnReturnListToApproveRequestedAtVisible: [false],
    pharmacyGrnReturnListToApproveRequestedByVisible: [false],
    pharmacyGrnReturnListToApproveSupplierVisible: [false],
    pharmacyGrnReturnListToApproveReturnNoVisible: [false],
    pharmacyGrnReturnListToApproveOriginalGrnVisible: [false],
    pharmacyGrnReturnListToApproveRequestedDepartmentVisible: [false],
    pharmacyGrnReturnListToApproveRequestedValueVisible: [false],
    pharmacyGrnReturnListToApproveApprovedPersonVisible: [false],
    pharmacyGrnReturnListToApproveApprovedValueVisible: [false],
  });


  protected searchController: { fromDate: string | null; toDate: string | null; maxResult: number | null } = { fromDate: null, toDate: null, maxResult: null };

  protected userSettingsController: { pharmacyGrnReturnListToApproveRequestedAtVisible: boolean | null; pharmacyGrnReturnListToApproveRequestedByVisible: boolean | null; pharmacyGrnReturnListToApproveSupplierVisible: boolean | null; pharmacyGrnReturnListToApproveReturnNoVisible: boolean | null; pharmacyGrnReturnListToApproveOriginalGrnVisible: boolean | null; pharmacyGrnReturnListToApproveRequestedDepartmentVisible: boolean | null; pharmacyGrnReturnListToApproveRequestedValueVisible: boolean | null; pharmacyGrnReturnListToApproveApprovedPersonVisible: boolean | null; pharmacyGrnReturnListToApproveApprovedValueVisible: boolean | null } = { pharmacyGrnReturnListToApproveRequestedAtVisible: null, pharmacyGrnReturnListToApproveRequestedByVisible: null, pharmacyGrnReturnListToApproveSupplierVisible: null, pharmacyGrnReturnListToApproveReturnNoVisible: null, pharmacyGrnReturnListToApproveOriginalGrnVisible: null, pharmacyGrnReturnListToApproveRequestedDepartmentVisible: null, pharmacyGrnReturnListToApproveRequestedValueVisible: null, pharmacyGrnReturnListToApproveApprovedPersonVisible: null, pharmacyGrnReturnListToApproveApprovedValueVisible: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly grnReturnWorkflowControllerApi: GrnReturnWorkflowControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
    private readonly userSettingsControllerApi: UserSettingsControllerApi,
  ) {}
  // TODO(nav): outcome "pharmacy_reprint_grn_return_request" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/pharmacy_grn_return_list_to_approve.xhtml@11959)
  // TODO(nav): outcome "pharmacy_reprint_grn_return_request" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/pharmacy_grn_return_list_to_approve.xhtml@13384)
  // TODO(nav): outcome "pharmacy_reprint_grn_return_request" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/pharmacy_grn_return_list_to_approve.xhtml@14569)
  // TODO(nav): outcome "pharmacy_reprint_grn_return_request" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/pharmacy_grn_return_list_to_approve.xhtml@15684)
  // TODO(nav): outcome "pharmacy_reprint_grn_return_request" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/pharmacy_grn_return_list_to_approve.xhtml@17020)
  // TODO(nav): outcome "/pharmacy/pharmacy_reprint_grn_return?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/pharmacy_grn_return_list_to_approve.xhtml@20477)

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
    this.userSettingsControllerApi.getPharmacyGrnReturnListToApproveRequestedAtVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyGrnReturnListToApproveRequestedAtVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyGrnReturnListToApproveRequestedAtVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyGrnReturnListToApproveRequestedAtVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyGrnReturnListToApproveRequestedByVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyGrnReturnListToApproveRequestedByVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyGrnReturnListToApproveRequestedByVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyGrnReturnListToApproveRequestedByVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyGrnReturnListToApproveSupplierVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyGrnReturnListToApproveSupplierVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyGrnReturnListToApproveSupplierVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyGrnReturnListToApproveSupplierVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyGrnReturnListToApproveReturnNoVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyGrnReturnListToApproveReturnNoVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyGrnReturnListToApproveReturnNoVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyGrnReturnListToApproveReturnNoVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyGrnReturnListToApproveOriginalGrnVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyGrnReturnListToApproveOriginalGrnVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyGrnReturnListToApproveOriginalGrnVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyGrnReturnListToApproveOriginalGrnVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyGrnReturnListToApproveRequestedDepartmentVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyGrnReturnListToApproveRequestedDepartmentVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyGrnReturnListToApproveRequestedDepartmentVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyGrnReturnListToApproveRequestedDepartmentVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyGrnReturnListToApproveRequestedValueVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyGrnReturnListToApproveRequestedValueVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyGrnReturnListToApproveRequestedValueVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyGrnReturnListToApproveRequestedValueVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyGrnReturnListToApproveApprovedPersonVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyGrnReturnListToApproveApprovedPersonVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyGrnReturnListToApproveApprovedPersonVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyGrnReturnListToApproveApprovedPersonVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyGrnReturnListToApproveApprovedValueVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyGrnReturnListToApproveApprovedValueVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyGrnReturnListToApproveApprovedValueVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyGrnReturnListToApproveApprovedValueVisible', error); },
    });
  }

  protected fillAllGrnReturns(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.grnReturnWorkflowControllerApi.fillAllGrnReturns().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('fillAllGrnReturns', error);
        this.submitting.set(false);
      },
    });
  }

  protected fillApprovedGrnReturns(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.grnReturnWorkflowControllerApi.fillApprovedGrnReturns().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('fillApprovedGrnReturns', error);
        this.submitting.set(false);
      },
    });
  }

  protected fillGrnReturnsToApprove(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.grnReturnWorkflowControllerApi.fillGrnReturnsToApprove().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('fillGrnReturnsToApprove', error);
        this.submitting.set(false);
      },
    });
  }
}
