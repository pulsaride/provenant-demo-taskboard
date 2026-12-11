import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';

@Component({
  selector: 'app-cc-self-bill-print',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, EzcompLoginComponent, FirstLoginComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="navigateToCollectingCentreSelfBillingKeepingCollectingCentre()" data-legacy-body>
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
        <!-- TODO(ui_text): script_not_carried -->
        <div class="cc-bill-page">
          <!-- TODO(ui_text): component_library_not_modelled -->
          <div class="d-flex gap-2 justify-content-end mb-3 mx-2 cc-actions-wrap">
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="submit" [disabled]="submitting()">New Bill</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): call bound to collectingCentreSelfCommonController.navigateToSelfSampleManagementFromBills not emitted: endpoint_not_available -->
          </div>
          <div class="row cc-stack-gap">
            <div class="col-md-6">
              <div class="ui-panel">
                <div class="ui-panel-titlebar"><span class="ui-panel-title"><label class="mt-2">Bill for Collecting Center</label><!-- TODO(ui_text): command_text_not_carried --></span></div>
                <div class="ui-panel-content">
                  <div class="cc-scroll-x cc-fit-screen">
                    <div class="cc-fit-inner">
                      <!-- TODO(ui_text): panel_group_attribute:id -->
                      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): ui:repeat bound to collectingCentreBillController.bills not emitted: endpoint_not_available -->
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="col-md-6">
              <div class="ui-panel">
                <div class="ui-panel-titlebar"><span class="ui-panel-title"><label class="mt-2">Bill for Patient</label><!-- TODO(ui_text): command_text_not_carried --></span></div>
                <div class="ui-panel-content">
                  <div class="cc-scroll-x cc-fit-screen">
                    <div class="cc-fit-inner">
                      <!-- TODO(ui_text): panel_group_attribute:id -->
                      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): ui:repeat bound to collectingCentreBillController.bills not emitted: endpoint_not_available -->
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class CcSelfBillPrintComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method navigateToSelfSampleManagementFromBills(path): argument binding unproven, no call emitted (source: src/main/webapp/collecting_centre/cc_self_bill_print.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-collecting-centre-cc-self-bill-print-xhtml');
  }

  protected navigateToCollectingCentreSelfBillingKeepingCollectingCentre(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: collectingCentreBillController.navigateToCollectingCentreSelfBillingKeepingCollectingCentre
    // business logic not yet extracted for navigateToCollectingCentreSelfBillingKeepingCollectingCentre — see eir::uir's module docs
    console.warn("navigateToCollectingCentreSelfBillingKeepingCollectingCentre: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/collecting_centre/cc_self_bill_print.xhtml)
    this.submitting.set(false);
  }
}
