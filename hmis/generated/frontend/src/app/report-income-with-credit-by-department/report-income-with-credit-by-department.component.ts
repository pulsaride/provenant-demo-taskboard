import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { LabReportSearchByDepartmentControllerApi } from '../api/lab-report-search-by-department-controller.api';

@Component({
  selector: 'app-report-income-with-credit-by-department',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createWithCreditbyDepartment()" data-legacy-body>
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
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, pattern -->
      <!-- TODO(widget): p:autoComplete bound to department not emitted: widget_attributes_unsupported (rendered) -->
      <button type="submit" [disabled]="submitting()">Process </button>
      <!-- TODO(widget): p:dataTable bound to labReportSearchByDepartmentController.billsList not emitted: table_attributes_unsupported (column:headerText, facet, sortBy, summaryRow) -->
    </form>
  `,
})
export class ReportIncomeWithCreditByDepartmentComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected labReportSearchByDepartmentController: { fromDate: string | null; toDate: string | null; hosTotB: number | null; hosTotC: number | null; hosTotR: number | null; disTotB: number | null; disTotC: number | null; disTotR: number | null; profTotB: number | null; profTotC: number | null; profTotR: number | null; netTotB: number | null; netTotC: number | null; netTotR: number | null; disTot: number | null; netTot: number | null; profTot: number | null; labHandover: number | null } = { fromDate: null, toDate: null, hosTotB: null, hosTotC: null, hosTotR: null, disTotB: null, disTotC: null, disTotR: null, profTotB: null, profTotC: null, profTotR: null, netTotB: null, netTotC: null, netTotR: null, disTot: null, netTot: null, profTot: null, labHandover: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly labReportSearchByDepartmentControllerApi: LabReportSearchByDepartmentControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.labReportSearchByDepartmentControllerApi.getFromDate().subscribe({
      next: (value) => { this.labReportSearchByDepartmentController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('labReportSearchByDepartmentController.fromDate', error); },
    });
    this.labReportSearchByDepartmentControllerApi.getToDate().subscribe({
      next: (value) => { this.labReportSearchByDepartmentController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('labReportSearchByDepartmentController.toDate', error); },
    });
    this.labReportSearchByDepartmentControllerApi.getHosTotB().subscribe({
      next: (value) => { this.labReportSearchByDepartmentController.hosTotB = value;  },
      error: (error: unknown) => { console.error('labReportSearchByDepartmentController.hosTotB', error); },
    });
    this.labReportSearchByDepartmentControllerApi.getHosTotC().subscribe({
      next: (value) => { this.labReportSearchByDepartmentController.hosTotC = value;  },
      error: (error: unknown) => { console.error('labReportSearchByDepartmentController.hosTotC', error); },
    });
    this.labReportSearchByDepartmentControllerApi.getHosTotR().subscribe({
      next: (value) => { this.labReportSearchByDepartmentController.hosTotR = value;  },
      error: (error: unknown) => { console.error('labReportSearchByDepartmentController.hosTotR', error); },
    });
    this.labReportSearchByDepartmentControllerApi.getDisTotB().subscribe({
      next: (value) => { this.labReportSearchByDepartmentController.disTotB = value;  },
      error: (error: unknown) => { console.error('labReportSearchByDepartmentController.disTotB', error); },
    });
    this.labReportSearchByDepartmentControllerApi.getDisTotC().subscribe({
      next: (value) => { this.labReportSearchByDepartmentController.disTotC = value;  },
      error: (error: unknown) => { console.error('labReportSearchByDepartmentController.disTotC', error); },
    });
    this.labReportSearchByDepartmentControllerApi.getDisTotR().subscribe({
      next: (value) => { this.labReportSearchByDepartmentController.disTotR = value;  },
      error: (error: unknown) => { console.error('labReportSearchByDepartmentController.disTotR', error); },
    });
    this.labReportSearchByDepartmentControllerApi.getProfTotB().subscribe({
      next: (value) => { this.labReportSearchByDepartmentController.profTotB = value;  },
      error: (error: unknown) => { console.error('labReportSearchByDepartmentController.profTotB', error); },
    });
    this.labReportSearchByDepartmentControllerApi.getProfTotC().subscribe({
      next: (value) => { this.labReportSearchByDepartmentController.profTotC = value;  },
      error: (error: unknown) => { console.error('labReportSearchByDepartmentController.profTotC', error); },
    });
    this.labReportSearchByDepartmentControllerApi.getProfTotR().subscribe({
      next: (value) => { this.labReportSearchByDepartmentController.profTotR = value;  },
      error: (error: unknown) => { console.error('labReportSearchByDepartmentController.profTotR', error); },
    });
    this.labReportSearchByDepartmentControllerApi.getNetTotB().subscribe({
      next: (value) => { this.labReportSearchByDepartmentController.netTotB = value;  },
      error: (error: unknown) => { console.error('labReportSearchByDepartmentController.netTotB', error); },
    });
    this.labReportSearchByDepartmentControllerApi.getNetTotC().subscribe({
      next: (value) => { this.labReportSearchByDepartmentController.netTotC = value;  },
      error: (error: unknown) => { console.error('labReportSearchByDepartmentController.netTotC', error); },
    });
    this.labReportSearchByDepartmentControllerApi.getNetTotR().subscribe({
      next: (value) => { this.labReportSearchByDepartmentController.netTotR = value;  },
      error: (error: unknown) => { console.error('labReportSearchByDepartmentController.netTotR', error); },
    });
    this.labReportSearchByDepartmentControllerApi.getDisTot().subscribe({
      next: (value) => { this.labReportSearchByDepartmentController.disTot = value;  },
      error: (error: unknown) => { console.error('labReportSearchByDepartmentController.disTot', error); },
    });
    this.labReportSearchByDepartmentControllerApi.getNetTot().subscribe({
      next: (value) => { this.labReportSearchByDepartmentController.netTot = value;  },
      error: (error: unknown) => { console.error('labReportSearchByDepartmentController.netTot', error); },
    });
    this.labReportSearchByDepartmentControllerApi.getProfTot().subscribe({
      next: (value) => { this.labReportSearchByDepartmentController.profTot = value;  },
      error: (error: unknown) => { console.error('labReportSearchByDepartmentController.profTot', error); },
    });
    this.labReportSearchByDepartmentControllerApi.getLabHandover().subscribe({
      next: (value) => { this.labReportSearchByDepartmentController.labHandover = value;  },
      error: (error: unknown) => { console.error('labReportSearchByDepartmentController.labHandover', error); },
    });
  }

  protected createWithCreditbyDepartment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: labReportSearchByDepartmentController.createWithCreditbyDepartment
    // business logic not yet extracted for createWithCreditbyDepartment — see eir::uir's module docs
    console.warn("createWithCreditbyDepartment: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
