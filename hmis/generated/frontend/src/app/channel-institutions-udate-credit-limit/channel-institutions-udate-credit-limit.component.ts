import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { InstitutionControllerApi } from '../api/institution-controller.api';
import { InstitutionControllerUpdateAgentCreditLimitRequest } from '../api/models';

@Component({
  selector: 'app-channel-institutions-udate-credit-limit',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="updateAgentCreditLimit()" data-legacy-body>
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
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="selectText" type="text" formControlName="selectText" />
      <!-- TODO(widget-attributes): attributes bound to selectText not reproduced: autocomplete -->
      <!-- TODO(widget): p:selectOneListbox bound to current not emitted: widget_not_proven -->
      <span>{{ displayValues.id }}</span>
      <!-- TODO(widget): output bound to institutionController.current.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to institutionController.current.chequePrintingName not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to institutionController.current.institutionCode not emitted: endpoint_not_available -->
      <!-- TODO(widget): h:inputText bound to standardCreditLimit not emitted: widget_attributes_unsupported (disabled) -->
      <!-- TODO(widget): h:inputText bound to allowedCredit not emitted: widget_attributes_unsupported (disabled) -->
      <!-- TODO(widget): h:inputText bound to maxCreditLimit not emitted: widget_attributes_unsupported (disabled) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="ballance" type="text" formControlName="ballance" />
      <!-- TODO(widget-attributes): attributes bound to ballance not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="descreption" formControlName="descreption"></textarea>
      <button type="submit" class="buttons" [disabled]="submitting()">Update Credit </button>
      <!-- TODO(widget): output bound to institutionController.current.mobile not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to institutionController.current.fax not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to institutionController.current.email not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to institutionController.current.address not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to institutionController.current.web not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to institutionController.current.contactPerson.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to institutionController.current.contactPerson.phone not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to institutionController.current.contactPerson.mobile not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to institutionController.current.contactPerson.email not emitted: endpoint_not_available -->
      <!-- TODO(f:ajax event=keyup process=txtSearch update=lstSelect) bound to selectText: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=change process=lstSelect update=gpDetail) bound to institutionController.current: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=keyup process=&#64;this update=remain) bound to institutionController.current.maxCreditLimit: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ChannelInstitutionsUdateCreditLimitComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { id: number } = { id: 0 };
  protected readonly form = this.fb.nonNullable.group({
    selectText: [''],
    ballance: [{ value: 0, disabled: true }],
    descreption: [''],
  });


  protected institutionController: { selectText: string | null } = { selectText: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly institutionControllerApi: InstitutionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.institutionControllerApi.getSelectText().subscribe({
      next: (value) => { this.institutionController.selectText = value; if (value != null) { this.form.patchValue({ selectText: value }); } },
      error: (error: unknown) => { console.error('institutionController.selectText', error); },
    });
  }

  protected updateAgentCreditLimit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: institutionController.updateAgentCreditLimit
    // business logic not yet extracted for updateAgentCreditLimit — see eir::uir's module docs
    console.warn("updateAgentCreditLimit: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
