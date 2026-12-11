import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { PharmacyControllerApi } from '../api/pharmacy-controller.api';

@Component({
  selector: 'app-pharmacy-item-transactions-popup',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <div class="main-container">
        <div class="close-btn non-printable"><!-- TODO(ui_text): html_element_not_carried:button --></div>
        <div class="header-section">
          <div class="d-flex justify-content-between align-items-center">
            <div>
              <h2 class="mb-0"><i class="fas fa-pills me-2"></i> Item Transaction Details </h2>
              <p class="mb-0 mt-2 opacity-75">Pharmacy Analytics - Single Item Summary</p>
            </div>
          </div>
        </div>
        <div class="ui-growl ui-widget" id="messages">
          @for (message of facesMessages.list(); track $index) {
            <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
              <div class="ui-growl-item">
                <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
              </div>
            </div>
          }
        </div>
        <div class="card mb-4 non-printable">
          <div class="card-header">
            <h5 class="mb-0"><i class="fas fa-search me-2"></i>Search &amp; Filter </h5>
          </div>
          <div class="card-body">
            <div class="row g-3">
              <div class="col-md-6">
                <label class="form-label">Select Item</label>
                <!-- TODO(widget): p:autoComplete bound to pharmacyItem not emitted: entity_converter_not_proven:source_shape (queryDelay) -->
                <!-- TODO(ui_text): output_label_text_not_carried -->
                <!-- TODO(ui_text): output_label_text_not_carried -->
                <!-- TODO(ui_text): output_label_text_not_carried -->
              </div>
              <div class="col-md-2">
                <label class="form-label">From Date</label>
                <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven (inputStyleClass) -->
              </div>
              <div class="col-md-2">
                <label class="form-label">To Date</label>
                <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven (inputStyleClass) -->
              </div>
              <div class="col-md-2 d-flex align-items-end">
      <!-- TODO(widget): call bound to pharmacyController.fillItemDetails not emitted: endpoint_not_available -->
              </div>
            </div>
          </div>
        </div>
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): output bound to pharmacyController.pharmacyItem.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyController.pharmacyItem.code not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyController.pharmacyItem.barcode not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyController.pharmacyItem.category.name not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): static_attribute_not_carried:style -->
        <i class="fas fa-pills fa-4x text-muted mb-3"></i>
        <h4 class="text-muted">No Item Selected</h4>
        <p class="text-muted">Please select an item above to view its transaction details.</p>
      </div>
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(p:ajax event= update=btnViewDetails messages) bound to pharmacyController.pharmacyItem: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=dateSelect update=btnViewDetails) bound to pharmacyController.fromDate: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=dateSelect update=btnViewDetails) bound to pharmacyController.toDate: ajax_owner_not_emitted -->
    </form>
  `,
})
export class PharmacyItemTransactionsPopupComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
  });


  protected pharmacyController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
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
  }
}
