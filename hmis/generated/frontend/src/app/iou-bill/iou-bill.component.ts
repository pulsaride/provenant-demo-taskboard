import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { AreaControllerApi } from '../api/area-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { IouBillControllerApi } from '../api/iou-bill-controller.api';

@Component({
  selector: 'app-iou-bill',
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
      <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">Clear &amp; Create New IOU Bill</button>
      <!-- TODO(widget): p:autoComplete bound to staff not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="person" type="text" formControlName="person" />
      <!-- TODO(widget-attributes): attributes bound to person not reproduced: autocomplete_columns_not_carried, class, inputStyleClass, widgetVar -->
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.sex }}</span>
      <span>{{ displayValues.address }}</span>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="title" formControlName="title">
        <option [ngValue]="null">Select Title</option>
        @for (item of titleOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to title not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="sex" formControlName="sex">
        <option [ngValue]="null">Select Sex</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
        <option value="Unknown">Unknown</option>
        <option value="Other">Other</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to sex not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="area" type="text" autocomplete="off" [value]="label_area()" (input)="suggest_area($any($event.target).value)" (blur)="blur_area()" />
      <ul role="listbox" [hidden]="suggestions_area().length === 0">@for (suggestion of suggestions_area(); track suggestion['value']) {<li role="option" (mousedown)="pick_area(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to area not reproduced: class, inputStyleClass -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="phone" type="text" formControlName="phone" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to phone not reproduced: autocomplete, maxlength -->
      <button type="button" (click)="settleIouCreateBill()" [disabled]="submitting()">Settle</button>
      <label>Payment Method</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        @for (item of paymentMethodsForIouOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <label>Payment Method Details</label>
      <label>Amount</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="netTotal" type="text" formControlName="netTotal" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete, onclick -->
      <label>IOU No</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="referenceNumber" type="text" formControlName="referenceNumber" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to referenceNumber not reproduced: autocomplete -->
      <label>Description</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="comments" formControlName="comments" class="w-100"></textarea>
      <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">Create New IOU</button>
      <!-- TODO(p:ajax event=tabChange listener=#&#123;iouBillController.onTabChange&#125; process=&#64;this) bound to offset:1627: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect process=acPt) bound to iouBillController.current.staff: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect process=acPt update=panSearch) bound to person: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:ajax event=change process=cmbPs update=gpPaymentMethodDetails) bound to paymentMethod: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class IouBillComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly titleOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly paymentMethodsForIouOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; sex: unknown; address: string } = { name: '', sex: null, address: '' };
  protected readonly form = this.fb.nonNullable.group({
    person: [''],
    title: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    name: [''],
    sex: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    area: [''],
    phone: [''],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    netTotal: [0],
    referenceNumber: [''],
    comments: [''],
  });


  protected enumController: { paymentMethodsForIou: Record<string, string>[] } = { paymentMethodsForIou: [] };

  protected iouBillController: { title: Record<string, string>[] } = { title: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly areaControllerApi: AreaControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly iouBillControllerApi: IouBillControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.iouBillControllerApi.getTitle().subscribe({
      next: (value) => { this.iouBillController.title = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('iouBillController.title', error); },
    });
    this.enumControllerApi.getPaymentMethodsForIou().subscribe({
      next: (value) => { this.enumController.paymentMethodsForIou = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForIou', error); },
    });
    this.iouBillControllerApi.getTitle().subscribe({
      next: (value) => { this.titleOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('iouBillController.title items', error); },
    });
    this.enumControllerApi.getPaymentMethodsForIou().subscribe({
      next: (value) => { this.paymentMethodsForIouOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForIou items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('paymentMethod', this.paymentMethodsForIouOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected prepareNewBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: iouBillController.prepareNewBill
    // business logic not yet extracted for prepareNewBill — see eir::uir's module docs
    console.warn("prepareNewBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected settleIouCreateBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: iouBillController.settleIouCreateBill
    // business logic not yet extracted for settleIouCreateBill — see eir::uir's module docs
    console.warn("settleIouCreateBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected readonly suggestions_area = signal<readonly Record<string, string>[]>([]);
  protected readonly label_area = signal<string>('');

  protected suggest_area(text: string): void {
    this.label_area.set(text);
    this.form.get('area')?.setValue('');
    if (text.length < 1) {
      this.suggestions_area.set([]);
      return;
    }
    this.areaControllerApi.getCompleteArea({ query: text }).subscribe({
      next: (list) => this.suggestions_area.set(list ?? []),
      error: (error: unknown) => console.error('completeArea', error),
    });
  }

  protected pick_area(suggestion: Record<string, string>): void {
    this.label_area.set(suggestion['label']);
    this.form.get('area')?.setValue(suggestion['value']);
    this.suggestions_area.set([]);
  }

  protected blur_area(): void {
    this.suggestions_area.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('area')?.value === '') {
      this.label_area.set('');
    }
  }
}
