import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { ChannelReportTemplateControllerApi } from '../api/channel-report-template-controller.api';
import { ChannelReportTemplateControllerChannelConsultantCountDTOsView } from '../api/models';

@Component({
  selector: 'app-channel-all-doctor-bookings',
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520') && gates.gate('g1527')) {
        <!-- TODO(ui_text): layout_attributes_unsupported:class -->
        <div class="row">
          <div class="col-md-12">
            <!-- TODO(ui_text): layout_attributes_unsupported:class -->
            <div class="form-group"><span class="fa ml-5"></span><!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown --><label class="mx-3">Appointment Date</label></div>
            <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass) -->
            <div class="form-group"><span class="fa mr-2"></span><!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown --><label class="mx-3">Speciality</label></div>
            <!-- TODO(widget): p:autoComplete bound to speciality not emitted: entity_converter_not_proven:force_selection_absent -->
            <div class="form-group"><span class="fa mr-2"></span><!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown --><label class="mx-3">Doctor</label></div>
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="staff" formControlName="staff">
              <!-- TODO(options): not emitted: item_attributes_unsupported -->
              <!-- TODO(options): not emitted: item_attributes_unsupported -->
            </select>
            <!-- TODO(widget-attributes): attributes bound to staff not reproduced: filter, filterMatchMode -->
            <div class="form-group"><span class="fa mr-2"></span><!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown --><label class="mx-3">Institution</label></div>
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="institution" formControlName="institution">
              <option [ngValue]="null">All Institutions</option>
              @for (item of companiesOptions(); track $index) {
                <option [ngValue]="item.value">{{ item.label }}</option>
              }
            </select>
            <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class, filter -->
            <div class="form-group"><span class="fa mr-2"></span><!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown --><label class="mx-3">Department</label></div>
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="department" formControlName="department">
              <option [ngValue]="null">All Departments</option>
              <!-- TODO(options): not emitted: item_attributes_unsupported -->
            </select>
            <!-- TODO(widget-attributes): attributes bound to department not reproduced: class, filter -->
            <div class="d-flex align-items-center my-2">
              <button type="button" (click)="processChannelDoctorAppointmentsReport()" [disabled]="submitting()">Process</button>
              <!-- TODO(ui_text): command_text_not_carried -->
              <!-- TODO(widget): p:fileDownload bound to channelDoctorAppointmentsReportAsPdf not emitted: widget_not_proven -->
              <!-- TODO(ui_text): command_text_not_carried -->
              <!-- TODO(widget): p:fileDownload bound to channelDoctorAppointmentsReportAsExcel not emitted: widget_not_proven -->
              <button type="button" (click)="toPrintChannelDoctorAppointmentsReport()" [disabled]="submitting()">To Print</button>
            </div>
          </div>
        </div>
      <!-- TODO(widget): p:dataTable bound to channelReportTemplateController.channelConsultantCountDTOs not emitted: table_attributes_unsupported (column:headerText) -->
      }
      <!-- TODO(p:ajax event=itemSelect update=scStaff) bound to channelReportTemplateController.speciality: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=cmbIns update=cmbDept) bound to institution: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class ChannelAllDoctorBookingsComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    staff: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected channelReportTemplateController: { fromDate: string | null; channelConsultantCountDTOs: ChannelReportTemplateControllerChannelConsultantCountDTOsView[] } = { fromDate: null, channelConsultantCountDTOs: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly channelReportTemplateControllerApi: ChannelReportTemplateControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-all-doctor-bookings-xhtml');
    this.channelReportTemplateControllerApi.getFromDate().subscribe({
      next: (value) => { this.channelReportTemplateController.fromDate = value; /* TODO(read): scalar_control_not_proven: channelReportTemplateController.fromDate */ },
      error: (error: unknown) => { console.error('channelReportTemplateController.fromDate', error); },
    });
    this.channelReportTemplateControllerApi.getChannelConsultantCountDTOs().subscribe({
      next: (value) => { this.channelReportTemplateController.channelConsultantCountDTOs = value;  },
      error: (error: unknown) => { console.error('channelReportTemplateController.channelConsultantCountDTOs', error); },
    });
  }

  protected processChannelDoctorAppointmentsReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: channelReportTemplateController.processChannelDoctorAppointmentsReport
    // business logic not yet extracted for processChannelDoctorAppointmentsReport — see eir::uir's module docs
    console.warn("processChannelDoctorAppointmentsReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected toPrintChannelDoctorAppointmentsReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: channelReportTemplateController.toPrintChannelDoctorAppointmentsReport
    // business logic not yet extracted for toPrintChannelDoctorAppointmentsReport — see eir::uir's module docs
    console.warn("toPrintChannelDoctorAppointmentsReport: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /channel-all-doctor-bookings-print; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/channel/channel_all_doctor_bookings.xhtml)
    this.submitting.set(false);
  }
}
