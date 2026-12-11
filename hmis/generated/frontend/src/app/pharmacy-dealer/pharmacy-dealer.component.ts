import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { DealerControllerApi } from '../api/dealer-controller.api';
import { DealerControllerGenerateCodeForDealorRequest, DealerControllerPrepareAddRequest, DealerControllerSaveSelectedRequest } from '../api/models';

@Component({
  selector: 'app-pharmacy-dealer',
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
      <div class="ui-growl ui-widget" id="msg">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
            </div>
          </div>
        }
      </div>
      <button type="button" (click)="prepareAdd()" [disabled]="submitting()">Add </button>
      <!-- TODO(widget): p:command bound to delete not emitted: command_script_not_carried:onclick -->
      <!-- TODO(widget): p:selectOneListbox bound to current not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="qbSupplierName" type="text" formControlName="qbSupplierName" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to qbSupplierName not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="code" type="text" formControlName="code" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="institutionCode" type="text" formControlName="institutionCode" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to institutionCode not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="address" type="text" formControlName="address" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to address not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="phone" type="text" formControlName="phone" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to phone not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="mobile" type="text" formControlName="mobile" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to mobile not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="email" type="text" formControlName="email" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to email not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="web" type="text" formControlName="web" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to web not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fax" type="text" formControlName="fax" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to fax not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="contactPersonName" type="text" formControlName="contactPersonName" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to contactPersonName not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="paymentCompanyName" type="text" formControlName="paymentCompanyName" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to paymentCompanyName not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="bankName" type="text" formControlName="bankName" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to bankName not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="branchName" type="text" formControlName="branchName" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to branchName not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="accountNo" type="text" formControlName="accountNo" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to accountNo not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="legalCompany" type="text" formControlName="legalCompany" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to legalCompany not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="inactive" formControlName="inactive">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to inactive not reproduced: class -->
      <button type="button" (click)="generateCodeForDealor()" [disabled]="submitting()">Generate Code </button>
      <button type="button" (click)="saveSelected()" [disabled]="submitting()">Save </button>
      <!-- TODO(p:commandButton class=w-25 ui-button-success event=action process=btnAdd update=lstSelect gpDetail) bound to dealerController.prepareAdd: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class= m-1 ui-button-danger w-25 event=action onclick=if (!confirm(&#39;Are you sure you want to delete this record?&#39;))                                                      return false; process=btnDelete update=lstSelect gpDetail msg) bound to dealerController.delete: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event= process=lstSelect update=gpDetail) bound to dealerController.current: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class= m-1 ui-button-success w-25 event=action process=generateCode gpDetail update=gpDetail) bound to dealerController.generateCodeForDealor: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class= m-1 ui-button-warning w-25 event=action process=btnSave gpDetail update=lstSelect msg) bound to dealerController.saveSelected: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class PharmacyDealerComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    name: [''],
    qbSupplierName: [''],
    code: [''],
    institutionCode: [''],
    address: [''],
    phone: [''],
    mobile: [''],
    email: [''],
    web: [''],
    fax: [''],
    contactPersonName: [''],
    paymentCompanyName: [''],
    bankName: [''],
    branchName: [''],
    accountNo: [''],
    legalCompany: [''],
    inactive: [false],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly dealerControllerApi: DealerControllerApi,
  ) {}

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentAddress: this.form.getRawValue().address, currentFax: this.form.getRawValue().fax, currentInstitutionCode: this.form.getRawValue().institutionCode, currentName: this.form.getRawValue().name, currentPhone: this.form.getRawValue().phone } as unknown as DealerControllerPrepareAddRequest;
    this.dealerControllerApi.prepareAdd(body).subscribe({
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

  protected generateCodeForDealor(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentAccountNo: this.form.getRawValue().accountNo, currentAddress: this.form.getRawValue().address, currentBankName: this.form.getRawValue().bankName, currentBranchName: this.form.getRawValue().branchName, currentCode: this.form.getRawValue().code, currentContactPersonName: this.form.getRawValue().contactPersonName, currentEmail: this.form.getRawValue().email, currentFax: this.form.getRawValue().fax, currentInactive: this.form.getRawValue().inactive, currentInstitutionCode: this.form.getRawValue().institutionCode, currentLegalCompany: this.form.getRawValue().legalCompany, currentMobile: this.form.getRawValue().mobile, currentName: this.form.getRawValue().name, currentPaymentCompanyName: this.form.getRawValue().paymentCompanyName, currentPhone: this.form.getRawValue().phone, currentQbSupplierName: this.form.getRawValue().qbSupplierName, currentWeb: this.form.getRawValue().web } as unknown as DealerControllerGenerateCodeForDealorRequest;
    this.dealerControllerApi.generateCodeForDealor(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('generateCodeForDealor', error);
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
    const body = { currentAddress: this.form.getRawValue().address, currentFax: this.form.getRawValue().fax, currentInstitutionCode: this.form.getRawValue().institutionCode, currentName: this.form.getRawValue().name, currentPhone: this.form.getRawValue().phone } as unknown as DealerControllerSaveSelectedRequest;
    this.dealerControllerApi.saveSelected(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('saveSelected', error);
        this.submitting.set(false);
      },
    });
  }
}
