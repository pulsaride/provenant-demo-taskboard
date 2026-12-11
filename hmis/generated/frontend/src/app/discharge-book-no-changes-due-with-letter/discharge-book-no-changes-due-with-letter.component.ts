import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { EnumControllerApi } from '../api/enum-controller.api';
import { InwardReportControllerApi } from '../api/inward-report-controller.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-discharge-book-no-changes-due-with-letter',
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
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="dateBasis" formControlName="dateBasis">
        <option value="dischargeDate">Discharge Date</option>
        <option value="admissionDate">Admission Date</option>
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="admissionType" formControlName="admissionType">
        <option [ngValue]="null">All Admission Type</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        <option [ngValue]="null">All BHT Types</option>
        @for (item of paymentMethodForAdmissionOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="institution" type="text" formControlName="institution" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="vatRegNo" type="text" formControlName="vatRegNo" />
      <!-- TODO(widget-attributes): attributes bound to vatRegNo not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="invoceNo" type="text" formControlName="invoceNo" />
      <!-- TODO(widget-attributes): attributes bound to invoceNo not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="withFooter" type="checkbox" formControlName="withFooter" />
      <button type="button" (click)="fillDischargeBookPaymentFinalizedNoChanges()" [disabled]="submitting()">Process All</button>
      <button type="button" (click)="fillDischargeBookPaymentFinalizedNoChangesOnlyDue()" [disabled]="submitting()">Process Due Only</button>
      <!-- TODO(widget): p:dataTable bound to inwardReportController.patientEncounters not emitted: table_attributes_unsupported (column:headerText, column:rendered) -->
      <!-- TODO(f:ajax event=itemSelect process=&#64;this) bound to institution: ajax_event_unsupported:itemSelect -->
    </form>
  `,
})
export class DischargeBookNoChangesDueWithLetterComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodForAdmissionOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    dateBasis: [''],
    admissionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institution: [''],
    vatRegNo: [''],
    invoceNo: [''],
    withFooter: [false],
  });


  protected enumController: { paymentMethodForAdmission: Record<string, string>[] } = { paymentMethodForAdmission: [] };

  protected inwardReportController: { fromDate: string | null; toDate: string | null; dateBasis: string | null; paymentMethod: PaymentMethod | null; vatRegNo: string | null; invoceNo: string | null; withFooter: boolean | null; totalVat: number | null; totalVatCalculatedValue: number | null; total: number | null; paid: number | null; creditPaid: number | null } = { fromDate: null, toDate: null, dateBasis: null, paymentMethod: null, vatRegNo: null, invoceNo: null, withFooter: null, totalVat: null, totalVatCalculatedValue: null, total: null, paid: null, creditPaid: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly inwardReportControllerApi: InwardReportControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/inward/discharge_book_no_changes_due_with_letter.xhtml@4470)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/inward/discharge_book_no_changes_due_with_letter.xhtml@16110)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/inward/discharge_book_no_changes_due_with_letter.xhtml@16317)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.inwardReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.inwardReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('inwardReportController.fromDate', error); },
    });
    this.inwardReportControllerApi.getToDate().subscribe({
      next: (value) => { this.inwardReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('inwardReportController.toDate', error); },
    });
    this.inwardReportControllerApi.getDateBasis().subscribe({
      next: (value) => { this.inwardReportController.dateBasis = value; if (value != null) { this.form.patchValue({ dateBasis: value }); } },
      error: (error: unknown) => { console.error('inwardReportController.dateBasis', error); },
    });
    this.inwardReportControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.inwardReportController.paymentMethod = value;  },
      error: (error: unknown) => { console.error('inwardReportController.paymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodForAdmission().subscribe({
      next: (value) => { this.enumController.paymentMethodForAdmission = value;  },
      error: (error: unknown) => { console.error('enumController.paymentMethodForAdmission', error); },
    });
    this.inwardReportControllerApi.getVatRegNo().subscribe({
      next: (value) => { this.inwardReportController.vatRegNo = value; if (value != null) { this.form.patchValue({ vatRegNo: value }); } },
      error: (error: unknown) => { console.error('inwardReportController.vatRegNo', error); },
    });
    this.inwardReportControllerApi.getInvoceNo().subscribe({
      next: (value) => { this.inwardReportController.invoceNo = value; if (value != null) { this.form.patchValue({ invoceNo: value }); } },
      error: (error: unknown) => { console.error('inwardReportController.invoceNo', error); },
    });
    this.inwardReportControllerApi.getWithFooter().subscribe({
      next: (value) => { this.inwardReportController.withFooter = value; /* TODO(read): scalar_control_not_proven: inwardReportController.withFooter */ },
      error: (error: unknown) => { console.error('inwardReportController.withFooter', error); },
    });
    this.inwardReportControllerApi.getTotalVat().subscribe({
      next: (value) => { this.inwardReportController.totalVat = value;  },
      error: (error: unknown) => { console.error('inwardReportController.totalVat', error); },
    });
    this.inwardReportControllerApi.getTotalVatCalculatedValue().subscribe({
      next: (value) => { this.inwardReportController.totalVatCalculatedValue = value;  },
      error: (error: unknown) => { console.error('inwardReportController.totalVatCalculatedValue', error); },
    });
    this.inwardReportControllerApi.getTotal().subscribe({
      next: (value) => { this.inwardReportController.total = value;  },
      error: (error: unknown) => { console.error('inwardReportController.total', error); },
    });
    this.inwardReportControllerApi.getPaid().subscribe({
      next: (value) => { this.inwardReportController.paid = value;  },
      error: (error: unknown) => { console.error('inwardReportController.paid', error); },
    });
    this.inwardReportControllerApi.getCreditPaid().subscribe({
      next: (value) => { this.inwardReportController.creditPaid = value;  },
      error: (error: unknown) => { console.error('inwardReportController.creditPaid', error); },
    });
    this.enumControllerApi.getPaymentMethodForAdmission().subscribe({
      next: (value) => { this.paymentMethodForAdmissionOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethodForAdmission items', error); },
    });
  }

  protected fillDischargeBookPaymentFinalizedNoChanges(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: inwardReportController.fillDischargeBookPaymentFinalizedNoChanges
    // business logic not yet extracted for fillDischargeBookPaymentFinalizedNoChanges — see eir::uir's module docs
    console.warn("fillDischargeBookPaymentFinalizedNoChanges: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillDischargeBookPaymentFinalizedNoChangesOnlyDue(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: inwardReportController.fillDischargeBookPaymentFinalizedNoChangesOnlyDue
    // business logic not yet extracted for fillDischargeBookPaymentFinalizedNoChangesOnlyDue — see eir::uir's module docs
    console.warn("fillDischargeBookPaymentFinalizedNoChangesOnlyDue: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
