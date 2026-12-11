import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { GrnReturnWorkflowControllerApi } from '../api/grn-return-workflow-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';
import { UserSettingsControllerApi } from '../api/user-settings-controller.api';

@Component({
  selector: 'app-pharmacy-grn-return-list-to-finalize',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillGrnReturnsToFinalize()" data-legacy-body>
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
      <button type="submit" [disabled]="submitting()">Search GRN Return Requests</button>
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
      <!-- TODO(widget): p:dataTable bound to grnReturnWorkflowController.grnReturnsToFinalize not emitted: table_attributes_unsupported (column:rendered, column:sortBy, filteredValue, sortMode) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyGrnReturnListToFinalizeRequestedAtVisible" type="checkbox" formControlName="pharmacyGrnReturnListToFinalizeRequestedAtVisible" />
      <label for="pharmacyGrnReturnListToFinalizeRequestedAtVisible">Requested At</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyGrnReturnListToFinalizeRequestedByVisible" type="checkbox" formControlName="pharmacyGrnReturnListToFinalizeRequestedByVisible" />
      <label for="pharmacyGrnReturnListToFinalizeRequestedByVisible">Requested By</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyGrnReturnListToFinalizeSupplierVisible" type="checkbox" formControlName="pharmacyGrnReturnListToFinalizeSupplierVisible" />
      <label for="pharmacyGrnReturnListToFinalizeSupplierVisible">Supplier</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyGrnReturnListToFinalizeReturnNoVisible" type="checkbox" formControlName="pharmacyGrnReturnListToFinalizeReturnNoVisible" />
      <label for="pharmacyGrnReturnListToFinalizeReturnNoVisible">Return No</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyGrnReturnListToFinalizeOriginalGrnVisible" type="checkbox" formControlName="pharmacyGrnReturnListToFinalizeOriginalGrnVisible" />
      <label for="pharmacyGrnReturnListToFinalizeOriginalGrnVisible">Original GRN</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyGrnReturnListToFinalizeDepartmentVisible" type="checkbox" formControlName="pharmacyGrnReturnListToFinalizeDepartmentVisible" />
      <label for="pharmacyGrnReturnListToFinalizeDepartmentVisible">Department</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyGrnReturnListToFinalizeReturnValueVisible" type="checkbox" formControlName="pharmacyGrnReturnListToFinalizeReturnValueVisible" />
      <label for="pharmacyGrnReturnListToFinalizeReturnValueVisible">Return Value</label>
      <!-- TODO(p:commandButton class=ui-button-outlined ui-button-danger event=action onclick=if(!confirm(&#39;Cancel GRN Return #&#123;b.deptId&#125;?&#92;nThis action cannot be undone.&#39;)) return false; update=tbl :messages) bound to grnReturnWorkflowController.cancelGrnReturnFromList: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class PharmacyGrnReturnListToFinalizeComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    toInstitution: [''],
    creator: [''],
    department: [''],
    refBillNo: [''],
    total: [''],
    maxResult: [0],
    pharmacyGrnReturnListToFinalizeRequestedAtVisible: [false],
    pharmacyGrnReturnListToFinalizeRequestedByVisible: [false],
    pharmacyGrnReturnListToFinalizeSupplierVisible: [false],
    pharmacyGrnReturnListToFinalizeReturnNoVisible: [false],
    pharmacyGrnReturnListToFinalizeOriginalGrnVisible: [false],
    pharmacyGrnReturnListToFinalizeDepartmentVisible: [false],
    pharmacyGrnReturnListToFinalizeReturnValueVisible: [false],
  });


  protected searchController: { fromDate: string | null; toDate: string | null; maxResult: number | null } = { fromDate: null, toDate: null, maxResult: null };

  protected userSettingsController: { pharmacyGrnReturnListToFinalizeRequestedAtVisible: boolean | null; pharmacyGrnReturnListToFinalizeRequestedByVisible: boolean | null; pharmacyGrnReturnListToFinalizeSupplierVisible: boolean | null; pharmacyGrnReturnListToFinalizeReturnNoVisible: boolean | null; pharmacyGrnReturnListToFinalizeOriginalGrnVisible: boolean | null; pharmacyGrnReturnListToFinalizeDepartmentVisible: boolean | null; pharmacyGrnReturnListToFinalizeReturnValueVisible: boolean | null } = { pharmacyGrnReturnListToFinalizeRequestedAtVisible: null, pharmacyGrnReturnListToFinalizeRequestedByVisible: null, pharmacyGrnReturnListToFinalizeSupplierVisible: null, pharmacyGrnReturnListToFinalizeReturnNoVisible: null, pharmacyGrnReturnListToFinalizeOriginalGrnVisible: null, pharmacyGrnReturnListToFinalizeDepartmentVisible: null, pharmacyGrnReturnListToFinalizeReturnValueVisible: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly grnReturnWorkflowControllerApi: GrnReturnWorkflowControllerApi,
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
    this.userSettingsControllerApi.getPharmacyGrnReturnListToFinalizeRequestedAtVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyGrnReturnListToFinalizeRequestedAtVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyGrnReturnListToFinalizeRequestedAtVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyGrnReturnListToFinalizeRequestedAtVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyGrnReturnListToFinalizeRequestedByVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyGrnReturnListToFinalizeRequestedByVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyGrnReturnListToFinalizeRequestedByVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyGrnReturnListToFinalizeRequestedByVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyGrnReturnListToFinalizeSupplierVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyGrnReturnListToFinalizeSupplierVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyGrnReturnListToFinalizeSupplierVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyGrnReturnListToFinalizeSupplierVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyGrnReturnListToFinalizeReturnNoVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyGrnReturnListToFinalizeReturnNoVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyGrnReturnListToFinalizeReturnNoVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyGrnReturnListToFinalizeReturnNoVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyGrnReturnListToFinalizeOriginalGrnVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyGrnReturnListToFinalizeOriginalGrnVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyGrnReturnListToFinalizeOriginalGrnVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyGrnReturnListToFinalizeOriginalGrnVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyGrnReturnListToFinalizeDepartmentVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyGrnReturnListToFinalizeDepartmentVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyGrnReturnListToFinalizeDepartmentVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyGrnReturnListToFinalizeDepartmentVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyGrnReturnListToFinalizeReturnValueVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyGrnReturnListToFinalizeReturnValueVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyGrnReturnListToFinalizeReturnValueVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyGrnReturnListToFinalizeReturnValueVisible', error); },
    });
  }

  protected fillGrnReturnsToFinalize(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.grnReturnWorkflowControllerApi.fillGrnReturnsToFinalize().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('fillGrnReturnsToFinalize', error);
        this.submitting.set(false);
      },
    });
  }
}
