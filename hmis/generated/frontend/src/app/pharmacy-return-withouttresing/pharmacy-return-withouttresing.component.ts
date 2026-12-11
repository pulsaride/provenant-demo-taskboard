import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { PharmacyReturnwithouttresingApi } from '../api/pharmacy-returnwithouttresing.api';
import { UserSettingsControllerApi } from '../api/user-settings-controller.api';

@Component({
  selector: 'app-pharmacy-return-withouttresing',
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <div class="ui-messages ui-widget" aria-live="polite" id="messages">
        @for (message of facesMessages.list(); track $index) {
          <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
            <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-messages-' + message.severity.toLowerCase() + '-detail'">{{ message.detail }}</span>}</li></ul>
          </div>
        }
      </div>
      <button type="button" (click)="settleBill()" [disabled]="submitting()">Return Items</button>
      <button type="button" (click)="resetAll()" [disabled]="submitting()">New Bill</button>
      <!-- TODO(widget): call bound to pageAdminController.navigateToPageAdmin not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:autoComplete bound to stock not emitted: entity_converter_not_proven:converter_attribute (accesskey, converter, maxResults, queryDelay) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="qty" type="text" formControlName="qty" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to qty not reproduced: accesskey, autocomplete -->
      <label class="w-100">&#160;</label>
      <button type="button" (click)="addBillItem()" [disabled]="submitting()">Add</button>
      <!-- TODO(widget): p:inputText bound to netRate not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <!-- TODO(widget): p:inputText bound to retailsaleRate not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <!-- TODO(widget): p:inputText bound to netValue not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <!-- TODO(widget): p:dataTable bound to pharmacyReturnwithouttresing.preBill.billItems not emitted: table_attributes_unsupported (ajax, column:class, column:rendered, editable, sortBy) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyReturnWithouttressingItemVisible" type="checkbox" formControlName="pharmacyReturnWithouttressingItemVisible" />
      <label for="pharmacyReturnWithouttressingItemVisible">Item</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyReturnWithouttressingQtyVisible" type="checkbox" formControlName="pharmacyReturnWithouttressingQtyVisible" />
      <label for="pharmacyReturnWithouttressingQtyVisible">Qty</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyReturnWithouttressingReturnRateVisible" type="checkbox" formControlName="pharmacyReturnWithouttressingReturnRateVisible" />
      <label for="pharmacyReturnWithouttressingReturnRateVisible">Return Rate</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyReturnWithouttressingReturnValueVisible" type="checkbox" formControlName="pharmacyReturnWithouttressingReturnValueVisible" />
      <label for="pharmacyReturnWithouttressingReturnValueVisible">Return Value</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyReturnWithouttressingRetailRateVisible" type="checkbox" formControlName="pharmacyReturnWithouttressingRetailRateVisible" />
      <label for="pharmacyReturnWithouttressingRetailRateVisible">Retail Rate</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyReturnWithouttressingRetailValueVisible" type="checkbox" formControlName="pharmacyReturnWithouttressingRetailValueVisible" />
      <label for="pharmacyReturnWithouttressingRetailValueVisible">Retail Value</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyReturnWithouttressingExpiryVisible" type="checkbox" formControlName="pharmacyReturnWithouttressingExpiryVisible" />
      <label for="pharmacyReturnWithouttressingExpiryVisible">Expiry</label>
      <label>Supplier</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toInstitution" type="text" formControlName="toInstitution" placeholder="Supplier" />
      <!-- TODO(widget-attributes): attributes bound to toInstitution not reproduced: autocomplete_columns_not_carried, class, inputStyleClass -->
      <label>Comments</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="comments" formControlName="comments" class="w-100" placeholder="Comment" rows="3"></textarea>
      <label>Total</label>
      <span>{{ displayValues.total }}</span>
      <label>Discount</label>
      <!-- TODO(widget): p:inputText bound to discount not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <label>Return Value</label>
      <span>{{ displayValues.netTotal }}</span>
      <label>Sale Value</label>
      <span>{{ displayValues.saleValue }}</span>
      <!-- TODO(widget): call bound to billSearch.navigateToViewBillByAtomicBillTypeByBillId not emitted: endpoint_not_available -->
      <button type="button" (click)="resetAll()" [disabled]="submitting()">New Return</button>
      <dialog id="dlg_returnWithoutTresingConfigDialog">
        <header>Return Without Tresing Printer Configuration</header>
        <div class="row">
          <div class="col-12">
            <div class="card config-section">
              <div class="card-header">
                <h6><i class="fas fa-file-alt"></i> Return Without Tresing Paper Settings</h6>
              </div>
              <div class="card-body">
                <div class="mb-3">
                  <label for="returnWithoutTresingPosPaper" class="ms-2">POS Paper Format</label>
                  <input id="returnWithoutTresingPosPaper" type="checkbox" formControlName="returnWithoutTresingPosPaper" />
                  <small class="form-text text-muted d-block">Use POS paper format for return receipts</small>
                </div>
                <div class="mb-3">
                  <label for="returnWithoutTresingFiveFivePaper" class="ms-2">5.5 Inch Paper Format</label>
                  <input id="returnWithoutTresingFiveFivePaper" type="checkbox" formControlName="returnWithoutTresingFiveFivePaper" />
                  <small class="form-text text-muted d-block">Use 5.5 inch paper format for return receipts</small>
                </div>
                <div class="mb-3">
                  <label for="returnWithoutTresingA4Paper" class="ms-2">A4 Paper Format</label>
                  <input id="returnWithoutTresingA4Paper" type="checkbox" formControlName="returnWithoutTresingA4Paper" />
                  <small class="form-text text-muted d-block">Use A4 paper format for return receipts with detailed information</small>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="row mt-4">
          <div class="col-12">
            <div class="card">
              <div class="card-body">
                <div class="ui-messages ui-widget" aria-live="polite" id="returnWithoutTresingConfigMessages">
                  @for (message of facesMessages.list(); track $index) {
                    <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
                      <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-messages-' + message.severity.toLowerCase() + '-detail'">{{ message.detail }}</span>}</li></ul>
                    </div>
                  }
                </div>
                <div class="d-flex justify-content-between align-items-center">
                  <div class="d-flex gap-2">
                    <!-- TODO(ui_text): command_attribute_not_carried:oncomplete -->
                    <button type="button" (click)="saveReturnWithoutTresingConfig()" [disabled]="submitting()">Apply &amp; Close</button>
                    <!-- TODO(ui_text): command_text_not_carried -->
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <button type="button" (click)="hide_returnWithoutTresingConfigDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:maximizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <button type="button" routerLink="/pharmacy-return-withouttresing">pharmacy-return-withouttresing</button>
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;pharmacyReturnwithouttresing.handleSelect&#125; process=&#64;this update=txtQty txtRate txtRetailSale txtVal focusQty) bound to pharmacyReturnwithouttresing.stock: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;pharmacyReturnwithouttresing.calculateBillItemListner&#125; process=acStock txtQty :#&#123;p:resolveFirstComponentWithId(&#39;acDept&#39;,view).clientId&#125; update=txtRate txtRetailSale txtVal) bound to qty: ajax_process_target_unresolved:acStock -->
      <!-- TODO(p:ajax event=blur listener=#&#123;pharmacyReturnwithouttresing.calculateBillItemListner&#125; process=acStock txtQty :#&#123;p:resolveFirstComponentWithId(&#39;acDept&#39;,view).clientId&#125; update=txtRate txtVal txtRetailSale) bound to qty: ajax_process_target_unresolved:acStock -->
      <!-- TODO(p:ajax event=rowEdit listener=#&#123;pharmacyReturnwithouttresing.onEdit&#125; update=&#64;this gros :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;) bound to pharmacyReturnwithouttresing.preBill.billItems: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowEditCancel listener=#&#123;pharmacyReturnwithouttresing.onEdit&#125; update=&#64;this gros :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;) bound to pharmacyReturnwithouttresing.preBill.billItems: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;pharmacyReturnwithouttresing.calTotal()&#125; process=txtBillDiscount update=txtBillNetTotal) bound to pharmacyReturnwithouttresing.preBill.discount: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary mx-1 event=action onclick=PF(&#39;returnWithoutTresingConfigDialog&#39;).show();) bound to offset:31324: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=open listener=#&#123;pharmacyConfigController.loadCurrentConfig&#125; update=returnWithoutTresingConfigForm) bound to offset:34275: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-success event=action oncomplete=if (args &amp;&amp; !args.validationFailed) &#123; PF(&#39;returnWithoutTresingConfigDialog&#39;).hide(); &#125; process=&#64;form update=returnWithoutTresingConfigMessages :#&#123;p:resolveFirstComponentWithId(&#39;gpBillPreview&#39;,view).clientId&#125;) bound to pharmacyConfigController.saveReturnWithoutTresingConfig: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-success event=action oncomplete=if (args &amp;&amp; !args.validationFailed) &#123; PF(&#39;returnWithoutTresingConfigDialog&#39;).hide(); &#125; process=&#64;form update=returnWithoutTresingConfigMessages :#&#123;p:resolveFirstComponentWithId(&#39;gpBillPreview&#39;,view).clientId&#125;) bound to pharmacyConfigController.saveReturnWithoutTresingConfig: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;returnWithoutTresingConfigDialog&#39;).hide(); return false;) bound to offset:38404: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;returnWithoutTresingConfigDialog&#39;).hide(); return false;) bound to offset:38404: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class PharmacyReturnWithouttresingComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { total: number; netTotal: number; saleValue: number } = { total: 0, netTotal: 0, saleValue: 0 };
  protected readonly form = this.fb.nonNullable.group({
    qty: [0],
    pharmacyReturnWithouttressingItemVisible: [false],
    pharmacyReturnWithouttressingQtyVisible: [false],
    pharmacyReturnWithouttressingReturnRateVisible: [false],
    pharmacyReturnWithouttressingReturnValueVisible: [false],
    pharmacyReturnWithouttressingRetailRateVisible: [false],
    pharmacyReturnWithouttressingRetailValueVisible: [false],
    pharmacyReturnWithouttressingExpiryVisible: [false],
    toInstitution: [''],
    comments: [''],
    returnWithoutTresingPosPaper: [false],
    returnWithoutTresingFiveFivePaper: [false],
    returnWithoutTresingA4Paper: [false],
  });


  protected pharmacyReturnwithouttresing: { qty: number | null } = { qty: null };

  protected userSettingsController: { pharmacyReturnWithouttressingItemVisible: boolean | null; pharmacyReturnWithouttressingQtyVisible: boolean | null; pharmacyReturnWithouttressingReturnRateVisible: boolean | null; pharmacyReturnWithouttressingReturnValueVisible: boolean | null; pharmacyReturnWithouttressingRetailRateVisible: boolean | null; pharmacyReturnWithouttressingRetailValueVisible: boolean | null; pharmacyReturnWithouttressingExpiryVisible: boolean | null } = { pharmacyReturnWithouttressingItemVisible: null, pharmacyReturnWithouttressingQtyVisible: null, pharmacyReturnWithouttressingReturnRateVisible: null, pharmacyReturnWithouttressingReturnValueVisible: null, pharmacyReturnWithouttressingRetailRateVisible: null, pharmacyReturnWithouttressingRetailValueVisible: null, pharmacyReturnWithouttressingExpiryVisible: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly pharmacyReturnwithouttresingApi: PharmacyReturnwithouttresingApi,
    private readonly userSettingsControllerApi: UserSettingsControllerApi,
  ) {}
  // TODO(nav): outcome "/pharmacy/pharmacy_return_withouttresing" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/pharmacy_return_withouttresing.xhtml@1510)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/pharmacy_return_withouttresing.xhtml@31091)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/pharmacy_return_withouttresing.xhtml@31727)
  // TODO(nav): outcome "/admin/page_configuration_view?faces-redirect=true" -> /page-configuration-view; action method navigateToPageAdmin(literal): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_return_withouttresing.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method navigateToViewBillByAtomicBillTypeByBillId(path): argument binding unproven, no call emitted (source: src/main/webapp/pharmacy/pharmacy_return_withouttresing.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.pharmacyReturnwithouttresingApi.getQty().subscribe({
      next: (value) => { this.pharmacyReturnwithouttresing.qty = value; /* TODO(read): scalar_control_not_proven: pharmacyReturnwithouttresing.qty */ },
      error: (error: unknown) => { console.error('pharmacyReturnwithouttresing.qty', error); },
    });
    this.userSettingsControllerApi.getPharmacyReturnWithouttressingItemVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyReturnWithouttressingItemVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyReturnWithouttressingItemVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyReturnWithouttressingItemVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyReturnWithouttressingQtyVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyReturnWithouttressingQtyVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyReturnWithouttressingQtyVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyReturnWithouttressingQtyVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyReturnWithouttressingReturnRateVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyReturnWithouttressingReturnRateVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyReturnWithouttressingReturnRateVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyReturnWithouttressingReturnRateVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyReturnWithouttressingReturnValueVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyReturnWithouttressingReturnValueVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyReturnWithouttressingReturnValueVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyReturnWithouttressingReturnValueVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyReturnWithouttressingRetailRateVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyReturnWithouttressingRetailRateVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyReturnWithouttressingRetailRateVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyReturnWithouttressingRetailRateVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyReturnWithouttressingRetailValueVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyReturnWithouttressingRetailValueVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyReturnWithouttressingRetailValueVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyReturnWithouttressingRetailValueVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyReturnWithouttressingExpiryVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyReturnWithouttressingExpiryVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyReturnWithouttressingExpiryVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyReturnWithouttressingExpiryVisible', error); },
    });
  }

  protected settleBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacyReturnwithouttresing.settleBill
    // business logic not yet extracted for settleBill — see eir::uir's module docs
    console.warn("settleBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected resetAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacyReturnwithouttresing.resetAll
    // business logic not yet extracted for resetAll — see eir::uir's module docs
    console.warn("resetAll: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addBillItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacyReturnwithouttresing.addBillItem
    // business logic not yet extracted for addBillItem — see eir::uir's module docs
    console.warn("addBillItem: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveReturnWithoutTresingConfig(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: pharmacyConfigController.saveReturnWithoutTresingConfig
    // business logic not yet extracted for saveReturnWithoutTresingConfig — see eir::uir's module docs
    console.warn("saveReturnWithoutTresingConfig: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_returnWithoutTresingConfigDialog(): void {
    (document.getElementById('dlg_returnWithoutTresingConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_returnWithoutTresingConfigDialog(): void {
    (document.getElementById('dlg_returnWithoutTresingConfigDialog') as HTMLDialogElement | null)?.close();
  }
}
