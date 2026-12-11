import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { HrmVariablesControllerApi } from '../api/hrm-variables-controller.api';
import { HrmVariablesControllerAddTaxRangeRequest, HrmVariablesControllerCurrentPayeeTaxRangeView, HrmVariablesControllerCurrentView, HrmVariablesControllerSaveSelectedRequest } from '../api/models';

@Component({
  selector: 'app-hr-hrm-variables',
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
      <button type="button" (click)="addTaxRange()" [disabled]="submitting()">Add</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromSalary" type="text" formControlName="fromSalary" />
      <!-- TODO(widget-attributes): attributes bound to fromSalary not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toSalary" type="text" formControlName="toSalary" />
      <!-- TODO(widget-attributes): attributes bound to toSalary not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="taxRate" type="text" formControlName="taxRate" />
      <!-- TODO(widget-attributes): attributes bound to taxRate not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="epfRate" type="text" formControlName="epfRate" />
      <!-- TODO(widget-attributes): attributes bound to epfRate not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="epfCompanyRate" type="text" formControlName="epfCompanyRate" />
      <!-- TODO(widget-attributes): attributes bound to epfCompanyRate not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="etfRate" type="text" formControlName="etfRate" />
      <!-- TODO(widget-attributes): attributes bound to etfRate not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="etfCompanyRate" type="text" formControlName="etfCompanyRate" />
      <!-- TODO(widget-attributes): attributes bound to etfCompanyRate not reproduced: autocomplete -->
      <button type="button" (click)="saveSelected()" [disabled]="submitting()">Save </button>
      <table>
        <thead>
          <tr>
            <th>From</th>
            <th>To</th>
            <th>Rate</th>
          </tr>
        </thead>
        <tbody>
          @for (tx of hrmVariablesController.current?.taxRanges; track $index) {
            <tr>
              <td>
      <!-- TODO(widget): element bound to hrmVariablesController.current.taxRanges not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to hrmVariablesController.current.taxRanges not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to hrmVariablesController.current.taxRanges not emitted: not_modelled_in_repeat -->
              </td>
            </tr>
          }
        </tbody>
      </table>
      <!-- TODO(p:commandButton class=ui-button-warning mt-4 w-25 event=action process=btnSave gpDetail) bound to hrmVariablesController.saveSelected: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class HrHrmVariablesComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromSalary: [0],
    toSalary: [0],
    taxRate: [0],
    epfRate: [0],
    epfCompanyRate: [0],
    etfRate: [0],
    etfCompanyRate: [0],
  });


  protected hrmVariablesController: { currentPayeeTaxRange: HrmVariablesControllerCurrentPayeeTaxRangeView | null; current: HrmVariablesControllerCurrentView | null } = { currentPayeeTaxRange: null, current: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly hrmVariablesControllerApi: HrmVariablesControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.hrmVariablesControllerApi.getCurrentPayeeTaxRange().subscribe({
      next: (value) => { this.hrmVariablesController.currentPayeeTaxRange = value;  },
      error: (error: unknown) => { console.error('hrmVariablesController.currentPayeeTaxRange', error); },
    });
    this.hrmVariablesControllerApi.getCurrent().subscribe({
      next: (value) => { this.hrmVariablesController.current = value;  },
      error: (error: unknown) => { console.error('hrmVariablesController.current', error); },
    });
  }

  protected addTaxRange(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentEpfCompanyRate: this.form.getRawValue().epfCompanyRate, currentEpfRate: this.form.getRawValue().epfRate, currentEtfCompanyRate: this.form.getRawValue().etfCompanyRate, currentEtfRate: this.form.getRawValue().etfRate, currentPayeeTaxRangeFromSalary: this.form.getRawValue().fromSalary, currentPayeeTaxRangeTaxRate: this.form.getRawValue().taxRate, currentPayeeTaxRangeToSalary: this.form.getRawValue().toSalary } as unknown as HrmVariablesControllerAddTaxRangeRequest;
    this.hrmVariablesControllerApi.addTaxRange(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('addTaxRange', error);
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
    const body = { currentEpfCompanyRate: this.form.getRawValue().epfCompanyRate, currentEpfRate: this.form.getRawValue().epfRate, currentEtfCompanyRate: this.form.getRawValue().etfCompanyRate, currentEtfRate: this.form.getRawValue().etfRate, currentPayeeTaxRangeFromSalary: this.form.getRawValue().fromSalary, currentPayeeTaxRangeTaxRate: this.form.getRawValue().taxRate, currentPayeeTaxRangeToSalary: this.form.getRawValue().toSalary } as unknown as HrmVariablesControllerSaveSelectedRequest;
    this.hrmVariablesControllerApi.saveSelected(body).subscribe({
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
