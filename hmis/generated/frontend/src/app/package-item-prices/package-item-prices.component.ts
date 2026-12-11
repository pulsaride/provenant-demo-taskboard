import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { PackageItemFeeControllerApi } from '../api/package-item-fee-controller.api';

@Component({
  selector: 'app-package-item-prices',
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
      <div class="ui-growl ui-widget" id="msg">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
            </div>
          </div>
        }
      </div>
      <!-- TODO(widget): p:autoComplete bound to currentPackege not emitted: entity_converter_not_proven:converter_attribute (converter) -->
      <!-- TODO(widget): p:selectOneListbox bound to currentIx not emitted: widget_not_proven -->
      <button type="submit" [disabled]="submitting()">Add Fee</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="feeType" formControlName="feeType">
        <option [ngValue]="null">Please select the type</option>
        <option value="Staff">Staff Fee</option>
        <option value="OwnInstitution">Hospital Fee</option>
        <option value="OtherInstitution">Outside Fee</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to feeType not reproduced: class -->
      <!-- TODO(widget): p:inputText bound to fee not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <!-- TODO(widget): p:autoComplete bound to speciality not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(widget): p:autoComplete bound to staff not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">Please select an Institution</option>
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">Please select an Department</option>
        @for (item of institutionDepatrmentsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: class -->
      <!-- TODO(widget): p:dataTable bound to packageItemFeeController.charges not emitted: endpoint_not_available -->
      <!-- TODO(p:ajax event=itemSelect process=&#64;this update=cmbIx tblFees  :#&#123;p:resolveFirstComponentWithId(&#39;lblTotal&#39;,view).clientId&#125; ) bound to packageItemFeeController.currentPackege: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=cmbIx update=tblFees) bound to packageItemFeeController.currentIx: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-warning mt-2 event=action process=btnAddTo txtFeeName cmbFeeType txtFee gpFeeDetailInputs update=gpFeeInputs gpFeeDetailInputs tblFees :#&#123;p:resolveFirstComponentWithId(&#39;cmbIx&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;lblTotal&#39;,view).clientId&#125; ) bound to packageItemFeeController.saveCharge: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event= process=cmbFeeType update=gpFeeDetailInputs) bound to feeType: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=select process=cmbSpe update=cmbDoc) bound to packageItemFeeController.currentFee.speciality: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=keypress process=cmbSpe) bound to packageItemFeeController.currentFee.staff: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=change process=cmbInstitution update=cmbDepartment) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action process=remove tblFees update=:#&#123;p:resolveFirstComponentWithId(&#39;lblTotal&#39;,view).clientId&#125; tblFees) bound to packageItemFeeController.removeFee: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class PackageItemPricesComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly institutionDepatrmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    name: [''],
    feeType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected packageItemFeeController: { institutionDepatrments: Record<string, string>[] } = { institutionDepatrments: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly packageItemFeeControllerApi: PackageItemFeeControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.packageItemFeeControllerApi.getInstitutionDepatrments().subscribe({
      next: (value) => { this.packageItemFeeController.institutionDepatrments = value;  },
      error: (error: unknown) => { console.error('packageItemFeeController.institutionDepatrments', error); },
    });
    this.packageItemFeeControllerApi.getInstitutionDepatrments().subscribe({
      next: (value) => { this.institutionDepatrmentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('packageItemFeeController.institutionDepatrments items', error); },
    });
  }

  protected saveCharge(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: packageItemFeeController.saveCharge
    // business logic not yet extracted for saveCharge — see eir::uir's module docs
    console.warn("saveCharge: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
