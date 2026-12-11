import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ConversationContext } from '../api/conversation';
import { EnumControllerApi } from '../api/enum-controller.api';
import { InwardReportController1Api } from '../api/inward-report-controller1.api';
import { InwardReportController1FinalValuesView, InwardReportController1InwardChargesView, InwardReportController1PaidbyPatientView, InwardReportController1TimedServicesView, PaymentMethod } from '../api/models';

@Component({
  selector: 'app-inward-report-bht-income-by-caregories',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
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
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="admissionType" formControlName="admissionType">
        <option [ngValue]="null">All Admission Types</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to admissionType not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        <option [ngValue]="null">All BHT Types</option>
        @for (item of paymentMethodForAdmissionOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">All Credit Companies</option>
        @for (item of creditCompaniesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to inwardReportController1.opdServices not emitted: repeat_source_unproven -->
      <!-- TODO(widget): p:dataTable bound to inwardReportController1.roomChargeInwards not emitted: repeat_source_unproven -->
      <!-- TODO(widget): p:dataTable bound to inwardReportController1.timedServices not emitted: table_attributes_unsupported (column:headerText) -->
      <!-- TODO(widget): p:dataTable bound to inwardReportController1.professionals not emitted: table_attributes_unsupported (column:headerText) -->
      <!-- TODO(widget): p:dataTable bound to inwardReportController1.inwardCharges not emitted: table_attributes_unsupported (column:headerText) -->
      <!-- TODO(widget): p:dataTable bound to inwardReportController1.paidbyPatient not emitted: table_attributes_unsupported (column:headerText) -->
      <!-- TODO(widget): p:dataTable bound to inwardReportController1.billItems not emitted: table_attributes_unsupported (column:headerText) -->
      <table>
        <tbody>
          @for (s of inwardReportController1.finalValues; track $index) {
            <tr>
              <td>
      <!-- TODO(widget): element bound to inwardReportController1.finalValues not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to inwardReportController1.finalValues not emitted: not_modelled_in_repeat -->
              </td>
            </tr>
          }
        </tbody>
      </table>
      <button type="button" routerLink="/inward-charge" [queryParams]="conversation.carried()">inward-charge</button>
      <button type="button" routerLink="/report-income-room" [queryParams]="conversation.carried()">report-income-room</button>
    </form>
  `,
})
export class InwardReportBhtIncomeByCaregoriesComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodForAdmissionOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly creditCompaniesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    admissionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected enumController: { paymentMethodForAdmission: Record<string, string>[] } = { paymentMethodForAdmission: [] };

  protected inwardReportController1: { fromDate: string | null; toDate: string | null; paymentMethod: PaymentMethod | null; opdSrviceGross: number | null; opdServiceMargin: number | null; opdServiceDiscount: number | null; opdServiceNetValue: number | null; roomGross: number | null; roomDiscount: number | null; timedGross: number | null; timedDiscount: number | null; professionalGross: number | null; inwardGross: number | null; inwardMargin: number | null; inwardDiscount: number | null; inwardNetValue: number | null; paidbyPatientTotalValue: number | null; creditPaymentTotalValue: number | null; timedServices: InwardReportController1TimedServicesView[]; inwardCharges: InwardReportController1InwardChargesView[]; paidbyPatient: InwardReportController1PaidbyPatientView[]; finalValues: InwardReportController1FinalValuesView[] } = { fromDate: null, toDate: null, paymentMethod: null, opdSrviceGross: null, opdServiceMargin: null, opdServiceDiscount: null, opdServiceNetValue: null, roomGross: null, roomDiscount: null, timedGross: null, timedDiscount: null, professionalGross: null, inwardGross: null, inwardMargin: null, inwardDiscount: null, inwardNetValue: null, paidbyPatientTotalValue: null, creditPaymentTotalValue: null, timedServices: [], inwardCharges: [], paidbyPatient: [], finalValues: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly inwardReportController1Api: InwardReportController1Api,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_report_bht_income_by_caregories.xhtml@3789)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.inwardReportController1Api.getFromDate().subscribe({
      next: (value) => { this.inwardReportController1.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('inwardReportController1.fromDate', error); },
    });
    this.inwardReportController1Api.getToDate().subscribe({
      next: (value) => { this.inwardReportController1.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('inwardReportController1.toDate', error); },
    });
    this.inwardReportController1Api.getPaymentMethod().subscribe({
      next: (value) => { this.inwardReportController1.paymentMethod = value;  },
      error: (error: unknown) => { console.error('inwardReportController1.paymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodForAdmission().subscribe({
      next: (value) => { this.enumController.paymentMethodForAdmission = value;  },
      error: (error: unknown) => { console.error('enumController.paymentMethodForAdmission', error); },
    });
    this.inwardReportController1Api.getOpdSrviceGross().subscribe({
      next: (value) => { this.inwardReportController1.opdSrviceGross = value;  },
      error: (error: unknown) => { console.error('inwardReportController1.opdSrviceGross', error); },
    });
    this.inwardReportController1Api.getOpdServiceMargin().subscribe({
      next: (value) => { this.inwardReportController1.opdServiceMargin = value;  },
      error: (error: unknown) => { console.error('inwardReportController1.opdServiceMargin', error); },
    });
    this.inwardReportController1Api.getOpdServiceDiscount().subscribe({
      next: (value) => { this.inwardReportController1.opdServiceDiscount = value;  },
      error: (error: unknown) => { console.error('inwardReportController1.opdServiceDiscount', error); },
    });
    this.inwardReportController1Api.getOpdServiceNetValue().subscribe({
      next: (value) => { this.inwardReportController1.opdServiceNetValue = value;  },
      error: (error: unknown) => { console.error('inwardReportController1.opdServiceNetValue', error); },
    });
    this.inwardReportController1Api.getRoomGross().subscribe({
      next: (value) => { this.inwardReportController1.roomGross = value;  },
      error: (error: unknown) => { console.error('inwardReportController1.roomGross', error); },
    });
    this.inwardReportController1Api.getRoomDiscount().subscribe({
      next: (value) => { this.inwardReportController1.roomDiscount = value;  },
      error: (error: unknown) => { console.error('inwardReportController1.roomDiscount', error); },
    });
    this.inwardReportController1Api.getTimedGross().subscribe({
      next: (value) => { this.inwardReportController1.timedGross = value;  },
      error: (error: unknown) => { console.error('inwardReportController1.timedGross', error); },
    });
    this.inwardReportController1Api.getTimedDiscount().subscribe({
      next: (value) => { this.inwardReportController1.timedDiscount = value;  },
      error: (error: unknown) => { console.error('inwardReportController1.timedDiscount', error); },
    });
    this.inwardReportController1Api.getProfessionalGross().subscribe({
      next: (value) => { this.inwardReportController1.professionalGross = value;  },
      error: (error: unknown) => { console.error('inwardReportController1.professionalGross', error); },
    });
    this.inwardReportController1Api.getInwardGross().subscribe({
      next: (value) => { this.inwardReportController1.inwardGross = value;  },
      error: (error: unknown) => { console.error('inwardReportController1.inwardGross', error); },
    });
    this.inwardReportController1Api.getInwardMargin().subscribe({
      next: (value) => { this.inwardReportController1.inwardMargin = value;  },
      error: (error: unknown) => { console.error('inwardReportController1.inwardMargin', error); },
    });
    this.inwardReportController1Api.getInwardDiscount().subscribe({
      next: (value) => { this.inwardReportController1.inwardDiscount = value;  },
      error: (error: unknown) => { console.error('inwardReportController1.inwardDiscount', error); },
    });
    this.inwardReportController1Api.getInwardNetValue().subscribe({
      next: (value) => { this.inwardReportController1.inwardNetValue = value;  },
      error: (error: unknown) => { console.error('inwardReportController1.inwardNetValue', error); },
    });
    this.inwardReportController1Api.getPaidbyPatientTotalValue().subscribe({
      next: (value) => { this.inwardReportController1.paidbyPatientTotalValue = value;  },
      error: (error: unknown) => { console.error('inwardReportController1.paidbyPatientTotalValue', error); },
    });
    this.inwardReportController1Api.getCreditPaymentTotalValue().subscribe({
      next: (value) => { this.inwardReportController1.creditPaymentTotalValue = value;  },
      error: (error: unknown) => { console.error('inwardReportController1.creditPaymentTotalValue', error); },
    });
    this.inwardReportController1Api.getTimedServices().subscribe({
      next: (value) => { this.inwardReportController1.timedServices = value;  },
      error: (error: unknown) => { console.error('inwardReportController1.timedServices', error); },
    });
    this.inwardReportController1Api.getInwardCharges().subscribe({
      next: (value) => { this.inwardReportController1.inwardCharges = value;  },
      error: (error: unknown) => { console.error('inwardReportController1.inwardCharges', error); },
    });
    this.inwardReportController1Api.getPaidbyPatient().subscribe({
      next: (value) => { this.inwardReportController1.paidbyPatient = value;  },
      error: (error: unknown) => { console.error('inwardReportController1.paidbyPatient', error); },
    });
    this.inwardReportController1Api.getFinalValues().subscribe({
      next: (value) => { this.inwardReportController1.finalValues = value;  },
      error: (error: unknown) => { console.error('inwardReportController1.finalValues', error); },
    });
    this.enumControllerApi.getPaymentMethodForAdmission().subscribe({
      next: (value) => { this.paymentMethodForAdmissionOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethodForAdmission items', error); },
    });
  }

  protected process(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: inwardReportController1.process
    // business logic not yet extracted for process — see eir::uir's module docs
    console.warn("process: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
