import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { EnumControllerApi } from '../api/enum-controller.api';
import { Sex } from '../api/models';

@Component({
  selector: 'app-input-patient-detail',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="year" type="text" formControlName="year" class="w-100" placeholder="Year" />
      <!-- TODO(widget-attributes): attributes bound to year not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="month" type="text" formControlName="month" class="my-1 w-100" placeholder="Month" />
      <!-- TODO(widget-attributes): attributes bound to month not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="day" type="text" formControlName="day" class="w-100" placeholder="Day" />
      <!-- TODO(widget-attributes): attributes bound to day not reproduced: autocomplete -->
      <!-- TODO(f:ajax event=keyup listener=#&#123;admissionController.dateChangeListen()&#125; process=&#64;this month day update=calNewPtDob) bound to year: ajax_process_search_expression:&#64;this month day -->
      <!-- TODO(f:ajax event=keyup listener=#&#123;admissionController.dateChangeListen()&#125; process=&#64;this year day update=calNewPtDob) bound to month: ajax_process_search_expression:&#64;this year day -->
      <!-- TODO(f:ajax event=keyup listener=#&#123;admissionController.dateChangeListen()&#125; process=&#64;this year month update=calNewPtDob) bound to day: ajax_process_search_expression:&#64;this year month -->
      <!-- TODO(f:ajax event=dateSelect process=calNewPtDob update=lblAge) bound to offset:3361: ajax_owner_not_emitted -->
    </form>
  `,
})
export class InputPatientDetailComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
    year: [''],
    month: [''],
    day: [''],
  });


  protected enumController: { title: Record<string, string>[]; sex: Sex[] } = { title: [], sex: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.enumControllerApi.getTitle().subscribe({
      next: (value) => { this.enumController.title = value;  },
      error: (error: unknown) => { console.error('enumController.title', error); },
    });
    this.enumControllerApi.getSex().subscribe({
      next: (value) => { this.enumController.sex = value;  },
      error: (error: unknown) => { console.error('enumController.sex', error); },
    });
  }
}
