import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { MedicalPackageItemFeeControllerApi } from '../api/medical-package-item-fee-controller.api';

@Component({
  selector: 'app-opd-medical-package-item-prices',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="saveCharge()" data-legacy-body>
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
      <div class="ui-growl ui-widget">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
            </div>
          </div>
        }
      </div>
      <!-- TODO(widget): p:autoComplete bound to currentPackege not emitted: entity_converter_not_proven:converter_attribute (converter) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="currentIx" formControlName="currentIx">
        <!-- TODO(options): not emitted: item_mapping_unresolved -->
      </select>
      <span>{{ medicalPackageItemFeeController.total }}</span>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="feeType" formControlName="feeType">
        <option [ngValue]="null">Please select the type</option>
        <option value="Staff">Staff Fee</option>
        <option value="OwnInstitution">Hospital Fee</option>
        <option value="OtherInstitution">Outside Fee</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to feeType not reproduced: size -->
      <!-- TODO(widget): p:autoComplete bound to speciality not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(widget): p:autoComplete bound to staff not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">Please select an Institution</option>
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: size -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">Please select an Institution</option>
        @for (item of institutionDepatrmentsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: size -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fee" type="text" formControlName="fee" />
      <!-- TODO(widget-attributes): attributes bound to fee not reproduced: autocomplete -->
      <button type="submit" class="buttons" [disabled]="submitting()">Add </button>
      <!-- TODO(widget): p:dataTable bound to medicalPackageItemFeeController.charges not emitted: endpoint_not_available -->
      <!-- TODO(p:ajax event=itemSelect process=&#64;this update=cur gpVeda dtbFee) bound to medicalPackageItemFeeController.currentPackege: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event= process=&#64;this update=gpVeda dtbFee) bound to currentIx: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=select process=cmbSpe update=cmbDoc) bound to medicalPackageItemFeeController.currentFee.speciality: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=keypress process=cmbSpe) bound to medicalPackageItemFeeController.currentFee.staff: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=change process=cmbInstitution update=cmbDepartment) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= process=gpVeda :#&#123;p:resolveFirstComponentWithId(&#39;cur&#39;,view).clientId&#125; update=dtbFee gpVeda) bound to medicalPackageItemFeeController.saveCharge: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=remove dtbFee update=:#&#123;p:resolveFirstComponentWithId(&#39;lblTotal&#39;,view).clientId&#125; dtbFee) bound to medicalPackageItemFeeController.removeFee: ajax_process_target_unresolved:remove -->
    </form>
  `,
})
export class OpdMedicalPackageItemPricesComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly institutionDepatrmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    currentIx: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    name: [''],
    feeType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    fee: [0],
  });


  protected medicalPackageItemFeeController: { total: number | null; institutionDepatrments: Record<string, string>[] } = { total: null, institutionDepatrments: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly medicalPackageItemFeeControllerApi: MedicalPackageItemFeeControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.medicalPackageItemFeeControllerApi.getTotal().subscribe({
      next: (value) => { this.medicalPackageItemFeeController.total = value;  },
      error: (error: unknown) => { console.error('medicalPackageItemFeeController.total', error); },
    });
    this.medicalPackageItemFeeControllerApi.getInstitutionDepatrments().subscribe({
      next: (value) => { this.medicalPackageItemFeeController.institutionDepatrments = value;  },
      error: (error: unknown) => { console.error('medicalPackageItemFeeController.institutionDepatrments', error); },
    });
    this.medicalPackageItemFeeControllerApi.getInstitutionDepatrments().subscribe({
      next: (value) => { this.institutionDepatrmentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('medicalPackageItemFeeController.institutionDepatrments items', error); },
    });
  }

  protected saveCharge(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: medicalPackageItemFeeController.saveCharge
    // business logic not yet extracted for saveCharge — see eir::uir's module docs
    console.warn("saveCharge: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
