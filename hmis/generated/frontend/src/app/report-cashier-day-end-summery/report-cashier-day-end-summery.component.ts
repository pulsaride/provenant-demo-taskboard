import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ChannelReportControllerApi } from '../api/channel-report-controller.api';
import { ChannelReportControllerChannelSummaryView } from '../api/models';

@Component({
  selector: 'app-report-cashier-day-end-summery',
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
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <!-- TODO(widget): p:autoComplete bound to webUser not emitted: entity_converter_not_proven:source_shape -->
      <button type="button" (click)="createAllBillList()" [disabled]="submitting()">Process</button>
      <button type="button" (click)="createChannelCashierBillList()" [disabled]="submitting()">Only Channel</button>
      <button type="button" (click)="createCashierBillList()" [disabled]="submitting()">Only Cashier</button>
      <button type="button" (click)="createChannelCashierBillList()" [disabled]="submitting()">Excel </button>
      <table>
        <!-- TODO(widget): p:dataTable facet table:header not emitted: table_facet_not_carried (conditional_content) -->
        <tbody>
          @for (i of channelReportController.channelSummary; track $index) {
            <tr>
              <td>
      <!-- TODO(widget): element bound to channelReportController.channelSummary not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to channelReportController.channelSummary not emitted: not_modelled_in_repeat -->
              </td>
            </tr>
          }
        </tbody>
      </table>
    </form>
  `,
})
export class ReportCashierDayEndSummeryComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected channelReportController: { fromDate: string | null; toDate: string | null; channelSummary: ChannelReportControllerChannelSummaryView[] } = { fromDate: null, toDate: null, channelSummary: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly channelReportControllerApi: ChannelReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.channelReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.channelReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('channelReportController.fromDate', error); },
    });
    this.channelReportControllerApi.getToDate().subscribe({
      next: (value) => { this.channelReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('channelReportController.toDate', error); },
    });
    this.channelReportControllerApi.getChannelSummary().subscribe({
      next: (value) => { this.channelReportController.channelSummary = value;  },
      error: (error: unknown) => { console.error('channelReportController.channelSummary', error); },
    });
  }

  protected createAllBillList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: channelReportController.createAllBillList
    // business logic not yet extracted for createAllBillList — see eir::uir's module docs
    console.warn("createAllBillList: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createChannelCashierBillList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: channelReportController.createChannelCashierBillList
    // business logic not yet extracted for createChannelCashierBillList — see eir::uir's module docs
    console.warn("createChannelCashierBillList: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createCashierBillList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: channelReportController.createCashierBillList
    // business logic not yet extracted for createCashierBillList — see eir::uir's module docs
    console.warn("createCashierBillList: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
