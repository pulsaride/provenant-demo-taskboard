import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ChannelScheduleControllerApi } from '../api/channel-schedule-controller.api';

@Component({
  selector: 'app-channel-fee-change',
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
      <!-- TODO(widget): p:calendar bound to effectiveDate not emitted: widget_type_unproven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="feeChangeStaff" type="checkbox" formControlName="feeChangeStaff" (change)="ajax_feeChangeStaff_change()" />
      <!-- TODO(widget): p:autoComplete bound to speciality not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(widget): p:autoComplete bound to currentStaff not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(widget): p:dataTable bound to channelScheduleController.feeChanges not emitted: table_attributes_unsupported (column:headerText, column:rendered) -->
      <button type="button" class="buttons" (click)="prepareAddFeeChange()" [disabled]="submitting()">Clear </button>
      <button type="button" class="buttons" (click)="saveFeeChanges()" [disabled]="submitting()">Save </button>
      <button type="button" (click)="createFeeChangeTable()" [disabled]="submitting()">Fill</button>
      <!-- TODO(widget): p:dataTable bound to channelScheduleController.feeChangesList not emitted: endpoint_not_available -->
      <!-- TODO(f:ajax event=itemSelect process=acSpeciality update=scStaff) bound to channelScheduleController.speciality: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event= process= update=btnAdd  pg1 btnSave) bound to channelScheduleController.prepareAddFeeChange: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class ChannelFeeChangeComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    feeChangeStaff: [false],
  });


  protected channelScheduleController: { effectiveDate: string | null; feeChangeStaff: boolean | null } = { effectiveDate: null, feeChangeStaff: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly channelScheduleControllerApi: ChannelScheduleControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.channelScheduleControllerApi.getEffectiveDate().subscribe({
      next: (value) => { this.channelScheduleController.effectiveDate = value; /* TODO(read): scalar_control_not_proven: channelScheduleController.effectiveDate */ },
      error: (error: unknown) => { console.error('channelScheduleController.effectiveDate', error); },
    });
    this.channelScheduleControllerApi.getFeeChangeStaff().subscribe({
      next: (value) => { this.channelScheduleController.feeChangeStaff = value; /* TODO(read): scalar_control_not_proven: channelScheduleController.feeChangeStaff */ },
      error: (error: unknown) => { console.error('channelScheduleController.feeChangeStaff', error); },
    });
  }

  protected prepareAddFeeChange(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: channelScheduleController.prepareAddFeeChange
    // business logic not yet extracted for prepareAddFeeChange — see eir::uir's module docs
    console.warn("prepareAddFeeChange: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveFeeChanges(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: channelScheduleController.saveFeeChanges
    // business logic not yet extracted for saveFeeChanges — see eir::uir's module docs
    console.warn("saveFeeChanges: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createFeeChangeTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: channelScheduleController.createFeeChangeTable
    // business logic not yet extracted for createFeeChangeTable — see eir::uir's module docs
    console.warn("createFeeChangeTable: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_feeChangeStaff_change(): void {
    if (this.form.controls['feeChangeStaff'].invalid) {
      this.form.controls['feeChangeStaff'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for channelScheduleController.feeChangeListner
  }
}
