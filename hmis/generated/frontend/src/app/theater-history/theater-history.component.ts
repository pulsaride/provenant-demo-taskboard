import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { PharmacyControllerApi } from '../api/pharmacy-controller.api';

@Component({
  selector: 'app-theater-history',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createTable()">
      <div class="ui-panel">
        <div class="ui-panel-content">
          <!-- TODO(ui_text): layout_id_not_carried -->
          <span style="font-weight: bold;">
            <label>History of : </label>
            <span>{{ displayValues.name }}</span>
          </span>
          <br>
          <br>
          <table style="min-width: 100%;">
            <tbody>
              <tr>
                <td><label>From Date</label></td>
                <td>
                  <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven -->
                </td>
                <td><label>To Date</label></td>
                <td>
                  <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven -->
                </td>
                <td>
                  <button type="submit" [disabled]="submitting()">View Detail</button>
                </td>
              </tr>
            </tbody>
          </table>
          <!-- TODO(ui_text): conditional_rendering:endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to pharmacyController.institutionStocks not emitted: table_attributes_unsupported (columnGroup, subTable) -->
      <!-- TODO(widget): p:dataTable bound to pharmacyController.institutionSales not emitted: table_attributes_unsupported (columnGroup, subTable) -->
          <!-- TODO(ui_text): conditional_rendering:endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to pharmacyController.institutionBhtIssue not emitted: table_attributes_unsupported (columnGroup, subTable) -->
          <!-- TODO(ui_text): conditional_rendering:endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to pharmacyController.institutionTransferIssue not emitted: table_attributes_unsupported (columnGroup, subTable) -->
          <!-- TODO(ui_text): conditional_rendering:endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to pharmacyController.institutionTransferReceive not emitted: table_attributes_unsupported (columnGroup, subTable) -->
      <!-- TODO(widget): p:dataTable bound to pharmacyController.institutionIssue not emitted: table_attributes_unsupported (columnGroup, subTable) -->
      <!-- TODO(widget): p:dataTable bound to pharmacyController.grns not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to pharmacyController.pos not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to pharmacyController.directPurchase not emitted: endpoint_not_available -->
          <!-- TODO(ui_text): conditional_rendering:endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to pharmacyController.ampps not emitted: endpoint_not_available -->
        </div>
      </div>
      <!-- TODO(f:ajax event=dateSelect process=&#64;this toDate update=tab) bound to pharmacyController.fromDate: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=dateSelect process=&#64;this toDate update=tab) bound to pharmacyController.toDate: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action update=:#&#123;p:resolveFirstComponentWithId(&#39;grn&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;po&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;dp&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;depIssue&#39;,view).clientId&#125;) bound to pharmacyController.createTable: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;grn&#39; -->
    </form>
  `,
})
export class TheaterHistoryComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string } = { name: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected pharmacyController: { fromDate: string | null; toDate: string | null; grantStock: number | null; grantSaleQty: number | null; grantSaleValue: number | null; grantBhtIssueQty: number | null; grantBhtValue: number | null } = { fromDate: null, toDate: null, grantStock: null, grantSaleQty: null, grantSaleValue: null, grantBhtIssueQty: null, grantBhtValue: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly pharmacyControllerApi: PharmacyControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.pharmacyControllerApi.getFromDate().subscribe({
      next: (value) => { this.pharmacyController.fromDate = value; /* TODO(read): scalar_control_not_proven: pharmacyController.fromDate */ },
      error: (error: unknown) => { console.error('pharmacyController.fromDate', error); },
    });
    this.pharmacyControllerApi.getToDate().subscribe({
      next: (value) => { this.pharmacyController.toDate = value; /* TODO(read): scalar_control_not_proven: pharmacyController.toDate */ },
      error: (error: unknown) => { console.error('pharmacyController.toDate', error); },
    });
    this.pharmacyControllerApi.getGrantStock().subscribe({
      next: (value) => { this.pharmacyController.grantStock = value;  },
      error: (error: unknown) => { console.error('pharmacyController.grantStock', error); },
    });
    this.pharmacyControllerApi.getGrantSaleQty().subscribe({
      next: (value) => { this.pharmacyController.grantSaleQty = value;  },
      error: (error: unknown) => { console.error('pharmacyController.grantSaleQty', error); },
    });
    this.pharmacyControllerApi.getGrantSaleValue().subscribe({
      next: (value) => { this.pharmacyController.grantSaleValue = value;  },
      error: (error: unknown) => { console.error('pharmacyController.grantSaleValue', error); },
    });
    this.pharmacyControllerApi.getGrantBhtIssueQty().subscribe({
      next: (value) => { this.pharmacyController.grantBhtIssueQty = value;  },
      error: (error: unknown) => { console.error('pharmacyController.grantBhtIssueQty', error); },
    });
    this.pharmacyControllerApi.getGrantBhtValue().subscribe({
      next: (value) => { this.pharmacyController.grantBhtValue = value;  },
      error: (error: unknown) => { console.error('pharmacyController.grantBhtValue', error); },
    });
  }

  protected createTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: pharmacyController.createTable
    // business logic not yet extracted for createTable — see eir::uir's module docs
    console.warn("createTable: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
