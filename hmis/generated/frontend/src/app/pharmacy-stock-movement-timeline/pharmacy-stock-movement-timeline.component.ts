import { ChangeDetectionStrategy, Component, OnInit, OnDestroy } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { ConversationContext } from '../api/conversation';
import { PharmacyStockMovementAnalyticsControllerApi } from '../api/pharmacy-stock-movement-analytics-controller.api';

@Component({
  selector: 'app-pharmacy-stock-movement-timeline',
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <div class="ui-growl ui-widget" id="msg">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-growl' + '-detail'">{{ message.detail }}</span>}</div>
            </div>
          </div>
        }
      </div>
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, monthNavigator, showTime, timeInput, yearNavigator) -->
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, monthNavigator, showTime, timeInput, yearNavigator) -->
      <!-- TODO(widget): p:autoComplete bound to item not emitted: entity_converter_not_proven:source_shape (maxResults, queryDelay) -->
      <label for="batchNumberFilter" class="d-block mb-1">Batch No</label>
      <input id="batchNumberFilter" type="text" formControlName="batchNumberFilter" class="w-100" placeholder="All batches" />
      <button type="button" (click)="clearBatchFilter()" [disabled]="submitting()">clearBatchFilter</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="metric" formControlName="metric">
        <option value="qty">Quantity</option>
        <option value="purchaseValue">Value (Purchase Rate)</option>
        <option value="saleValue">Value (Sale Rate)</option>
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="scopeType1" formControlName="scopeType1">
        <option value="department">Department</option>
        <option value="staff">Staff</option>
      </select>
      <!-- TODO(widget): p:autoComplete bound to department1 not emitted: entity_converter_not_proven:source_shape (maxResults, queryDelay) -->
      <!-- TODO(widget): p:autoComplete bound to staff1 not emitted: entity_converter_not_proven:source_shape (maxResults, queryDelay) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="scopeType2" formControlName="scopeType2">
        <option value="department">Department</option>
        <option value="staff">Staff</option>
      </select>
      <!-- TODO(widget): p:autoComplete bound to department2 not emitted: entity_converter_not_proven:source_shape (maxResults, queryDelay) -->
      <!-- TODO(widget): p:autoComplete bound to staff2 not emitted: entity_converter_not_proven:source_shape (maxResults, queryDelay) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="scopeType3" formControlName="scopeType3">
        <option value="department">Department</option>
        <option value="staff">Staff</option>
      </select>
      <!-- TODO(widget): p:autoComplete bound to department3 not emitted: entity_converter_not_proven:source_shape (maxResults, queryDelay) -->
      <!-- TODO(widget): p:autoComplete bound to staff3 not emitted: entity_converter_not_proven:source_shape (maxResults, queryDelay) -->
      <button type="button" class="ui-button-success" (click)="process()" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): ui:param bound to chart1 not emitted: widget_not_proven -->
      <!-- TODO(widget): ui:param bound to markers1 not emitted: widget_not_proven -->
      <!-- TODO(widget): ui:param bound to tooltipData1 not emitted: widget_not_proven -->
      <!-- TODO(widget): ui:param bound to scopeLabel1 not emitted: widget_not_proven -->
      <!-- TODO(widget): ui:param bound to chart2 not emitted: widget_not_proven -->
      <!-- TODO(widget): ui:param bound to markers2 not emitted: widget_not_proven -->
      <!-- TODO(widget): ui:param bound to tooltipData2 not emitted: widget_not_proven -->
      <!-- TODO(widget): ui:param bound to scopeLabel2 not emitted: widget_not_proven -->
      <!-- TODO(widget): ui:param bound to chart3 not emitted: widget_not_proven -->
      <!-- TODO(widget): ui:param bound to markers3 not emitted: widget_not_proven -->
      <!-- TODO(widget): ui:param bound to tooltipData3 not emitted: widget_not_proven -->
      <!-- TODO(widget): ui:param bound to scopeLabel3 not emitted: widget_not_proven -->
      <!-- TODO(p:ajax event= update=scope1Group) bound to scopeType1: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=scope2Group) bound to scopeType2: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=scope3Group) bound to scopeType3: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton event=action update=msg resultsPanel) bound to pharmacyStockMovementAnalyticsController.process: ajax_owner_not_emitted -->
    </form>
  `,
})
export class PharmacyStockMovementTimelineComponent implements OnInit, OnDestroy {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    batchNumberFilter: [''],
    metric: [''],
    scopeType1: [''],
    scopeType2: [''],
    scopeType3: [''],
  });


  protected pharmacyStockMovementAnalyticsController: { scopeLabel1: string | null; scopeLabel2: string | null; scopeLabel3: string | null } = { scopeLabel1: null, scopeLabel2: null, scopeLabel3: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly conversation: ConversationContext,
    private readonly pharmacyStockMovementAnalyticsControllerApi: PharmacyStockMovementAnalyticsControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.pharmacyStockMovementAnalyticsControllerApi.getScopeLabel1().subscribe({
      next: (value) => { this.pharmacyStockMovementAnalyticsController.scopeLabel1 = value;  },
      error: (error: unknown) => { console.error('pharmacyStockMovementAnalyticsController.scopeLabel1', error); },
    });
    this.pharmacyStockMovementAnalyticsControllerApi.getScopeLabel2().subscribe({
      next: (value) => { this.pharmacyStockMovementAnalyticsController.scopeLabel2 = value;  },
      error: (error: unknown) => { console.error('pharmacyStockMovementAnalyticsController.scopeLabel2', error); },
    });
    this.pharmacyStockMovementAnalyticsControllerApi.getScopeLabel3().subscribe({
      next: (value) => { this.pharmacyStockMovementAnalyticsController.scopeLabel3 = value;  },
      error: (error: unknown) => { console.error('pharmacyStockMovementAnalyticsController.scopeLabel3', error); },
    });
  }

  ngOnDestroy(): void {
    this.conversation.endView();
  }

  protected clearBatchFilter(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyStockMovementAnalyticsControllerApi.clearBatchFilter().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_batchFilter();
        this.reload_resultsPanel();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('clearBatchFilter', error);
        this.submitting.set(false);
      },
    });
  }

  protected process(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: pharmacyStockMovementAnalyticsController.process
    // business logic not yet extracted for process — see eir::uir's module docs
    console.warn("process: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  private reload_batchFilter(): void {
  }

  private reload_resultsPanel(): void {
    this.pharmacyStockMovementAnalyticsControllerApi.getScopeLabel1().subscribe({
      next: (value) => { this.pharmacyStockMovementAnalyticsController.scopeLabel1 = value;  },
      error: (error: unknown) => { console.error('pharmacyStockMovementAnalyticsController.scopeLabel1', error); },
    });
    this.pharmacyStockMovementAnalyticsControllerApi.getScopeLabel2().subscribe({
      next: (value) => { this.pharmacyStockMovementAnalyticsController.scopeLabel2 = value;  },
      error: (error: unknown) => { console.error('pharmacyStockMovementAnalyticsController.scopeLabel2', error); },
    });
    this.pharmacyStockMovementAnalyticsControllerApi.getScopeLabel3().subscribe({
      next: (value) => { this.pharmacyStockMovementAnalyticsController.scopeLabel3 = value;  },
      error: (error: unknown) => { console.error('pharmacyStockMovementAnalyticsController.scopeLabel3', error); },
    });
  }
}
