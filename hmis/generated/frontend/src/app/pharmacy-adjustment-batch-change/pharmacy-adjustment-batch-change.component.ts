import { ChangeDetectionStrategy, Component, OnInit, OnDestroy } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { ConversationContext } from '../api/conversation';
import { PharmacyAdjustmentControllerApi } from '../api/pharmacy-adjustment-controller.api';
import { PharmacyBatchChangeControllerApi } from '../api/pharmacy-batch-change-controller.api';

@Component({
  selector: 'app-pharmacy-adjustment-batch-change',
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
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <!-- TODO(widget): p:autoComplete bound to amp not emitted: entity_converter_not_proven:force_selection_absent (maxResults, queryDelay) -->
        <button type="button" (click)="fillStocks()" [disabled]="submitting()">List Current Stock</button>
        <label>Batches with stock in this department</label>
      <!-- TODO(widget): p:dataTable bound to pharmacyBatchChangeController.stocks not emitted: table_attributes_unsupported (ajax, selection, selectionMode) -->
      <!-- TODO(widget): output bound to pharmacyBatchChangeController.selectedStock.stock not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="targetBatchId" formControlName="targetBatchId">
          <!-- TODO(options): not emitted: item_attributes_unsupported -->
          @for (item of targetBatchOptionsOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to targetBatchId not reproduced: filter, filterMatchMode -->
        <button type="button" (click)="prepareForNewBatchCreation()" [disabled]="submitting()">Create New Batch</button>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="qty" type="text" formControlName="qty" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to qty not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="comment" formControlName="comment" class="w-100"></textarea>
        <!-- TODO(widget): p:command bound to changeBatch not emitted: command_script_not_carried:onclick -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <button type="button" (click)="startNew()" [disabled]="submitting()">New Batch Change</button>
      }
      <button type="button" routerLink="/pharmacy-adjustment-batch-create" [queryParams]="conversation.carried()">pharmacy-adjustment-batch-create</button>
      <!-- TODO(p:commandButton event=action process=&#64;form update=batchChangeContent) bound to pharmacyBatchChangeController.fillStocks: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowSelect listener=#&#123;pharmacyBatchChangeController.onStockSelect&#125; update=:#&#123;p:resolveFirstComponentWithId(&#39;pnlMove&#39;,view).clientId&#125;) bound to pharmacyBatchChangeController.stocks: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;btnChangeBatchW&#39;).disable(); process=&#64;form update=batchChangeContent :growl widgetVar=btnChangeBatchW) bound to pharmacyBatchChangeController.changeBatch: ajax_attribute_unsupported:widgetVar -->
      <!-- TODO(p:commandButton class=ui-button-success event=action process=&#64;this update=batchChangeContent) bound to pharmacyBatchChangeController.startNew: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class PharmacyAdjustmentBatchChangeComponent implements OnInit, OnDestroy {
  protected readonly submitting = signal(false);

  protected readonly targetBatchOptionsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    targetBatchId: [0],
    qty: [0],
    comment: [''],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly pharmacyAdjustmentControllerApi: PharmacyAdjustmentControllerApi,
    private readonly pharmacyBatchChangeControllerApi: PharmacyBatchChangeControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-adjustments-pharmacy-adjustment-batch-change-xhtml');
    this.pharmacyBatchChangeControllerApi.getTargetBatchOptions().subscribe({
      next: (value) => { this.targetBatchOptionsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacyBatchChangeController.targetBatchOptions items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('targetBatchId', this.targetBatchOptionsOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  ngOnDestroy(): void {
    this.conversation.endView();
  }

  protected fillStocks(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: pharmacyBatchChangeController.fillStocks
    // business logic not yet extracted for fillStocks — see eir::uir's module docs
    console.warn("fillStocks: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected prepareForNewBatchCreation(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyAdjustmentControllerApi.prepareForNewBatchCreation().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('prepareForNewBatchCreation', error);
        this.submitting.set(false);
      },
    });
  }

  protected startNew(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: pharmacyBatchChangeController.startNew
    // business logic not yet extracted for startNew — see eir::uir's module docs
    console.warn("startNew: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
