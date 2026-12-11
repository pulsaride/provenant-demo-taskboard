import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { PharmacyAdjustmentControllerApi } from '../api/pharmacy-adjustment-controller.api';

@Component({
  selector: 'app-pharmacy-adjustment-batch-create',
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520') && gates.gate('g1531')) {
        <div class="ui-growl ui-widget" id="growl">
          @for (message of facesMessages.list(); track $index) {
            <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
              <div class="ui-growl-item">
                <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-growl' + '-detail'">{{ message.detail }}</span>}</div>
              </div>
            </div>
          }
        </div>
        <div class="ui-panel modern-panel">
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <div class="d-flex align-items-center gap-2">
                <i class="fas fa-plus-circle text-success fs-5"></i>
                <h4 class="mb-0 text-success fw-bold">Create New Item Batch</h4>
              </div>
            </span>
          </div>
          <div class="ui-panel-content">
            <div class="row g-4">
              <div class="col-lg-6">
                <div class="ui-panel modern-card">
                  <div class="ui-panel-titlebar">
                    <span class="ui-panel-title">
                      <div class="d-flex align-items-center gap-2"><i class="fas fa-pills"></i>&ngsp;<span class="fw-semibold">Item Selection</span></div>
                    </span>
                  </div>
                  <div class="ui-panel-content">
                    <div class="p-3">
                      <div class="mb-3">
                        <label class="form-label fw-semibold text-secondary mb-2"><i class="fas fa-search me-2"></i>Select Item * </label>
                        <!-- TODO(widget): p:autoComplete bound to newBatchItem not emitted: widget_attributes_unsupported (maxResults, queryDelay) -->
                        <!-- TODO(ui_text): text_expression_not_carried -->
                        <!-- TODO(ui_text): text_expression_not_carried -->
                      </div>
                      <div class="mb-3">
                        <label class="form-label fw-semibold text-secondary mb-2"><i class="fas fa-barcode me-2"></i>Batch Number * </label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="newBatchNo" type="text" formControlName="newBatchNo" class="w-100" placeholder="Enter batch number..." />
                      </div>
                      <div class="mb-3">
                        <label class="form-label fw-semibold text-secondary mb-2"><i class="fas fa-calendar-times me-2"></i>Date of Expiry * </label>
                        <!-- TODO(widget): p:calendar bound to newBatchExpiry not emitted: widget_type_unproven (inputStyleClass) -->
                      </div>
                      <div class="mb-3">
                        <label class="form-label fw-semibold text-secondary mb-2"><i class="fas fa-building me-2"></i>Department * </label>
                        <!-- TODO(widget): p:autoComplete bound to newBatchDepartment not emitted: widget_attributes_unsupported (maxResults) -->
                        <!-- TODO(ui_text): text_expression_not_carried -->
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="col-lg-6">
                <div class="ui-panel modern-card">
                  <div class="ui-panel-titlebar">
                    <span class="ui-panel-title">
                      <div class="d-flex align-items-center gap-2"><i class="fas fa-dollar-sign"></i>&ngsp;<span class="fw-semibold">Pricing Information</span></div>
                    </span>
                  </div>
                  <div class="ui-panel-content">
                    <div class="p-3">
                      <div class="mb-3">
                        <label class="form-label fw-semibold text-secondary mb-2"><i class="fas fa-shopping-cart me-2"></i>Purchase Rate * </label>
                        <!-- TODO(widget): p:inputText bound to newBatchPurchaseRate not emitted: converter_number_unsupported (child:f:convertNumber) -->
                      </div>
                      <div class="mb-3">
                        <label class="form-label fw-semibold text-secondary mb-2"><i class="fas fa-tags me-2"></i>Retail Rate * </label>
                        <!-- TODO(widget): p:inputText bound to newBatchRetailRate not emitted: converter_number_unsupported (child:f:convertNumber) -->
                      </div>
                      <div class="mb-3">
                        <label class="form-label fw-semibold text-secondary mb-2"><i class="fas fa-calculator me-2"></i>Cost Rate (Optional) </label>
                        <!-- TODO(widget): p:inputText bound to newBatchCostRate not emitted: converter_number_unsupported (child:f:convertNumber) -->
                      </div>
                      <div class="mb-3">
                        <label class="form-label fw-semibold text-secondary mb-2"><i class="fas fa-money-bill-wave me-2"></i>Wholesale Rate (Optional) </label>
                        <!-- TODO(widget): p:inputText bound to newBatchWholesaleRate not emitted: converter_number_unsupported (child:f:convertNumber) -->
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="row mt-4">
              <div class="col-12 d-flex justify-content-end gap-2">
                <button type="button" class="ui-button-success" (click)="createNewBatchAndContinue()" [disabled]="submitting()">Save and Add Another</button>
                <button type="button" class="ui-button-primary" (click)="createNewBatch()" [disabled]="submitting()">Save</button>
                <!-- TODO(ui_text): command_attribute_not_carried:immediate -->
                <!-- TODO(ui_text): command_text_not_carried -->
              </div>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/pharmacy-adjustment-index">pharmacy-adjustment-index</button>
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;pharmacyAdjustmentController.onNewBatchItemSelect&#125; update=txtPurchaseRate txtRetailRate) bound to pharmacyAdjustmentController.newBatchItem: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action update=&#64;form) bound to pharmacyAdjustmentController.createNewBatchAndContinue: ajax_update_search_expression:&#64;form -->
    </form>
  `,
})
export class PharmacyAdjustmentBatchCreateComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    newBatchNo: [''],
  });


  protected pharmacyAdjustmentController: { newBatchNo: string | null; newBatchExpiry: string | null; newBatchPurchaseRate: number | null; newBatchRetailRate: number | null; newBatchCostRate: number | null; newBatchWholesaleRate: number | null } = { newBatchNo: null, newBatchExpiry: null, newBatchPurchaseRate: null, newBatchRetailRate: null, newBatchCostRate: null, newBatchWholesaleRate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly pharmacyAdjustmentControllerApi: PharmacyAdjustmentControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-adjustments-pharmacy-adjustment-batch-create-xhtml');
    this.pharmacyAdjustmentControllerApi.getNewBatchNo().subscribe({
      next: (value) => { this.pharmacyAdjustmentController.newBatchNo = value; if (value != null) { this.form.patchValue({ newBatchNo: value }); } },
      error: (error: unknown) => { console.error('pharmacyAdjustmentController.newBatchNo', error); },
    });
    this.pharmacyAdjustmentControllerApi.getNewBatchExpiry().subscribe({
      next: (value) => { this.pharmacyAdjustmentController.newBatchExpiry = value; /* TODO(read): scalar_control_not_proven: pharmacyAdjustmentController.newBatchExpiry */ },
      error: (error: unknown) => { console.error('pharmacyAdjustmentController.newBatchExpiry', error); },
    });
    this.pharmacyAdjustmentControllerApi.getNewBatchPurchaseRate().subscribe({
      next: (value) => { this.pharmacyAdjustmentController.newBatchPurchaseRate = value; /* TODO(read): scalar_control_not_proven: pharmacyAdjustmentController.newBatchPurchaseRate */ },
      error: (error: unknown) => { console.error('pharmacyAdjustmentController.newBatchPurchaseRate', error); },
    });
    this.pharmacyAdjustmentControllerApi.getNewBatchRetailRate().subscribe({
      next: (value) => { this.pharmacyAdjustmentController.newBatchRetailRate = value; /* TODO(read): scalar_control_not_proven: pharmacyAdjustmentController.newBatchRetailRate */ },
      error: (error: unknown) => { console.error('pharmacyAdjustmentController.newBatchRetailRate', error); },
    });
    this.pharmacyAdjustmentControllerApi.getNewBatchCostRate().subscribe({
      next: (value) => { this.pharmacyAdjustmentController.newBatchCostRate = value; /* TODO(read): scalar_control_not_proven: pharmacyAdjustmentController.newBatchCostRate */ },
      error: (error: unknown) => { console.error('pharmacyAdjustmentController.newBatchCostRate', error); },
    });
    this.pharmacyAdjustmentControllerApi.getNewBatchWholesaleRate().subscribe({
      next: (value) => { this.pharmacyAdjustmentController.newBatchWholesaleRate = value; /* TODO(read): scalar_control_not_proven: pharmacyAdjustmentController.newBatchWholesaleRate */ },
      error: (error: unknown) => { console.error('pharmacyAdjustmentController.newBatchWholesaleRate', error); },
    });
  }

  protected createNewBatchAndContinue(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:newBatchExpiry:widget_type_unproven: pharmacyAdjustmentController.createNewBatchAndContinue
    // business logic not yet extracted for createNewBatchAndContinue — see eir::uir's module docs
    console.warn("createNewBatchAndContinue: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createNewBatch(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:newBatchExpiry:widget_type_unproven: pharmacyAdjustmentController.createNewBatch
    // business logic not yet extracted for createNewBatch — see eir::uir's module docs
    console.warn("createNewBatch: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/pharmacy/adjustments/pharmacy_adjustment_batch_create.xhtml)
    // TODO(nav): outcome "/pharmacy/adjustments/pharmacy_adjustment_index?faces-redirect=true" -> /pharmacy-adjustment-index; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/adjustments/pharmacy_adjustment_batch_create.xhtml)
    this.submitting.set(false);
  }
}
