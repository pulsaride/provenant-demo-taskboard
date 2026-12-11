import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { TimedItemFeeControllerApi } from '../api/timed-item-fee-controller.api';
import { TimedItemFeeControllerChargesView, TimedItemFeeControllerCurrentFeeView } from '../api/models';

@Component({
  selector: 'app-inward-timed-item-fee',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="saveCharge()" data-legacy-body>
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
      <!-- TODO(widget): p:autoComplete bound to currentIx not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(widget): output bound to timedItemFeeController.currentIx.total not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="feeType" formControlName="feeType">
        <option [ngValue]="null">Please select the type</option>
        <option value="Staff">Staff Fee</option>
        <option value="OwnInstitution">Hospital Fee</option>
        <option value="OtherInstitution">Outside Fee</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to feeType not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fee" type="text" formControlName="fee" />
      <!-- TODO(widget-attributes): attributes bound to fee not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="ffee" type="text" formControlName="ffee" class="mt-2 mb-2" />
      <!-- TODO(widget-attributes): attributes bound to ffee not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="durationUnit" formControlName="durationUnit">
        @for (item of durationUnitsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to durationUnit not reproduced: class, title -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="durationHours" type="text" formControlName="durationHours" class="mt-2 mb-2" />
      <!-- TODO(widget-attributes): attributes bound to durationHours not reproduced: autocomplete, title -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="overShootHours" type="text" formControlName="overShootHours" />
      <!-- TODO(widget-attributes): attributes bound to overShootHours not reproduced: autocomplete, title -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="sortOrder" type="text" formControlName="sortOrder" />
      <!-- TODO(widget-attributes): attributes bound to sortOrder not reproduced: autocomplete, title -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="repeating" type="checkbox" formControlName="repeating" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="booleanValue" type="checkbox" formControlName="booleanValue" />
      <label for="booleanValue">Consider Each Unit</label>
      <!-- TODO(widget-attributes): attributes bound to booleanValue not reproduced: class -->
      <button type="submit" [disabled]="submitting()">Add </button>
      <table>
        <thead>
          <tr>
            <th>No</th>
            <th>Fee Name</th>
            <th>Fee</th>
            <th>Foreigner Fee</th>
            <th>Charged By</th>
            <th>Duration</th>
            <th>Over Shoot</th>
            <th>Slot Order</th>
            <th>Repeating</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          @for (bi of timedItemFeeController.charges; track $index) {
            <tr>
              <td>
                  {{ $index + 1 }}
              </td>
              <td>
      <!-- TODO(widget): element bound to timedItemFeeController.charges not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to timedItemFeeController.charges not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to timedItemFeeController.charges not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to timedItemFeeController.charges not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): p:inputText bound to durationHours not emitted: widget_attributes_unsupported (disabled) -->
              </td>
              <td>
      <!-- TODO(widget): p:inputText bound to overShootHours not emitted: widget_attributes_unsupported (disabled) -->
              </td>
              <td>
      <!-- TODO(widget): element bound to timedItemFeeController.charges not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to timedItemFeeController.charges not emitted: not_modelled_in_repeat -->
              </td>
              <td>
                  <!-- TODO(ui_text): tooltip_attribute_noted:hideDelay -->
                  <!-- TODO(ui_text): tooltip_attribute_noted:showDelay -->
                  <span title="Update">
      <!-- TODO(widget): p:command bound to updateFee not emitted: row_command_not_carried:row_argument -->
                  </span>
                  <!-- TODO(ui_text): tooltip_attribute_noted:hideDelay -->
                  <!-- TODO(ui_text): tooltip_attribute_noted:showDelay -->
                  <span title="Remove">
      <!-- TODO(widget): p:command bound to removeFee not emitted: row_command_not_carried:property_action_listener -->
                    <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener -->
                  </span>
              </td>
            </tr>
          }
        </tbody>
      </table>
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;timedItemFeeController.fillCharges()&#125; process=&#64;this update=gpDetail) bound to timedItemFeeController.currentIx: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change process=&#64;this update=txtDuration txtOverShoot) bound to durationUnit: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=ui-button-success mt-2 mb-3 event=action update=gpDetail dtbFee :growl) bound to timedItemFeeController.saveCharge: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=change process=&#64;this update=rowDuration rowOverShoot) bound to durationUnit: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=ui-button-danger mx-2 event=action) bound to timedItemFeeController.removeFee: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event= process=remove dtbFee update=:#&#123;p:resolveFirstComponentWithId(&#39;lblTotal&#39;,view).clientId&#125; dtbFee) bound to timedItemFeeController.removeFee: ajax_process_target_unresolved:remove -->
    </form>
  `,
})
export class InwardTimedItemFeeComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly durationUnitsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    name: [''],
    feeType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    fee: [0],
    ffee: [0],
    durationUnit: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    durationHours: [0],
    overShootHours: [0],
    sortOrder: [0],
    repeating: [false],
    booleanValue: [false],
  });


  protected timedItemFeeController: { currentFee: TimedItemFeeControllerCurrentFeeView | null; durationUnits: Record<string, string>[]; charges: TimedItemFeeControllerChargesView[] } = { currentFee: null, durationUnits: [], charges: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly timedItemFeeControllerApi: TimedItemFeeControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.timedItemFeeControllerApi.getCurrentFee().subscribe({
      next: (value) => { this.timedItemFeeController.currentFee = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('timedItemFeeController.currentFee', error); },
    });
    this.timedItemFeeControllerApi.getDurationUnits().subscribe({
      next: (value) => { this.timedItemFeeController.durationUnits = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('timedItemFeeController.durationUnits', error); },
    });
    this.timedItemFeeControllerApi.getCharges().subscribe({
      next: (value) => { this.timedItemFeeController.charges = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('timedItemFeeController.charges', error); },
    });
    this.timedItemFeeControllerApi.getDurationUnits().subscribe({
      next: (value) => { this.durationUnitsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('timedItemFeeController.durationUnits items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('durationUnit', this.durationUnitsOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected saveCharge(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: timedItemFeeController.saveCharge
    // business logic not yet extracted for saveCharge — see eir::uir's module docs
    console.warn("saveCharge: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
