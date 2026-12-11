import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ChannelReportTemplateControllerApi } from '../api/channel-report-template-controller.api';

@Component({
  selector: 'app-channel-report-all-bills-for-vat',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createAllChannelBillReportForVat()" data-legacy-body>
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
      <!-- TODO(widget): p:autoComplete bound to webUser not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="sessoinDate" type="checkbox" formControlName="sessoinDate" />
      <!-- TODO(widget-attributes): attributes bound to sessoinDate not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="agncyOnCall" type="checkbox" formControlName="agncyOnCall" />
      <!-- TODO(widget-attributes): attributes bound to agncyOnCall not reproduced: class -->
      <button type="submit" [disabled]="submitting()">Process </button>
      <!-- TODO(widget): p:dataTable bound to channelReportTemplateController.channelBills not emitted: table_attributes_unsupported (column:headerText, column:rendered, columnGroup) -->
    </form>
  `,
})
export class ChannelReportAllBillsForVatComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    sessoinDate: [false],
    agncyOnCall: [false],
  });


  protected channelReportTemplateController: { fromDate: string | null; toDate: string | null; sessoinDate: boolean | null; agncyOnCall: boolean | null } = { fromDate: null, toDate: null, sessoinDate: null, agncyOnCall: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly channelReportTemplateControllerApi: ChannelReportTemplateControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.channelReportTemplateControllerApi.getFromDate().subscribe({
      next: (value) => { this.channelReportTemplateController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('channelReportTemplateController.fromDate', error); },
    });
    this.channelReportTemplateControllerApi.getToDate().subscribe({
      next: (value) => { this.channelReportTemplateController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('channelReportTemplateController.toDate', error); },
    });
    this.channelReportTemplateControllerApi.getSessoinDate().subscribe({
      next: (value) => { this.channelReportTemplateController.sessoinDate = value; /* TODO(read): scalar_control_not_proven: channelReportTemplateController.sessoinDate */ },
      error: (error: unknown) => { console.error('channelReportTemplateController.sessoinDate', error); },
    });
    this.channelReportTemplateControllerApi.getAgncyOnCall().subscribe({
      next: (value) => { this.channelReportTemplateController.agncyOnCall = value; /* TODO(read): scalar_control_not_proven: channelReportTemplateController.agncyOnCall */ },
      error: (error: unknown) => { console.error('channelReportTemplateController.agncyOnCall', error); },
    });
  }

  protected createAllChannelBillReportForVat(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: channelReportTemplateController.createAllChannelBillReportForVat
    // business logic not yet extracted for createAllChannelBillReportForVat — see eir::uir's module docs
    console.warn("createAllChannelBillReportForVat: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
