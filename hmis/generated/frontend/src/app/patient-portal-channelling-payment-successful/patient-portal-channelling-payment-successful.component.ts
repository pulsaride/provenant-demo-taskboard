import { ChangeDetectionStrategy, Component, OnInit, OnDestroy } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { ConversationContext } from '../api/conversation';
import { PatientPortalControllerApi } from '../api/patient-portal-controller.api';
import { PaymentGatewayControllerApi } from '../api/payment-gateway-controller.api';
import { PatientPortalControllerChannelSettlingBillSessionView } from '../api/models';

@Component({
  selector: 'app-patient-portal-channelling-payment-successful',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): head_not_carried:title -->
      <!-- TODO(ui_text): script_not_carried -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <div class="row">
        <nav class="navbar sticky-top navbar-expand-lg navbar-dark bg-dark p-0">
          <div class="d-flex justify-content-between align-items-center w-100">
            <!-- TODO(ui_text): anchor_not_carried:href_missing -->
      <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available -->
            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
            <button type="button" (click)="reset()" [disabled]="submitting()">Logout</button>
          </div>
        </nav>
      </div>
      <div class="d-flex justify-content-center align-items-center mt-5">
        <div style="max-width: 800px" class="card w-100 shadow p-4">
          <h3 class="my-4 text-center" style="color: green; border-color: green;">PAYMENT SUCCESS</h3>
          <h3 class="my-4">Patient</h3>
          <div style="display: flex; flex-direction: column;">
            <div class="d-flex justify-content-between">
              <p>Name:</p>
              <p style="font-weight: bolder"><!-- TODO(widget): output bound to patientPortalController.channelBookingBillSession.bill.patient.person.nameWithTitle not emitted: endpoint_not_available --></p>
            </div>
            <div class="d-flex justify-content-between">
              <p>Address:</p>
              <p style="font-weight: bolder"><!-- TODO(widget): output bound to patientPortalController.channelBookingBillSession.bill.patient.person.address not emitted: endpoint_not_available --></p>
            </div>
            <div class="d-flex justify-content-between">
              <p>Phone Number:</p>
              <p style="font-weight: bolder"><!-- TODO(widget): output bound to patientPortalController.channelBookingBillSession.bill.patient.person.phone not emitted: endpoint_not_available --></p>
            </div>
          </div>
          <h3 class="my-4">Doctor and Session Details</h3>
          <div>
            <div class="d-flex justify-content-between">
              <p>Doctor:</p>
              <p style="font-weight: bolder"><!-- TODO(widget): output bound to patientPortalController.channelBookingBillSession.sessionInstance.originatingSession.staff.person.nameWithTitle not emitted: endpoint_not_available --></p>
            </div>
            <div class="d-flex justify-content-between">
              <p>Speciality:</p>
              <p style="font-weight: bolder"><!-- TODO(widget): output bound to patientPortalController.channelBookingBillSession.sessionInstance.originatingSession.staff.speciality.name not emitted: endpoint_not_available --></p>
            </div>
            <div class="d-flex justify-content-between">
              <p>Session:</p>
              <p style="font-weight: bolder"><!-- TODO(widget): output bound to patientPortalController.channelBookingBillSession.sessionInstance.name not emitted: endpoint_not_available --></p>
            </div>
            <div class="d-flex justify-content-between">
              <p>Session Date:</p>
              <p style="font-weight: bolder"><!-- TODO(ui_text): text_expression_not_carried --></p>
            </div>
          </div>
          <h3 class="my-4">Appointment Information</h3>
          <div class="d-flex justify-content-between">
            <p>Appointment No:</p>
            <p style="font-weight: bolder">{{ patientPortalController.channelSettlingBillSession?.serialNo }}</p>
          </div>
          <h3 class="my-4">Payment Information</h3>
          <div class="d-flex justify-content-between">
            <p>Card Number:</p>
            <p style="font-weight: bolder">{{ paymentGatewayController.cardNumber }}</p>
          </div>
          <div class="d-flex justify-content-between">
            <p>Card Type:</p>
            <p style="font-weight: bolder">{{ paymentGatewayController.cardType }}</p>
          </div>
          <div class="d-flex justify-content-between">
            <p>Transaction ID:</p>
            <p style="font-weight: bolder">{{ paymentGatewayController.transactionId }}</p>
          </div>
          <div class="d-flex justify-content-between">
            <p>Total Paid Amount:</p>
            <p style="font-weight: bolder">{{ paymentGatewayController.paidAmount }}</p>
          </div>
          <!-- TODO(ui_text): command_text_not_carried -->
          <!-- TODO(ui_text): command_text_not_carried -->
          <button type="button" (click)="navigateBookingMenue()" [disabled]="submitting()">Go Back</button>
        </div>
      </div>
      <div>
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <div class="print-only" id="pdfContent">
          <div id="billContent"><!-- TODO(ui_text): component_library_not_modelled --></div>
        </div>
      </div>
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(widget): output bound to patientPortalController.channelBookingBillSession.bill.institution.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientPortalController.channelBookingBillSession.sessionInstance.name not emitted: endpoint_not_available -->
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
export class PatientPortalChannellingPaymentSuccessfulComponent implements OnInit, OnDestroy {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected patientPortalController: { channelSettlingBillSession: PatientPortalControllerChannelSettlingBillSessionView | null } = { channelSettlingBillSession: null };

  protected paymentGatewayController: { cardNumber: string | null; cardType: string | null; transactionId: string | null; paidAmount: string | null } = { cardNumber: null, cardType: null, transactionId: null, paidAmount: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly facesMessages: FacesMessages,
    protected readonly conversation: ConversationContext,
    private readonly patientPortalControllerApi: PatientPortalControllerApi,
    private readonly paymentGatewayControllerApi: PaymentGatewayControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.patientPortalControllerApi.getChannelSettlingBillSession().subscribe({
      next: (value) => { this.patientPortalController.channelSettlingBillSession = value;  },
      error: (error: unknown) => { console.error('patientPortalController.channelSettlingBillSession', error); },
    });
    this.paymentGatewayControllerApi.getCardNumber().subscribe({
      next: (value) => { this.paymentGatewayController.cardNumber = value;  },
      error: (error: unknown) => { console.error('paymentGatewayController.cardNumber', error); },
    });
    this.paymentGatewayControllerApi.getCardType().subscribe({
      next: (value) => { this.paymentGatewayController.cardType = value;  },
      error: (error: unknown) => { console.error('paymentGatewayController.cardType', error); },
    });
    this.paymentGatewayControllerApi.getTransactionId().subscribe({
      next: (value) => { this.paymentGatewayController.transactionId = value;  },
      error: (error: unknown) => { console.error('paymentGatewayController.transactionId', error); },
    });
    this.paymentGatewayControllerApi.getPaidAmount().subscribe({
      next: (value) => { this.paymentGatewayController.paidAmount = value;  },
      error: (error: unknown) => { console.error('paymentGatewayController.paidAmount', error); },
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

  protected navigateBookingMenue(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientPortalControllerApi.navigateBookingMenue().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/patient-portal');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateBookingMenue', error);
        this.submitting.set(false);
      },
    });
  }
}
