import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { CollectingCentreSelfSearchControllerApi } from '../api/collecting-centre-self-search-controller.api';

@Component({
  selector: 'app-cc-self-bill-reprint',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, EzcompLoginComponent, FirstLoginComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): head_not_carried:title -->
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g59') && gates.gate('g1')) {
        <app-ezcomp-login></app-ezcomp-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1524')) {
        <app-my-authenticator></app-my-authenticator>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1518')) {
        <app-select-department></app-select-department>
      }
      @if (gates.gate('g66') && gates.gate('g1515')) {
        <app-first-login></app-first-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g61')) {
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <button type="button" (click)="navigateToOriginalBillPrint()" [disabled]="submitting()">Print Original Bill</button>
        <button type="button" (click)="navigateToCancelBill()" [disabled]="submitting()">To Cancel</button>
        <button type="button" (click)="navigateToRefundBill()" [disabled]="submitting()">To Refund</button>
      <!-- TODO(widget): call bound to collectingCentreSelfCommonController.navigateToSelfSampleManagementFromBill not emitted: endpoint_not_available -->
      }
      <!-- TODO(p:commandButton class=ui-button-info event=action) bound to offset:6282: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-info event=action) bound to offset:8203: ajax_owner_not_emitted -->
    </form>
  `,
})
export class CcSelfBillReprintComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly collectingCentreSelfSearchControllerApi: CollectingCentreSelfSearchControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method navigateToSelfSampleManagementFromBill(path): argument binding unproven, no call emitted (source: src/main/webapp/collecting_centre/cc_self_bill_reprint.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-collecting-centre-cc-self-bill-reprint-xhtml');
  }

  protected navigateToOriginalBillPrint(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/collecting_centre/cc_self_bill_reprint.xhtml)
    this.collectingCentreSelfSearchControllerApi.navigateToOriginalBillPrint().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToOriginalBillPrint', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCancelBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/collecting_centre/cc_self_bill_reprint.xhtml)
    this.collectingCentreSelfSearchControllerApi.navigateToCancelBill().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToCancelBill', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToRefundBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/collecting_centre/cc_self_bill_reprint.xhtml)
    this.collectingCentreSelfSearchControllerApi.navigateToRefundBill().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToRefundBill', error);
        this.submitting.set(false);
      },
    });
  }
}
