import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { CreditCompanyBillSearchApi } from '../api/credit-company-bill-search.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-credit-company-bill-cancel',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g59') && gates.gate('g1')) {
        <app-ezcomp-login></app-ezcomp-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g61')) {
        <app-menu></app-menu>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g60')) {
        <app-admin-change-password></app-admin-change-password>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1521')) {
        <app-my-authenticator></app-my-authenticator>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1518')) {
        <app-select-department></app-select-department>
      }
      @if (gates.gate('g66') && gates.gate('g1515')) {
        <app-first-login></app-first-login>
      }
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="comment" type="text" formControlName="comment" placeholder="Enter a comment" />
      <button type="button" (click)="cancelBill()" [disabled]="submitting()">Cancel</button>
      <span>{{ displayValues.label }}</span>
      <label>Company Name:</label>
      <label>Bill No :</label>
      <span>{{ displayValues.deptId }}</span>
      <label>Net Total :</label>
      <span>{{ displayValues.netTotal }}</span>
      <!-- TODO(widget): p:dataTable bound to creditCompanyBillSearch.billItems not emitted: table_attributes_unsupported (column:headerText) -->
      <dialog id="dlg_creditSettlementCancellationConfigDialog">
        <header>Credit Settlement Cancellation Printer Configuration</header>
        <div class="row">
          <div class="col-12">
            <div class="card config-section">
              <div class="card-header">
                <h6><i class="fas fa-file-alt"></i> Credit Settlement Cancellation Paper Settings</h6>
              </div>
              <div class="card-body">
                <div class="mb-3">
                  <label for="creditSettlementCancellationA4" class="ms-2">A4 Paper Format</label>
                  <input id="creditSettlementCancellationA4" type="checkbox" formControlName="creditSettlementCancellationA4" />
                  <small class="form-text text-muted d-block">Use standard A4 paper format for credit settlement cancellation receipts</small>
                </div>
                <div class="mb-3">
                  <label for="creditSettlementCancellationPos" class="ms-2">POS Paper Format</label>
                  <input id="creditSettlementCancellationPos" type="checkbox" formControlName="creditSettlementCancellationPos" />
                  <small class="form-text text-muted d-block">Use POS thermal printer paper format for credit settlement cancellation receipts</small>
                </div>
                <div class="mb-3">
                  <label for="creditSettlementCancellationFiveFive" class="ms-2">Five Five Paper Format</label>
                  <input id="creditSettlementCancellationFiveFive" type="checkbox" formControlName="creditSettlementCancellationFiveFive" />
                  <small class="form-text text-muted d-block">Use 5.5 inch paper format for credit settlement cancellation receipts</small>
                </div>
                <div class="mb-3">
                  <label for="creditSettlementCancellationCustom1" class="ms-2">Custom Format 1</label>
                  <input id="creditSettlementCancellationCustom1" type="checkbox" formControlName="creditSettlementCancellationCustom1" />
                  <small class="form-text text-muted d-block">Use first custom paper format for credit settlement cancellation receipts</small>
                </div>
                <div class="mb-3">
                  <label for="creditSettlementCancellationCustom2" class="ms-2">Custom Format 2</label>
                  <input id="creditSettlementCancellationCustom2" type="checkbox" formControlName="creditSettlementCancellationCustom2" />
                  <small class="form-text text-muted d-block">Use second custom paper format for credit settlement cancellation receipts</small>
                </div>
                <div class="mb-3">
                  <label for="creditSettlementCancellationCustom3" class="ms-2">Custom Format 3</label>
                  <input id="creditSettlementCancellationCustom3" type="checkbox" formControlName="creditSettlementCancellationCustom3" />
                  <small class="form-text text-muted d-block">Use third custom paper format for credit settlement cancellation receipts</small>
                </div>
                <div class="mb-3">
                  <label for="creditSettlementCancellationPosHeader" class="ms-2">POS with Header Format</label>
                  <input id="creditSettlementCancellationPosHeader" type="checkbox" formControlName="creditSettlementCancellationPosHeader" />
                  <small class="form-text text-muted d-block">Use POS paper with header space for credit settlement cancellation receipts</small>
                </div>
                <div class="mb-3">
                  <label for="creditSettlementCancellationPosCustom1" class="ms-2">POS Custom 1 Format</label>
                  <input id="creditSettlementCancellationPosCustom1" type="checkbox" formControlName="creditSettlementCancellationPosCustom1" />
                  <small class="form-text text-muted d-block">Use POS custom format 1 for credit settlement cancellation receipts</small>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="row mt-4">
          <div class="col-12">
            <div class="card">
              <div class="card-body">
                <div class="ui-messages ui-widget" aria-live="polite" id="creditSettlementCancellationConfigMessages">
                  @for (message of facesMessages.list(); track $index) {
                    <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
                      <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-messages-' + message.severity.toLowerCase() + '-detail'">{{ message.detail }}</span>}</li></ul>
                    </div>
                  }
                </div>
                <div class="d-flex justify-content-between align-items-center">
                  <div class="d-flex gap-2">
                    <button type="button" (click)="saveCreditSettlementCancellationConfig()" [disabled]="submitting()">Apply &amp; Close</button>
                    <!-- TODO(ui_text): command_text_not_carried -->
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <button type="button" (click)="hide_creditSettlementCancellationConfigDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:maximizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(p:commandButton class=ui-button-secondary mx-1 event=action onclick=PF(&#39;creditSettlementCancellationConfigDialog&#39;).show();) bound to offset:9216: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=open listener=#&#123;pharmacyConfigController.loadCurrentConfig&#125; update=creditSettlementCancellationConfigForm) bound to offset:15729: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;creditSettlementCancellationConfigDialog&#39;).hide(); return false;) bound to offset:23674: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;creditSettlementCancellationConfigDialog&#39;).hide(); return false;) bound to offset:23674: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class CreditCompanyBillCancelComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { label: string; deptId: string; netTotal: number } = { label: '', deptId: '', netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    comment: [''],
    creditSettlementCancellationA4: [false],
    creditSettlementCancellationPos: [false],
    creditSettlementCancellationFiveFive: [false],
    creditSettlementCancellationCustom1: [false],
    creditSettlementCancellationCustom2: [false],
    creditSettlementCancellationCustom3: [false],
    creditSettlementCancellationPosHeader: [false],
    creditSettlementCancellationPosCustom1: [false],
  });


  protected creditCompanyBillSearch: { comment: string | null; paymentMethod: PaymentMethod | null } = { comment: null, paymentMethod: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly creditCompanyBillSearchApi: CreditCompanyBillSearchApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-credit-credit-company-bill-cancel-xhtml');
    this.creditCompanyBillSearchApi.getComment().subscribe({
      next: (value) => { this.creditCompanyBillSearch.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } },
      error: (error: unknown) => { console.error('creditCompanyBillSearch.comment', error); },
    });
    this.creditCompanyBillSearchApi.getPaymentMethod().subscribe({
      next: (value) => { this.creditCompanyBillSearch.paymentMethod = value;  },
      error: (error: unknown) => { console.error('creditCompanyBillSearch.paymentMethod', error); },
    });
  }

  protected cancelBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body: string = this.form.getRawValue().comment;
    this.creditCompanyBillSearchApi.cancelBill(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('cancelBill', error);
        this.submitting.set(false);
      },
    });
  }

  protected saveCreditSettlementCancellationConfig(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: pharmacyConfigController.saveCreditSettlementCancellationConfig
    // business logic not yet extracted for saveCreditSettlementCancellationConfig — see eir::uir's module docs
    console.warn("saveCreditSettlementCancellationConfig: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_creditSettlementCancellationConfigDialog(): void {
    (document.getElementById('dlg_creditSettlementCancellationConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_creditSettlementCancellationConfigDialog(): void {
    (document.getElementById('dlg_creditSettlementCancellationConfigDialog') as HTMLDialogElement | null)?.close();
  }
}
