import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { InstitutionControllerApi } from '../api/institution-controller.api';

@Component({
  selector: 'app-institutions-institution',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="saveSelectedInstitution()" data-legacy-body>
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
      <button type="submit" [disabled]="submitting()">Save </button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="longText" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="chequePrintingName" type="text" formControlName="chequePrintingName" class="longText" />
      <!-- TODO(widget-attributes): attributes bound to chequePrintingName not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="code" type="text" formControlName="code" />
      <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="institutionCode" type="text" formControlName="institutionCode" />
      <!-- TODO(widget-attributes): attributes bound to institutionCode not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="defaultInstitution" type="checkbox" formControlName="defaultInstitution" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="parentInstitution" type="text" formControlName="parentInstitution" />
      <!-- TODO(widget-attributes): attributes bound to parentInstitution not reproduced: class, inputStyleClass -->
      <!-- TODO(widget): p:autoComplete bound to route not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pointOfIssueNo" type="text" formControlName="pointOfIssueNo" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to pointOfIssueNo not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="descreption" formControlName="descreption" class="longText"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institutionType" formControlName="institutionType">
        <option [ngValue]="null">Select Institution Type</option>
        @for (item of institutionTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="allowedCredit" type="text" formControlName="allowedCredit" />
      <!-- TODO(widget-attributes): attributes bound to allowedCredit not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="phone" type="text" formControlName="phone" />
      <!-- TODO(widget-attributes): attributes bound to phone not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fax" type="text" formControlName="fax" />
      <!-- TODO(widget-attributes): attributes bound to fax not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="email" type="text" formControlName="email" />
      <!-- TODO(widget-attributes): attributes bound to email not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="ownerEmail" type="text" formControlName="ownerEmail" />
      <!-- TODO(widget-attributes): attributes bound to ownerEmail not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="address" formControlName="address" class="longText"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="web" type="text" formControlName="web" />
      <!-- TODO(widget-attributes): attributes bound to web not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="bankBranch" type="text" formControlName="bankBranch" placeholder="Branch" />
      <!-- TODO(widget-attributes): attributes bound to bankBranch not reproduced: autocomplete_columns_not_carried, inputStyleClass -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="accountNo" type="text" formControlName="accountNo" />
      <!-- TODO(widget-attributes): attributes bound to accountNo not reproduced: autocomplete -->
    </form>
  `,
})
export class InstitutionsInstitutionComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly institutionTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    name: [''],
    chequePrintingName: [''],
    code: [''],
    institutionCode: [''],
    defaultInstitution: [false],
    parentInstitution: [''],
    pointOfIssueNo: [''],
    descreption: [''],
    institutionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    allowedCredit: [0],
    phone: [''],
    fax: [''],
    email: [''],
    ownerEmail: [''],
    address: [''],
    web: [''],
    bankBranch: [''],
    accountNo: [''],
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly institutionControllerApi: InstitutionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.institutionControllerApi.getInstitutionTypes$2().subscribe({
      next: (value) => { this.institutionTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('institutionController.institutionTypes~2 items', error); },
    });
  }

  protected saveSelectedInstitution(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: institutionController.saveSelectedInstitution
    // business logic not yet extracted for saveSelectedInstitution — see eir::uir's module docs
    console.warn("saveSelectedInstitution: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/institutions/institution.xhtml)
    this.submitting.set(false);
  }
}
