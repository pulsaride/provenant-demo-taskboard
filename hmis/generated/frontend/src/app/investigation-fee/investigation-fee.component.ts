import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { EnumControllerApi } from '../api/enum-controller.api';
import { ItemFeeControllerApi } from '../api/item-fee-controller.api';

@Component({
  selector: 'app-investigation-fee',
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
      <!-- TODO(widget): p:autoComplete bound to currentIx not emitted: entity_converter_not_proven:converter_attribute (converter) -->
      <span>{{ displayValues.total }}</span>
      <span>{{ displayValues.totalFfee }}</span>
      <!-- TODO(widget): p:dataTable bound to itemFeeController.charges not emitted: table_attributes_unsupported (column:class) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="form-control" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete, validation_message:requiredMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="feeType" formControlName="feeType">
        <option [ngValue]="null">Please select the type</option>
        @for (item of feeTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to feeType not reproduced: class, size, validation_message:requiredMessage -->
      <!-- TODO(widget): p:autoComplete bound to speciality not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(widget): p:autoComplete bound to staff not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">Select Institution</option>
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class, size -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">Select Department</option>
        @for (item of institutionDepatrmentsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: class, size -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fee" type="text" formControlName="fee" class="form-control" />
      <!-- TODO(widget-attributes): attributes bound to fee not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="ffee" type="text" formControlName="ffee" class="form-control" />
      <!-- TODO(widget-attributes): attributes bound to ffee not reproduced: autocomplete -->
      <button type="submit" class="buttons" [disabled]="submitting()">Add </button>
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;itemFeeController.createCharges()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;gpDetail&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;dtbFee&#39;,view).clientId&#125;) bound to itemFeeController.currentIx: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=change process=dtInstitution update=dtDepartment) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=select process=cmbSpe update=cmbDoc) bound to itemFeeController.currentFee.speciality: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=keypress process=cmbSpe) bound to itemFeeController.currentFee.staff: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=change process=cmbInstitution update=cmbDepartment) bound to institution: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class InvestigationFeeComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly feeTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly institutionDepatrmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { total: number; totalFfee: number } = { total: 0, totalFfee: 0 };
  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    feeType: [null, [Validators.required]], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    fee: [0],
    ffee: [0],
  });


  protected itemFeeController: { institutionDepatrments: Record<string, string>[] } = { institutionDepatrments: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly itemFeeControllerApi: ItemFeeControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.itemFeeControllerApi.getInstitutionDepatrments().subscribe({
      next: (value) => { this.itemFeeController.institutionDepatrments = value;  },
      error: (error: unknown) => { console.error('itemFeeController.institutionDepatrments', error); },
    });
    this.enumControllerApi.getFeeTypes$1().subscribe({
      next: (value) => { this.feeTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.feeTypes~1 items', error); },
    });
    this.itemFeeControllerApi.getInstitutionDepatrments().subscribe({
      next: (value) => { this.institutionDepatrmentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('itemFeeController.institutionDepatrments items', error); },
    });
  }

  protected saveCharge(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): required_property_ambiguous: feeType: itemFeeController.saveCharge
    // business logic not yet extracted for saveCharge — see eir::uir's module docs
    console.warn("saveCharge: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
