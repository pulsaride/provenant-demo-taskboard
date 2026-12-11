import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { SearchControllerApi } from '../api/search-controller.api';
import { UserSettingsControllerApi } from '../api/user-settings-controller.api';

@Component({
  selector: 'app-pharmacy-direct-purchase-return-request',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createDirectPurchaseTable()" data-legacy-body>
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
      <label>From Date</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <label>To Date</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <label>Purchase No</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="billNo" type="text" formControlName="billNo" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
      <label>Invoice Number</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="number" type="text" formControlName="number" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to number not reproduced: autocomplete -->
      <label>Item Name</label>
      <!-- TODO(widget): p:autoComplete bound to item not emitted: widget_attributes_unsupported (maxResults, queryDelay, scrollHeight) -->
      <label>Distributor</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromInstitution" type="text" formControlName="fromInstitution" class="w-100" />
      <label>Po Value</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="total" type="text" formControlName="total" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to total not reproduced: autocomplete -->
      <label>Purchase Value</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="netTotal" type="text" formControlName="netTotal" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete -->
      <button type="submit" [disabled]="submitting()">Search</button>
      <!-- TODO(widget): p:dataTable bound to searchController.bills not emitted: table_attributes_unsupported (column:rendered, column:sortBy, filterBy) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDirectPurchaseReturnRequestDistributorVisible" type="checkbox" formControlName="pharmacyDirectPurchaseReturnRequestDistributorVisible" />
      <label for="pharmacyDirectPurchaseReturnRequestDistributorVisible">Distributor</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDirectPurchaseReturnRequestPurchaseNoVisible" type="checkbox" formControlName="pharmacyDirectPurchaseReturnRequestPurchaseNoVisible" />
      <label for="pharmacyDirectPurchaseReturnRequestPurchaseNoVisible">Purchase No</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDirectPurchaseReturnRequestInvoiceNoVisible" type="checkbox" formControlName="pharmacyDirectPurchaseReturnRequestInvoiceNoVisible" />
      <label for="pharmacyDirectPurchaseReturnRequestInvoiceNoVisible">Invoice No</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDirectPurchaseReturnRequestPurchaseDetailsVisible" type="checkbox" formControlName="pharmacyDirectPurchaseReturnRequestPurchaseDetailsVisible" />
      <label for="pharmacyDirectPurchaseReturnRequestPurchaseDetailsVisible">Purchase Details</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDirectPurchaseReturnRequestPurchaseValueVisible" type="checkbox" formControlName="pharmacyDirectPurchaseReturnRequestPurchaseValueVisible" />
      <label for="pharmacyDirectPurchaseReturnRequestPurchaseValueVisible">Purchase Value</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDirectPurchaseReturnRequestPreviousReturnsVisible" type="checkbox" formControlName="pharmacyDirectPurchaseReturnRequestPreviousReturnsVisible" />
      <label for="pharmacyDirectPurchaseReturnRequestPreviousReturnsVisible">Previous Returns</label>
    </form>
  `,
})
export class PharmacyDirectPurchaseReturnRequestComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    billNo: [''],
    number: [''],
    fromInstitution: [''],
    total: [''],
    netTotal: [''],
    pharmacyDirectPurchaseReturnRequestDistributorVisible: [false],
    pharmacyDirectPurchaseReturnRequestPurchaseNoVisible: [false],
    pharmacyDirectPurchaseReturnRequestInvoiceNoVisible: [false],
    pharmacyDirectPurchaseReturnRequestPurchaseDetailsVisible: [false],
    pharmacyDirectPurchaseReturnRequestPurchaseValueVisible: [false],
    pharmacyDirectPurchaseReturnRequestPreviousReturnsVisible: [false],
  });


  protected searchController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  protected userSettingsController: { pharmacyDirectPurchaseReturnRequestDistributorVisible: boolean | null; pharmacyDirectPurchaseReturnRequestPurchaseNoVisible: boolean | null; pharmacyDirectPurchaseReturnRequestInvoiceNoVisible: boolean | null; pharmacyDirectPurchaseReturnRequestPurchaseDetailsVisible: boolean | null; pharmacyDirectPurchaseReturnRequestPurchaseValueVisible: boolean | null; pharmacyDirectPurchaseReturnRequestPreviousReturnsVisible: boolean | null } = { pharmacyDirectPurchaseReturnRequestDistributorVisible: null, pharmacyDirectPurchaseReturnRequestPurchaseNoVisible: null, pharmacyDirectPurchaseReturnRequestInvoiceNoVisible: null, pharmacyDirectPurchaseReturnRequestPurchaseDetailsVisible: null, pharmacyDirectPurchaseReturnRequestPurchaseValueVisible: null, pharmacyDirectPurchaseReturnRequestPreviousReturnsVisible: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly searchControllerApi: SearchControllerApi,
    private readonly userSettingsControllerApi: UserSettingsControllerApi,
  ) {}
  // TODO(nav): outcome "pharmacy_reprint_direct_purchase_return?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/pharmacy_direct_purchase_return_request.xhtml@17289)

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
    this.userSettingsControllerApi.getPharmacyDirectPurchaseReturnRequestDistributorVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDirectPurchaseReturnRequestDistributorVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDirectPurchaseReturnRequestDistributorVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDirectPurchaseReturnRequestDistributorVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDirectPurchaseReturnRequestPurchaseNoVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDirectPurchaseReturnRequestPurchaseNoVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDirectPurchaseReturnRequestPurchaseNoVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDirectPurchaseReturnRequestPurchaseNoVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDirectPurchaseReturnRequestInvoiceNoVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDirectPurchaseReturnRequestInvoiceNoVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDirectPurchaseReturnRequestInvoiceNoVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDirectPurchaseReturnRequestInvoiceNoVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDirectPurchaseReturnRequestPurchaseDetailsVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDirectPurchaseReturnRequestPurchaseDetailsVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDirectPurchaseReturnRequestPurchaseDetailsVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDirectPurchaseReturnRequestPurchaseDetailsVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDirectPurchaseReturnRequestPurchaseValueVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDirectPurchaseReturnRequestPurchaseValueVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDirectPurchaseReturnRequestPurchaseValueVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDirectPurchaseReturnRequestPurchaseValueVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDirectPurchaseReturnRequestPreviousReturnsVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDirectPurchaseReturnRequestPreviousReturnsVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDirectPurchaseReturnRequestPreviousReturnsVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDirectPurchaseReturnRequestPreviousReturnsVisible', error); },
    });
  }

  protected createDirectPurchaseTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field toDepartment: entity_relation: searchController.createDirectPurchaseTable
    // business logic not yet extracted for createDirectPurchaseTable — see eir::uir's module docs
    console.warn("createDirectPurchaseTable: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
