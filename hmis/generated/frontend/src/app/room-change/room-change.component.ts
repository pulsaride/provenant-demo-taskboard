import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { RoomChangeReportControllerApi } from '../api/room-change-report-controller.api';
import { RoomChangeReportControllerRoomChangeReportDtoListView } from '../api/models';

@Component({
  selector: 'app-room-change',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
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
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, monthNavigator, showTime, timeInput, yearNavigator) -->
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, monthNavigator, showTime, timeInput, yearNavigator) -->
      <!-- TODO(widget): p:autoComplete bound to selectedPatient not emitted: entity_converter_not_proven:source_shape (converter, maxResults) -->
      <!-- TODO(widget): p:autoComplete bound to selectedBhtNo not emitted: entity_converter_not_proven:source_shape (converter, maxResults) -->
      <!-- TODO(widget): p:autoComplete bound to fromWard not emitted: widget_attributes_unsupported (maxResults) -->
      <!-- TODO(widget): p:autoComplete bound to toWard not emitted: widget_attributes_unsupported (maxResults) -->
      <button type="button" (click)="createRoomChangeReport()" [disabled]="submitting()">Process </button>
      <button type="button" (click)="downloadRoomChangeReportExcel()" [disabled]="submitting()">Download </button>
      <button type="button" (click)="downloadRoomChangeReportPdf()" [disabled]="submitting()">PDF </button>
      <!-- TODO(widget): p:dataTable bound to roomChangeReportController.roomChangeReportDtoList not emitted: table_attributes_unsupported (columnGroup) -->
      <button type="button" routerLink="/room-change-print">room-change-print</button>
    </form>
  `,
})
export class RoomChangeComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected roomChangeReportController: { fromDate: string | null; toDate: string | null; roomChangeReportDtoList: RoomChangeReportControllerRoomChangeReportDtoListView[] } = { fromDate: null, toDate: null, roomChangeReportDtoList: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly roomChangeReportControllerApi: RoomChangeReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.roomChangeReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.roomChangeReportController.fromDate = value; /* TODO(read): scalar_control_not_proven: roomChangeReportController.fromDate */ },
      error: (error: unknown) => { console.error('roomChangeReportController.fromDate', error); },
    });
    this.roomChangeReportControllerApi.getToDate().subscribe({
      next: (value) => { this.roomChangeReportController.toDate = value; /* TODO(read): scalar_control_not_proven: roomChangeReportController.toDate */ },
      error: (error: unknown) => { console.error('roomChangeReportController.toDate', error); },
    });
    this.roomChangeReportControllerApi.getRoomChangeReportDtoList().subscribe({
      next: (value) => { this.roomChangeReportController.roomChangeReportDtoList = value;  },
      error: (error: unknown) => { console.error('roomChangeReportController.roomChangeReportDtoList', error); },
    });
  }

  protected createRoomChangeReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: roomChangeReportController.createRoomChangeReport
    // business logic not yet extracted for createRoomChangeReport — see eir::uir's module docs
    console.warn("createRoomChangeReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected downloadRoomChangeReportExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: roomChangeReportController.downloadRoomChangeReportExcel
    // business logic not yet extracted for downloadRoomChangeReportExcel — see eir::uir's module docs
    console.warn("downloadRoomChangeReportExcel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected downloadRoomChangeReportPdf(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: roomChangeReportController.downloadRoomChangeReportPdf
    // business logic not yet extracted for downloadRoomChangeReportPdf — see eir::uir's module docs
    console.warn("downloadRoomChangeReportPdf: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
