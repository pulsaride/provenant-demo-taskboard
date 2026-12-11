import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { PatientSampleControllerApi } from '../api/patient-sample-controller.api';
import { PatientSampleControllerSaveSelectedRequest } from '../api/models';

@Component({
  selector: 'app-patient-sample-edit',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="saveSelected()" data-legacy-body>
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
      <button type="submit" [disabled]="submitting()">Save</button>
      <label>ID</label>
      <span>{{ displayValues.id }}</span>
      <label>Sample ID</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="sampleId" type="text" formControlName="sampleId" />
      <label>Bill No.</label>
      <span>{{ displayValues.deptId }}</span>
      <label>Patient</label>
      <span>{{ displayValues.nameWithTitle }}</span>
      <label>Bill No.</label>
      <span>{{ displayValues.current }}</span>
      <label>Machine</label>
      <span>{{ displayValues.name }}</span>
      <label>Bill</label>
      <span>{{ displayValues.deptId }}</span>
      <label>Creater</label>
      <span>{{ displayValues.name }}</span>
      <label>Created At</label>
      <span>{{ displayValues.createdAt }}</span>
      <label>Sample Collector</label>
      <span>{{ displayValues.name }}</span>
      <label>Ready To Send To Analyzer</label>
      <span>{{ displayValues.readyTosentToAnalyzer }}</span>
      <label>Sample Request Type</label>
      <span>{{ displayValues.sampleRequestType }}</span>
      <label>Sent To Analyzer</label>
      <span>{{ displayValues.sentToAnalyzer }}</span>
      <label>Sent To Analyzer By</label>
      <span>{{ displayValues.name }}</span>
      <label>Sent To Analyzer At</label>
      <span>{{ displayValues.sentToAnalyzerAt }}</span>
      <label>Sent To Analyzer Comments</label>
      <span>{{ displayValues.sentToAnalyzerComments }}</span>
      <label>Sent To Analyzer Department</label>
      <span>{{ displayValues.name }}</span>
      <label>Sent To Analyzer Institution</label>
      <span>{{ displayValues.name }}</span>
      <label>Received From Analyzer</label>
      <span>{{ displayValues.receivedFromAnalyzer }}</span>
      <label>Received From Analyzer By</label>
      <span>{{ displayValues.name }}</span>
      <label>Received From Analyzer At</label>
      <span>{{ displayValues.receivedFromAnalyzerAt }}</span>
      <label>Received From Analyzer Comments</label>
      <span>{{ displayValues.receivedFromAnalyzerComments }}</span>
      <label>Received From Analyzer Department</label>
      <span>{{ displayValues.name }}</span>
      <label>Received From Analyzer Institution</label>
      <span>{{ displayValues.name }}</span>
      <label>Duplicated From</label>
      <span>{{ displayValues.id }}</span>
      <label>Duplicated To</label>
      <span>{{ displayValues.id }}</span>
      <label>Diverted From</label>
      <span>{{ displayValues.id }}</span>
      <label>Diverted To</label>
      <span>{{ displayValues.id }}</span>
      <label>Investigation Component</label>
      <span>{{ displayValues.name }}</span>
      <label>Test</label>
      <span>{{ displayValues.name }}</span>
      <label>Tube</label>
      <span>{{ displayValues.name }}</span>
      <label>Machine</label>
      <span>{{ displayValues.name }}</span>
      <label>Sample</label>
      <span>{{ displayValues.name }}</span>
      <label>Cancelled</label>
      <span>{{ displayValues.cancelled }}</span>
      <label>Cancelled User</label>
      <span>{{ displayValues.name }}</span>
      <label>Cancelled At</label>
      <span>{{ displayValues.cancelledAt }}</span>
      <label>Cancel Comments</label>
      <span>{{ displayValues.cancellComments }}</span>
      <label>Cancel Department</label>
      <span>{{ displayValues.name }}</span>
      <label>Cancel Institution</label>
      <span>{{ displayValues.name }}</span>
      <label>Retired</label>
      <span>{{ displayValues.retired }}</span>
      <label>Retirer</label>
      <span>{{ displayValues.name }}</span>
      <label>Retired At</label>
      <span>{{ displayValues.retiredAt }}</span>
      <label>Retire Comments</label>
      <span>{{ displayValues.retireComments }}</span>
    </form>
  `,
})
export class PatientSampleEditComponent {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { id: number; deptId: string; nameWithTitle: string; current: unknown; name: string; createdAt: string; readyTosentToAnalyzer: boolean; sampleRequestType: unknown; sentToAnalyzer: boolean; sentToAnalyzerAt: string; sentToAnalyzerComments: string; receivedFromAnalyzer: boolean; receivedFromAnalyzerAt: string; receivedFromAnalyzerComments: string; cancelled: boolean; cancelledAt: string; cancellComments: string; retired: boolean; retiredAt: string; retireComments: string } = { id: 0, deptId: '', nameWithTitle: '', current: null, name: '', createdAt: '', readyTosentToAnalyzer: false, sampleRequestType: null, sentToAnalyzer: false, sentToAnalyzerAt: '', sentToAnalyzerComments: '', receivedFromAnalyzer: false, receivedFromAnalyzerAt: '', receivedFromAnalyzerComments: '', cancelled: false, cancelledAt: '', cancellComments: '', retired: false, retiredAt: '', retireComments: '' };
  protected readonly form = this.fb.nonNullable.group({
    sampleId: [0],
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly patientSampleControllerApi: PatientSampleControllerApi,
  ) {}

  protected saveSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentSampleId: this.form.getRawValue().sampleId } as unknown as PatientSampleControllerSaveSelectedRequest;
    this.patientSampleControllerApi.saveSelected(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('saveSelected', error);
        this.submitting.set(false);
      },
    });
  }
}
