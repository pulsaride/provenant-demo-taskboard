import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { PharmacyControllerApi } from '../api/pharmacy-controller.api';

@Component({
  selector: 'app-pharmacy-item-transactions',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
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
      <div class="ui-growl ui-widget" id="messages">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
            </div>
          </div>
        }
      </div>
      <!-- TODO(widget): p:autoComplete bound to pharmacyItem not emitted: entity_converter_not_proven:source_shape (queryDelay) -->
      <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven -->
      <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven -->
      <!-- TODO(widget): call bound to pharmacyController.fillItemDetails not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyController.pharmacyItem.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyController.pharmacyItem.code not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyController.pharmacyItem.barcode not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyController.pharmacyItem.category.name not emitted: endpoint_not_available -->
      <!-- TODO(p:ajax event= update=btnViewDetails messages) bound to pharmacyController.pharmacyItem: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=dateSelect update=btnViewDetails) bound to pharmacyController.fromDate: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=dateSelect update=btnViewDetails) bound to pharmacyController.toDate: ajax_owner_not_emitted -->
    </form>
  `,
})
export class PharmacyItemTransactionsComponent implements OnInit {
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
