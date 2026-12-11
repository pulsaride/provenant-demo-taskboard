import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-pharmacy-search-purchase-return',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <label>Return Note No</label>
      <label>Purchase No</label>
      <label>Supplier Name</label>
      <label>Net Total</label>
      <label>Item Name</label>
      <label>Item Code</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="billNo" type="text" formControlName="billNo" />
      <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="refBillNo" type="text" formControlName="refBillNo" />
      <!-- TODO(widget-attributes): attributes bound to refBillNo not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toInstitution" type="text" formControlName="toInstitution" />
      <!-- TODO(widget-attributes): attributes bound to toInstitution not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="netTotal" type="text" formControlName="netTotal" />
      <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="itemName" type="text" formControlName="itemName" />
      <!-- TODO(widget-attributes): attributes bound to itemName not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="code" type="text" formControlName="code" />
      <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete -->
      <!-- TODO(widget): p:dataTable bound to pharmacyBillSearch.purchaseReturnSearchDtos not emitted: table_attributes_unsupported (column:sortBy, stickyHeader) -->
    </form>
  `,
})
export class PharmacySearchPurchaseReturnComponent {
  protected readonly form = this.fb.nonNullable.group({
    billNo: [''],
    refBillNo: [''],
    toInstitution: [''],
    netTotal: [''],
    itemName: [''],
    code: [''],
  });


  constructor(private readonly fb: FormBuilder) {}
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method navigateToDirectPurchaseReturnById(path): argument binding unproven, no call emitted (source: src/main/webapp/resources/pharmacy/search/purchase_return.xhtml)
  // TODO(nav): outcome "/pharmacy/pharmacy_reprint_direct_purchase_return?faces-redirect=true" -> /pharmacy-reprint-direct-purchase-return; action method navigateToDirectPurchaseReturnById(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/resources/pharmacy/search/purchase_return.xhtml)
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method navigateToPurchaseById(path): argument binding unproven, no call emitted (source: src/main/webapp/resources/pharmacy/search/purchase_return.xhtml)
  // TODO(nav): outcome "/pharmacy/pharmacy_reprint_purchase?faces-redirect=true" -> /pharmacy-reprint-purchase; action method navigateToPurchaseById(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/resources/pharmacy/search/purchase_return.xhtml)
}
