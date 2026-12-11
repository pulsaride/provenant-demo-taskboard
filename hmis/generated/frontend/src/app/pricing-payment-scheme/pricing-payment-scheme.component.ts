import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { PaymentSchemeControllerApi } from '../api/payment-scheme-controller.api';
import { PaymentSchemeControllerDuplicateSelectedRequest, PaymentSchemeControllerSaveSelectedRequest } from '../api/models';

@Component({
  selector: 'app-pricing-payment-scheme',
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
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
            </div>
          </div>
        }
      </div>
      <button type="button" (click)="prepareAdd()" [disabled]="submitting()">Add</button>
      <button type="button" (click)="delete()" [disabled]="submitting()">Delete </button>
      <button type="button" (click)="duplicateSelected()" [disabled]="submitting()">Duplicate </button>
      <button type="button" (click)="createPaymentSchemes()" [disabled]="submitting()">Refresh</button>
      <!-- TODO(widget): p:selectOneListbox bound to current not emitted: widget_not_proven -->
      <button type="button" (click)="saveSelected()" [disabled]="submitting()">Save </button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="w-100 my-1" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="printingName" type="text" formControlName="printingName" class="w-100 my-1" />
      <!-- TODO(widget-attributes): attributes bound to printingName not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="orderNo" type="text" formControlName="orderNo" class="w-100 my-1" />
      <!-- TODO(widget-attributes): attributes bound to orderNo not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="expiryDate" type="text" formControlName="expiryDate" />
      <!-- TODO(widget-attributes): attributes bound to expiryDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="validForPharmacy" type="checkbox" formControlName="validForPharmacy" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="validForBilledBills" type="checkbox" formControlName="validForBilledBills" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="validForChanneling" type="checkbox" formControlName="validForChanneling" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="validForInpatientBills" type="checkbox" formControlName="validForInpatientBills" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="department" type="text" autocomplete="off" [value]="label_department()" (input)="suggest_department($any($event.target).value)" (blur)="blur_department()" />
      <ul role="listbox" [hidden]="suggestions_department().length === 0">@for (suggestion of suggestions_department(); track suggestion['value']) {<li role="option" (mousedown)="pick_department(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="staffRequired" type="checkbox" formControlName="staffRequired" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="staffOrFamilyRequired" type="checkbox" formControlName="staffOrFamilyRequired" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="memberRequired" type="checkbox" formControlName="memberRequired" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="memberOrFamilyRequired" type="checkbox" formControlName="memberOrFamilyRequired" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="seniorCitizenRequired" type="checkbox" formControlName="seniorCitizenRequired" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pregnantMotherRequired" type="checkbox" formControlName="pregnantMotherRequired" />
      <!-- TODO(widget): output bound to paymentSchemeController.current.creater.webUserPerson.name not emitted: endpoint_not_available -->
      <span>{{ displayValues.createdAt }}</span>
      <!-- TODO(p:commandButton class=ui-button-success  event=action process=btnAdd update=gpDetail) bound to paymentSchemeController.prepareAdd: ajax_attribute_unsupported:class -->
      <!-- TODO(f:ajax event= process=lstSelect update=gpDetail) bound to paymentSchemeController.current: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-success event=action process=btnSave gpDetail update=lstSelect growl selectFocus gpDetail) bound to paymentSchemeController.saveSelected: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class PricingPaymentSchemeComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { createdAt: string } = { createdAt: '' };
  protected readonly form = this.fb.nonNullable.group({
    name: [''],
    printingName: [''],
    orderNo: [0],
    expiryDate: [null as string | null],
    validForPharmacy: [false],
    validForBilledBills: [false],
    validForChanneling: [false],
    validForInpatientBills: [false],
    department: [''],
    staffRequired: [false],
    staffOrFamilyRequired: [false],
    memberRequired: [false],
    memberOrFamilyRequired: [false],
    seniorCitizenRequired: [false],
    pregnantMotherRequired: [false],
  });


  protected paymentSchemeController: { items: Record<string, string>[] } = { items: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly paymentSchemeControllerApi: PaymentSchemeControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.paymentSchemeControllerApi.getItems().subscribe({
      next: (value) => { this.paymentSchemeController.items = value;  },
      error: (error: unknown) => { console.error('paymentSchemeController.items', error); },
    });
  }

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: paymentSchemeController.prepareAdd
    // business logic not yet extracted for prepareAdd — see eir::uir's module docs
    console.warn("prepareAdd: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected delete(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: paymentSchemeController.delete
    // business logic not yet extracted for delete — see eir::uir's module docs
    console.warn("delete: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected duplicateSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentDepartment: this.form.getRawValue().department, currentExpiryDate: this.form.getRawValue().expiryDate, currentMemberOrFamilyRequired: this.form.getRawValue().memberOrFamilyRequired, currentMemberRequired: this.form.getRawValue().memberRequired, currentName: this.form.getRawValue().name, currentOrderNo: this.form.getRawValue().orderNo, currentPregnantMotherRequired: this.form.getRawValue().pregnantMotherRequired, currentPrintingName: this.form.getRawValue().printingName, currentSeniorCitizenRequired: this.form.getRawValue().seniorCitizenRequired, currentStaffOrFamilyRequired: this.form.getRawValue().staffOrFamilyRequired, currentStaffRequired: this.form.getRawValue().staffRequired, currentValidForBilledBills: this.form.getRawValue().validForBilledBills, currentValidForChanneling: this.form.getRawValue().validForChanneling, currentValidForInpatientBills: this.form.getRawValue().validForInpatientBills, currentValidForPharmacy: this.form.getRawValue().validForPharmacy } as unknown as PaymentSchemeControllerDuplicateSelectedRequest;
    this.paymentSchemeControllerApi.duplicateSelected(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('duplicateSelected', error);
        this.submitting.set(false);
      },
    });
  }

  protected createPaymentSchemes(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.paymentSchemeControllerApi.createPaymentSchemes().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('createPaymentSchemes', error);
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
    const body = { currentDepartment: this.form.getRawValue().department, currentExpiryDate: this.form.getRawValue().expiryDate, currentMemberOrFamilyRequired: this.form.getRawValue().memberOrFamilyRequired, currentMemberRequired: this.form.getRawValue().memberRequired, currentName: this.form.getRawValue().name, currentOrderNo: this.form.getRawValue().orderNo, currentPregnantMotherRequired: this.form.getRawValue().pregnantMotherRequired, currentPrintingName: this.form.getRawValue().printingName, currentSeniorCitizenRequired: this.form.getRawValue().seniorCitizenRequired, currentStaffOrFamilyRequired: this.form.getRawValue().staffOrFamilyRequired, currentStaffRequired: this.form.getRawValue().staffRequired, currentValidForBilledBills: this.form.getRawValue().validForBilledBills, currentValidForChanneling: this.form.getRawValue().validForChanneling, currentValidForInpatientBills: this.form.getRawValue().validForInpatientBills, currentValidForPharmacy: this.form.getRawValue().validForPharmacy } as unknown as PaymentSchemeControllerSaveSelectedRequest;
    this.paymentSchemeControllerApi.saveSelected(body).subscribe({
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

  protected readonly suggestions_department = signal<readonly Record<string, string>[]>([]);
  protected readonly label_department = signal<string>('');

  protected suggest_department(text: string): void {
    this.label_department.set(text);
    this.form.get('department')?.setValue('');
    if (text.length < 1) {
      this.suggestions_department.set([]);
      return;
    }
    this.departmentControllerApi.getCompleteDept({ query: text }).subscribe({
      next: (list) => this.suggestions_department.set(list ?? []),
      error: (error: unknown) => console.error('completeDept', error),
    });
  }

  protected pick_department(suggestion: Record<string, string>): void {
    this.label_department.set(suggestion['label']);
    this.form.get('department')?.setValue(suggestion['value']);
    this.suggestions_department.set([]);
  }

  protected blur_department(): void {
    this.suggestions_department.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('department')?.value === '') {
      this.label_department.set('');
    }
  }
}
