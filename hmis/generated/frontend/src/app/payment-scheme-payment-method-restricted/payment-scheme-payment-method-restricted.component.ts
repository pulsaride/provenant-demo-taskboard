import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { EnumControllerApi } from '../api/enum-controller.api';
import { PaymentSchemeControllerApi } from '../api/payment-scheme-controller.api';
import { PaymentSchemeControllerCreateRestrictedPaymentMethodsRequest, PaymentSchemeControllerDeleteRestrictedPaymentMethodRequest, PaymentSchemeControllerPrepareAddRestrictedPaymentMethodRequest, PaymentSchemeControllerResetRestrictedPaymentMethodFormRequest, PaymentSchemeControllerSaveSelectedRestrictedPaymentMethodRequest } from '../api/models';

@Component({
  selector: 'app-payment-scheme-payment-method-restricted',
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
      <div class="ui-growl ui-widget" id="growlRestricted">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
            </div>
          </div>
        }
      </div>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="current" formControlName="current" (change)="ajax_current_change()">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of itemsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to current not reproduced: title -->
      <!-- TODO(widget): p:selectOneListbox bound to currentRestrictedPaymentMethod not emitted: widget_not_proven -->
      <button type="button" class="ui-button-info ui-button-outlined" (click)="prepareAddRestrictedPaymentMethod()" [disabled]="submitting()">New </button>
      <button type="button" class="ui-button-danger" (click)="deleteRestrictedPaymentMethod()" [disabled]="submitting()">Delete </button>
      <button type="button" class="ui-button-secondary ui-button-outlined" (click)="resetRestrictedPaymentMethodForm()" [disabled]="submitting()">Reset </button>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of paymentMethodsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: title -->
      <button type="button" class="ui-button-success" (click)="saveSelectedRestrictedPaymentMethod()" [disabled]="submitting()">Save </button>
      <!-- TODO(p:ajax event= update=:frmRestricted:gpDetail) bound to paymentSchemeController.currentRestrictedPaymentMethod: ajax_owner_not_emitted -->
    </form>
  `,
})
export class PaymentSchemePaymentMethodRestrictedComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly paymentMethodsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    current: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected paymentSchemeController: { items: Record<string, string>[] } = { items: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly paymentSchemeControllerApi: PaymentSchemeControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.paymentSchemeControllerApi.getItems().subscribe({
      next: (value) => { this.paymentSchemeController.items = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('paymentSchemeController.items', error); },
    });
    this.paymentSchemeControllerApi.getItems().subscribe({
      next: (value) => { this.itemsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('paymentSchemeController.items items', error); },
    });
    this.enumControllerApi.getPaymentMethods$2().subscribe({
      next: (value) => { this.paymentMethodsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethods~2 items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('current', this.itemsOptions(), (item) => item.value);
    this.defaultFirstOption('paymentMethod', this.paymentMethodsOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected prepareAddRestrictedPaymentMethod(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { current: this.form.getRawValue().current, currentRestrictedPaymentMethodPaymentMethod: this.form.getRawValue().paymentMethod } as unknown as PaymentSchemeControllerPrepareAddRestrictedPaymentMethodRequest;
    this.paymentSchemeControllerApi.prepareAddRestrictedPaymentMethod(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('prepareAddRestrictedPaymentMethod', error);
        this.submitting.set(false);
      },
    });
  }

  protected deleteRestrictedPaymentMethod(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { current: this.form.getRawValue().current, currentRestrictedPaymentMethodPaymentMethod: this.form.getRawValue().paymentMethod } as unknown as PaymentSchemeControllerDeleteRestrictedPaymentMethodRequest;
    this.paymentSchemeControllerApi.deleteRestrictedPaymentMethod(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('deleteRestrictedPaymentMethod', error);
        this.submitting.set(false);
      },
    });
  }

  protected resetRestrictedPaymentMethodForm(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { current: this.form.getRawValue().current, currentRestrictedPaymentMethodPaymentMethod: this.form.getRawValue().paymentMethod } as unknown as PaymentSchemeControllerResetRestrictedPaymentMethodFormRequest;
    this.paymentSchemeControllerApi.resetRestrictedPaymentMethodForm(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('resetRestrictedPaymentMethodForm', error);
        this.submitting.set(false);
      },
    });
  }

  protected saveSelectedRestrictedPaymentMethod(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { current: this.form.getRawValue().current, currentRestrictedPaymentMethodPaymentMethod: this.form.getRawValue().paymentMethod } as unknown as PaymentSchemeControllerSaveSelectedRestrictedPaymentMethodRequest;
    this.paymentSchemeControllerApi.saveSelectedRestrictedPaymentMethod(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_frmRestricted();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('saveSelectedRestrictedPaymentMethod', error);
        this.submitting.set(false);
      },
    });
  }

  protected ajax_current_change(): void {
    if (this.form.controls['current'].invalid) {
      this.form.controls['current'].markAsTouched();
      return;
    }
    const body = { current: this.form.getRawValue().current } as unknown as PaymentSchemeControllerCreateRestrictedPaymentMethodsRequest;
    this.paymentSchemeControllerApi.createRestrictedPaymentMethods(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_frmRestricted();
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('createRestrictedPaymentMethods', error);
      },
    });
  }

  private reload_frmRestricted(): void {
    this.paymentSchemeControllerApi.getItems().subscribe({
      next: (value) => { this.paymentSchemeController.items = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('paymentSchemeController.items', error); },
    });
  }
}
