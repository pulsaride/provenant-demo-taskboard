import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { InwardReportControllerBhtApi } from '../api/inward-report-controller-bht.api';
import { InwardReportControllerBhtCreditPaymentView, InwardReportControllerBhtFinalBillView, InwardReportControllerBhtInwardChargesView, InwardReportControllerBhtPaidbyPatientBillListView, InwardReportControllerBhtProfessionalsView, InwardReportControllerBhtTimedServicesView } from '../api/models';

@Component({
  selector: 'app-inward-report-bht-income-by-caregories-bht',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="process()" data-legacy-body>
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
      <!-- TODO(widget): p:autoComplete bound to patientEncounter not emitted: entity_converter_not_proven:source_shape -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <span>{{ displayValues.total }}</span>
      <span>{{ displayValues.grantTotal }}</span>
      <span>{{ displayValues.discount }}</span>
      <span>{{ displayValues.discount }}</span>
      <span>{{ displayValues.netTotal }}</span>
      <span>{{ displayValues.netTotal }}</span>
      <span>{{ displayValues.netTotal }}</span>
      <span>{{ displayValues.paidAmount }}</span>
      <label>Room </label>
      <span>{{ displayValues.name }}</span>
      <label>Patient ​Name:</label>
      <label>BHT No</label>
      <span>{{ displayValues.bhtNo }}</span>
      <label>Age</label>
      <span>{{ displayValues.age }}</span>
      <label>Dob</label>
      <span>{{ displayValues.dob }}</span>
      <label>Date Of Admission</label>
      <span>{{ displayValues.dateOfAdmission }}</span>
      <label>Date Of Discharge</label>
      <span>{{ displayValues.dateOfDischarge }}</span>
      <label>BHT Type</label>
      <span>{{ displayValues.paymentMethod }}</span>
      <label>Final Bill Number</label>
      <span>{{ displayValues.deptId }}</span>
      <label>Addmission Type</label>
      <span>{{ displayValues.name }}</span>
      <label>Credit Company</label>
      <span>{{ displayValues.name }}</span>
      <!-- TODO(widget): p:dataTable bound to inwardReportControllerBht.opdServices not emitted: repeat_source_unproven -->
      <!-- TODO(widget): p:dataTable bound to inwardReportControllerBht.roomChargeInwards not emitted: repeat_source_unproven -->
      <!-- TODO(widget): p:dataTable bound to inwardReportControllerBht.timedServices not emitted: table_attributes_unsupported (column:headerText) -->
      <!-- TODO(widget): p:dataTable bound to inwardReportControllerBht.professionals not emitted: table_attributes_unsupported (column:headerText) -->
      <!-- TODO(widget): p:dataTable bound to inwardReportControllerBht.inwardCharges not emitted: table_attributes_unsupported (column:headerText) -->
      <!-- TODO(widget): p:dataTable bound to inwardReportControllerBht.paidbyPatientBillList not emitted: table_attributes_unsupported (column:headerText) -->
      <!-- TODO(widget): p:dataTable bound to inwardReportControllerBht.creditPayment not emitted: table_attributes_unsupported (column:headerText) -->
      <span>{{ displayValues.total }}</span>
      <span>{{ displayValues.grantTotal }}</span>
      <span>{{ displayValues.discount }}</span>
      <span>{{ displayValues.discount }}</span>
      <span>{{ displayValues.netTotal }}</span>
      <span>{{ displayValues.netTotal }}</span>
    </form>
  `,
})
export class InwardReportBhtIncomeByCaregoriesBhtComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { total: number; grantTotal: number; discount: number; netTotal: number; paidAmount: number; name: string; bhtNo: string; age: string; dob: string; dateOfAdmission: string; dateOfDischarge: string; paymentMethod: unknown; deptId: string } = { total: 0, grantTotal: 0, discount: 0, netTotal: 0, paidAmount: 0, name: '', bhtNo: '', age: '', dob: '', dateOfAdmission: '', dateOfDischarge: '', paymentMethod: null, deptId: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected inwardReportControllerBht: { total: number | null; finalBill: InwardReportControllerBhtFinalBillView | null; discount: number | null; netTotal: number | null; opdSrviceGross: number | null; opdServiceMargin: number | null; opdServiceDiscount: number | null; opdNetTotal: number | null; roomGross: number | null; roomAddition: number | null; roomDiscount: number | null; timedGross: number | null; timedDiscount: number | null; professionalGross: number | null; inwardGross: number | null; inwardMargin: number | null; inwardDiscount: number | null; inwardNetValue: number | null; paidbyPatientTotalValue: number | null; creditPaymentTotalValue: number | null; timedServices: InwardReportControllerBhtTimedServicesView[]; professionals: InwardReportControllerBhtProfessionalsView[]; inwardCharges: InwardReportControllerBhtInwardChargesView[]; paidbyPatientBillList: InwardReportControllerBhtPaidbyPatientBillListView[]; creditPayment: InwardReportControllerBhtCreditPaymentView[] } = { total: null, finalBill: null, discount: null, netTotal: null, opdSrviceGross: null, opdServiceMargin: null, opdServiceDiscount: null, opdNetTotal: null, roomGross: null, roomAddition: null, roomDiscount: null, timedGross: null, timedDiscount: null, professionalGross: null, inwardGross: null, inwardMargin: null, inwardDiscount: null, inwardNetValue: null, paidbyPatientTotalValue: null, creditPaymentTotalValue: null, timedServices: [], professionals: [], inwardCharges: [], paidbyPatientBillList: [], creditPayment: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly inwardReportControllerBhtApi: InwardReportControllerBhtApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_report_bht_income_by_caregories_bht.xhtml@2732)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.inwardReportControllerBhtApi.getTotal().subscribe({
      next: (value) => { this.inwardReportControllerBht.total = value;  },
      error: (error: unknown) => { console.error('inwardReportControllerBht.total', error); },
    });
    this.inwardReportControllerBhtApi.getFinalBill().subscribe({
      next: (value) => { this.inwardReportControllerBht.finalBill = value;  },
      error: (error: unknown) => { console.error('inwardReportControllerBht.finalBill', error); },
    });
    this.inwardReportControllerBhtApi.getDiscount().subscribe({
      next: (value) => { this.inwardReportControllerBht.discount = value;  },
      error: (error: unknown) => { console.error('inwardReportControllerBht.discount', error); },
    });
    this.inwardReportControllerBhtApi.getNetTotal().subscribe({
      next: (value) => { this.inwardReportControllerBht.netTotal = value;  },
      error: (error: unknown) => { console.error('inwardReportControllerBht.netTotal', error); },
    });
    this.inwardReportControllerBhtApi.getOpdSrviceGross().subscribe({
      next: (value) => { this.inwardReportControllerBht.opdSrviceGross = value;  },
      error: (error: unknown) => { console.error('inwardReportControllerBht.opdSrviceGross', error); },
    });
    this.inwardReportControllerBhtApi.getOpdServiceMargin().subscribe({
      next: (value) => { this.inwardReportControllerBht.opdServiceMargin = value;  },
      error: (error: unknown) => { console.error('inwardReportControllerBht.opdServiceMargin', error); },
    });
    this.inwardReportControllerBhtApi.getOpdServiceDiscount().subscribe({
      next: (value) => { this.inwardReportControllerBht.opdServiceDiscount = value;  },
      error: (error: unknown) => { console.error('inwardReportControllerBht.opdServiceDiscount', error); },
    });
    this.inwardReportControllerBhtApi.getOpdNetTotal().subscribe({
      next: (value) => { this.inwardReportControllerBht.opdNetTotal = value;  },
      error: (error: unknown) => { console.error('inwardReportControllerBht.opdNetTotal', error); },
    });
    this.inwardReportControllerBhtApi.getRoomGross().subscribe({
      next: (value) => { this.inwardReportControllerBht.roomGross = value;  },
      error: (error: unknown) => { console.error('inwardReportControllerBht.roomGross', error); },
    });
    this.inwardReportControllerBhtApi.getRoomAddition().subscribe({
      next: (value) => { this.inwardReportControllerBht.roomAddition = value;  },
      error: (error: unknown) => { console.error('inwardReportControllerBht.roomAddition', error); },
    });
    this.inwardReportControllerBhtApi.getRoomDiscount().subscribe({
      next: (value) => { this.inwardReportControllerBht.roomDiscount = value;  },
      error: (error: unknown) => { console.error('inwardReportControllerBht.roomDiscount', error); },
    });
    this.inwardReportControllerBhtApi.getTimedGross().subscribe({
      next: (value) => { this.inwardReportControllerBht.timedGross = value;  },
      error: (error: unknown) => { console.error('inwardReportControllerBht.timedGross', error); },
    });
    this.inwardReportControllerBhtApi.getTimedDiscount().subscribe({
      next: (value) => { this.inwardReportControllerBht.timedDiscount = value;  },
      error: (error: unknown) => { console.error('inwardReportControllerBht.timedDiscount', error); },
    });
    this.inwardReportControllerBhtApi.getProfessionalGross().subscribe({
      next: (value) => { this.inwardReportControllerBht.professionalGross = value;  },
      error: (error: unknown) => { console.error('inwardReportControllerBht.professionalGross', error); },
    });
    this.inwardReportControllerBhtApi.getInwardGross().subscribe({
      next: (value) => { this.inwardReportControllerBht.inwardGross = value;  },
      error: (error: unknown) => { console.error('inwardReportControllerBht.inwardGross', error); },
    });
    this.inwardReportControllerBhtApi.getInwardMargin().subscribe({
      next: (value) => { this.inwardReportControllerBht.inwardMargin = value;  },
      error: (error: unknown) => { console.error('inwardReportControllerBht.inwardMargin', error); },
    });
    this.inwardReportControllerBhtApi.getInwardDiscount().subscribe({
      next: (value) => { this.inwardReportControllerBht.inwardDiscount = value;  },
      error: (error: unknown) => { console.error('inwardReportControllerBht.inwardDiscount', error); },
    });
    this.inwardReportControllerBhtApi.getInwardNetValue().subscribe({
      next: (value) => { this.inwardReportControllerBht.inwardNetValue = value;  },
      error: (error: unknown) => { console.error('inwardReportControllerBht.inwardNetValue', error); },
    });
    this.inwardReportControllerBhtApi.getPaidbyPatientTotalValue().subscribe({
      next: (value) => { this.inwardReportControllerBht.paidbyPatientTotalValue = value;  },
      error: (error: unknown) => { console.error('inwardReportControllerBht.paidbyPatientTotalValue', error); },
    });
    this.inwardReportControllerBhtApi.getCreditPaymentTotalValue().subscribe({
      next: (value) => { this.inwardReportControllerBht.creditPaymentTotalValue = value;  },
      error: (error: unknown) => { console.error('inwardReportControllerBht.creditPaymentTotalValue', error); },
    });
    this.inwardReportControllerBhtApi.getTimedServices().subscribe({
      next: (value) => { this.inwardReportControllerBht.timedServices = value;  },
      error: (error: unknown) => { console.error('inwardReportControllerBht.timedServices', error); },
    });
    this.inwardReportControllerBhtApi.getProfessionals().subscribe({
      next: (value) => { this.inwardReportControllerBht.professionals = value;  },
      error: (error: unknown) => { console.error('inwardReportControllerBht.professionals', error); },
    });
    this.inwardReportControllerBhtApi.getInwardCharges().subscribe({
      next: (value) => { this.inwardReportControllerBht.inwardCharges = value;  },
      error: (error: unknown) => { console.error('inwardReportControllerBht.inwardCharges', error); },
    });
    this.inwardReportControllerBhtApi.getPaidbyPatientBillList().subscribe({
      next: (value) => { this.inwardReportControllerBht.paidbyPatientBillList = value;  },
      error: (error: unknown) => { console.error('inwardReportControllerBht.paidbyPatientBillList', error); },
    });
    this.inwardReportControllerBhtApi.getCreditPayment().subscribe({
      next: (value) => { this.inwardReportControllerBht.creditPayment = value;  },
      error: (error: unknown) => { console.error('inwardReportControllerBht.creditPayment', error); },
    });
  }

  protected process(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inwardReportControllerBhtApi.process().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('process', error);
        this.submitting.set(false);
      },
    });
  }
}
