import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CreditCompanyControllerApi } from '../api/credit-company-controller.api';
import { CreditCompanyControllerPrepareAddRequest, CreditCompanyControllerSaveSelectedRequest } from '../api/models';

@Component({
  selector: 'app-credit-company',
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
      <button type="button" (click)="prepareAdd()" [disabled]="submitting()">Add New</button>
      <!-- TODO(widget): p:command bound to delete not emitted: command_script_not_carried:onclick -->
      <!-- TODO(widget): p:selectOneListbox bound to current not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="address" type="text" formControlName="address" class="w-100" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="mobile" type="text" formControlName="mobile" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to mobile not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fax" type="text" formControlName="fax" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to fax not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="email" type="text" formControlName="email" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to email not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="labBillDiscount" type="text" formControlName="labBillDiscount" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to labBillDiscount not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="opdBillDiscount" type="text" formControlName="opdBillDiscount" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to opdBillDiscount not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inwardDiscount" type="text" formControlName="inwardDiscount" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to inwardDiscount not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDiscount" type="text" formControlName="pharmacyDiscount" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to pharmacyDiscount not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="mobile" type="text" formControlName="mobile" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to mobile not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="email" type="text" formControlName="email" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to email not reproduced: autocomplete -->
      <button type="button" (click)="saveSelected()" [disabled]="submitting()">Save</button>
      <!-- TODO(p:commandButton class=ui-button-success event=action process=btnAdd update=gpDetail lstSelect) bound to creditCompanyController.prepareAdd: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class= m-1 ui-button-danger w-25 event=action onclick=if (!confirm(&#39;Are you sure you want to delete this record?&#39;))                                         return false; process=btnDelete update=gpDetail lstSelect) bound to creditCompanyController.delete: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event= process=lstSelect update=gpDetail) bound to creditCompanyController.current: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class= m-1 ui-button-warning w-25 event=action process=btnSave gpDetail update=lstSelect) bound to creditCompanyController.saveSelected: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class CreditCompanyComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    name: [''],
    address: [''],
    mobile: [''],
    fax: [''],
    email: [''],
    labBillDiscount: [0],
    opdBillDiscount: [0],
    inwardDiscount: [0],
    pharmacyDiscount: [0],
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly creditCompanyControllerApi: CreditCompanyControllerApi,
  ) {}

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentAddress: this.form.getRawValue().address, currentContactPersonEmail: this.form.getRawValue().email, currentContactPersonMobile: this.form.getRawValue().mobile, currentContactPersonName: this.form.getRawValue().name, currentEmail: this.form.getRawValue().email, currentFax: this.form.getRawValue().fax, currentInwardDiscount: this.form.getRawValue().inwardDiscount, currentLabBillDiscount: this.form.getRawValue().labBillDiscount, currentMobile: this.form.getRawValue().mobile, currentName: this.form.getRawValue().name, currentOpdBillDiscount: this.form.getRawValue().opdBillDiscount, currentPharmacyDiscount: this.form.getRawValue().pharmacyDiscount } as unknown as CreditCompanyControllerPrepareAddRequest;
    this.creditCompanyControllerApi.prepareAdd(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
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
    const body = { currentAddress: this.form.getRawValue().address, currentContactPersonEmail: this.form.getRawValue().email, currentContactPersonMobile: this.form.getRawValue().mobile, currentContactPersonName: this.form.getRawValue().name, currentEmail: this.form.getRawValue().email, currentFax: this.form.getRawValue().fax, currentInwardDiscount: this.form.getRawValue().inwardDiscount, currentLabBillDiscount: this.form.getRawValue().labBillDiscount, currentMobile: this.form.getRawValue().mobile, currentName: this.form.getRawValue().name, currentOpdBillDiscount: this.form.getRawValue().opdBillDiscount, currentPharmacyDiscount: this.form.getRawValue().pharmacyDiscount } as unknown as CreditCompanyControllerSaveSelectedRequest;
    this.creditCompanyControllerApi.saveSelected(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('saveSelected', error);
        this.submitting.set(false);
      },
    });
  }
}
