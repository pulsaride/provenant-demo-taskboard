import { ChangeDetectionStrategy, Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { PatientPortalControllerApi } from '../api/patient-portal-controller.api';
import { PaymentGatewayControllerApi } from '../api/payment-gateway-controller.api';
import { PatientPortalControllerChannelSettlingBillSessionView, PaymentGatewayControllerNewPaymentGatewayTransactionView } from '../api/models';

@Component({
  selector: 'app-bms-online-payment',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to sessionController.institution.address not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to sessionController.institution.email not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to sessionController.institution.phone not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to sessionController.institution.web not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientPortalController.channelBookingBillSession.bill.patient.person.nameWithTitle not emitted: endpoint_not_available -->
      <span>{{ paymentGatewayController.paidAmount }}</span>
      <!-- TODO(widget): output bound to patientPortalController.channelBookingBillSession.sessionInstance.originatingSession.staff.person.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientPortalController.channelBookingBillSession.sessionInstance.originatingSession.staff.speciality.name not emitted: endpoint_not_available -->
      <span>{{ patientPortalController.channelSettlingBillSession?.serialNo }}</span>
      <span>{{ paymentGatewayController.paidAmount }}</span>
      <span>{{ paymentGatewayController.newPaymentGatewayTransaction?.idStr }}</span>
      <span>{{ paymentGatewayController.transactionId }}</span>
      <span>{{ displayValues.paymentDate }}</span>
      <span>{{ displayValues.paymentDate }}</span>
      <span>{{ paymentGatewayController.cardNumber }}</span>
      <span>{{ paymentGatewayController.cardType }}</span>
      <!-- TODO(widget): output bound to patientPortalController.channelBookingBillSession.bill.patient.person.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientPortalController.channelBookingBillSession.bill.patient.person.phone not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientPortalController.channelBookingBillSession.bill.patient.person.address not emitted: endpoint_not_available -->
    </form>
  `,
})
export class BmsOnlinePaymentComponent implements OnInit, OnDestroy {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { paymentDate: string } = { paymentDate: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected patientPortalController: { channelSettlingBillSession: PatientPortalControllerChannelSettlingBillSessionView | null } = { channelSettlingBillSession: null };

  protected paymentGatewayController: { paidAmount: string | null; newPaymentGatewayTransaction: PaymentGatewayControllerNewPaymentGatewayTransactionView | null; transactionId: string | null; cardNumber: string | null; cardType: string | null } = { paidAmount: null, newPaymentGatewayTransaction: null, transactionId: null, cardNumber: null, cardType: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly patientPortalControllerApi: PatientPortalControllerApi,
    private readonly paymentGatewayControllerApi: PaymentGatewayControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.paymentGatewayControllerApi.getPaidAmount().subscribe({
      next: (value) => { this.paymentGatewayController.paidAmount = value;  },
      error: (error: unknown) => { console.error('paymentGatewayController.paidAmount', error); },
    });
    this.patientPortalControllerApi.getChannelSettlingBillSession().subscribe({
      next: (value) => { this.patientPortalController.channelSettlingBillSession = value;  },
      error: (error: unknown) => { console.error('patientPortalController.channelSettlingBillSession', error); },
    });
    this.paymentGatewayControllerApi.getNewPaymentGatewayTransaction().subscribe({
      next: (value) => { this.paymentGatewayController.newPaymentGatewayTransaction = value;  },
      error: (error: unknown) => { console.error('paymentGatewayController.newPaymentGatewayTransaction', error); },
    });
    this.paymentGatewayControllerApi.getTransactionId().subscribe({
      next: (value) => { this.paymentGatewayController.transactionId = value;  },
      error: (error: unknown) => { console.error('paymentGatewayController.transactionId', error); },
    });
    this.paymentGatewayControllerApi.getCardNumber().subscribe({
      next: (value) => { this.paymentGatewayController.cardNumber = value;  },
      error: (error: unknown) => { console.error('paymentGatewayController.cardNumber', error); },
    });
    this.paymentGatewayControllerApi.getCardType().subscribe({
      next: (value) => { this.paymentGatewayController.cardType = value;  },
      error: (error: unknown) => { console.error('paymentGatewayController.cardType', error); },
    });
  }

  ngOnDestroy(): void {
    this.conversation.endView();
  }
}
