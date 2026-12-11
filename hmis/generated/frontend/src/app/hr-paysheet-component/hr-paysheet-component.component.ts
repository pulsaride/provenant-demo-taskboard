import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { EnumControllerApi } from '../api/enum-controller.api';
import { PaysheetComponentControllerApi } from '../api/paysheet-component-controller.api';
import { PaysheetComponentControllerPrepareAddRequest } from '../api/models';

@Component({
  selector: 'app-hr-paysheet-component',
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
      <div class="ui-growl ui-widget">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
            </div>
          </div>
        }
      </div>
      <button type="button" class="ui-button-success" (click)="prepareAdd()" [disabled]="submitting()">Add</button>
      <!-- TODO(widget): p:command bound to delete not emitted: command_script_not_carried:onclick -->
      <!-- TODO(widget): p:selectOneListbox bound to current not emitted: widget_not_proven -->
      <label for="name">Name</label>
      <input id="name" type="text" formControlName="name" placeholder="Component name" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <label for="orderNo">Order no.</label>
      <input id="orderNo" type="text" formControlName="orderNo" placeholder="e.g. 1" />
      <!-- TODO(widget-attributes): attributes bound to orderNo not reproduced: autocomplete -->
      <label for="componentType">Component type</label>
      <select id="componentType" formControlName="componentType">
        <!-- TODO(options): not emitted: literal_value_type_unproven -->
        @for (item of paysheetComponentTypesUserDefindedOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <label for="includedForEpf" class="toggle-label">Include for EPF</label>
      <input id="includedForEpf" type="checkbox" formControlName="includedForEpf" />
      <label for="includedForEtf" class="toggle-label">Include for ETF</label>
      <input id="includedForEtf" type="checkbox" formControlName="includedForEtf" />
      <label for="includedForPayTax" class="toggle-label">Include for pay tax</label>
      <input id="includedForPayTax" type="checkbox" formControlName="includedForPayTax" />
      <label for="includedForOt" class="toggle-label">Include for OT</label>
      <input id="includedForOt" type="checkbox" formControlName="includedForOt" />
      <label for="includedForNoPay" class="toggle-label">Include for no pay</label>
      <input id="includedForNoPay" type="checkbox" formControlName="includedForNoPay" />
      <label for="includedForPh" class="toggle-label">Include for PH</label>
      <input id="includedForPh" type="checkbox" formControlName="includedForPh" />
      <label for="includeForAllowance" class="toggle-label">Include for allowances (payment on PH and day-off)</label>
      <input id="includeForAllowance" type="checkbox" formControlName="includeForAllowance" />
      <button type="button" class="ui-button-warning" (click)="saveSelected()" [disabled]="submitting()">Save</button>
      <!-- TODO(p:commandButton event=action onclick=if (!confirm(&#39;Are you sure you want to delete this record?&#39;)) return false; process=btnDelete update=gpDetail lstSelect) bound to paysheetComponentController.delete: ajax_process_target_unresolved:btnDelete -->
      <!-- TODO(f:ajax event= process=lstSelect update=gpDetail btnDelete) bound to paysheetComponentController.current: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=btnSave gpDetail update=lstSelect gpDetail &#64;form) bound to paysheetComponentController.saveSelected: ajax_process_target_unresolved:btnSave -->
    </form>
  `,
})
export class HrPaysheetComponentComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paysheetComponentTypesUserDefindedOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    name: [''],
    orderNo: [0],
    componentType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    includedForEpf: [false],
    includedForEtf: [false],
    includedForPayTax: [false],
    includedForOt: [false],
    includedForNoPay: [false],
    includedForPh: [false],
    includeForAllowance: [false],
  });


  protected enumController: { paysheetComponentTypesUserDefinded: Record<string, string>[] } = { paysheetComponentTypesUserDefinded: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly paysheetComponentControllerApi: PaysheetComponentControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.enumControllerApi.getPaysheetComponentTypesUserDefinded().subscribe({
      next: (value) => { this.enumController.paysheetComponentTypesUserDefinded = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paysheetComponentTypesUserDefinded', error); },
    });
    this.enumControllerApi.getPaysheetComponentTypesUserDefinded().subscribe({
      next: (value) => { this.paysheetComponentTypesUserDefindedOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paysheetComponentTypesUserDefinded items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('componentType', this.paysheetComponentTypesUserDefindedOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentComponentType: this.form.getRawValue().componentType, currentIncludeForAllowance: this.form.getRawValue().includeForAllowance, currentIncludedForEpf: this.form.getRawValue().includedForEpf, currentIncludedForEtf: this.form.getRawValue().includedForEtf, currentIncludedForNoPay: this.form.getRawValue().includedForNoPay, currentIncludedForOt: this.form.getRawValue().includedForOt, currentIncludedForPayTax: this.form.getRawValue().includedForPayTax, currentIncludedForPh: this.form.getRawValue().includedForPh, currentName: this.form.getRawValue().name, currentOrderNo: this.form.getRawValue().orderNo } as unknown as PaysheetComponentControllerPrepareAddRequest;
    this.paysheetComponentControllerApi.prepareAdd(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('prepareAdd', error);
        this.submitting.set(false);
      },
    });
  }

  protected saveSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_target_unresolved:btnSave: paysheetComponentController.saveSelected
    // business logic not yet extracted for saveSelected — see eir::uir's module docs
    console.warn("saveSelected: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
