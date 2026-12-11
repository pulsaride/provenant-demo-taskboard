import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { InstitutionControllerApi } from '../api/institution-controller.api';
import { InstitutionControllerUpdateCollectingCentreCreditLimitRequest } from '../api/models';

@Component({
  selector: 'app-agency-update-credit-limit',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="updateCollectingCentreCreditLimit()" data-legacy-body>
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
      <!-- TODO(widget): p:selectOneListbox bound to current not emitted: widget_not_proven -->
      <span>{{ displayValues.id }}</span>
      <!-- TODO(widget): output bound to institutionController.current.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to institutionController.current.chequePrintingName not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to institutionController.current.institutionCode not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:inputText bound to standardCreditLimit not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <!-- TODO(widget): p:inputText bound to allowedCredit not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <!-- TODO(widget): p:inputText bound to maxCreditLimit not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <!-- TODO(widget): p:inputText bound to ballance not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <button type="submit" [disabled]="submitting()">Update Credit</button>
      <!-- TODO(p:ajax event=change process=lstSelect update=gpDetail) bound to institutionController.current: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-warning event=action) bound to institutionController.updateCollectingCentreCreditLimit: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class AgencyUpdateCreditLimitComponent {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { id: number } = { id: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly institutionControllerApi: InstitutionControllerApi,
  ) {}

  protected updateCollectingCentreCreditLimit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: institutionController.updateCollectingCentreCreditLimit
    // business logic not yet extracted for updateCollectingCentreCreditLimit — see eir::uir's module docs
    console.warn("updateCollectingCentreCreditLimit: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
