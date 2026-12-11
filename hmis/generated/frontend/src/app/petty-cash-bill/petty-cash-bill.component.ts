import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { EnumControllerApi } from '../api/enum-controller.api';
import { PettyCashBillControllerApi } from '../api/petty-cash-bill-controller.api';
import { PettyCashType } from '../api/models';

@Component({
  selector: 'app-petty-cash-bill',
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
      <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">New Bill</button>
      <label class="mt-2">Petty-Cash Type</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="currentBillType" formControlName="currentBillType">
        <option [ngValue]="null">Select a Type</option>
        @for (item of pettyCashBillTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget): p:autoComplete bound to staff not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(widget): p:autoComplete bound to toDepartment not emitted: widget_attributes_unsupported (maxResults) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="person" type="text" formControlName="person" placeholder="Please Select the Person" />
      <!-- TODO(widget-attributes): attributes bound to person not reproduced: autocomplete_columns_not_carried, inputStyleClass, widgetVar -->
      <label>Title</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="title" formControlName="title">
        <option [ngValue]="null">Select Title</option>
        @for (item of titleOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to title not reproduced: class -->
      <label>Name</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <label>Gender</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="sex" formControlName="sex">
        <option [ngValue]="null">Select Sex</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
        <option value="Unknown">Unknown</option>
        <option value="Other">Other</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to sex not reproduced: class -->
      <label>Address</label>
      <!-- TODO(widget): p:autoComplete bound to area not emitted: widget_attributes_unsupported (maxResults) -->
      <label>Phone</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="phone" type="text" formControlName="phone" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to phone not reproduced: autocomplete, maxlength -->
      <button type="button" (click)="settlePreBill()" [disabled]="submitting()">Settle</button>
      <label>Payment Method</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod" (change)="ajax_paymentMethod_change()">
        @for (item of paymentMethodsForPettyCashBillingOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <label>Amount</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="netTotal" type="text" formControlName="netTotal" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete, onfocus -->
      <label class="mt-2">Petty Cash Voucher No</label>
      <!-- TODO(widget): p:inputText bound to financialYear not emitted: widget_attributes_unsupported (readonly) -->
      <label class="mt-2">-</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="invoiceNo" type="text" formControlName="invoiceNo" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to invoiceNo not reproduced: onfocus -->
      <label>Description</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="comments" formControlName="comments" class="w-100"></textarea>
      <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">New Bill</button>
      <dialog id="dlg_pettyCashConfigDialog">
        <header>Petty Cash Receipt Printer Configuration</header>
        <div class="row">
          <div class="col-12">
            <div class="card config-section">
              <div class="card-header"> Petty Cash Receipt Paper Settings </div>
              <div class="card-body">
                <div class="mb-3">
                  <label for="pettyCashPosPaper" class="ms-2">POS/5.5 inch Paper Format</label>
                  <input id="pettyCashPosPaper" type="checkbox" formControlName="pettyCashPosPaper" />
                  <small class="form-text text-muted d-block">Standard 5.5 inch thermal receipt format (Default)</small>
                </div>
                <div class="mb-3">
                  <label for="pettyCashA4Paper" class="ms-2">A4 Paper Format</label>
                  <input id="pettyCashA4Paper" type="checkbox" formControlName="pettyCashA4Paper" />
                  <small class="form-text text-muted d-block">A4 size paper format for detailed receipts</small>
                </div>
                <div class="mb-3">
                  <label for="pettyCashCustomPaper" class="ms-2">Custom Paper Format</label>
                  <input id="pettyCashCustomPaper" type="checkbox" formControlName="pettyCashCustomPaper" />
                  <small class="form-text text-muted d-block">Custom format for special printing requirements</small>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="row mt-4">
          <div class="col-12">
            <div class="card">
              <div class="card-body">
                <div class="ui-messages ui-widget" aria-live="polite" id="pettyCashConfigMessages">
                  @for (message of facesMessages.list(); track $index) {
                    <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
                      <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-messages-' + message.severity.toLowerCase() + '-detail'">{{ message.detail }}</span>}</li></ul>
                    </div>
                  }
                </div>
                <div class="d-flex justify-content-between align-items-center">
                  <div class="d-flex gap-2">
                    <button type="button" (click)="savePettyCashConfig()" [disabled]="submitting()">Apply &amp; Close</button>
                    <!-- TODO(ui_text): command_text_not_carried -->
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <button type="button" (click)="hide_pettyCashConfigDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:maximizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(p:ajax event=change process=&#64;this update=details) bound to currentBillType: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=itemSelect process=acPt) bound to pettyCashBillController.current.staff: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect process=acPt) bound to person: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:ajax event=change listener=#&#123;pettyCashBillController.listnerForPaymentMethodChange()&#125; process=&#64;this update=cash creditCard cheque slip eWallet) bound to paymentMethod: ajax_update_target_static:creditCard -->
      <!-- TODO(p:ajax event=change listener=#&#123;pettyCashBillController.listnerForPaymentMethodChange()&#125; process=&#64;this update=cash creditCard cheque slip eWallet) bound to paymentMethod: ajax_update_target_static:cheque -->
      <!-- TODO(p:ajax event=change listener=#&#123;pettyCashBillController.listnerForPaymentMethodChange()&#125; process=&#64;this update=cash creditCard cheque slip eWallet) bound to paymentMethod: ajax_update_target_static:slip -->
      <!-- TODO(p:ajax event=change listener=#&#123;pettyCashBillController.listnerForPaymentMethodChange()&#125; process=&#64;this update=cash creditCard cheque slip eWallet) bound to paymentMethod: ajax_update_target_static:cash -->
      <!-- TODO(p:ajax event=change listener=#&#123;pettyCashBillController.listnerForPaymentMethodChange()&#125; process=&#64;this update=cash creditCard cheque slip eWallet) bound to paymentMethod: ajax_update_target_static:eWallet -->
      <!-- TODO(p:commandButton class=ui-button-secondary mx-1 event=action onclick=PF(&#39;pettyCashConfigDialog&#39;).show();) bound to offset:25063: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=open listener=#&#123;pharmacyConfigController.loadCurrentConfig&#125; update=pettyCashConfigForm) bound to offset:29526: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;pettyCashConfigDialog&#39;).hide(); return false;) bound to offset:33373: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;pettyCashConfigDialog&#39;).hide(); return false;) bound to offset:33373: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class PettyCashBillComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly pettyCashBillTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly titleOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly paymentMethodsForPettyCashBillingOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    currentBillType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    person: [''],
    title: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    name: [''],
    sex: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    phone: [''],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    netTotal: [0],
    invoiceNo: [''],
    comments: [''],
    pettyCashPosPaper: [false],
    pettyCashA4Paper: [false],
    pettyCashCustomPaper: [false],
  });


  protected enumController: { pettyCashBillTypes: Record<string, string>[]; paymentMethodsForPettyCashBilling: Record<string, string>[] } = { pettyCashBillTypes: [], paymentMethodsForPettyCashBilling: [] };

  protected pettyCashBillController: { currentBillType: PettyCashType | null; title: Record<string, string>[]; financialYear: string | null; invoiceNo: string | null } = { currentBillType: null, title: [], financialYear: null, invoiceNo: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly pettyCashBillControllerApi: PettyCashBillControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.pettyCashBillControllerApi.getCurrentBillType().subscribe({
      next: (value) => { this.pettyCashBillController.currentBillType = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pettyCashBillController.currentBillType', error); },
    });
    this.enumControllerApi.getPettyCashBillTypes().subscribe({
      next: (value) => { this.enumController.pettyCashBillTypes = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.pettyCashBillTypes', error); },
    });
    this.pettyCashBillControllerApi.getTitle().subscribe({
      next: (value) => { this.pettyCashBillController.title = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pettyCashBillController.title', error); },
    });
    this.enumControllerApi.getPaymentMethodsForPettyCashBilling().subscribe({
      next: (value) => { this.enumController.paymentMethodsForPettyCashBilling = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForPettyCashBilling', error); },
    });
    this.pettyCashBillControllerApi.getFinancialYear().subscribe({
      next: (value) => { this.pettyCashBillController.financialYear = value; /* TODO(read): scalar_control_not_proven: pettyCashBillController.financialYear */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pettyCashBillController.financialYear', error); },
    });
    this.pettyCashBillControllerApi.getInvoiceNo().subscribe({
      next: (value) => { this.pettyCashBillController.invoiceNo = value; if (value != null) { this.form.patchValue({ invoiceNo: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pettyCashBillController.invoiceNo', error); },
    });
    this.enumControllerApi.getPettyCashBillTypes().subscribe({
      next: (value) => { this.pettyCashBillTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.pettyCashBillTypes items', error); },
    });
    this.pettyCashBillControllerApi.getTitle().subscribe({
      next: (value) => { this.titleOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pettyCashBillController.title items', error); },
    });
    this.enumControllerApi.getPaymentMethodsForPettyCashBilling().subscribe({
      next: (value) => { this.paymentMethodsForPettyCashBillingOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForPettyCashBilling items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('paymentMethod', this.paymentMethodsForPettyCashBillingOptions(), (item) => item.value);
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
    this.pettyCashBillControllerApi.prepareNewBill().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('prepareNewBill', error);
        this.submitting.set(false);
      },
    });
  }

  protected settlePreBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: pettyCashBillController.settlePreBill
    // business logic not yet extracted for settlePreBill — see eir::uir's module docs
    console.warn("settlePreBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected savePettyCashConfig(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: pharmacyConfigController.savePettyCashConfig
    // business logic not yet extracted for savePettyCashConfig — see eir::uir's module docs
    console.warn("savePettyCashConfig: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_paymentMethod_change(): void {
    if (this.form.controls['paymentMethod'].invalid) {
      this.form.controls['paymentMethod'].markAsTouched();
      return;
    }
    this.pettyCashBillControllerApi.listnerForPaymentMethodChange().subscribe({
      next: () => {
        this.facesMessages.clear();
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('listnerForPaymentMethodChange', error);
      },
    });
  }

  protected show_pettyCashConfigDialog(): void {
    (document.getElementById('dlg_pettyCashConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_pettyCashConfigDialog(): void {
    (document.getElementById('dlg_pettyCashConfigDialog') as HTMLDialogElement | null)?.close();
  }
}
