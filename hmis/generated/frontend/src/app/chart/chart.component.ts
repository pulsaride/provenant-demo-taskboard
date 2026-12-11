import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { PatientEncounterControllerApi } from '../api/patient-encounter-controller.api';

@Component({
  selector: 'app-chart',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(ui_text): script_not_carried -->
      <!-- TODO(ui_text): script_not_carried -->
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <div style="width:75%;"><!-- TODO(ui_text): html_element_not_carried:canvas --></div>
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <span>{{ patientEncounterController.chartString }}</span>
    </form>
  `,
})
export class ChartComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
  });


  protected patientEncounterController: { chartString: string | null } = { chartString: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly patientEncounterControllerApi: PatientEncounterControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.patientEncounterControllerApi.getChartString().subscribe({
      next: (value) => { this.patientEncounterController.chartString = value;  },
      error: (error: unknown) => { console.error('patientEncounterController.chartString', error); },
    });
  }
}
