import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SupplierPaymentControllerApi } from '../api/supplier-payment-controller.api';

@Component({
  selector: 'app-search-dealor-payment',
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="chequeFromDate" type="text" formControlName="chequeFromDate" />
      <!-- TODO(widget-attributes): attributes bound to chequeFromDate not reproduced: class, inputStyleClass, pattern -->
      <!-- TODO(widget): p:datePicker bound to chequeToDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <!-- TODO(widget): p:autoComplete bound to toInstitution not emitted: entity_converter_not_proven:converter_attribute (converter) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="bank" formControlName="bank" (change)="ajax_bank_valueChange()">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of banksOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to bank not reproduced: child:p:tooltip, class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="chequeNo" type="text" formControlName="chequeNo" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to chequeNo not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="supplierPaymentStatus" formControlName="supplierPaymentStatus" (change)="ajax_supplierPaymentStatus_valueChange()">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: item_mapping_unresolved -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to supplierPaymentStatus not reproduced: child:p:tooltip, class -->
      <button type="button" (click)="fillPharmacySupplierPaymentsByChequDate()" [disabled]="submitting()">List Pharmacy Payment to Settle</button>
      <button type="button" (click)="fillStoreSupplierPaymentByChequeDate()" [disabled]="submitting()">List Store Payments to Settle</button>
      <button type="button" (click)="fillAllSupplierPaymentsByChequDate()" [disabled]="submitting()">List All Payments to Settle</button>
      <button type="button" (click)="fillAllCancelledSupplierPaymentsByChequDate()" [disabled]="submitting()">Reapprove Canceled Payments for Settlement</button>
      <!-- TODO(widget): p:dataTable bound to supplierPaymentController.bills not emitted: table_attributes_unsupported (column:sortBy) -->
      <button type="button" routerLink="/reprint-bill-dealor">reprint-bill-dealor</button>
      <!-- TODO(f:ajax event=itemSelect process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;exDItem&#39;,view).clientId&#125;) bound to supplierPaymentController.toInstitution: ajax_owner_not_emitted -->
    </form>
  `,
})
export class SearchDealorPaymentComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly banksOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    chequeFromDate: [null as string | null],
    bank: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    chequeNo: [''],
    supplierPaymentStatus: [''],
  });


  protected supplierPaymentController: { chequeFromDate: string | null; chequeToDate: string | null; chequeNo: string | null; supplierPaymentStatus: string | null; supplierPaymentStatusList: string[]; netTotal: number | null } = { chequeFromDate: null, chequeToDate: null, chequeNo: null, supplierPaymentStatus: null, supplierPaymentStatusList: [], netTotal: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly supplierPaymentControllerApi: SupplierPaymentControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.supplierPaymentControllerApi.getChequeFromDate().subscribe({
      next: (value) => { this.supplierPaymentController.chequeFromDate = value; if (value != null) { this.form.patchValue({ chequeFromDate: value }); } },
      error: (error: unknown) => { console.error('supplierPaymentController.chequeFromDate', error); },
    });
    this.supplierPaymentControllerApi.getChequeToDate().subscribe({
      next: (value) => { this.supplierPaymentController.chequeToDate = value; /* TODO(read): scalar_control_not_proven: supplierPaymentController.chequeToDate */ },
      error: (error: unknown) => { console.error('supplierPaymentController.chequeToDate', error); },
    });
    this.supplierPaymentControllerApi.getChequeNo().subscribe({
      next: (value) => { this.supplierPaymentController.chequeNo = value; if (value != null) { this.form.patchValue({ chequeNo: value }); } },
      error: (error: unknown) => { console.error('supplierPaymentController.chequeNo', error); },
    });
    this.supplierPaymentControllerApi.getSupplierPaymentStatus().subscribe({
      next: (value) => { this.supplierPaymentController.supplierPaymentStatus = value; if (value != null) { this.form.patchValue({ supplierPaymentStatus: value }); } },
      error: (error: unknown) => { console.error('supplierPaymentController.supplierPaymentStatus', error); },
    });
    this.supplierPaymentControllerApi.getSupplierPaymentStatusList().subscribe({
      next: (value) => { this.supplierPaymentController.supplierPaymentStatusList = value;  },
      error: (error: unknown) => { console.error('supplierPaymentController.supplierPaymentStatusList', error); },
    });
    this.supplierPaymentControllerApi.getNetTotal().subscribe({
      next: (value) => { this.supplierPaymentController.netTotal = value;  },
      error: (error: unknown) => { console.error('supplierPaymentController.netTotal', error); },
    });
  }

  protected fillPharmacySupplierPaymentsByChequDate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:chequeToDate:widget_type_unproven: supplierPaymentController.fillPharmacySupplierPaymentsByChequDate
    // business logic not yet extracted for fillPharmacySupplierPaymentsByChequDate — see eir::uir's module docs
    console.warn("fillPharmacySupplierPaymentsByChequDate: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillStoreSupplierPaymentByChequeDate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:chequeToDate:widget_type_unproven: supplierPaymentController.fillStoreSupplierPaymentByChequeDate
    // business logic not yet extracted for fillStoreSupplierPaymentByChequeDate — see eir::uir's module docs
    console.warn("fillStoreSupplierPaymentByChequeDate: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillAllSupplierPaymentsByChequDate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:chequeToDate:widget_type_unproven: supplierPaymentController.fillAllSupplierPaymentsByChequDate
    // business logic not yet extracted for fillAllSupplierPaymentsByChequDate — see eir::uir's module docs
    console.warn("fillAllSupplierPaymentsByChequDate: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillAllCancelledSupplierPaymentsByChequDate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:chequeToDate:widget_type_unproven: supplierPaymentController.fillAllCancelledSupplierPaymentsByChequDate
    // business logic not yet extracted for fillAllCancelledSupplierPaymentsByChequDate — see eir::uir's module docs
    console.warn("fillAllCancelledSupplierPaymentsByChequDate: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_bank_valueChange(): void {
    if (this.form.controls['bank'].invalid) {
      this.form.controls['bank'].markAsTouched();
      return;
    }
  }

  protected ajax_supplierPaymentStatus_valueChange(): void {
    if (this.form.controls['supplierPaymentStatus'].invalid) {
      this.form.controls['supplierPaymentStatus'].markAsTouched();
      return;
    }
  }
}
