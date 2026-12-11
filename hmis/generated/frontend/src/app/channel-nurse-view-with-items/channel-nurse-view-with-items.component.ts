import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { BookingControllerViewScopeApi } from '../api/booking-controller-view-scope.api';
import { ChannelReportControllerApi } from '../api/channel-report-controller.api';

@Component({
  selector: 'app-channel-nurse-view-with-items',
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
      <button type="button" (click)="fillNurseView()" [disabled]="submitting()">Process </button>
      <button type="button" (click)="markAsAbsent()" [disabled]="submitting()">Mark Selected as Absent </button>
      <button type="button" (click)="navigateToChannelBookingFromMenuByDate()" [disabled]="submitting()">Back to Channel Booking </button>
      <!-- TODO(widget): p:dataTable bound to channelReportController.nurseViewSessions not emitted: table_attributes_unsupported (column:exportValue, selection, showGridlines) -->
      <!-- TODO(p:commandButton class=ui-button-info event=action) bound to offset:1354: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-info event=action) bound to offset:1818: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ChannelNurseViewWithItemsComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly bookingControllerViewScopeApi: BookingControllerViewScopeApi,
    private readonly channelReportControllerApi: ChannelReportControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/channel/channel_views/channel_nurse_view_with_items.xhtml@1354)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/channel/channel_views/channel_nurse_view_with_items.xhtml@1818)

  protected fillNurseView(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.channelReportControllerApi.fillNurseView().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillNurseView', error);
        this.submitting.set(false);
      },
    });
  }

  protected markAsAbsent(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.channelReportControllerApi.markAsAbsent().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('markAsAbsent', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToChannelBookingFromMenuByDate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome "/cashier/index?faces-redirect=true" -> /webapp-cashier-index; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/channel/channel_views/channel_nurse_view_with_items.xhtml)
    // TODO(nav): outcome "/channel/channel_booking_by_date?faces-redirect=true" -> /channel-booking-by-date; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/channel/channel_views/channel_nurse_view_with_items.xhtml)
    this.bookingControllerViewScopeApi.navigateToChannelBookingFromMenuByDate().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToChannelBookingFromMenuByDate', error);
        this.submitting.set(false);
      },
    });
  }
}
