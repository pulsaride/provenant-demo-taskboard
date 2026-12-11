import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { PatientInvestigationControllerApi } from '../api/patient-investigation-controller.api';
import { PatientInvestigationControllerListPatientSamplesDTORequest, PatientInvestigationControllerSampleDTOListView } from '../api/models';

@Component({
  selector: 'app-dto-patient-sample-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="listPatientSamplesDTO()" data-legacy-body>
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
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: pattern -->
      <button type="submit" [disabled]="submitting()">Process </button>
      <table>
        <thead>
          <tr>
            <th style="width: 20px">No.</th>
            <th style="width: 90px">ID</th>
            <th style="width: 90px">Sample ID</th>
            <th style="width: 180px">Collected At</th>
            <th style="width: 130px">Bill No</th>
            <th>Patient</th>
            <th style="width: 130px">Analyzer</th>
            <th>Tests</th>
            <th style="width: 130px">Actions</th>
          </tr>
        </thead>
        <tbody>
          @for (s of pageOf(patientInvestigationController.sampleDTOList, tablePage1(), tableSize1()); track $index) {
            <tr>
              <td>
                  <!-- TODO(ui_text): output_label_text_not_carried -->
              </td>
              <td>
      <!-- TODO(widget): element bound to patientInvestigationController.sampleDTOList not emitted: not_modelled_in_repeat -->
              </td>
              <td>
                  <!-- TODO(ui_text): output_label_text_not_carried -->
              </td>
              <td>
      <!-- TODO(widget): element bound to patientInvestigationController.sampleDTOList not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to patientInvestigationController.sampleDTOList not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to patientInvestigationController.sampleDTOList not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to patientInvestigationController.sampleDTOList not emitted: not_modelled_in_repeat -->
              </td>
              <td>
                  <label> | </label>
                  <!-- TODO(ui_text): output_label_text_not_carried -->
              </td>
              <td>
                  <!-- TODO(ui_text): command_text_not_carried -->
              </td>
            </tr>
          }
        </tbody>
      </table>
      <nav class="paginator">
        <span class="report">- of {{ (patientInvestigationController.sampleDTOList ?? []).length }} records</span>
        <button type="button" aria-label="first" (click)="goToPage(tablePage1, 0, pageCount(patientInvestigationController.sampleDTOList, tableSize1()))"></button>
        <button type="button" aria-label="previous" (click)="goToPage(tablePage1, tablePage1() - 1, pageCount(patientInvestigationController.sampleDTOList, tableSize1()))"></button>
        @for (n of pageNumbers(patientInvestigationController.sampleDTOList, tableSize1()); track n) {
          <span class="ui-paginator-page" role="button" tabindex="0" (click)="tablePage1.set(n - 1)" (keydown.enter)="tablePage1.set(n - 1)">{{ n }}</span>
        }
        <button type="button" aria-label="next" (click)="goToPage(tablePage1, tablePage1() + 1, pageCount(patientInvestigationController.sampleDTOList, tableSize1()))"></button>
        <button type="button" aria-label="last" (click)="goToPage(tablePage1, pageCount(patientInvestigationController.sampleDTOList, tableSize1()) - 1, pageCount(patientInvestigationController.sampleDTOList, tableSize1()))"></button>
        <select (change)="tableSize1.set(+$any($event.target).value); tablePage1.set(0)">
          <option value="20">20</option>
          <option value="50">50</option>
          <option value="100">100</option>
          <option value="500">500</option>
        </select>
      </nav>
    </form>
  `,
})
export class DtoPatientSampleListComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected patientInvestigationController: { fromDate: string | null; toDate: string | null; sampleDTOList: PatientInvestigationControllerSampleDTOListView[] } = { fromDate: null, toDate: null, sampleDTOList: [] };

  protected readonly tablePage1 = signal(0);
  protected readonly tableSize1 = signal(20);

  protected pageOf<T>(rows: readonly T[] | null | undefined, page: number, size: number): T[] {
    const all = rows ?? [];
    return size > 0 ? all.slice(page * size, page * size + size) : [...all];
  }

  protected pageCount(rows: readonly unknown[] | null | undefined, size: number): number {
    return size > 0 ? Math.max(1, Math.ceil((rows ?? []).length / size)) : 1;
  }

  protected pageNumbers(rows: readonly unknown[] | null | undefined, size: number): number[] {
    return Array.from({ length: this.pageCount(rows, size) }, (_, i) => i + 1);
  }

  protected goToPage(target: { set(value: number): void }, page: number, count: number): void {
    target.set(Math.min(Math.max(page, 0), count - 1));
  }

  constructor(
    private readonly fb: FormBuilder,
    private readonly patientInvestigationControllerApi: PatientInvestigationControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_overloaded; action method patientSampleController.navigateToEditPatientSample(path): argument binding unproven, no call emitted (source: src/main/webapp/lab/dto_patient_sample_list.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.patientInvestigationControllerApi.getFromDate().subscribe({
      next: (value) => { this.patientInvestigationController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('patientInvestigationController.fromDate', error); },
    });
    this.patientInvestigationControllerApi.getToDate().subscribe({
      next: (value) => { this.patientInvestigationController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('patientInvestigationController.toDate', error); },
    });
    this.patientInvestigationControllerApi.getSampleDTOList().subscribe({
      next: (value) => { this.patientInvestigationController.sampleDTOList = value;  },
      error: (error: unknown) => { console.error('patientInvestigationController.sampleDTOList', error); },
    });
  }

  protected listPatientSamplesDTO(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as PatientInvestigationControllerListPatientSamplesDTORequest;
    this.patientInvestigationControllerApi.listPatientSamplesDTO(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('listPatientSamplesDTO', error);
        this.submitting.set(false);
      },
    });
  }
}
