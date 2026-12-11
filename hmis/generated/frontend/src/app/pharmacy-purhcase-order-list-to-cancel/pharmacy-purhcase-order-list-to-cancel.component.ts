import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { PharmacyBillSearchApi } from '../api/pharmacy-bill-search.api';
import { SearchControllerApi } from '../api/search-controller.api';
import { UserSettingsControllerApi } from '../api/user-settings-controller.api';

@Component({
  selector: 'app-pharmacy-purhcase-order-list-to-cancel',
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
      <label>From</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <label>To</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <label>Supplier</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toInstitution" type="text" formControlName="toInstitution" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to toInstitution not reproduced: autocomplete -->
      <label>Requested User</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="creator" type="text" formControlName="creator" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to creator not reproduced: autocomplete -->
      <label>Requested Department</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="department" type="text" formControlName="department" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: autocomplete -->
      <label>PO Number</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="refBillNo" type="text" formControlName="refBillNo" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to refBillNo not reproduced: autocomplete -->
      <label>Requsted Value</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="total" type="text" formControlName="total" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to total not reproduced: autocomplete -->
      <label>Max Result</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="maxResult" type="text" formControlName="maxResult" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to maxResult not reproduced: autocomplete -->
      <button type="button" (click)="fillOnlySavedPharmacyPo()" [disabled]="submitting()">Search Saved PO</button>
      <button type="button" (click)="fillOnlyFinalizedPharmacyPo()" [disabled]="submitting()">Search Finalized PO</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="comment" type="text" formControlName="comment" class="w-50" placeholder="Enter Comments to Cancel Bill" />
      <button type="button" (click)="cancelPoBill()" [disabled]="submitting()">Cancel Selected PO</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to selectedBills not emitted: widget_not_proven -->
      <!-- TODO(widget): p:dataTable bound to searchController.bills not emitted: table_attributes_unsupported (column:rendered, column:selectionBox, selection) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyPurchaseOrderListToCancelRequestedAtVisible" type="checkbox" formControlName="pharmacyPurchaseOrderListToCancelRequestedAtVisible" />
      <label for="pharmacyPurchaseOrderListToCancelRequestedAtVisible">Requested At</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyPurchaseOrderListToCancelPoNumberVisible" type="checkbox" formControlName="pharmacyPurchaseOrderListToCancelPoNumberVisible" />
      <label for="pharmacyPurchaseOrderListToCancelPoNumberVisible">PO Number</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyPurchaseOrderListToCancelRequestedByVisible" type="checkbox" formControlName="pharmacyPurchaseOrderListToCancelRequestedByVisible" />
      <label for="pharmacyPurchaseOrderListToCancelRequestedByVisible">Requested By</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyPurchaseOrderListToCancelSupplierVisible" type="checkbox" formControlName="pharmacyPurchaseOrderListToCancelSupplierVisible" />
      <label for="pharmacyPurchaseOrderListToCancelSupplierVisible">Supplier</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyPurchaseOrderListToCancelRequestedDepartmentVisible" type="checkbox" formControlName="pharmacyPurchaseOrderListToCancelRequestedDepartmentVisible" />
      <label for="pharmacyPurchaseOrderListToCancelRequestedDepartmentVisible">Requested Department</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyPurchaseOrderListToCancelRequestedValueVisible" type="checkbox" formControlName="pharmacyPurchaseOrderListToCancelRequestedValueVisible" />
      <label for="pharmacyPurchaseOrderListToCancelRequestedValueVisible">Requested Value</label>
    </form>
  `,
})
export class PharmacyPurhcaseOrderListToCancelComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    toInstitution: [''],
    creator: [''],
    department: [''],
    refBillNo: [''],
    total: [''],
    maxResult: [0],
    comment: [''],
    pharmacyPurchaseOrderListToCancelRequestedAtVisible: [false],
    pharmacyPurchaseOrderListToCancelPoNumberVisible: [false],
    pharmacyPurchaseOrderListToCancelRequestedByVisible: [false],
    pharmacyPurchaseOrderListToCancelSupplierVisible: [false],
    pharmacyPurchaseOrderListToCancelRequestedDepartmentVisible: [false],
    pharmacyPurchaseOrderListToCancelRequestedValueVisible: [false],
  });


  protected pharmacyBillSearch: { comment: string | null } = { comment: null };

  protected searchController: { fromDate: string | null; toDate: string | null; maxResult: number | null } = { fromDate: null, toDate: null, maxResult: null };

  protected userSettingsController: { pharmacyPurchaseOrderListToCancelRequestedAtVisible: boolean | null; pharmacyPurchaseOrderListToCancelPoNumberVisible: boolean | null; pharmacyPurchaseOrderListToCancelRequestedByVisible: boolean | null; pharmacyPurchaseOrderListToCancelSupplierVisible: boolean | null; pharmacyPurchaseOrderListToCancelRequestedDepartmentVisible: boolean | null; pharmacyPurchaseOrderListToCancelRequestedValueVisible: boolean | null } = { pharmacyPurchaseOrderListToCancelRequestedAtVisible: null, pharmacyPurchaseOrderListToCancelPoNumberVisible: null, pharmacyPurchaseOrderListToCancelRequestedByVisible: null, pharmacyPurchaseOrderListToCancelSupplierVisible: null, pharmacyPurchaseOrderListToCancelRequestedDepartmentVisible: null, pharmacyPurchaseOrderListToCancelRequestedValueVisible: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly pharmacyBillSearchApi: PharmacyBillSearchApi,
    private readonly searchControllerApi: SearchControllerApi,
    private readonly userSettingsControllerApi: UserSettingsControllerApi,
  ) {}
  // TODO(nav): outcome "pharmacy_reprint_order_request" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/pharmacy_purhcase_order_list_to_cancel.xhtml@5651)
  // TODO(nav): outcome "pharmacy_reprint_order_request" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/pharmacy_purhcase_order_list_to_cancel.xhtml@7167)
  // TODO(nav): outcome "pharmacy_reprint_order_request" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/pharmacy_purhcase_order_list_to_cancel.xhtml@7732)
  // TODO(nav): outcome "pharmacy_reprint_order_request" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/pharmacy_purhcase_order_list_to_cancel.xhtml@9005)
  // TODO(nav): outcome "pharmacy_reprint_order_request" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/pharmacy_purhcase_order_list_to_cancel.xhtml@9597)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
    this.searchControllerApi.getMaxResult().subscribe({
      next: (value) => { this.searchController.maxResult = value; /* TODO(read): scalar_control_not_proven: searchController.maxResult */ },
      error: (error: unknown) => { console.error('searchController.maxResult', error); },
    });
    this.pharmacyBillSearchApi.getComment().subscribe({
      next: (value) => { this.pharmacyBillSearch.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } },
      error: (error: unknown) => { console.error('pharmacyBillSearch.comment', error); },
    });
    this.userSettingsControllerApi.getPharmacyPurchaseOrderListToCancelRequestedAtVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyPurchaseOrderListToCancelRequestedAtVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyPurchaseOrderListToCancelRequestedAtVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyPurchaseOrderListToCancelRequestedAtVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyPurchaseOrderListToCancelPoNumberVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyPurchaseOrderListToCancelPoNumberVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyPurchaseOrderListToCancelPoNumberVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyPurchaseOrderListToCancelPoNumberVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyPurchaseOrderListToCancelRequestedByVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyPurchaseOrderListToCancelRequestedByVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyPurchaseOrderListToCancelRequestedByVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyPurchaseOrderListToCancelRequestedByVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyPurchaseOrderListToCancelSupplierVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyPurchaseOrderListToCancelSupplierVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyPurchaseOrderListToCancelSupplierVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyPurchaseOrderListToCancelSupplierVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyPurchaseOrderListToCancelRequestedDepartmentVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyPurchaseOrderListToCancelRequestedDepartmentVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyPurchaseOrderListToCancelRequestedDepartmentVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyPurchaseOrderListToCancelRequestedDepartmentVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyPurchaseOrderListToCancelRequestedValueVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyPurchaseOrderListToCancelRequestedValueVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyPurchaseOrderListToCancelRequestedValueVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyPurchaseOrderListToCancelRequestedValueVisible', error); },
    });
  }

  protected fillOnlySavedPharmacyPo(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field toDepartment: entity_relation: searchController.fillOnlySavedPharmacyPo
    // business logic not yet extracted for fillOnlySavedPharmacyPo — see eir::uir's module docs
    console.warn("fillOnlySavedPharmacyPo: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillOnlyFinalizedPharmacyPo(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: searchController.fillOnlyFinalizedPharmacyPo
    // business logic not yet extracted for fillOnlyFinalizedPharmacyPo — see eir::uir's module docs
    console.warn("fillOnlyFinalizedPharmacyPo: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected cancelPoBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/pharmacy/pharmacy_purhcase_order_list_to_cancel.xhtml)
    const body: string = this.form.getRawValue().comment;
    this.pharmacyBillSearchApi.cancelPoBill(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('cancelPoBill', error);
        this.submitting.set(false);
      },
    });
  }
}
