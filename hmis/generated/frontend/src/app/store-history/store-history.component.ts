import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { StoreController1Api } from '../api/store-controller1.api';
import { StoreController1CreateTableRequest, StoreController1PharmacyItemView } from '../api/models';

@Component({
  selector: 'app-store-history',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createTable()">
      <div class="ui-panel">
        <!-- TODO(ui_text): layout_id_not_carried -->
        <div class="ui-panel-titlebar">
          <span class="ui-panel-title">
            <div class="d-flex align-items-center justify-content-between">
              <div>
                <label>History of : </label>
                <span>{{ displayValues.name }}</span>
              </div>
              <div>
                <label>From Date</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="fromDate" type="text" formControlName="fromDate" />
                <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, navigator, pattern -->
                <label>To Date</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="toDate" type="text" formControlName="toDate" />
                <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, navigator, pattern -->
                <button type="submit" [disabled]="submitting()">View Detail</button>
              </div>
            </div>
          </span>
        </div>
        <div class="ui-panel-content">
          <!-- TODO(ui_text): conditional_rendering:endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to storeController1.institutionStocks not emitted: table_attributes_unsupported (columnGroup, subTable) -->
          <!-- TODO(ui_text): conditional_rendering:endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to storeController1.institutionSales not emitted: table_attributes_unsupported (columnGroup, subTable) -->
          <!-- TODO(ui_text): conditional_rendering:endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to storeController1.institutionBhtIssue not emitted: table_attributes_unsupported (columnGroup, subTable) -->
          <!-- TODO(ui_text): conditional_rendering:endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to storeController1.institutionTransferIssue not emitted: table_attributes_unsupported (columnGroup, subTable) -->
          <!-- TODO(ui_text): conditional_rendering:endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to storeController1.institutionTransferReceive not emitted: table_attributes_unsupported (columnGroup, subTable) -->
          <!-- TODO(ui_text): conditional_rendering:endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to storeController1.institutionIssue not emitted: table_attributes_unsupported (columnGroup, subTable) -->
          <!-- TODO(ui_text): conditional_rendering:endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to storeController1.grns not emitted: endpoint_not_available -->
          <!-- TODO(ui_text): conditional_rendering:endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to storeController1.pos not emitted: endpoint_not_available -->
          <!-- TODO(ui_text): conditional_rendering:endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to storeController1.directPurchase not emitted: endpoint_not_available -->
          <!-- TODO(ui_text): conditional_rendering:endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to storeController1.ampps not emitted: endpoint_not_available -->
        </div>
      </div>
      <!-- TODO(p:commandButton class=ui-button-info event=action process=&#64;this frmDate toDate update=:#&#123;p:resolveFirstComponentWithId(&#39;grn&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;po&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;dp&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;depIssue&#39;,view).clientId&#125;) bound to storeController1.createTable: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class StoreHistoryComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string } = { name: '' };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected storeController1: { pharmacyItem: StoreController1PharmacyItemView | null; fromDate: string | null; toDate: string | null; grantStock: number | null; grantSaleQty: number | null; grantSaleValue: number | null; grantBhtIssueQty: number | null; grantBhtValue: number | null } = { pharmacyItem: null, fromDate: null, toDate: null, grantStock: null, grantSaleQty: null, grantSaleValue: null, grantBhtIssueQty: null, grantBhtValue: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly storeController1Api: StoreController1Api,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.storeController1Api.getPharmacyItem().subscribe({
      next: (value) => { this.storeController1.pharmacyItem = value;  },
      error: (error: unknown) => { console.error('storeController1.pharmacyItem', error); },
    });
    this.storeController1Api.getFromDate().subscribe({
      next: (value) => { this.storeController1.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('storeController1.fromDate', error); },
    });
    this.storeController1Api.getToDate().subscribe({
      next: (value) => { this.storeController1.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('storeController1.toDate', error); },
    });
    this.storeController1Api.getGrantStock().subscribe({
      next: (value) => { this.storeController1.grantStock = value;  },
      error: (error: unknown) => { console.error('storeController1.grantStock', error); },
    });
    this.storeController1Api.getGrantSaleQty().subscribe({
      next: (value) => { this.storeController1.grantSaleQty = value;  },
      error: (error: unknown) => { console.error('storeController1.grantSaleQty', error); },
    });
    this.storeController1Api.getGrantSaleValue().subscribe({
      next: (value) => { this.storeController1.grantSaleValue = value;  },
      error: (error: unknown) => { console.error('storeController1.grantSaleValue', error); },
    });
    this.storeController1Api.getGrantBhtIssueQty().subscribe({
      next: (value) => { this.storeController1.grantBhtIssueQty = value;  },
      error: (error: unknown) => { console.error('storeController1.grantBhtIssueQty', error); },
    });
    this.storeController1Api.getGrantBhtValue().subscribe({
      next: (value) => { this.storeController1.grantBhtValue = value;  },
      error: (error: unknown) => { console.error('storeController1.grantBhtValue', error); },
    });
  }

  protected createTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as StoreController1CreateTableRequest;
    this.storeController1Api.createTable(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('createTable', error);
        this.submitting.set(false);
      },
    });
  }
}
