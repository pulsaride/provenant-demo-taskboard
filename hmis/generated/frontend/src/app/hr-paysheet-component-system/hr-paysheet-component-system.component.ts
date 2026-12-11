import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { EnumControllerApi } from '../api/enum-controller.api';
import { PaysheetComponentSystemControllerApi } from '../api/paysheet-component-system-controller.api';
import { PaysheetComponentSystemControllerPrepareAddRequest } from '../api/models';

@Component({
  selector: 'app-hr-paysheet-component-system',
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
      <div class="ui-growl ui-widget" id="growlMsg">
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
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" placeholder="Component name" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="orderNo" type="text" formControlName="orderNo" placeholder="e.g. 1" />
      <!-- TODO(widget-attributes): attributes bound to orderNo not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="componentType" formControlName="componentType">
        <!-- TODO(options): not emitted: literal_value_type_unproven -->
        @for (item of paysheetComponentTypesSystemDefindedOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="includedForEpf" type="checkbox" formControlName="includedForEpf" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="includedForEtf" type="checkbox" formControlName="includedForEtf" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="includedForPayTax" type="checkbox" formControlName="includedForPayTax" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="includedForOt" type="checkbox" formControlName="includedForOt" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="includedForNoPay" type="checkbox" formControlName="includedForNoPay" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="includedForPh" type="checkbox" formControlName="includedForPh" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="includeForAllowance" type="checkbox" formControlName="includeForAllowance" />
      <button type="button" class="ui-button-warning" (click)="saveSelected()" [disabled]="submitting()">Save</button>
      <!-- TODO(p:commandButton event=action onclick=if (!confirm(&#39;Are you sure you want to delete this record?&#39;)) return false; process=btnDelete update=gpDetail lstSelect btnDelete) bound to paysheetComponentSystemController.delete: ajax_process_target_unresolved:btnDelete -->
      <!-- TODO(f:ajax event= process=lstSelect update=gpDetail btnDelete) bound to paysheetComponentSystemController.current: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=btnSave gpDetail update=lstSelect gpDetail &#64;form) bound to paysheetComponentSystemController.saveSelected: ajax_process_target_unresolved:btnSave -->
    </form>
  `,
})
export class HrPaysheetComponentSystemComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paysheetComponentTypesSystemDefindedOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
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


  protected enumController: { paysheetComponentTypesSystemDefinded: Record<string, string>[] } = { paysheetComponentTypesSystemDefinded: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly paysheetComponentSystemControllerApi: PaysheetComponentSystemControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.enumControllerApi.getPaysheetComponentTypesSystemDefinded().subscribe({
      next: (value) => { this.enumController.paysheetComponentTypesSystemDefinded = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paysheetComponentTypesSystemDefinded', error); },
    });
    this.enumControllerApi.getPaysheetComponentTypesSystemDefinded().subscribe({
      next: (value) => { this.paysheetComponentTypesSystemDefindedOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paysheetComponentTypesSystemDefinded items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('componentType', this.paysheetComponentTypesSystemDefindedOptions(), (item) => item.value);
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
    const body = { currentComponentType: this.form.getRawValue().componentType, currentIncludeForAllowance: this.form.getRawValue().includeForAllowance, currentIncludedForEpf: this.form.getRawValue().includedForEpf, currentIncludedForEtf: this.form.getRawValue().includedForEtf, currentIncludedForNoPay: this.form.getRawValue().includedForNoPay, currentIncludedForOt: this.form.getRawValue().includedForOt, currentIncludedForPayTax: this.form.getRawValue().includedForPayTax, currentIncludedForPh: this.form.getRawValue().includedForPh, currentName: this.form.getRawValue().name, currentOrderNo: this.form.getRawValue().orderNo } as unknown as PaysheetComponentSystemControllerPrepareAddRequest;
    this.paysheetComponentSystemControllerApi.prepareAdd(body).subscribe({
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
    // TODO(call): ajax_process_target_unresolved:btnSave: paysheetComponentSystemController.saveSelected
    // business logic not yet extracted for saveSelected — see eir::uir's module docs
    console.warn("saveSelected: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
