import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { AdmissionControllerApi } from '../api/admission-controller.api';
import { ProfessionalPaymentHoldControllerApi } from '../api/professional-payment-hold-controller.api';
import { ProfessionalPaymentHoldControllerConfirmHoldRequest, ProfessionalPaymentHoldControllerReleaseHoldRequest } from '../api/models';

@Component({
  selector: 'app-inward-professional-payment-hold',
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
        <div class="ui-growl ui-widget" id="growl">
          @for (message of facesMessages.list(); track $index) {
            <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
              <div class="ui-growl-item">
                <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
              </div>
            </div>
          }
        </div>
        <div class="row">
          <div class="col-12 px-4">
            <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --></button>
            <!-- TODO(widget): f:setPropertyActionListener bound to currentEncounter not emitted: widget_not_proven -->
          </div>
        </div>
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to professionalPaymentHoldController.currentEncounter.bhtNo not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to professionalPaymentHoldController.currentEncounter.professionalPaymentsHoldBy.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to professionalPaymentHoldController.currentEncounter.professionalPaymentsHoldDateTime not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to professionalPaymentHoldController.currentEncounter.professionalPaymentsHoldNotes not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="professionalPaymentsHoldNotes" formControlName="professionalPaymentsHoldNotes" class="w-100" placeholder="Reason for holding professional payments on this BHT, e.g. pending investigation, billing dispute, awaiting clarification, etc." rows="6"></textarea>
        <!-- TODO(widget-attributes): attributes bound to professionalPaymentsHoldNotes not reproduced: autoResize -->
        <button type="button" (click)="confirmHold()" [disabled]="submitting()">Confirm Hold</button>
        <button type="button" (click)="releaseHold()" [disabled]="submitting()">Release Hold</button>
      }
    </form>
  `,
})
export class InwardProfessionalPaymentHoldComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    professionalPaymentsHoldNotes: [''],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly admissionControllerApi: AdmissionControllerApi,
    private readonly professionalPaymentHoldControllerApi: ProfessionalPaymentHoldControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-professional-payment-hold-xhtml');
  }

  protected navigateToAdmissionProfilePage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_professional_payment_hold.xhtml)
    this.admissionControllerApi.navigateToAdmissionProfilePage().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToAdmissionProfilePage', error);
        this.submitting.set(false);
      },
    });
  }

  protected confirmHold(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentEncounterProfessionalPaymentsHoldNotes: this.form.getRawValue().professionalPaymentsHoldNotes } as unknown as ProfessionalPaymentHoldControllerConfirmHoldRequest;
    this.professionalPaymentHoldControllerApi.confirmHold(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('confirmHold', error);
        this.submitting.set(false);
      },
    });
  }

  protected releaseHold(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentEncounterProfessionalPaymentsHoldNotes: this.form.getRawValue().professionalPaymentsHoldNotes } as unknown as ProfessionalPaymentHoldControllerReleaseHoldRequest;
    this.professionalPaymentHoldControllerApi.releaseHold(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('releaseHold', error);
        this.submitting.set(false);
      },
    });
  }
}
