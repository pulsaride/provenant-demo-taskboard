import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { BhtSummeryFinalizedControllerApi } from '../api/bht-summery-finalized-controller.api';
import { BhtSummeryFinalizedControllerBillView, BhtSummeryFinalizedControllerPaidbyPatientBillListView } from '../api/models';

@Component({
  selector: 'app-inward-report-bht-bil',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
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
      <!-- TODO(widget): admcc:admission_search bound to patientEncounter not emitted: widget_not_proven -->
      <label>Room : </label>
      <span>{{ displayValues.name }}</span>
      <label>Patient ​Name:</label>
      <label>Age</label>
      <span>{{ displayValues.age }}</span>
      <label>Dob</label>
      <span>{{ displayValues.dob }}</span>
      <label>Date Of Admission</label>
      <span>{{ displayValues.dateOfAdmission }}</span>
      <label>Date Of Discharge</label>
      <span>{{ displayValues.dateOfDischarge }}</span>
      <label>Bht Type</label>
      <span>{{ displayValues.paymentMethod }}</span>
      <!-- TODO(widget): p:dataTable bound to bhtSummeryFinalizedController.bill.billItems not emitted: table_attributes_unsupported (column:headerText) -->
      <div>
        <label>Payement Detail</label>
      </div>
      <table>
        <thead>
          <tr>
            <th>Bill No</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          @for (pay of bhtSummeryFinalizedController.paidbyPatientBillList; track $index) {
            <tr>
              <td>
      <!-- TODO(widget): element bound to bhtSummeryFinalizedController.paidbyPatientBillList not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to bhtSummeryFinalizedController.paidbyPatientBillList not emitted: not_modelled_in_repeat -->
              </td>
            </tr>
          }
        </tbody>
        <tfoot>
          <tr>
            <td></td>
            <td>
              <span>{{ displayValues.paidbyPatientTotalValue }}</span>
            </td>
          </tr>
        </tfoot>
      </table>
      <!-- TODO(widget): p:dataTable bound to bhtSummeryFinalizedController.billItems not emitted: endpoint_not_available -->
    </form>
  `,
})
export class InwardReportBhtBilComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; age: string; dob: string; dateOfAdmission: string; dateOfDischarge: string; paymentMethod: unknown; paidbyPatientTotalValue: number } = { name: '', age: '', dob: '', dateOfAdmission: '', dateOfDischarge: '', paymentMethod: null, paidbyPatientTotalValue: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected bhtSummeryFinalizedController: { bill: BhtSummeryFinalizedControllerBillView | null; paidbyPatientTotalValue: number | null; billItemNetValue: number | null; paidbyPatientBillList: BhtSummeryFinalizedControllerPaidbyPatientBillListView[] } = { bill: null, paidbyPatientTotalValue: null, billItemNetValue: null, paidbyPatientBillList: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly bhtSummeryFinalizedControllerApi: BhtSummeryFinalizedControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_report_bht_bil.xhtml@1693)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.bhtSummeryFinalizedControllerApi.getBill().subscribe({
      next: (value) => { this.bhtSummeryFinalizedController.bill = value;  },
      error: (error: unknown) => { console.error('bhtSummeryFinalizedController.bill', error); },
    });
    this.bhtSummeryFinalizedControllerApi.getPaidbyPatientTotalValue().subscribe({
      next: (value) => { this.bhtSummeryFinalizedController.paidbyPatientTotalValue = value;  },
      error: (error: unknown) => { console.error('bhtSummeryFinalizedController.paidbyPatientTotalValue', error); },
    });
    this.bhtSummeryFinalizedControllerApi.getBillItemNetValue().subscribe({
      next: (value) => { this.bhtSummeryFinalizedController.billItemNetValue = value;  },
      error: (error: unknown) => { console.error('bhtSummeryFinalizedController.billItemNetValue', error); },
    });
    this.bhtSummeryFinalizedControllerApi.getPaidbyPatientBillList().subscribe({
      next: (value) => { this.bhtSummeryFinalizedController.paidbyPatientBillList = value;  },
      error: (error: unknown) => { console.error('bhtSummeryFinalizedController.paidbyPatientBillList', error); },
    });
  }
}
