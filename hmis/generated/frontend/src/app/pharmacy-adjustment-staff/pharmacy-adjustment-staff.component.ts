import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { PharmacyAdjustmentControllerApi } from '../api/pharmacy-adjustment-controller.api';

@Component({
  selector: 'app-pharmacy-adjustment-staff',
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520') && gates.gate('g1531')) {
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <label>Select Staff</label>
        <!-- TODO(widget): p:autoComplete bound to selectedStaff not emitted: entity_converter_not_proven:source_shape (scrollHeight) -->
        <button type="button" (click)="listStaffStock()" [disabled]="submitting()">List Staff Stock</button>
      <!-- TODO(widget): p:dataTable bound to pharmacyAdjustmentController.staffStocks not emitted: table_attributes_unsupported (ajax, column:sortBy, selection, selectionMode) -->
        <label>New Quantity</label>
        <!-- TODO(widget): p:inputText bound to qty not emitted: converter_number_unsupported (child:f:convertNumber) -->
        <label>Comment</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="comment" formControlName="comment" class="w-100"></textarea>
        <button type="button" (click)="adjustStaffStock()" [disabled]="submitting()">Make Adjustment</button>
        <button type="button" (click)="adjustStaffStock()" [disabled]="submitting()">Send for Approval</button>
        <label>Staff Name</label>
        <label>:</label>
        <span>{{ displayValues.nameWithTitle }}</span>
        <label>Item Name</label>
        <label>:</label>
        <span>{{ displayValues.name }}</span>
        <label>Code</label>
        <label>:</label>
        <span>{{ displayValues.code }}</span>
        <label>Stocks</label>
        <label>:</label>
        <span>{{ displayValues.stock }}</span>
        <label>Expiry</label>
        <label>:</label>
        <span>{{ displayValues.dateOfExpire }}</span>
        <label>Retail Sale Rate</label>
        <label>:</label>
        <span>{{ displayValues.retailsaleRate }}</span>
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <button type="button" (click)="makeNull()" [disabled]="submitting()">New Adjustment</button>
      }
      <!-- TODO(p:ajax event= process=&#64;this update=btnListStock,stockSelection) bound to pharmacyAdjustmentController.selectedStaff: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-success event=action update=stockSelection,&#64;form:det) bound to pharmacyAdjustmentController.listStaffStock: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=rowSelect process=&#64;this update=&#64;form:det) bound to pharmacyAdjustmentController.staffStocks: ajax_owner_not_emitted -->
    </form>
  `,
})
export class PharmacyAdjustmentStaffComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { nameWithTitle: string; name: string; code: string; stock: number; dateOfExpire: string; retailsaleRate: number } = { nameWithTitle: '', name: '', code: '', stock: 0, dateOfExpire: '', retailsaleRate: 0 };
  protected readonly form = this.fb.nonNullable.group({
    comment: [''],
  });


  protected pharmacyAdjustmentController: { qty: number | null; comment: string | null } = { qty: null, comment: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly pharmacyAdjustmentControllerApi: PharmacyAdjustmentControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-adjustments-pharmacy-adjustment-staff-xhtml');
    this.pharmacyAdjustmentControllerApi.getQty().subscribe({
      next: (value) => { this.pharmacyAdjustmentController.qty = value; /* TODO(read): scalar_control_not_proven: pharmacyAdjustmentController.qty */ },
      error: (error: unknown) => { console.error('pharmacyAdjustmentController.qty', error); },
    });
    this.pharmacyAdjustmentControllerApi.getComment().subscribe({
      next: (value) => { this.pharmacyAdjustmentController.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } },
      error: (error: unknown) => { console.error('pharmacyAdjustmentController.comment', error); },
    });
  }

  protected listStaffStock(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: pharmacyAdjustmentController.listStaffStock
    // business logic not yet extracted for listStaffStock — see eir::uir's module docs
    console.warn("listStaffStock: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected adjustStaffStock(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: pharmacyAdjustmentController.adjustStaffStock
    // business logic not yet extracted for adjustStaffStock — see eir::uir's module docs
    console.warn("adjustStaffStock: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyAdjustmentControllerApi.makeNull().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('makeNull', error);
        this.submitting.set(false);
      },
    });
  }
}
