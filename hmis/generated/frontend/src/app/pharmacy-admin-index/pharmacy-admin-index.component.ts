import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ConversationContext } from '../api/conversation';
import { DataUploadControllerApi } from '../api/data-upload-controller.api';
import { DuplicatePharmaceuticalItemControllerApi } from '../api/duplicate-pharmaceutical-item-controller.api';
import { MeasurementUnitControllerApi } from '../api/measurement-unit-controller.api';
import { PharmacyBillSearchApi } from '../api/pharmacy-bill-search.api';
import { PharmacyControllerApi } from '../api/pharmacy-controller.api';
import { PharmacyItemExcelManagerApi } from '../api/pharmacy-item-excel-manager.api';
import { PharmacyPurchaseControllerApi } from '../api/pharmacy-purchase-controller.api';
import { PharmacyUpdateBulkControllerApi } from '../api/pharmacy-update-bulk-controller.api';
import { StockControllerApi } from '../api/stock-controller.api';

@Component({
  selector: 'app-pharmacy-admin-index',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g59') && gates.gate('g1')) {
        <app-ezcomp-login></app-ezcomp-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g61')) {
        <app-menu></app-menu>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g60')) {
        <app-admin-change-password></app-admin-change-password>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1521')) {
        <app-my-authenticator></app-my-authenticator>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1518')) {
        <app-select-department></app-select-department>
      }
      @if (gates.gate('g66') && gates.gate('g1515')) {
        <app-first-login></app-first-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520')) {
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Pharmacy Administration </span></div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-md-3">
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToPharmaceuticalItemCategories()" [disabled]="submitting()">Pharmaceutical Item Categories</button>
                <button type="button" (click)="navigateToDosageForms()" [disabled]="submitting()">Dosage Forms</button>
                <button type="button" (click)="navigateToAtc()" [disabled]="submitting()">ATC Classification</button>
                <button type="button" (click)="navigateToAddMeasurementUnit()" [disabled]="submitting()">Add Unit</button>
                <button type="button" (click)="navigateToListAllMeasurementUnit()" [disabled]="submitting()">List Units</button>
                <button type="button" (click)="navigateToManageMeasurementUnit()" [disabled]="submitting()">Manage Units</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToDiscardCategory()" [disabled]="submitting()">Issue Categories</button>
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToVtmDto()" [disabled]="submitting()">VTMs</button>
                <button type="button" (click)="navigateToAtm()" [disabled]="submitting()">ATMs</button>
                <button type="button" (click)="navigateToVmp()" [disabled]="submitting()">VMPs</button>
                <button type="button" (click)="navigateToAmp()" [disabled]="submitting()">AMPs</button>
                <button type="button" (click)="navigateToVmpp()" [disabled]="submitting()">VMPPs</button>
                <button type="button" (click)="navigateToAmpp()" [disabled]="submitting()">AMPPs</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToStoreVtm()" [disabled]="submitting()">VTMs</button>
                <button type="button" (click)="navigateToStoreAtm()" [disabled]="submitting()">ATMs</button>
                <button type="button" (click)="navigateToStoreVmp()" [disabled]="submitting()">VMPs</button>
                <button type="button" (click)="navigateToStoreAmp()" [disabled]="submitting()">AMPs</button>
                <button type="button" (click)="navigateToStoreVmpp()" [disabled]="submitting()">VMPPs</button>
                <button type="button" (click)="navigateToStoreAmpp()" [disabled]="submitting()">AMPPs</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToLabVtm()" [disabled]="submitting()">VTMs</button>
                <button type="button" (click)="navigateToLabAtm()" [disabled]="submitting()">ATMs</button>
                <button type="button" (click)="navigateToLabVmp()" [disabled]="submitting()">VMPs</button>
                <button type="button" (click)="navigateToLabAmp()" [disabled]="submitting()">AMPs</button>
                <button type="button" (click)="navigateToLabVmpp()" [disabled]="submitting()">VMPPs</button>
                <button type="button" (click)="navigateToLabAmpp()" [disabled]="submitting()">AMPPs</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToAmpMultiple()" [disabled]="submitting()">AMPs</button>
                <button type="button" (click)="navigateToVtmMultiple()" [disabled]="submitting()">Generic Names (VTMs)</button>
                <button type="button" (click)="navigateToAtmMultiple()" [disabled]="submitting()">Trade Names (ATMs)</button>
                <button type="button" (click)="navigateToVmpMultiple()" [disabled]="submitting()">VMPs</button>
                <button type="button" (click)="navigateToVmppMultiple()" [disabled]="submitting()">VMPPs</button>
                <button type="button" (click)="navigateToAmppMultiple()" [disabled]="submitting()">AMPPs</button>
                <button type="button" (click)="navigateToDosageFormsMultiple()" [disabled]="submitting()">Dosage Forms</button>
                <button type="button" (click)="navigateToAtcMultiple()" [disabled]="submitting()">ATC Classification</button>
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <button type="button" (click)="toUploadVtms()" [disabled]="submitting()">Upload VTMs</button>
                <button type="button" (click)="toUploadAtms()" [disabled]="submitting()">Upload ATMs</button>
                <button type="button" (click)="toUploadVmps()" [disabled]="submitting()">Upload VMPs</button>
                <button type="button" (click)="toUploadAmps()" [disabled]="submitting()">Upload AMPs</button>
                <button type="button" (click)="toUploadAmpsMin()" [disabled]="submitting()">Upload AMPs (Minimal)</button>
                <button type="button" (click)="calerAll()" [disabled]="submitting()">Update Bulk Categery</button>
                <button type="button" (click)="calerAll()" [disabled]="submitting()">Stock Item List</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToManufacturers()" [disabled]="submitting()">Manufacturers</button>
                <button type="button" (click)="navigateToImporters()" [disabled]="submitting()">Importers</button>
                <button type="button" (click)="navigateToSuppliers()" [disabled]="submitting()">Supplier</button>
                <button type="button" (click)="navigateToItemSuppliers()" [disabled]="submitting()">Item Suppliers</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToItemByDistributor()" [disabled]="submitting()">Item Distributor</button>
                <button type="button" (click)="navigateToErrorChecking()" [disabled]="submitting()">Error Detection</button>
                <button type="button" (click)="navigateToErrorCheckingByDate()" [disabled]="submitting()">Error Detection By Date</button>
                <button type="button" (click)="navigateToDepartmentErrorReport()" [disabled]="submitting()">Error Detection Report</button>
                <button type="button" (click)="navigateToDepartmentStockByBatchMinus()" [disabled]="submitting()">Department Stock By Batch minus</button>
                <button type="button" (click)="navigateToPossibleDuplicateItems()" [disabled]="submitting()">Possible Duplicate Items</button>
                <button type="button" (click)="removeDuplicateAmpps()" [disabled]="submitting()">Remove Duplicates</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToItemImport()" [disabled]="submitting()">Import Items (AMPs)</button>
                <button type="button" (click)="navigateToItemImportWithStock()" [disabled]="submitting()">Import Stocks</button>
                <button type="button" (click)="navigateToItemImportByBarcode()" [disabled]="submitting()">Import from Excel With Stock with barcode</button>
                <button type="button" (click)="navigateToItemImportStocksByName()" [disabled]="submitting()">Import from Excel With Stock with name</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPurchaseOpeningStock()" [disabled]="submitting()">Purchase Opening Stock</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Purchase Opening Stock</button>
                <button type="button" (click)="navigateToImportBillsFromJson()" [disabled]="submitting()">Import Bills from JSON</button>
                <button type="button" (click)="navigateToImporterCategory()" [disabled]="submitting()">Fix Categories from Excel</button>
                <button type="button" (click)="navigateToItemImportBarcode()" [disabled]="submitting()">Fix Codes and Barcodes</button>
                <button type="button" (click)="navigateToErrorCorrection()" [disabled]="submitting()">Error Correction</button>
                <button type="button" (click)="navigateToTransferRequestAll()" [disabled]="submitting()">Transfer Request All</button>
                <button type="button" (click)="navigateToItemDistributorImport()" [disabled]="submitting()">Import Item Distributors</button>
                <button type="button" (click)="navigateToItemNameFromBarcode()" [disabled]="submitting()">Correct Name by Barcode</button>
                <button type="button" (click)="navigateToItemNamesMissing()" [disabled]="submitting()">Correct Name by Barcode</button>
                <button type="button" (click)="navigateToItemNamesCorrectionBySnapshot()" [disabled]="submitting()">Correct Name by Snapshot</button>
                <button type="button" (click)="navigateToItemImportWithoutStock()" [disabled]="submitting()">Import Pharmaceuticals</button>
                <button type="button" (click)="addItemNamesToAllStocks()" [disabled]="submitting()">Add Item Name to All Stocks</button>
                <button type="button" (click)="navigateToItemMismatchReport()" [disabled]="submitting()">Check Item Differences with other Database</button>
              </div>
              <div class="col-md-9"></div>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/pharmacy-adjustment-category" [queryParams]="conversation.carried()">pharmacy-adjustment-category</button>
      <button type="button" routerLink="/pharmacy-report-non-moving-items" [queryParams]="conversation.carried()">pharmacy-report-non-moving-items</button>
      <button type="button" routerLink="/pharmacy-update-categery-bulk" [queryParams]="conversation.carried()">pharmacy-update-categery-bulk</button>
    </form>
  `,
})
export class PharmacyAdminIndexComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly dataUploadControllerApi: DataUploadControllerApi,
    private readonly duplicatePharmaceuticalItemControllerApi: DuplicatePharmaceuticalItemControllerApi,
    private readonly measurementUnitControllerApi: MeasurementUnitControllerApi,
    private readonly pharmacyBillSearchApi: PharmacyBillSearchApi,
    private readonly pharmacyControllerApi: PharmacyControllerApi,
    private readonly pharmacyItemExcelManagerApi: PharmacyItemExcelManagerApi,
    private readonly pharmacyPurchaseControllerApi: PharmacyPurchaseControllerApi,
    private readonly pharmacyUpdateBulkControllerApi: PharmacyUpdateBulkControllerApi,
    private readonly stockControllerApi: StockControllerApi,
  ) {}
  // TODO(nav): outcome "pharmacy_measurement_unit" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/admin/index.xhtml@14703)
  // TODO(nav): outcome "pharmacy_frequency_unit" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/admin/index.xhtml@15051)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-admin-index-xhtml');
  }

  protected navigateToPharmaceuticalItemCategories(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToPharmaceuticalItemCategories().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmaceutical-item-category');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPharmaceuticalItemCategories', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDosageForms(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToDosageForms().subscribe({
      next: () => {
        void this.router.navigateByUrl('/dosage-forms');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDosageForms', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAtc(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToAtc().subscribe({
      next: () => {
        void this.router.navigateByUrl('/atc');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAtc', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAddMeasurementUnit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.measurementUnitControllerApi.navigateToAddMeasurementUnit().subscribe({
      next: () => {
        void this.router.navigateByUrl('/unit');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAddMeasurementUnit', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListAllMeasurementUnit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.measurementUnitControllerApi.navigateToListAllMeasurementUnit().subscribe({
      next: () => {
        void this.router.navigateByUrl('/units');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListAllMeasurementUnit', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageMeasurementUnit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.measurementUnitControllerApi.navigateToManageMeasurementUnit().subscribe({
      next: () => {
        void this.router.navigateByUrl('/manage-unit');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageMeasurementUnit', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDiscardCategory(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToDiscardCategory().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-discard-category');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDiscardCategory', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToVtmDto(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToVtmDto().subscribe({
      next: () => {
        void this.router.navigateByUrl('/vtm-dto');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToVtmDto', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAtm(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToAtm().subscribe({
      next: () => {
        void this.router.navigateByUrl('/atm-dto');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAtm', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToVmp(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToVmp().subscribe({
      next: () => {
        void this.router.navigateByUrl('/vmp');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToVmp', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAmp(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToAmp().subscribe({
      next: () => {
        void this.router.navigateByUrl('/admin-amp');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAmp', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToVmpp(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToVmpp().subscribe({
      next: () => {
        void this.router.navigateByUrl('/vmpp-dto');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToVmpp', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAmpp(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToAmpp().subscribe({
      next: () => {
        void this.router.navigateByUrl('/ampp');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAmpp', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToStoreVtm(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToStoreVtm().subscribe({
      next: () => {
        void this.router.navigateByUrl('/store-vtm');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToStoreVtm', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToStoreAtm(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToStoreAtm().subscribe({
      next: () => {
        void this.router.navigateByUrl('/store-atm');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToStoreAtm', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToStoreVmp(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToStoreVmp().subscribe({
      next: () => {
        void this.router.navigateByUrl('/store-vmp');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToStoreVmp', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToStoreAmp(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToStoreAmp().subscribe({
      next: () => {
        void this.router.navigateByUrl('/store-amp');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToStoreAmp', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToStoreVmpp(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToStoreVmpp().subscribe({
      next: () => {
        void this.router.navigateByUrl('/store-vmpp');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToStoreVmpp', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToStoreAmpp(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToStoreAmpp().subscribe({
      next: () => {
        void this.router.navigateByUrl('/store-ampp');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToStoreAmpp', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToLabVtm(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToLabVtm().subscribe({
      next: () => {
        void this.router.navigateByUrl('/lab-vtm');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToLabVtm', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToLabAtm(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToLabAtm().subscribe({
      next: () => {
        void this.router.navigateByUrl('/lab-atm');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToLabAtm', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToLabVmp(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToLabVmp().subscribe({
      next: () => {
        void this.router.navigateByUrl('/lab-vmp');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToLabVmp', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToLabAmp(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToLabAmp().subscribe({
      next: () => {
        void this.router.navigateByUrl('/lab-amp');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToLabAmp', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToLabVmpp(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToLabVmpp().subscribe({
      next: () => {
        void this.router.navigateByUrl('/lab-vmpp');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToLabVmpp', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToLabAmpp(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToLabAmpp().subscribe({
      next: () => {
        void this.router.navigateByUrl('/lab-ampp');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToLabAmpp', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAmpMultiple(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToAmpMultiple().subscribe({
      next: () => {
        void this.router.navigateByUrl('/amp-multiple');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAmpMultiple', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToVtmMultiple(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToVtmMultiple().subscribe({
      next: () => {
        void this.router.navigateByUrl('/vtm-multiple');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToVtmMultiple', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAtmMultiple(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToAtmMultiple().subscribe({
      next: () => {
        void this.router.navigateByUrl('/atm-multiple');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAtmMultiple', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToVmpMultiple(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToVmpMultiple().subscribe({
      next: () => {
        void this.router.navigateByUrl('/vmp-multiple');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToVmpMultiple', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToVmppMultiple(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToVmppMultiple().subscribe({
      next: () => {
        void this.router.navigateByUrl('/vmpp-multiple');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToVmppMultiple', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAmppMultiple(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToAmppMultiple().subscribe({
      next: () => {
        void this.router.navigateByUrl('/ampp-multiple');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAmppMultiple', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDosageFormsMultiple(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToDosageFormsMultiple().subscribe({
      next: () => {
        void this.router.navigateByUrl('/dosage-forms-multiple');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDosageFormsMultiple', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAtcMultiple(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToAtcMultiple().subscribe({
      next: () => {
        void this.router.navigateByUrl('/atc-multiple');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAtcMultiple', error);
        this.submitting.set(false);
      },
    });
  }

  protected toUploadVtms(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.dataUploadControllerApi.toUploadVtms().subscribe({
      next: () => {
        void this.router.navigateByUrl('/upload-vtms');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toUploadVtms', error);
        this.submitting.set(false);
      },
    });
  }

  protected toUploadAtms(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.dataUploadControllerApi.toUploadAtms().subscribe({
      next: () => {
        void this.router.navigateByUrl('/upload-atms');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toUploadAtms', error);
        this.submitting.set(false);
      },
    });
  }

  protected toUploadVmps(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.dataUploadControllerApi.toUploadVmps().subscribe({
      next: () => {
        void this.router.navigateByUrl('/upload-vmps');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toUploadVmps', error);
        this.submitting.set(false);
      },
    });
  }

  protected toUploadAmps(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.dataUploadControllerApi.toUploadAmps().subscribe({
      next: () => {
        void this.router.navigateByUrl('/upload-amps');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toUploadAmps', error);
        this.submitting.set(false);
      },
    });
  }

  protected toUploadAmpsMin(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.dataUploadControllerApi.toUploadAmpsMin().subscribe({
      next: () => {
        void this.router.navigateByUrl('/upload-amps-minimal');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toUploadAmpsMin', error);
        this.submitting.set(false);
      },
    });
  }

  protected calerAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyUpdateBulkControllerApi.calerAll().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('calerAll', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManufacturers(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToManufacturers().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-manufacturer');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManufacturers', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToImporters(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToImporters().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-importer');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToImporters', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSuppliers(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToSuppliers().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-dealer');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSuppliers', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToItemSuppliers(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToItemSuppliers().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-items-distributors');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToItemSuppliers', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToItemByDistributor(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToItemByDistributor().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-item-by-distributor');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToItemByDistributor', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToErrorChecking(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToErrorChecking().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-error-checking');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToErrorChecking', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToErrorCheckingByDate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToErrorCheckingByDate().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-error-checking-date');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToErrorCheckingByDate', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDepartmentErrorReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToDepartmentErrorReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-department-error');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDepartmentErrorReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDepartmentStockByBatchMinus(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToDepartmentStockByBatchMinus().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-department-stock-by-batch-minus');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDepartmentStockByBatchMinus', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPossibleDuplicateItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.duplicatePharmaceuticalItemControllerApi.navigateToPossibleDuplicateItems().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-report-possible-duplicate-items');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPossibleDuplicateItems', error);
        this.submitting.set(false);
      },
    });
  }

  protected removeDuplicateAmpps(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyItemExcelManagerApi.removeDuplicateAmpps().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('removeDuplicateAmpps', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToItemImport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToItemImport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-item-import');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToItemImport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToItemImportWithStock(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToItemImportWithStock().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-item-import-with-stock');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToItemImportWithStock', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToItemImportByBarcode(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToItemImportByBarcode().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-item-import-by-barcode');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToItemImportByBarcode', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToItemImportStocksByName(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToItemImportStocksByName().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-item-import-stocks-by-name');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToItemImportStocksByName', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPurchaseOpeningStock(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToPurchaseOpeningStock().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-pharmacy-purchase-openning-stock');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPurchaseOpeningStock', error);
        this.submitting.set(false);
      },
    });
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyPurchaseControllerApi.makeNull().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('makeNull', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToImportBillsFromJson(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyBillSearchApi.navigateToImportBillsFromJson().subscribe({
      next: () => {
        void this.router.navigateByUrl('/import-bill');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToImportBillsFromJson', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToImporterCategory(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToImporterCategory().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-importer-category');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToImporterCategory', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToItemImportBarcode(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToItemImportBarcode().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-item-import-barcode');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToItemImportBarcode', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToErrorCorrection(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToErrorCorrection().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-error-correction');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToErrorCorrection', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToTransferRequestAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToTransferRequestAll().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-transfer-request-all');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToTransferRequestAll', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToItemDistributorImport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToItemDistributorImport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-item-distributor-import');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToItemDistributorImport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToItemNameFromBarcode(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToItemNameFromBarcode().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-item-name-from-barcode');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToItemNameFromBarcode', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToItemNamesMissing(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToItemNamesMissing().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-item-names-missing');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToItemNamesMissing', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToItemNamesCorrectionBySnapshot(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToItemNamesCorrectionBySnapshot().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-item-names-correction-by-snapshot');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToItemNamesCorrectionBySnapshot', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToItemImportWithoutStock(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToItemImportWithoutStock().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-item-import-without-stock');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToItemImportWithoutStock', error);
        this.submitting.set(false);
      },
    });
  }

  protected addItemNamesToAllStocks(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.stockControllerApi.addItemNamesToAllStocks().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('addItemNamesToAllStocks', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToItemMismatchReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.navigateToItemMismatchReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-item-mismatch-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToItemMismatchReport', error);
        this.submitting.set(false);
      },
    });
  }
}
