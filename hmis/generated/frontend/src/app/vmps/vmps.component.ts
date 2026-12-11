import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { VmpControllerApi } from '../api/vmp-controller.api';

@Component({
  selector: 'app-vmps',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="cleanceVMPs()" data-legacy-body>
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
      <!-- TODO(widget): p:dataTable bound to vmpController.items not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="bulkText" formControlName="bulkText" class="w-100" rows="10"></textarea>
      <button type="submit" [disabled]="submitting()">Cleance </button>
    </form>
  `,
})
export class VmpsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    bulkText: [''],
  });


  protected vmpController: { bulkText: string | null } = { bulkText: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly vmpControllerApi: VmpControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.vmpControllerApi.getBulkText().subscribe({
      next: (value) => { this.vmpController.bulkText = value; if (value != null) { this.form.patchValue({ bulkText: value }); } },
      error: (error: unknown) => { console.error('vmpController.bulkText', error); },
    });
  }

  protected cleanceVMPs(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body: string = this.form.getRawValue().bulkText;
    this.vmpControllerApi.cleanceVMPs(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('cleanceVMPs', error);
        this.submitting.set(false);
      },
    });
  }
}
