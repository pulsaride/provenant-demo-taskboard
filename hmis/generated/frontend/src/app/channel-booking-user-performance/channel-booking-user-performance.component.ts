import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { ChannelBookingUserPerformanceControllerApi } from '../api/channel-booking-user-performance-controller.api';
import { ChannelBookingUserPerformanceControllerClearRequest, ChannelBookingUserPerformanceControllerProcessReportRequest, ChannelBookingUserPerformanceControllerUserPerformanceListView } from '../api/models';

@Component({
  selector: 'app-channel-booking-user-performance',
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
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: navigator, pattern -->
      <button type="button" class="noPrintButton ui-button-success" (click)="processReport()" [disabled]="submitting()">Process Report</button>
      <button type="button" class="noPrintButton ui-button-secondary" (click)="clear()" [disabled]="submitting()">Clear</button>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <!-- TODO(widget): p:dataTable bound to channelBookingUserPerformanceController.userPerformanceList not emitted: table_attributes_unsupported (column:headerText) -->
    </form>
  `,
})
export class ChannelBookingUserPerformanceComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; fromDate: string; toDate: string } = { name: '', fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected channelBookingUserPerformanceController: { fromDate: string | null; toDate: string | null; userPerformanceList: ChannelBookingUserPerformanceControllerUserPerformanceListView[] } = { fromDate: null, toDate: null, userPerformanceList: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly channelBookingUserPerformanceControllerApi: ChannelBookingUserPerformanceControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.channelBookingUserPerformanceControllerApi.getFromDate().subscribe({
      next: (value) => { this.channelBookingUserPerformanceController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('channelBookingUserPerformanceController.fromDate', error); },
    });
    this.channelBookingUserPerformanceControllerApi.getToDate().subscribe({
      next: (value) => { this.channelBookingUserPerformanceController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('channelBookingUserPerformanceController.toDate', error); },
    });
    this.channelBookingUserPerformanceControllerApi.getUserPerformanceList().subscribe({
      next: (value) => { this.channelBookingUserPerformanceController.userPerformanceList = value;  },
      error: (error: unknown) => { console.error('channelBookingUserPerformanceController.userPerformanceList', error); },
    });
  }

  protected processReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as ChannelBookingUserPerformanceControllerProcessReportRequest;
    this.channelBookingUserPerformanceControllerApi.processReport(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('processReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected clear(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as ChannelBookingUserPerformanceControllerClearRequest;
    this.channelBookingUserPerformanceControllerApi.clear(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('clear', error);
        this.submitting.set(false);
      },
    });
  }
}
