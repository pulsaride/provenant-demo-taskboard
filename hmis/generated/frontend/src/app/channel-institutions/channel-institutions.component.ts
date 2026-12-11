import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { InstitutionControllerApi } from '../api/institution-controller.api';
import { InstitutionControllerDeleteAgencyRequest, InstitutionControllerFormatAgentSerialRequest, InstitutionControllerPrepareAddAgencyRequest, InstitutionControllerSaveSelectedAgencyRequest } from '../api/models';

@Component({
  selector: 'app-channel-institutions',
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
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="selectText" type="text" formControlName="selectText" (keyup)="ajax_selectText_keyup()" />
      <!-- TODO(widget-attributes): attributes bound to selectText not reproduced: autocomplete -->
      <!-- TODO(widget): p:selectOneListbox bound to agency not emitted: widget_not_proven -->
      <button type="button" class="buttons" (click)="prepareAddAgency()" [disabled]="submitting()">Add </button>
      <button type="button" (click)="formatAgentSerial()" [disabled]="submitting()">Upadate Code</button>
      <button type="button" (click)="deleteAgency()" [disabled]="submitting()">Delete </button>
      <span>{{ displayValues.id }}</span>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="m-2" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="chequePrintingName" type="text" formControlName="chequePrintingName" class="m-2" />
      <!-- TODO(widget-attributes): attributes bound to chequePrintingName not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="institutionCode" type="text" formControlName="institutionCode" class="m-2" />
      <!-- TODO(widget-attributes): attributes bound to institutionCode not reproduced: autocomplete -->
      <!-- TODO(widget): output bound to institutionController.agency.institutionType not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="standardCreditLimit" type="text" formControlName="standardCreditLimit" class="m-2" />
      <!-- TODO(widget-attributes): attributes bound to standardCreditLimit not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="allowedCredit" type="text" formControlName="allowedCredit" class="m-2" />
      <!-- TODO(widget-attributes): attributes bound to allowedCredit not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="maxCreditLimit" type="text" formControlName="maxCreditLimit" class="m-2" />
      <!-- TODO(widget-attributes): attributes bound to maxCreditLimit not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="ballance" type="text" formControlName="ballance" class="m-2" />
      <!-- TODO(widget-attributes): attributes bound to ballance not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="phone" type="text" formControlName="phone" class="m-2" />
      <!-- TODO(widget-attributes): attributes bound to phone not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="descreption" formControlName="descreption" class="m-2"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="mobile" type="text" formControlName="mobile" class="m-2" />
      <!-- TODO(widget-attributes): attributes bound to mobile not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fax" type="text" formControlName="fax" class="m-2" />
      <!-- TODO(widget-attributes): attributes bound to fax not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="email" type="text" formControlName="email" class="m-2" />
      <!-- TODO(widget-attributes): attributes bound to email not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="address" type="text" formControlName="address" class="m-2" />
      <!-- TODO(widget-attributes): attributes bound to address not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="web" type="text" formControlName="web" class="m-2" />
      <!-- TODO(widget-attributes): attributes bound to web not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="inactive" type="checkbox" formControlName="inactive" />
      <!-- TODO(widget-attributes): attributes bound to inactive not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="m-2" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="phone" type="text" formControlName="phone" class="m-2" />
      <!-- TODO(widget-attributes): attributes bound to phone not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="mobile" type="text" formControlName="mobile" class="m-2" />
      <!-- TODO(widget-attributes): attributes bound to mobile not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="email" type="text" formControlName="email" class="m-2" />
      <!-- TODO(widget-attributes): attributes bound to email not reproduced: autocomplete -->
      <button type="button" class="buttons" (click)="saveSelectedAgency()" [disabled]="submitting()">Save </button>
      <!-- TODO(p:ajax event=change process=lstSelect update=gpDetail gpSelectButtons) bound to institutionController.agency: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ChannelInstitutionsComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { id: number } = { id: 0 };
  protected readonly form = this.fb.nonNullable.group({
    selectText: [''],
    name: [''],
    chequePrintingName: [''],
    institutionCode: [''],
    standardCreditLimit: [{ value: 0, disabled: true }],
    allowedCredit: [{ value: 0, disabled: true }],
    maxCreditLimit: [{ value: 0, disabled: true }],
    ballance: [{ value: 0, disabled: true }],
    phone: [''],
    descreption: [''],
    mobile: [''],
    fax: [''],
    email: [''],
    address: [''],
    web: [''],
    inactive: [false],
  });


  protected institutionController: { selectText: string | null } = { selectText: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly institutionControllerApi: InstitutionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.institutionControllerApi.getSelectText().subscribe({
      next: (value) => { this.institutionController.selectText = value; if (value != null) { this.form.patchValue({ selectText: value }); } },
      error: (error: unknown) => { console.error('institutionController.selectText', error); },
    });
  }

  protected prepareAddAgency(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { agencyAddress: this.form.getRawValue().address, agencyChequePrintingName: this.form.getRawValue().chequePrintingName, agencyContactPersonEmail: this.form.getRawValue().email, agencyContactPersonMobile: this.form.getRawValue().mobile, agencyContactPersonName: this.form.getRawValue().name, agencyContactPersonPhone: this.form.getRawValue().phone, agencyDescreption: this.form.getRawValue().descreption, agencyEmail: this.form.getRawValue().email, agencyFax: this.form.getRawValue().fax, agencyInactive: this.form.getRawValue().inactive, agencyInstitutionCode: this.form.getRawValue().institutionCode, agencyMobile: this.form.getRawValue().mobile, agencyName: this.form.getRawValue().name, agencyPhone: this.form.getRawValue().phone, agencyWeb: this.form.getRawValue().web, selectText: this.form.getRawValue().selectText } as unknown as InstitutionControllerPrepareAddAgencyRequest;
    this.institutionControllerApi.prepareAddAgency(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('prepareAddAgency', error);
        this.submitting.set(false);
      },
    });
  }

  protected formatAgentSerial(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { agencyAddress: this.form.getRawValue().address, agencyChequePrintingName: this.form.getRawValue().chequePrintingName, agencyContactPersonEmail: this.form.getRawValue().email, agencyContactPersonMobile: this.form.getRawValue().mobile, agencyContactPersonName: this.form.getRawValue().name, agencyContactPersonPhone: this.form.getRawValue().phone, agencyDescreption: this.form.getRawValue().descreption, agencyEmail: this.form.getRawValue().email, agencyFax: this.form.getRawValue().fax, agencyInactive: this.form.getRawValue().inactive, agencyInstitutionCode: this.form.getRawValue().institutionCode, agencyMobile: this.form.getRawValue().mobile, agencyName: this.form.getRawValue().name, agencyPhone: this.form.getRawValue().phone, agencyWeb: this.form.getRawValue().web, selectText: this.form.getRawValue().selectText } as unknown as InstitutionControllerFormatAgentSerialRequest;
    this.institutionControllerApi.formatAgentSerial(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('formatAgentSerial', error);
        this.submitting.set(false);
      },
    });
  }

  protected deleteAgency(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { agencyAddress: this.form.getRawValue().address, agencyChequePrintingName: this.form.getRawValue().chequePrintingName, agencyContactPersonEmail: this.form.getRawValue().email, agencyContactPersonMobile: this.form.getRawValue().mobile, agencyContactPersonName: this.form.getRawValue().name, agencyContactPersonPhone: this.form.getRawValue().phone, agencyDescreption: this.form.getRawValue().descreption, agencyEmail: this.form.getRawValue().email, agencyFax: this.form.getRawValue().fax, agencyInactive: this.form.getRawValue().inactive, agencyInstitutionCode: this.form.getRawValue().institutionCode, agencyMobile: this.form.getRawValue().mobile, agencyName: this.form.getRawValue().name, agencyPhone: this.form.getRawValue().phone, agencyWeb: this.form.getRawValue().web, selectText: this.form.getRawValue().selectText } as unknown as InstitutionControllerDeleteAgencyRequest;
    this.institutionControllerApi.deleteAgency(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('deleteAgency', error);
        this.submitting.set(false);
      },
    });
  }

  protected saveSelectedAgency(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { agencyAddress: this.form.getRawValue().address, agencyChequePrintingName: this.form.getRawValue().chequePrintingName, agencyContactPersonEmail: this.form.getRawValue().email, agencyContactPersonMobile: this.form.getRawValue().mobile, agencyContactPersonName: this.form.getRawValue().name, agencyContactPersonPhone: this.form.getRawValue().phone, agencyDescreption: this.form.getRawValue().descreption, agencyEmail: this.form.getRawValue().email, agencyFax: this.form.getRawValue().fax, agencyInactive: this.form.getRawValue().inactive, agencyInstitutionCode: this.form.getRawValue().institutionCode, agencyMobile: this.form.getRawValue().mobile, agencyName: this.form.getRawValue().name, agencyPhone: this.form.getRawValue().phone, agencyWeb: this.form.getRawValue().web, selectText: this.form.getRawValue().selectText } as unknown as InstitutionControllerSaveSelectedAgencyRequest;
    this.institutionControllerApi.saveSelectedAgency(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('saveSelectedAgency', error);
        this.submitting.set(false);
      },
    });
  }

  protected ajax_selectText_keyup(): void {
    if (this.form.controls['selectText'].invalid) {
      this.form.controls['selectText'].markAsTouched();
      return;
    }
    const body: string = this.form.getRawValue().selectText;
    this.institutionControllerApi.fetchSelectedAgencys(body).subscribe({
      next: () => {
        this.reload_lstSelect();
      },
      error: (error: unknown) => {
        console.error('fetchSelectedAgencys', error);
      },
    });
  }

  private reload_lstSelect(): void {
  }
}
