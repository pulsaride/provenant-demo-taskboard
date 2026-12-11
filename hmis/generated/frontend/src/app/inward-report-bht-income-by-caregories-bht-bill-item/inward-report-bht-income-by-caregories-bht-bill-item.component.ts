import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { InwardReportControllerBhtApi } from '../api/inward-report-controller-bht.api';
import { InwardReportControllerBhtFinalBillView, InwardReportControllerBhtInwardChargesView, InwardReportControllerBhtProfessionalsView, InwardReportControllerBhtTimedServicesView } from '../api/models';

@Component({
  selector: 'app-inward-report-bht-income-by-caregories-bht-bill-item',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="process2()" data-legacy-body>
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g59') && gates.gate('g1')) {
        <app-ezcomp-login></app-ezcomp-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g61')) {
        <app-menu></app-menu>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g60')) {
        <app-admin-change-password></app-admin-change-password>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1521')) {
        <app-my-authenticator></app-my-authenticator>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1518')) {
        <app-select-department></app-select-department>
      }
      @if (gates.gate('g66') && gates.gate('g1515')) {
        <app-first-login></app-first-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520')) {
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title"><label>BHT Income by Categories</label></span></div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): layout_incomplete_row -->
            <!-- TODO(widget): p:autoComplete bound to patientEncounter not emitted: entity_converter_not_proven:converter_attribute (converter) -->
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <!-- TODO(ui_text): output_label_text_not_carried -->
            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
            <button type="submit" [disabled]="submitting()">Process</button>
            <!-- TODO(ui_text): command_text_not_carried -->
            <!-- TODO(ui_text): command_text_not_carried -->
            <div class="ui-panel">
              <div class="ui-panel-content">
                <!-- TODO(ui_text): layout_id_not_carried -->
                <!-- TODO(ui_text): layout_incomplete_row -->
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title">Patient Detail</span></div>
                  <div class="ui-panel-content">
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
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
                  </div>
                </div>
                <!-- TODO(widget): p:dataTable bound to inwardReportControllerBht.opdServices not emitted: repeat_source_unproven -->
                <!-- TODO(widget): p:dataTable bound to inwardReportControllerBht.roomChargeInwards not emitted: repeat_source_unproven -->
                <div>
                  <label>Timed Service</label>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>Item Name</th>
                      <th>Gross Value</th>
                      <th>Margin</th>
                      <th>Discount</th>
                      <th>Net Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (tim of inwardReportControllerBht.timedServices; track $index) {
                      <tr>
                        <td>
      <!-- TODO(widget): element bound to inwardReportControllerBht.timedServices not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to inwardReportControllerBht.timedServices not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
                        </td>
                        <td>
      <!-- TODO(widget): element bound to inwardReportControllerBht.timedServices not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
                            <!-- TODO(ui_text): output_label_text_not_carried -->
                        </td>
                      </tr>
                    }
                  </tbody>
                  <tfoot>
                    <tr>
                      <td></td>
                      <td>
                        <span>{{ displayValues.timedGross }}</span>
                      </td>
                      <td></td>
                      <td>
                        <span>{{ displayValues.timedDiscount }}</span>
                      </td>
                      <td>
                        <!-- TODO(ui_text): output_label_text_not_carried -->
                      </td>
                    </tr>
                  </tfoot>
                </table>
                <div>
                  <label>Professional Fee</label>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>Speciality</th>
                      <th>Gross</th>
                      <th>Margin</th>
                      <th>Discount</th>
                      <th>Net Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (pro of inwardReportControllerBht.professionals; track $index) {
                      <tr>
                        <td>
      <!-- TODO(widget): element bound to inwardReportControllerBht.professionals not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to inwardReportControllerBht.professionals not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
                        </td>
                        <td>
                        </td>
                        <td>
      <!-- TODO(widget): element bound to inwardReportControllerBht.professionals not emitted: not_modelled_in_repeat -->
                        </td>
                      </tr>
                    }
                  </tbody>
                  <tfoot>
                    <tr>
                      <td></td>
                      <td>
                        <span>{{ displayValues.professionalGross }}</span>
                      </td>
                      <td></td>
                      <td></td>
                      <td>
                        <span>{{ displayValues.professionalGross }}</span>
                      </td>
                    </tr>
                  </tfoot>
                </table>
                <div>
                  <label>Inward Charges</label>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>Charge Name</th>
                      <th>Gross Value</th>
                      <th>Margin</th>
                      <th>Discount</th>
                      <th>Net Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (in of inwardReportControllerBht.inwardCharges; track $index) {
                      <tr>
                        <td>
      <!-- TODO(widget): element bound to inwardReportControllerBht.inwardCharges not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to inwardReportControllerBht.inwardCharges not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to inwardReportControllerBht.inwardCharges not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to inwardReportControllerBht.inwardCharges not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
                            <!-- TODO(ui_text): output_label_text_not_carried -->
                        </td>
                      </tr>
                    }
                  </tbody>
                  <tfoot>
                    <tr>
                      <td></td>
                      <td>
                        <span>{{ displayValues.inwardGross }}</span>
                      </td>
                      <td>
                        <span>{{ displayValues.inwardMargin }}</span>
                      </td>
                      <td>
                        <span>{{ displayValues.inwardDiscount }}</span>
                      </td>
                      <td>
                        <!-- TODO(ui_text): output_label_text_not_carried -->
                      </td>
                    </tr>
                  </tfoot>
                </table>
                <div>
                  <label>Payement Detail</label>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>Bill No</th>
                      <th>Bill Date</th>
                      <th>Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (pay of inwardReportControllerBht.finalBill?.backwardReferenceBills; track $index) {
                      <tr>
                        <td>
      <!-- TODO(widget): element bound to inwardReportControllerBht.finalBill.backwardReferenceBills not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to inwardReportControllerBht.finalBill.backwardReferenceBills not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to inwardReportControllerBht.finalBill.backwardReferenceBills not emitted: not_modelled_in_repeat -->
                        </td>
                      </tr>
                    }
                  </tbody>
                </table>
                <div class="ui-panel" style="text-align: center;">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title">Summary</span></div>
                  <div class="ui-panel-content">
                    <div class="ui-panel" style="text-align: left;">
                      <div class="ui-panel-content">
                        <table style="min-width: 100%;">
                          <tbody>
                            <tr>
                              <td><label>Gross &#160;</label></td>
                              <td><!-- TODO(ui_text): output_label_text_not_carried --></td>
                              <td>
                                <span>{{ displayValues.grantTotal }}</span>
                              </td>
                            </tr>
                            <tr>
                              <td><label>Discount &#160;</label></td>
                              <td><!-- TODO(ui_text): output_label_text_not_carried --></td>
                              <td>
                                <span>{{ displayValues.discount }}</span>
                              </td>
                            </tr>
                            <tr>
                              <td><label>NetTotal &#160;</label></td>
                              <td><!-- TODO(ui_text): output_label_text_not_carried --></td>
                              <td>
                                <span>{{ displayValues.netTotal }}</span>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class InwardReportBhtIncomeByCaregoriesBhtBillItemComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; bhtNo: string; age: string; dob: string; dateOfAdmission: string; dateOfDischarge: string; paymentMethod: unknown; deptId: string; timedGross: number; timedDiscount: number; professionalGross: number; inwardGross: number; inwardMargin: number; inwardDiscount: number; grantTotal: number; discount: number; netTotal: number } = { name: '', bhtNo: '', age: '', dob: '', dateOfAdmission: '', dateOfDischarge: '', paymentMethod: null, deptId: '', timedGross: 0, timedDiscount: 0, professionalGross: 0, inwardGross: 0, inwardMargin: 0, inwardDiscount: 0, grantTotal: 0, discount: 0, netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected inwardReportControllerBht: { opdSrviceGross: number | null; opdServiceMargin: number | null; opdServiceDiscount: number | null; roomGross: number | null; roomDiscount: number | null; timedGross: number | null; timedDiscount: number | null; professionalGross: number | null; inwardGross: number | null; inwardMargin: number | null; inwardDiscount: number | null; finalBill: InwardReportControllerBhtFinalBillView | null; timedServices: InwardReportControllerBhtTimedServicesView[]; professionals: InwardReportControllerBhtProfessionalsView[]; inwardCharges: InwardReportControllerBhtInwardChargesView[] } = { opdSrviceGross: null, opdServiceMargin: null, opdServiceDiscount: null, roomGross: null, roomDiscount: null, timedGross: null, timedDiscount: null, professionalGross: null, inwardGross: null, inwardMargin: null, inwardDiscount: null, finalBill: null, timedServices: [], professionals: [], inwardCharges: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly inwardReportControllerBhtApi: InwardReportControllerBhtApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_report_bht_income_by_caregories_bht_billItem.xhtml@2689)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-report-bht-income-by-caregories-bht-bill-item-xhtml');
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
    this.inwardReportControllerBhtApi.getRoomGross().subscribe({
      next: (value) => { this.inwardReportControllerBht.roomGross = value;  },
      error: (error: unknown) => { console.error('inwardReportControllerBht.roomGross', error); },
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
    this.inwardReportControllerBhtApi.getFinalBill().subscribe({
      next: (value) => { this.inwardReportControllerBht.finalBill = value;  },
      error: (error: unknown) => { console.error('inwardReportControllerBht.finalBill', error); },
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
  }

  protected process2(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: inwardReportControllerBht.process2
    // business logic not yet extracted for process2 — see eir::uir's module docs
    console.warn("process2: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
