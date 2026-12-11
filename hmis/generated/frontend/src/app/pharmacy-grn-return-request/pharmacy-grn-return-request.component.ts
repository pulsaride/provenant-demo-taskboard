import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { SearchControllerApi } from '../api/search-controller.api';
import { UserSettingsControllerApi } from '../api/user-settings-controller.api';

@Component({
  selector: 'app-pharmacy-grn-return-request',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createGrnTable()" data-legacy-body>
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
      <label>Grn No</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="billNo" type="text" formControlName="billNo" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
      <label>Invoice Number</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="number" type="text" formControlName="number" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to number not reproduced: autocomplete -->
      <label>Po Number</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="refBillNo" type="text" formControlName="refBillNo" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to refBillNo not reproduced: autocomplete -->
      <label>Item Name</label>
      <!-- TODO(widget): p:autoComplete bound to item not emitted: widget_attributes_unsupported (maxResults, queryDelay, scrollHeight) -->
      <label>Distributor</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromInstitution" type="text" formControlName="fromInstitution" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to fromInstitution not reproduced: autocomplete -->
      <label>Po Value</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="total" type="text" formControlName="total" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to total not reproduced: autocomplete -->
      <label>Grn Value</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="netTotal" type="text" formControlName="netTotal" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete -->
      <button type="submit" [disabled]="submitting()">Search</button>
      <!-- TODO(widget): p:dataTable bound to searchController.bills not emitted: table_attributes_unsupported (column:rendered, column:sortBy, filterBy) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyGrnReturnRequestSupplierVisible" type="checkbox" formControlName="pharmacyGrnReturnRequestSupplierVisible" />
      <label for="pharmacyGrnReturnRequestSupplierVisible">Supplier</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyGrnReturnRequestPoNoVisible" type="checkbox" formControlName="pharmacyGrnReturnRequestPoNoVisible" />
      <label for="pharmacyGrnReturnRequestPoNoVisible">PO No</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyGrnReturnRequestGrnNoVisible" type="checkbox" formControlName="pharmacyGrnReturnRequestGrnNoVisible" />
      <label for="pharmacyGrnReturnRequestGrnNoVisible">GRN No</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyGrnReturnRequestInvoiceNoVisible" type="checkbox" formControlName="pharmacyGrnReturnRequestInvoiceNoVisible" />
      <label for="pharmacyGrnReturnRequestInvoiceNoVisible">Invoice No</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyGrnReturnRequestPoDetailsVisible" type="checkbox" formControlName="pharmacyGrnReturnRequestPoDetailsVisible" />
      <label for="pharmacyGrnReturnRequestPoDetailsVisible">PO Details</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyGrnReturnRequestGrnDetailsVisible" type="checkbox" formControlName="pharmacyGrnReturnRequestGrnDetailsVisible" />
      <label for="pharmacyGrnReturnRequestGrnDetailsVisible">GRN Details</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyGrnReturnRequestPoValueVisible" type="checkbox" formControlName="pharmacyGrnReturnRequestPoValueVisible" />
      <label for="pharmacyGrnReturnRequestPoValueVisible">PO Value</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyGrnReturnRequestGrnValueVisible" type="checkbox" formControlName="pharmacyGrnReturnRequestGrnValueVisible" />
      <label for="pharmacyGrnReturnRequestGrnValueVisible">GRN Value</label>
      <!-- TODO(p:ajax event= update=tblBills) bound to pharmacyGrnReturnRequestSupplierVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblBills) bound to pharmacyGrnReturnRequestPoNoVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblBills) bound to pharmacyGrnReturnRequestGrnNoVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblBills) bound to pharmacyGrnReturnRequestInvoiceNoVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblBills) bound to pharmacyGrnReturnRequestPoDetailsVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblBills) bound to pharmacyGrnReturnRequestGrnDetailsVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=tblBills) bound to pharmacyGrnReturnRequestPoValueVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tblBills&#39;,view).clientId&#125;) bound to pharmacyGrnReturnRequestGrnValueVisible: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;tblBills&#39; -->
    </form>
  `,
})
export class PharmacyGrnReturnRequestComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    billNo: [''],
    number: [''],
    refBillNo: [''],
    fromInstitution: [''],
    total: [''],
    netTotal: [''],
    pharmacyGrnReturnRequestSupplierVisible: [false],
    pharmacyGrnReturnRequestPoNoVisible: [false],
    pharmacyGrnReturnRequestGrnNoVisible: [false],
    pharmacyGrnReturnRequestInvoiceNoVisible: [false],
    pharmacyGrnReturnRequestPoDetailsVisible: [false],
    pharmacyGrnReturnRequestGrnDetailsVisible: [false],
    pharmacyGrnReturnRequestPoValueVisible: [false],
    pharmacyGrnReturnRequestGrnValueVisible: [false],
  });


  protected searchController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  protected userSettingsController: { pharmacyGrnReturnRequestSupplierVisible: boolean | null; pharmacyGrnReturnRequestPoNoVisible: boolean | null; pharmacyGrnReturnRequestGrnNoVisible: boolean | null; pharmacyGrnReturnRequestInvoiceNoVisible: boolean | null; pharmacyGrnReturnRequestPoDetailsVisible: boolean | null; pharmacyGrnReturnRequestGrnDetailsVisible: boolean | null; pharmacyGrnReturnRequestPoValueVisible: boolean | null; pharmacyGrnReturnRequestGrnValueVisible: boolean | null } = { pharmacyGrnReturnRequestSupplierVisible: null, pharmacyGrnReturnRequestPoNoVisible: null, pharmacyGrnReturnRequestGrnNoVisible: null, pharmacyGrnReturnRequestInvoiceNoVisible: null, pharmacyGrnReturnRequestPoDetailsVisible: null, pharmacyGrnReturnRequestGrnDetailsVisible: null, pharmacyGrnReturnRequestPoValueVisible: null, pharmacyGrnReturnRequestGrnValueVisible: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly searchControllerApi: SearchControllerApi,
    private readonly userSettingsControllerApi: UserSettingsControllerApi,
  ) {}
  // TODO(nav): outcome "/pharmacy/pharmacy_reprint_grn_return?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/pharmacy_grn_return_request.xhtml@20878)
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method navigateToViewBillByAtomicBillTypeByBillId(path): argument binding unproven, no call emitted (source: src/main/webapp/pharmacy/pharmacy_grn_return_request.xhtml)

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
    this.userSettingsControllerApi.getPharmacyGrnReturnRequestSupplierVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyGrnReturnRequestSupplierVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyGrnReturnRequestSupplierVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyGrnReturnRequestSupplierVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyGrnReturnRequestPoNoVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyGrnReturnRequestPoNoVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyGrnReturnRequestPoNoVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyGrnReturnRequestPoNoVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyGrnReturnRequestGrnNoVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyGrnReturnRequestGrnNoVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyGrnReturnRequestGrnNoVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyGrnReturnRequestGrnNoVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyGrnReturnRequestInvoiceNoVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyGrnReturnRequestInvoiceNoVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyGrnReturnRequestInvoiceNoVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyGrnReturnRequestInvoiceNoVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyGrnReturnRequestPoDetailsVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyGrnReturnRequestPoDetailsVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyGrnReturnRequestPoDetailsVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyGrnReturnRequestPoDetailsVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyGrnReturnRequestGrnDetailsVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyGrnReturnRequestGrnDetailsVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyGrnReturnRequestGrnDetailsVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyGrnReturnRequestGrnDetailsVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyGrnReturnRequestPoValueVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyGrnReturnRequestPoValueVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyGrnReturnRequestPoValueVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyGrnReturnRequestPoValueVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyGrnReturnRequestGrnValueVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyGrnReturnRequestGrnValueVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyGrnReturnRequestGrnValueVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyGrnReturnRequestGrnValueVisible', error); },
    });
  }

  protected createGrnTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field toDepartment: entity_relation: searchController.createGrnTable
    // business logic not yet extracted for createGrnTable — see eir::uir's module docs
    console.warn("createGrnTable: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
