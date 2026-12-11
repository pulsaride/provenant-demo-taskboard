import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { BookingControllerApi } from '../api/booking-controller.api';

@Component({
  selector: 'app-channel-booking-editing-appoinment-count',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="generateSessions()" data-legacy-body>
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
      <div class="ui-growl ui-widget" id="msg">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
            </div>
          </div>
        }
      </div>
      <!-- TODO(widget): p:selectOneListbox bound to speciality not emitted: widget_not_proven -->
      <!-- TODO(widget): p:selectOneListbox bound to staff not emitted: widget_not_proven -->
      <label for="sessionStartingDate">Date From</label>
      <input id="sessionStartingDate" type="text" formControlName="sessionStartingDate" />
      <!-- TODO(widget-attributes): attributes bound to sessionStartingDate not reproduced: navigator, pattern -->
      <button type="submit" [disabled]="submitting()">Search</button>
      <span>{{ displayValues.sessionStartingDate }}</span>
      <!-- TODO(widget): p:dataTable bound to bookingController.serviceSessions not emitted: table_attributes_unsupported (ajax, column:rendered, editable) -->
      <!-- TODO(p:ajax event=change listener=#&#123;bookingController.listnerSpecialityChangeForAppointmentCount&#125; process=&#64;this update=scStaff tblSessionsOfSelectedConsultant) bound to bookingController.speciality: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=click listener=#&#123;bookingController.listnerSpecialityChangeForAppointmentCount&#125; process=&#64;this update=scStaff tblSessionsOfSelectedConsultant) bound to bookingController.speciality: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=click listener=#&#123;bookingController.generateSessions&#125; process=&#64;this scStaff update=:#&#123;p:resolveFirstComponentWithId(&#39;tblSessionsOfSelectedConsultant&#39;,view).clientId&#125;) bound to bookingController.staff: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=dateSelect listener=#&#123;bookingController.generateSessions&#125; process=&#64;this date update=:#&#123;p:resolveFirstComponentWithId(&#39;tblSessionsOfSelectedConsultant&#39;,view).clientId&#125; a) bound to sessionStartingDate: ajax_process_search_expression:&#64;this date -->
      <!-- TODO(p:commandButton class=ui-button-success event=action process=&#64;this :form:acSpeciality :form:lstStaff :form:date update=:form:tblSessionsOfSelectedConsultant :form:a :form:msg) bound to bookingController.generateSessions: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=rowEdit listener=#&#123;bookingController.onEditItem&#125;) bound to bookingController.serviceSessions: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ChannelBookingEditingAppoinmentCountComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { sessionStartingDate: string } = { sessionStartingDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    sessionStartingDate: [null as string | null],
  });


  protected bookingController: { sessionStartingDate: string | null } = { sessionStartingDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly bookingControllerApi: BookingControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.bookingControllerApi.getSessionStartingDate().subscribe({
      next: (value) => { this.bookingController.sessionStartingDate = value; if (value != null) { this.form.patchValue({ sessionStartingDate: value }); } },
      error: (error: unknown) => { console.error('bookingController.sessionStartingDate', error); },
    });
  }

  protected generateSessions(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:paymentMethodData.cheque.date:widget_type_unproven: bookingController.generateSessions
    // business logic not yet extracted for generateSessions — see eir::uir's module docs
    console.warn("generateSessions: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
