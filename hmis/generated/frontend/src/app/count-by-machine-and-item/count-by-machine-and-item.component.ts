import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { InvestigationMonthSummeryOwnControllerApi } from '../api/investigation-month-summery-own-controller.api';

@Component({
  selector: 'app-count-by-machine-and-item',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createLabServiceWithCountByMachineAndBillType()" data-legacy-body>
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
      <!-- TODO(widget): p:autoComplete bound to institution not emitted: widget_attributes_unsupported (rendered) -->
      <button type="submit" class="noPrintButton" [disabled]="submitting()">Excel </button>
      <!-- TODO(widget): p:dataTable bound to investigationMonthSummeryOwnController.investigationCountWithMachines not emitted: table_attributes_unsupported (columnGroup, subTable) -->
    </form>
  `,
})
export class CountByMachineAndItemComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected investigationMonthSummeryOwnController: { fromDate: string | null; toDate: string | null; totalOpdCount: number | null; totalOpd: number | null; totalccCount: number | null; totalcc: number | null; totalInwardCount: number | null; totalInward: number | null; totalCount: number | null; total: number | null } = { fromDate: null, toDate: null, totalOpdCount: null, totalOpd: null, totalccCount: null, totalcc: null, totalInwardCount: null, totalInward: null, totalCount: null, total: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly investigationMonthSummeryOwnControllerApi: InvestigationMonthSummeryOwnControllerApi,
  ) {}
  // TODO(nav): outcome "#{investigationMonthSummeryOwnController.createLabServiceWithCountByMachineAndBillType() }" unresolved: action_expression_unsupported (source: src/main/webapp/reportLab/count_by_machine_and_item.xhtml@2287)
  // TODO(nav): outcome "#{investigationMonthSummeryOwnController.createLabServiceWithCountAndValueByMachineInvestigationAndBillType() }" unresolved: action_expression_unsupported (source: src/main/webapp/reportLab/count_by_machine_and_item.xhtml@2605)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.investigationMonthSummeryOwnControllerApi.getFromDate().subscribe({
      next: (value) => { this.investigationMonthSummeryOwnController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('investigationMonthSummeryOwnController.fromDate', error); },
    });
    this.investigationMonthSummeryOwnControllerApi.getToDate().subscribe({
      next: (value) => { this.investigationMonthSummeryOwnController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('investigationMonthSummeryOwnController.toDate', error); },
    });
    this.investigationMonthSummeryOwnControllerApi.getTotalOpdCount().subscribe({
      next: (value) => { this.investigationMonthSummeryOwnController.totalOpdCount = value;  },
      error: (error: unknown) => { console.error('investigationMonthSummeryOwnController.totalOpdCount', error); },
    });
    this.investigationMonthSummeryOwnControllerApi.getTotalOpd().subscribe({
      next: (value) => { this.investigationMonthSummeryOwnController.totalOpd = value;  },
      error: (error: unknown) => { console.error('investigationMonthSummeryOwnController.totalOpd', error); },
    });
    this.investigationMonthSummeryOwnControllerApi.getTotalccCount().subscribe({
      next: (value) => { this.investigationMonthSummeryOwnController.totalccCount = value;  },
      error: (error: unknown) => { console.error('investigationMonthSummeryOwnController.totalccCount', error); },
    });
    this.investigationMonthSummeryOwnControllerApi.getTotalcc().subscribe({
      next: (value) => { this.investigationMonthSummeryOwnController.totalcc = value;  },
      error: (error: unknown) => { console.error('investigationMonthSummeryOwnController.totalcc', error); },
    });
    this.investigationMonthSummeryOwnControllerApi.getTotalInwardCount().subscribe({
      next: (value) => { this.investigationMonthSummeryOwnController.totalInwardCount = value;  },
      error: (error: unknown) => { console.error('investigationMonthSummeryOwnController.totalInwardCount', error); },
    });
    this.investigationMonthSummeryOwnControllerApi.getTotalInward().subscribe({
      next: (value) => { this.investigationMonthSummeryOwnController.totalInward = value;  },
      error: (error: unknown) => { console.error('investigationMonthSummeryOwnController.totalInward', error); },
    });
    this.investigationMonthSummeryOwnControllerApi.getTotalCount().subscribe({
      next: (value) => { this.investigationMonthSummeryOwnController.totalCount = value;  },
      error: (error: unknown) => { console.error('investigationMonthSummeryOwnController.totalCount', error); },
    });
    this.investigationMonthSummeryOwnControllerApi.getTotal().subscribe({
      next: (value) => { this.investigationMonthSummeryOwnController.total = value;  },
      error: (error: unknown) => { console.error('investigationMonthSummeryOwnController.total', error); },
    });
  }

  protected createLabServiceWithCountByMachineAndBillType(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: investigationMonthSummeryOwnController.createLabServiceWithCountByMachineAndBillType
    // business logic not yet extracted for createLabServiceWithCountByMachineAndBillType — see eir::uir's module docs
    console.warn("createLabServiceWithCountByMachineAndBillType: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
