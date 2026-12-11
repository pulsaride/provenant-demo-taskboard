import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { ChannelScheduleControllerApi } from '../api/channel-schedule-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';

@Component({
  selector: 'app-retired-channel-shedules',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="unretireCurrentServiceSession()" data-legacy-body>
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
      <div class="ui-growl ui-widget" id="msg">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
            </div>
          </div>
        }
      </div>
      <!-- TODO(widget): p:autoComplete bound to speciality not emitted: entity_converter_not_proven:force_selection_absent (onfocus) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="currentStaff" formControlName="currentStaff" (change)="ajax_currentStaff_valueChange()">
        <option [ngValue]="null">Please Select</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to currentStaff not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(widget): p:selectOneListbox bound to current not emitted: widget_not_proven -->
      <button type="submit" [disabled]="submitting()">UNRETIRE </button>
      <!-- TODO(widget): p:inputText bound to name not emitted: widget_attributes_unsupported (disabled) -->
      <!-- TODO(widget): p:autoComplete bound to category not emitted: entity_converter_not_proven:force_selection_absent (autocomplete) -->
      <!-- TODO(widget): p:inputText bound to sessionDate not emitted: converter_type_unproven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">Please select a Institution</option>
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">Please select a Department</option>
        @for (item of institutionDepatrmentsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: class, validation_message:requiredMessage -->
      <!-- TODO(widget): p:datePicker bound to startingTime not emitted: widget_type_unproven (timeOnly) -->
      <!-- TODO(widget): p:datePicker bound to endingTime not emitted: widget_type_unproven (timeOnly) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="maxNo" type="text" formControlName="maxNo" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to maxNo not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="duration" type="text" formControlName="duration" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to duration not reproduced: autocomplete -->
      <!-- TODO(widget): p:inputText bound to roomNo not emitted: widget_attributes_unsupported (disabled) -->
      <!-- TODO(widget): p:autoComplete bound to beforeSession not emitted: entity_converter_not_proven:converter_attribute (converter, rendered) -->
      <!-- TODO(widget): p:autoComplete bound to afterSession not emitted: entity_converter_not_proven:converter_attribute (converter, rendered) -->
      <!-- TODO(widget): p:inputText bound to numberOfDaysForAutomaticInstanceCreation not emitted: widget_attributes_unsupported (disabled) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="refundable" type="checkbox" formControlName="refundable" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="paidAppointmentsOnly" type="checkbox" formControlName="paidAppointmentsOnly" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="excludeFromPatientPortal" type="checkbox" formControlName="excludeFromPatientPortal" />
      <!-- TODO(widget): p:selectBooleanCheckbox bound to vatable not emitted: widget_attributes_unsupported (disabled) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="forBillType" formControlName="forBillType">
        <option [ngValue]="null">Please Select a Type</option>
        @for (item of channelTypeOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to forBillType not reproduced: class -->
      <!-- TODO(widget): p:inputTextarea bound to activities not emitted: widget_attributes_unsupported (completeMethod) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="actions" formControlName="actions" class="mx-2 w-100" rows="4"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="dataEntryForms" formControlName="dataEntryForms" class="mx-2 w-100" rows="4"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="specialNotice" formControlName="specialNotice" class="mx-2 w-100" rows="4"></textarea>
      <!-- TODO(p:ajax event=blur process=&#64;this update=scStaff) bound to channelScheduleController.speciality: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=&#64;this update=scStaff) bound to channelScheduleController.speciality: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=lstSelect update=gpDetail) bound to channelScheduleController.current: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=change process=cmbIns update=cmbDep) bound to institution: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class RetiredChannelShedulesComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly institutionDepatrmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly channelTypeOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    currentStaff: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null, [Validators.required]], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    maxNo: [0],
    duration: [0],
    refundable: [false],
    paidAppointmentsOnly: [false],
    excludeFromPatientPortal: [false],
    forBillType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    actions: [''],
    dataEntryForms: [''],
    specialNotice: [''],
  });


  protected channelScheduleController: { institutionDepatrments: Record<string, string>[] } = { institutionDepatrments: [] };

  protected enumController: { channelType: Record<string, string>[] } = { channelType: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly channelScheduleControllerApi: ChannelScheduleControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.channelScheduleControllerApi.getInstitutionDepatrments().subscribe({
      next: (value) => { this.channelScheduleController.institutionDepatrments = value;  },
      error: (error: unknown) => { console.error('channelScheduleController.institutionDepatrments', error); },
    });
    this.enumControllerApi.getChannelType().subscribe({
      next: (value) => { this.enumController.channelType = value;  },
      error: (error: unknown) => { console.error('enumController.channelType', error); },
    });
    this.channelScheduleControllerApi.getInstitutionDepatrments().subscribe({
      next: (value) => { this.institutionDepatrmentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('channelScheduleController.institutionDepatrments items', error); },
    });
    this.enumControllerApi.getChannelType().subscribe({
      next: (value) => { this.channelTypeOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.channelType items', error); },
    });
  }

  protected unretireCurrentServiceSession(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:current.endingTime:widget_type_unproven: channelScheduleController.unretireCurrentServiceSession
    // business logic not yet extracted for unretireCurrentServiceSession — see eir::uir's module docs
    console.warn("unretireCurrentServiceSession: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_currentStaff_valueChange(): void {
    if (this.form.controls['currentStaff'].invalid) {
      this.form.controls['currentStaff'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for channelScheduleController.fillRetiredServiceSessions
  }
}
