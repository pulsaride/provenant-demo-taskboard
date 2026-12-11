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
import { ConversationContext } from '../api/conversation';
import { BookingControllerApi } from '../api/booking-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { PaymentSchemeControllerApi } from '../api/payment-scheme-controller.api';
import { BookingControllerChangeListenerRequest, PaymentMethod } from '../api/models';

@Component({
  selector: 'app-add-booking',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <button type="button" (click)="navigateBackToBookings()" [disabled]="submitting()">Back to Channel Booking</button>
        <button type="button" (click)="startNewChannelBookingForSelectingSpeciality()" [disabled]="submitting()">Clear for New Booking</button>
        <label>Item</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="itemToAddToBooking" formControlName="itemToAddToBooking" (change)="ajax_itemToAddToBooking_change()">
          <option [ngValue]="null">Select</option>
          @for (item of itemsAvailableToAddToBookingOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to itemToAddToBooking not reproduced: autoWidth, class -->
        <label>Amount</label>
        <span>{{ displayValues.grossFeeTotalForBooking }}</span>
        <span>{{ displayValues.feeDiscountForBooking }}</span>
        <span>{{ displayValues.netFeeTotalForBooking }}</span>
        <button type="button" (click)="addNormalChannelBooking()" [disabled]="submitting()">Add Normal Booking</button>
        <button type="button" (click)="addReservedChannelBooking()" [disabled]="submitting()">Add Reserved Booking</button>
        <label>Payment Method</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="paymentMethod" formControlName="paymentMethod">
          <option [ngValue]="null">Select Payment Method</option>
          @for (item of paymentMethodsForChannelingOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: autoWidth, class -->
        <!-- TODO(widget): p:inputText bound to tenderedAmount not emitted: converter_number_unsupported (child:f:convertNumber) -->
        <span>{{ displayValues.balance }}</span>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="institution" formControlName="institution">
          <!-- TODO(options): not emitted: item_attributes_unsupported -->
          @for (item of banksOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to institution not reproduced: autoWidth, class -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="no" type="text" formControlName="no" placeholder="Card Ref. No" />
        <!-- TODO(widget-attributes): attributes bound to no not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="institution" type="text" formControlName="institution" placeholder="Agent Details" />
        <!-- TODO(widget-attributes): attributes bound to institution not reproduced: autocomplete_columns_not_carried -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="agentRefNo" type="text" formControlName="agentRefNo" placeholder="Agent Ref No" />
        <!-- TODO(widget-attributes): attributes bound to agentRefNo not reproduced: autocomplete -->
      <!-- TODO(widget): p:dataTable bound to bookingController.institution.agentReferenceBooks not emitted: endpoint_not_available -->
        <!-- TODO(widget): p:autoComplete bound to toStaff not emitted: entity_converter_not_proven:source_shape (maxResults) -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="no" type="text" formControlName="no" placeholder="Cheque No" />
        <!-- TODO(widget-attributes): attributes bound to no not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="institution" formControlName="institution">
          <!-- TODO(options): not emitted: item_attributes_unsupported -->
          @for (item of banksOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to institution not reproduced: autoWidth -->
        <!-- TODO(widget): p:calendar bound to date not emitted: widget_type_unproven (placeholder) -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="institution" formControlName="institution">
          <!-- TODO(options): not emitted: item_attributes_unsupported -->
          @for (item of banksOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to institution not reproduced: autoWidth -->
        <!-- TODO(widget): p:datePicker bound to date not emitted: widget_type_unproven (placeholder, showButtonBar, showTime, timeInput) -->
        <label>Discount Scheme</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="paymentScheme" formControlName="paymentScheme" (change)="ajax_paymentScheme_change()">
          <option [ngValue]="null">Select Discount Scheme</option>
          @for (item of paymentSchemesForChannelOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to paymentScheme not reproduced: autoWidth, class -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="foriegn" type="checkbox" formControlName="foriegn" (change)="ajax_foriegn_change()" />
      <label for="foriegn">Foriegner</label>
        <!-- TODO(widget-attributes): attributes bound to foriegn not reproduced: class -->
        <label>Speciality</label>
        <span>{{ displayValues.name }}</span>
        <label>Consultant</label>
        <span>{{ displayValues.nameWithTitle }}</span>
        <label>Session</label>
        <span>{{ displayValues.name }}</span>
        <label>Date</label>
        <span>{{ displayValues.sessionDate }}</span>
        <label>Time</label>
        <span>{{ displayValues.startingTime }}</span>
        <label>Reserved Numbers</label>
        <span>{{ displayValues.reserveNumbers }}</span>
        <label>Net Fee</label>
        <span>{{ displayValues.netFeeTotalForBooking }}</span>
      <!-- TODO(widget): p:dataTable bound to bookingController.filteredSelectedItemFees not emitted: table_attributes_unsupported (column:rendered) -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <button type="button" (click)="startNewChannelBookingForSameSession()" [disabled]="submitting()">Start New Booking for Same Session</button>
        <button type="button" (click)="startNewChannelBookingForSelectingSession()" [disabled]="submitting()">Start New Booking by Selecting Session</button>
        <button type="button" (click)="startNewChannelBookingFormSelectingConsultant()" [disabled]="submitting()">Start New Booking by Selecting Consultant</button>
        <button type="button" (click)="startNewChannelBookingForSelectingSpeciality()" [disabled]="submitting()">Start New Booking by Selecting Speciality</button>
        <button type="button" (click)="navigateToManageBookingForSameSession()" [disabled]="submitting()">Manage This Booking</button>
        <button type="button" (click)="navigateToViewSessionData()" [disabled]="submitting()">View This Session Data</button>
        <label class="m-2">Paper Type</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="channelBillPaperType" formControlName="channelBillPaperType">
          <option [ngValue]="null">Please Select Paper Type</option>
          @for (item of paperTypesOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to channelBillPaperType not reproduced: class -->
        <!-- TODO(widget): ui:repeat bound to sessionController.departmentPreference.channellingBillCopiesList not emitted: repeat_source_unproven -->
        <span>{{ displayValues.errorText }}</span>
      }
      <!-- TODO(f:ajax event=change listener=#&#123;bookingController.generateSessions&#125; process=&#64;this update=gdManageBookings :#&#123;p:resolveFirstComponentWithId(&#39;lblSessionTotal&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;gpFeeTotal&#39;,view).clientId&#125;) bound to paymentMethod: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;lblSessionTotal&#39; -->
      <!-- TODO(p:ajax event=input listener=#&#123;bookingController.calculateBalance()&#125; process=&#64;this update=balance) bound to bookingController.tenderedAmount: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;bookingController.validateAgentBalance()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;ballance2&#39;,view).clientId&#125;  lblSessionTotal agRefLbl agRefTxt :#&#123;p:resolveFirstComponentWithId(&#39;agRefLbl&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;tblAgentBooks&#39;,view).clientId&#125; gdManageBookings) bound to institution: ajax_event_unsupported:itemSelect -->
    </form>
  `,
})
export class AddBookingComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly itemsAvailableToAddToBookingOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly paymentMethodsForChannelingOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly banksOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly paymentSchemesForChannelOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly paperTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { grossFeeTotalForBooking: number; feeDiscountForBooking: number; netFeeTotalForBooking: number; balance: number; name: string; nameWithTitle: string; sessionDate: string; startingTime: string; reserveNumbers: string; errorText: string } = { grossFeeTotalForBooking: 0, feeDiscountForBooking: 0, netFeeTotalForBooking: 0, balance: 0, name: '', nameWithTitle: '', sessionDate: '', startingTime: '', reserveNumbers: '', errorText: '' };
  // TODO(duplicate_control): institution is bound by widgets of different kind or type (select(multiple=false):unknown:-:disabled=false / AutoComplete:string:-:disabled=false); the first defines the form control
  protected readonly form = this.fb.nonNullable.group({
    itemToAddToBooking: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    no: [''],
    agentRefNo: [''],
    paymentScheme: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    foriegn: [false],
    channelBillPaperType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected bookingController: { itemsAvailableToAddToBooking: Record<string, string>[]; feeDiscountForBooking: number | null; netFeeTotalForBooking: number | null; paymentMethod: PaymentMethod | null; tenderedAmount: number | null; balance: number | null; agentRefNo: string | null; foriegn: boolean | null; errorText: string | null } = { itemsAvailableToAddToBooking: [], feeDiscountForBooking: null, netFeeTotalForBooking: null, paymentMethod: null, tenderedAmount: null, balance: null, agentRefNo: null, foriegn: null, errorText: null };

  protected paymentSchemeController: { paymentSchemesForChannel: Record<string, string>[] } = { paymentSchemesForChannel: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly bookingControllerApi: BookingControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly paymentSchemeControllerApi: PaymentSchemeControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/channel/add_booking.xhtml@35298)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/channel/add_booking.xhtml@36893)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-add-booking-xhtml');
    this.bookingControllerApi.getItemsAvailableToAddToBooking().subscribe({
      next: (value) => { this.bookingController.itemsAvailableToAddToBooking = value;  },
      error: (error: unknown) => { console.error('bookingController.itemsAvailableToAddToBooking', error); },
    });
    this.bookingControllerApi.getFeeDiscountForBooking().subscribe({
      next: (value) => { this.bookingController.feeDiscountForBooking = value;  },
      error: (error: unknown) => { console.error('bookingController.feeDiscountForBooking', error); },
    });
    this.bookingControllerApi.getNetFeeTotalForBooking().subscribe({
      next: (value) => { this.bookingController.netFeeTotalForBooking = value;  },
      error: (error: unknown) => { console.error('bookingController.netFeeTotalForBooking', error); },
    });
    this.bookingControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.bookingController.paymentMethod = value;  },
      error: (error: unknown) => { console.error('bookingController.paymentMethod', error); },
    });
    this.bookingControllerApi.getTenderedAmount().subscribe({
      next: (value) => { this.bookingController.tenderedAmount = value; /* TODO(read): scalar_control_not_proven: bookingController.tenderedAmount */ },
      error: (error: unknown) => { console.error('bookingController.tenderedAmount', error); },
    });
    this.bookingControllerApi.getBalance().subscribe({
      next: (value) => { this.bookingController.balance = value;  },
      error: (error: unknown) => { console.error('bookingController.balance', error); },
    });
    this.bookingControllerApi.getAgentRefNo().subscribe({
      next: (value) => { this.bookingController.agentRefNo = value; if (value != null) { this.form.patchValue({ agentRefNo: value }); } },
      error: (error: unknown) => { console.error('bookingController.agentRefNo', error); },
    });
    this.paymentSchemeControllerApi.getPaymentSchemesForChannel().subscribe({
      next: (value) => { this.paymentSchemeController.paymentSchemesForChannel = value;  },
      error: (error: unknown) => { console.error('paymentSchemeController.paymentSchemesForChannel', error); },
    });
    this.bookingControllerApi.getForiegn().subscribe({
      next: (value) => { this.bookingController.foriegn = value; /* TODO(read): scalar_control_not_proven: bookingController.foriegn */ },
      error: (error: unknown) => { console.error('bookingController.foriegn', error); },
    });
    this.bookingControllerApi.getErrorText().subscribe({
      next: (value) => { this.bookingController.errorText = value;  },
      error: (error: unknown) => { console.error('bookingController.errorText', error); },
    });
    this.bookingControllerApi.getItemsAvailableToAddToBooking().subscribe({
      next: (value) => { this.itemsAvailableToAddToBookingOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('bookingController.itemsAvailableToAddToBooking items', error); },
    });
    this.enumControllerApi.getPaymentMethodsForChanneling$2().subscribe({
      next: (value) => { this.paymentMethodsForChannelingOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForChanneling~2 items', error); },
    });
    this.paymentSchemeControllerApi.getPaymentSchemesForChannel().subscribe({
      next: (value) => { this.paymentSchemesForChannelOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('paymentSchemeController.paymentSchemesForChannel items', error); },
    });
    this.enumControllerApi.getPaperTypes$2().subscribe({
      next: (value) => { this.paperTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paperTypes~2 items', error); },
    });
  }

  protected navigateBackToBookings(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:paymentMethodData.cheque.date:widget_type_unproven: bookingController.navigateBackToBookings
    // business logic not yet extracted for navigateBackToBookings — see eir::uir's module docs
    console.warn("navigateBackToBookings: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /channel-booking; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/channel/add_booking.xhtml)
    this.submitting.set(false);
  }

  protected startNewChannelBookingForSelectingSpeciality(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:paymentMethodData.cheque.date:widget_type_unproven: bookingController.startNewChannelBookingForSelectingSpeciality
    // business logic not yet extracted for startNewChannelBookingForSelectingSpeciality — see eir::uir's module docs
    console.warn("startNewChannelBookingForSelectingSpeciality: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/channel/add_booking.xhtml)
    this.submitting.set(false);
  }

  protected addNormalChannelBooking(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:paymentMethodData.cheque.date:widget_type_unproven: bookingController.addNormalChannelBooking
    // business logic not yet extracted for addNormalChannelBooking — see eir::uir's module docs
    console.warn("addNormalChannelBooking: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addReservedChannelBooking(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:paymentMethodData.cheque.date:widget_type_unproven: bookingController.addReservedChannelBooking
    // business logic not yet extracted for addReservedChannelBooking — see eir::uir's module docs
    console.warn("addReservedChannelBooking: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected startNewChannelBookingForSameSession(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:paymentMethodData.cheque.date:widget_type_unproven: bookingController.startNewChannelBookingForSameSession
    // business logic not yet extracted for startNewChannelBookingForSameSession — see eir::uir's module docs
    console.warn("startNewChannelBookingForSameSession: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/channel/add_booking.xhtml)
    this.submitting.set(false);
  }

  protected startNewChannelBookingForSelectingSession(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:paymentMethodData.cheque.date:widget_type_unproven: bookingController.startNewChannelBookingForSelectingSession
    // business logic not yet extracted for startNewChannelBookingForSelectingSession — see eir::uir's module docs
    console.warn("startNewChannelBookingForSelectingSession: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/channel/add_booking.xhtml)
    this.submitting.set(false);
  }

  protected startNewChannelBookingFormSelectingConsultant(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:paymentMethodData.cheque.date:widget_type_unproven: bookingController.startNewChannelBookingFormSelectingConsultant
    // business logic not yet extracted for startNewChannelBookingFormSelectingConsultant — see eir::uir's module docs
    console.warn("startNewChannelBookingFormSelectingConsultant: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/channel/add_booking.xhtml)
    this.submitting.set(false);
  }

  protected navigateToManageBookingForSameSession(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:paymentMethodData.cheque.date:widget_type_unproven: bookingController.navigateToManageBookingForSameSession
    // business logic not yet extracted for navigateToManageBookingForSameSession — see eir::uir's module docs
    console.warn("navigateToManageBookingForSameSession: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/add_booking.xhtml)
    this.submitting.set(false);
  }

  protected navigateToViewSessionData(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:paymentMethodData.cheque.date:widget_type_unproven: bookingController.navigateToViewSessionData
    // business logic not yet extracted for navigateToViewSessionData — see eir::uir's module docs
    console.warn("navigateToViewSessionData: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /session-data; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/channel/add_booking.xhtml)
    this.submitting.set(false);
  }

  protected ajax_itemToAddToBooking_change(): void {
    if (this.form.controls['itemToAddToBooking'].invalid) {
      this.form.controls['itemToAddToBooking'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for bookingController.fillFees
  }

  protected ajax_paymentScheme_change(): void {
    if (this.form.controls['paymentScheme'].invalid) {
      this.form.controls['paymentScheme'].markAsTouched();
      return;
    }
    const body = { paymentScheme: this.form.getRawValue().paymentScheme } as unknown as BookingControllerChangeListenerRequest;
    this.bookingControllerApi.changeListener(body).subscribe({
      next: () => {
        this.reload_lblSessionTotal();
        this.reload_gpFeeTotal();
      },
      error: (error: unknown) => {
        console.error('changeListener', error);
      },
    });
  }

  protected ajax_foriegn_change(): void {
    if (this.form.controls['foriegn'].invalid) {
      this.form.controls['foriegn'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for bookingController.fillFees
  }

  private reload_gpFeeTotal(): void {
    this.bookingControllerApi.getNetFeeTotalForBooking().subscribe({
      next: (value) => { this.bookingController.netFeeTotalForBooking = value;  },
      error: (error: unknown) => { console.error('bookingController.netFeeTotalForBooking', error); },
    });
  }

  private reload_lblSessionTotal(): void {
    this.bookingControllerApi.getFeeDiscountForBooking().subscribe({
      next: (value) => { this.bookingController.feeDiscountForBooking = value;  },
      error: (error: unknown) => { console.error('bookingController.feeDiscountForBooking', error); },
    });
    this.bookingControllerApi.getNetFeeTotalForBooking().subscribe({
      next: (value) => { this.bookingController.netFeeTotalForBooking = value;  },
      error: (error: unknown) => { console.error('bookingController.netFeeTotalForBooking', error); },
    });
  }
}
