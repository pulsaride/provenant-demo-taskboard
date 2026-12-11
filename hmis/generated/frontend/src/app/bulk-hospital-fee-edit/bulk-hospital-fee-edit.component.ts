import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ChannelScheduleControllerApi } from '../api/channel-schedule-controller.api';
import { ChannelScheduleControllerHospitalFeeDTOsView } from '../api/models';

@Component({
  selector: 'app-bulk-hospital-fee-edit',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="loadHospitalFeeDTOs()" data-legacy-body>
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
      <label>New Local Hospital Fee</label>
      <!-- TODO(widget): p:inputText bound to newHospitalFee not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <label>New Foreigner Hospital Fee</label>
      <!-- TODO(widget): p:inputText bound to newHospitalForeignerFee not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <!-- TODO(widget): p:command bound to updateSelectedHospitalFees not emitted: command_script_not_carried:onclick -->
      <button type="submit" [disabled]="submitting()">Refresh List</button>
      <!-- TODO(widget): p:dataTable bound to channelScheduleController.hospitalFeeDTOs not emitted: table_attributes_unsupported (column:selectionBox, column:sortBy, selectAllFilteredOnly, selection, selectionMode, selectionPageOnly) -->
      <!-- TODO(p:commandButton event=action onclick=if (!confirm(&#39;Are you sure you want to update all selected hospital fees?&#39;))                                                             return false; process=&#64;form update=&#64;form) bound to channelScheduleController.updateSelectedHospitalFees: ajax_update_search_expression:&#64;form -->
    </form>
  `,
})
export class BulkHospitalFeeEditComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected channelScheduleController: { newHospitalFee: number | null; newHospitalForeignerFee: number | null; hospitalFeeDTOs: ChannelScheduleControllerHospitalFeeDTOsView[] } = { newHospitalFee: null, newHospitalForeignerFee: null, hospitalFeeDTOs: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly channelScheduleControllerApi: ChannelScheduleControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.channelScheduleControllerApi.getNewHospitalFee().subscribe({
      next: (value) => { this.channelScheduleController.newHospitalFee = value; /* TODO(read): scalar_control_not_proven: channelScheduleController.newHospitalFee */ },
      error: (error: unknown) => { console.error('channelScheduleController.newHospitalFee', error); },
    });
    this.channelScheduleControllerApi.getNewHospitalForeignerFee().subscribe({
      next: (value) => { this.channelScheduleController.newHospitalForeignerFee = value; /* TODO(read): scalar_control_not_proven: channelScheduleController.newHospitalForeignerFee */ },
      error: (error: unknown) => { console.error('channelScheduleController.newHospitalForeignerFee', error); },
    });
    this.channelScheduleControllerApi.getHospitalFeeDTOs().subscribe({
      next: (value) => { this.channelScheduleController.hospitalFeeDTOs = value;  },
      error: (error: unknown) => { console.error('channelScheduleController.hospitalFeeDTOs', error); },
    });
  }

  protected loadHospitalFeeDTOs(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.channelScheduleControllerApi.loadHospitalFeeDTOs().subscribe({
      next: () => {
        this.reload_tblHospitalFees();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('loadHospitalFeeDTOs', error);
        this.submitting.set(false);
      },
    });
  }

  private reload_tblHospitalFees(): void {
    this.channelScheduleControllerApi.getHospitalFeeDTOs().subscribe({
      next: (value) => { this.channelScheduleController.hospitalFeeDTOs = value;  },
      error: (error: unknown) => { console.error('channelScheduleController.hospitalFeeDTOs', error); },
    });
  }
}
