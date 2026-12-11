import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { CashRecieveBillControllerApi } from '../api/cash-recieve-bill-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { CashRecieveBillControllerBhtCreditCompaniesView } from '../api/models';

@Component({
  selector: 'app-credit-compnay-bill-inward',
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
      <div class="ui-growl ui-widget" id="growl">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-growl' + '-detail'">{{ message.detail }}</span>}</div>
            </div>
          </div>
        }
      </div>
      <button type="button" (click)="settleBillBht()" [disabled]="submitting()">Settle</button>
      <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">New Bill</button>
      <button type="button" (click)="addToBht()" [disabled]="submitting()">Add</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="selectedBill" type="text" formControlName="selectedBill" placeholder="Type BHT No, Company or Patient Name" />
      <!-- TODO(widget-attributes): attributes bound to selectedBill not reproduced: autocomplete_columns_not_carried, class, inputStyleClass, validation_message:requiredMessage, widgetVar -->
      <!-- TODO(widget): p:inputText bound to netValue not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <!-- TODO(widget): p:inputText bound to netValue not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        @for (item of paymentMethodsWithoutCreditOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class, validation_message:requiredMessage -->
      <span>{{ displayValues.netTotal }}</span>
      <label>Description</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="comment" formControlName="comment" class="w-100" placeholder="Enter payment remarks if any" rows="2"></textarea>
      <!-- TODO(widget): p:dataTable bound to cashRecieveBillController.billItems not emitted: table_attributes_unsupported (column:headerText) -->
      <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">New Bill</button>
      <dialog id="dlg_wvDlgCreditCompanySelector">
        <header>Select Credit Company</header>
        <table>
          <thead>
            <tr>
              <th>Company Name</th>
              <th>Credit Limit</th>
              <th>Policy No</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            @for (ecc of cashRecieveBillController.bhtCreditCompanies; track $index) {
              <tr>
                <td>
                    {{ ecc.institution?.name }}
                </td>
                <td>
                    <!-- TODO(ui_text): cell_value_type_not_proven:double -->
                </td>
                <td>
                    {{ ecc.policyNo }}
                </td>
                <td>
                    <!-- TODO(ui_text): command_attribute_not_carried:oncomplete -->
      <!-- TODO(widget): p:command bound to selectBhtCreditCompany not emitted: row_command_not_carried:row_argument -->
                </td>
              </tr>
            }
            @if ((cashRecieveBillController.bhtCreditCompanies ?? []).length === 0) {
              <tr>
                <td colspan="4">No companies found</td>
              </tr>
            }
          </tbody>
        </table>
        <div class="d-flex justify-content-end mt-2"><!-- TODO(ui_text): command_text_not_carried --></div>
        <button type="button" (click)="hide_wvDlgCreditCompanySelector()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:draggable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:style -->
      <dialog id="dlg_statusDialog">
        <header>Processing</header>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:draggable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:commandButton class=ui-button-success event=action process=&#64;this cmbPs creditCard cheque slip txtComment update=&#64;form) bound to cashRecieveBillController.settleBillBht: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-warning event=action) bound to cashRecieveBillController.prepareNewBill: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class= ui-button-success event=action process=&#64;this acIx valToPay valPaying update=items tot valToPay valPaying growl) bound to cashRecieveBillController.addToBht: ajax_attribute_unsupported:class -->
      <!-- TODO(f:ajax event=itemSelect listener=#&#123;cashRecieveBillController.selectInwardCCBillBhtListener()&#125; process=&#64;this update=valPaying valToPay) bound to selectedBill: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:ajax event=change process=cmbPs update=creditCard cheque slip) bound to paymentMethod: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=ui-button-success event=action oncomplete=PF(&#39;wvDlgCreditCompanySelector&#39;).hide(); process=&#64;this update=dlgCreditCompanySelectorWrapper valToPay valPaying) bound to cashRecieveBillController.selectBhtCreditCompany: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;wvDlgCreditCompanySelector&#39;).hide(); return false;) bound to offset:19550: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;wvDlgCreditCompanySelector&#39;).hide(); return false;) bound to offset:19550: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class CreditCompnayBillInwardComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsWithoutCreditOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { netTotal: number } = { netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    selectedBill: ['', [Validators.required]],
    paymentMethod: [null, [Validators.required]], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    comment: [''],
  });


  protected cashRecieveBillController: { comment: string | null; bhtCreditCompanies: CashRecieveBillControllerBhtCreditCompaniesView[] } = { comment: null, bhtCreditCompanies: [] };

  protected enumController: { paymentMethodsWithoutCredit: Record<string, string>[] } = { paymentMethodsWithoutCredit: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly cashRecieveBillControllerApi: CashRecieveBillControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.enumControllerApi.getPaymentMethodsWithoutCredit().subscribe({
      next: (value) => { this.enumController.paymentMethodsWithoutCredit = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsWithoutCredit', error); },
    });
    this.cashRecieveBillControllerApi.getComment().subscribe({
      next: (value) => { this.cashRecieveBillController.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('cashRecieveBillController.comment', error); },
    });
    this.cashRecieveBillControllerApi.getBhtCreditCompanies().subscribe({
      next: (value) => { this.cashRecieveBillController.bhtCreditCompanies = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('cashRecieveBillController.bhtCreditCompanies', error); },
    });
    this.enumControllerApi.getPaymentMethodsWithoutCredit().subscribe({
      next: (value) => { this.paymentMethodsWithoutCreditOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsWithoutCredit items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('paymentMethod', this.paymentMethodsWithoutCreditOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected settleBillBht(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: cashRecieveBillController.settleBillBht
    // business logic not yet extracted for settleBillBht — see eir::uir's module docs
    console.warn("settleBillBht: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected prepareNewBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: cashRecieveBillController.prepareNewBill
    // business logic not yet extracted for prepareNewBill — see eir::uir's module docs
    console.warn("prepareNewBill: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/credit/credit_compnay_bill_inward.xhtml)
    this.submitting.set(false);
  }

  protected addToBht(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: cashRecieveBillController.addToBht
    // business logic not yet extracted for addToBht — see eir::uir's module docs
    console.warn("addToBht: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_wvDlgCreditCompanySelector(): void {
    (document.getElementById('dlg_wvDlgCreditCompanySelector') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_wvDlgCreditCompanySelector(): void {
    (document.getElementById('dlg_wvDlgCreditCompanySelector') as HTMLDialogElement | null)?.close();
  }

  protected show_statusDialog(): void {
    (document.getElementById('dlg_statusDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_statusDialog(): void {
    (document.getElementById('dlg_statusDialog') as HTMLDialogElement | null)?.close();
  }
}
