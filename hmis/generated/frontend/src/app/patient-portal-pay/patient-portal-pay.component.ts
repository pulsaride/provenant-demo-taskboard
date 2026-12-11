import { ChangeDetectionStrategy, Component, OnInit, OnDestroy } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { ConversationContext } from '../api/conversation';
import { PaymentGatewayControllerApi } from '../api/payment-gateway-controller.api';

@Component({
  selector: 'app-patient-portal-pay',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="reset()" data-legacy-body>
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): head_not_carried:title -->
      <!-- TODO(ui_text): script_not_carried -->
      <div class="row">
        <nav class="navbar sticky-top navbar-expand-lg navbar-dark bg-dark p-0">
          <div class="d-flex justify-content-between align-items-center w-100">
            <!-- TODO(ui_text): anchor_not_carried:href_missing -->
      <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available -->
            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
            <button type="submit" [disabled]="submitting()">Logout</button>
          </div>
        </nav>
      </div>
      <div class="d-flex justify-content-center align-items-center mt-5">
        <div style="max-width: 800px" class="card w-100 shadow p-4">
          <h3 class="my-4">Patient Details</h3>
          <div style="display: flex; flex-direction: column;">
            <div class="d-flex justify-content-between">
              <p>Name: </p>
              <p style="font-weight: bolder"><!-- TODO(widget): output bound to patientPortalController.patient.person.nameWithTitle not emitted: endpoint_not_available --></p>
            </div>
            <div class="d-flex justify-content-between">
              <p>Address: </p>
              <p style="font-weight: bolder"><!-- TODO(widget): output bound to patientPortalController.patient.person.address not emitted: endpoint_not_available --></p>
            </div>
            <div class="d-flex justify-content-between">
              <p>Phone Number: </p>
              <p style="font-weight: bolder"><!-- TODO(widget): output bound to patientPortalController.patient.person.phone not emitted: endpoint_not_available --></p>
            </div>
          </div>
          <h3 class="my-4">Doctor and Session Details</h3>
          <div>
            <div class="d-flex justify-content-between">
              <p>Doctor: </p>
              <p style="font-weight: bolder"><!-- TODO(widget): output bound to patientPortalController.selectedSessionInstance.staff.person.nameWithTitle not emitted: endpoint_not_available --></p>
            </div>
            <div class="d-flex justify-content-between">
              <p>Speciality: </p>
              <p style="font-weight: bolder"><!-- TODO(widget): output bound to patientPortalController.selectedSessionInstance.staff.speciality.name not emitted: endpoint_not_available --></p>
            </div>
            <div class="d-flex justify-content-between">
              <p>Session: </p>
              <p style="font-weight: bolder"><!-- TODO(widget): output bound to patientPortalController.selectedSessionInstance.name not emitted: endpoint_not_available --></p>
            </div>
            <div class="d-flex justify-content-between">
              <p>Session Date: </p>
              <p style="font-weight: bolder"><!-- TODO(widget): output bound to patientPortalController.selectedSessionInstance.sessionDate not emitted: endpoint_not_available --></p>
            </div>
          </div>
          <h3 class="my-4">Payment Information</h3>
          <div class="d-flex justify-content-between">
            <p>Total Amount: </p>
            <p style="font-weight: bolder"><!-- TODO(widget): output bound to patientPortalController.selectedSessionInstance.originatingSession.total not emitted: endpoint_not_available --></p>
          </div>
          <div class="mt-3 mb-3">  I have read and agree to the <a href="#" (click)="$event.preventDefault()">terms and conditions</a> and <a href="#" (click)="$event.preventDefault()">privacy policy</a>. </div>
          <!-- TODO(ui_text): html_element_not_carried:button -->
          <div class="mt-3">
            <div class="d-flex align-items-center gap-2"><i class="fas fa-lock" style="color: green;"></i>&ngsp;<label class="ml-4"> Secure Payment With</label></div>
          </div>
        </div>
      </div>
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <span>{{ paymentGatewayController.sessionId }}</span>
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <div class="d-flex justify-content-center align-items-center">
        <div class="ui-growl ui-widget" id="growl">
          @for (message of facesMessages.list(); track $index) {
            <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
              <div class="ui-growl-item">
                <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
              </div>
            </div>
          }
        </div>
      </div>
    </form>
  `,
})
export class PatientPortalPayComponent implements OnInit, OnDestroy {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected paymentGatewayController: { sessionId: string | null } = { sessionId: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly conversation: ConversationContext,
    private readonly paymentGatewayControllerApi: PaymentGatewayControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.paymentGatewayControllerApi.getSessionId().subscribe({
      next: (value) => { this.paymentGatewayController.sessionId = value;  },
      error: (error: unknown) => { console.error('paymentGatewayController.sessionId', error); },
    });
  }

  ngOnDestroy(): void {
    this.conversation.endView();
  }

  protected reset(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:patient.person.dob:widget_type_unproven: patientPortalController.reset
    // business logic not yet extracted for reset — see eir::uir's module docs
    console.warn("reset: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
