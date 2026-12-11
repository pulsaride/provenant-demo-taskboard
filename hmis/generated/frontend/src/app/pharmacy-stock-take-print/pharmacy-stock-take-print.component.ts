import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { PharmacyStockTakeControllerApi } from '../api/pharmacy-stock-take-controller.api';

@Component({
  selector: 'app-pharmacy-stock-take-print',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:subcontent -->
      <button type="button" (click)="completeStockTaking()" [disabled]="submitting()">Complete Stock Taking</button>
      <button type="button" (click)="reverseStockTakingCompletion()" [disabled]="submitting()">Reverse Completion</button>
      <!-- TODO(widget): p:fileDownload bound to downloadGuidedSheet not emitted: widget_not_proven -->
      <!-- TODO(widget): p:fileDownload bound to downloadBlindSheet not emitted: widget_not_proven -->
      <!-- TODO(widget): output bound to pharmacyStockTakeController.snapshotBillDisplay.institutionName not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyStockTakeController.snapshotBillDisplay.departmentName not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyStockTakeController.snapshotBillDisplay.departmentType not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyStockTakeController.snapshotBillDisplay.deptId not emitted: endpoint_not_available -->
      <span>{{ displayValues.snapshotCostTotal }}</span>
      <span>{{ displayValues.snapshotPurchaseTotal }}</span>
      <span>{{ displayValues.snapshotRetailTotal }}</span>
      <!-- TODO(widget): p:autoComplete bound to selectedCategory not emitted: entity_converter_not_proven:force_selection_absent (cache, queryDelay) -->
      <!-- TODO(widget): p:autoComplete bound to selectedDosageForm not emitted: entity_converter_not_proven:force_selection_absent (cache, queryDelay) -->
      <!-- TODO(widget): output bound to pharmacyStockTakeController.snapshotBillDisplay.departmentType not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:fileDownload bound to downloadFilteredGuidedSheet not emitted: widget_not_proven -->
      <!-- TODO(widget): p:fileDownload bound to downloadFilteredBlindSheet not emitted: widget_not_proven -->
      <label for="snapshotSortOrder">Sort by:</label>
      <select id="snapshotSortOrder" formControlName="snapshotSortOrder" (change)="ajax_snapshotSortOrder_valueChange()">
        @for (item of snapshotSortOrdersOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget): p:dataTable bound to pharmacyStockTakeController.snapshotItems not emitted: endpoint_not_available -->
      <div class="ui-messages ui-widget" aria-live="polite" id="messages">
        @for (message of facesMessages.list(); track $index) {
          <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
            <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-messages-' + message.severity.toLowerCase() + '-detail'">{{ message.detail }}</span>}</li></ul>
          </div>
        }
      </div>
      <span>{{ displayValues.snapshotBillItemsCount }}</span>
      <span>{{ displayValues.snapshotCostTotal }}</span>
      <span>{{ displayValues.snapshotPurchaseTotal }}</span>
      <span>{{ displayValues.snapshotRetailTotal }}</span>
      <button type="button" routerLink="/pharmacy-stock-take">pharmacy-stock-take</button>
      <!-- TODO(p:ajax event=itemSelect update=filteredDownloadButtons) bound to pharmacyStockTakeController.selectedCategory: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemUnselect update=filteredDownloadButtons) bound to pharmacyStockTakeController.selectedCategory: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect update=filteredDownloadButtons) bound to pharmacyStockTakeController.selectedDosageForm: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemUnselect update=filteredDownloadButtons) bound to pharmacyStockTakeController.selectedDosageForm: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= listener=#&#123;pharmacyStockTakeController.applySnapshotSortOrder&#125; oncomplete=PF(&#39;tbl&#39;).filter() process=&#64;this update=tbl) bound to snapshotSortOrder: ajax_script_not_carried:oncomplete -->
    </form>
  `,
})
export class PharmacyStockTakePrintComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared SnapshotSortOrder[]); not extracted yet
  protected readonly snapshotSortOrdersOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { snapshotCostTotal: number; snapshotPurchaseTotal: number; snapshotRetailTotal: number; snapshotBillItemsCount: number } = { snapshotCostTotal: 0, snapshotPurchaseTotal: 0, snapshotRetailTotal: 0, snapshotBillItemsCount: 0 };
  protected readonly form = this.fb.nonNullable.group({
    snapshotSortOrder: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected pharmacyStockTakeController: { snapshotCostTotal: number | null; snapshotPurchaseTotal: number | null; snapshotRetailTotal: number | null } = { snapshotCostTotal: null, snapshotPurchaseTotal: null, snapshotRetailTotal: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly route: ActivatedRoute,
    protected readonly facesMessages: FacesMessages,
    private readonly pharmacyStockTakeControllerApi: PharmacyStockTakeControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.pharmacyStockTakeControllerApi.getSnapshotCostTotal({ billId: this.queryInteger('billId') }).subscribe({
      next: (value) => { this.pharmacyStockTakeController.snapshotCostTotal = value;  },
      error: (error: unknown) => { console.error('pharmacyStockTakeController.snapshotCostTotal', error); },
    });
    this.pharmacyStockTakeControllerApi.getSnapshotPurchaseTotal({ billId: this.queryInteger('billId') }).subscribe({
      next: (value) => { this.pharmacyStockTakeController.snapshotPurchaseTotal = value;  },
      error: (error: unknown) => { console.error('pharmacyStockTakeController.snapshotPurchaseTotal', error); },
    });
    this.pharmacyStockTakeControllerApi.getSnapshotRetailTotal({ billId: this.queryInteger('billId') }).subscribe({
      next: (value) => { this.pharmacyStockTakeController.snapshotRetailTotal = value;  },
      error: (error: unknown) => { console.error('pharmacyStockTakeController.snapshotRetailTotal', error); },
    });
  }

  private queryInteger(name: string): number | null {
    const value = this.route.snapshot.queryParamMap.get(name);
    if (value === null || !/^-?\d+$/.test(value)) {
      return null;
    }
    const parsed = Number(value);
    return Number.isSafeInteger(parsed) ? parsed : null;
  }

  protected completeStockTaking(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: type_not_captured: pharmacyStockTakeController.completeStockTaking
    // business logic not yet extracted for completeStockTaking — see eir::uir's module docs
    console.warn("completeStockTaking: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected reverseStockTakingCompletion(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: type_not_captured: pharmacyStockTakeController.reverseStockTakingCompletion
    // business logic not yet extracted for reverseStockTakingCompletion — see eir::uir's module docs
    console.warn("reverseStockTakingCompletion: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_snapshotSortOrder_valueChange(): void {
    if (this.form.controls['snapshotSortOrder'].invalid) {
      this.form.controls['snapshotSortOrder'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for pharmacyStockTakeController.applySnapshotSortOrder
  }
}
