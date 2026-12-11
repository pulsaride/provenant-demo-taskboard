import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { EnumControllerApi } from '../api/enum-controller.api';
import { PatientControllerApi } from '../api/patient-controller.api';

@Component({
  selector: 'app-send',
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
      <button type="button" (click)="settlePatientDepositReturn()" [disabled]="submitting()">Settle</button>
      <button type="button" (click)="createNewPatientDepositRefund()" [disabled]="submitting()">New Bill</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        @for (item of paymentMethodsForPatientDepositRefundOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="netTotal" type="text" formControlName="netTotal" />
      <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: class -->
      <button type="button" (click)="pasteCurrentPatientRunningBalance()" [disabled]="submitting()">pasteCurrentPatientRunningBalance</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="comments" type="text" formControlName="comments" />
      <button type="button" (click)="createNewPatientDepositRefund()" [disabled]="submitting()">New Bill</button>
      <button type="button" (click)="navigateToSearchPatients()" [disabled]="submitting()">Patient Lookup</button>
      <button type="button" (click)="navigateToOpdPatientProfile()" [disabled]="submitting()">Profile</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to patient not emitted: widget_not_proven -->
      <!-- TODO(p:ajax event=change process=&#64;this update=#&#123;p:resolveFirstComponentWithId(&#39;panelGroup&#39;,view).clientId&#125;) bound to paymentMethod: ajax_update_target_unresolved:#&#123;p:resolveFirstComponentWithId(&#39;panelGroup&#39; -->
      <!-- TODO(p:commandButton class=ui-button-warning event=action update=txtNetTotal) bound to patientController.pasteCurrentPatientRunningBalance: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class SendComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsForPatientDepositRefundOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    netTotal: [0],
    comments: [''],
  });


  protected enumController: { paymentMethodsForPatientDepositRefund: Record<string, string>[] } = { paymentMethodsForPatientDepositRefund: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.enumControllerApi.getPaymentMethodsForPatientDepositRefund().subscribe({
      next: (value) => { this.enumController.paymentMethodsForPatientDepositRefund = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForPatientDepositRefund', error); },
    });
    this.enumControllerApi.getPaymentMethodsForPatientDepositRefund().subscribe({
      next: (value) => { this.paymentMethodsForPatientDepositRefundOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForPatientDepositRefund items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('paymentMethod', this.paymentMethodsForPatientDepositRefundOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected settlePatientDepositReturn(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: patientController.settlePatientDepositReturn
    // business logic not yet extracted for settlePatientDepositReturn — see eir::uir's module docs
    console.warn("settlePatientDepositReturn: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createNewPatientDepositRefund(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: patientController.createNewPatientDepositRefund
    // business logic not yet extracted for createNewPatientDepositRefund — see eir::uir's module docs
    console.warn("createNewPatientDepositRefund: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected pasteCurrentPatientRunningBalance(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: patientController.pasteCurrentPatientRunningBalance
    // business logic not yet extracted for pasteCurrentPatientRunningBalance — see eir::uir's module docs
    console.warn("pasteCurrentPatientRunningBalance: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToSearchPatients(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientControllerApi.navigateToSearchPatients().subscribe({
      next: () => {
        void this.router.navigateByUrl('/opd-patient-search');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSearchPatients', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToOpdPatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/payments/patient/send.xhtml)
    this.patientControllerApi.navigateToOpdPatientProfile().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToOpdPatientProfile', error);
        this.submitting.set(false);
      },
    });
  }
}
