import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { VtmControllerApi } from '../api/vtm-controller.api';
import { VtmControllerItemsView } from '../api/models';

@Component({
  selector: 'app-vtms',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="cleanceVTMs()" data-legacy-body>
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
      <textarea id="bulkText" formControlName="bulkText" class="w-100" rows="10"></textarea>
      <button type="submit" [disabled]="submitting()">Cleance </button>
      <!-- TODO(widget): p:dataTable bound to vtmController.items not emitted: table_attributes_unsupported (column:sortBy) -->
    </form>
  `,
})
export class VtmsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    bulkText: [''],
  });


  protected vtmController: { bulkText: string | null; items: VtmControllerItemsView[] } = { bulkText: null, items: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly vtmControllerApi: VtmControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.vtmControllerApi.getBulkText().subscribe({
      next: (value) => { this.vtmController.bulkText = value; if (value != null) { this.form.patchValue({ bulkText: value }); } },
      error: (error: unknown) => { console.error('vtmController.bulkText', error); },
    });
    this.vtmControllerApi.getItems().subscribe({
      next: (value) => { this.vtmController.items = value;  },
      error: (error: unknown) => { console.error('vtmController.items', error); },
    });
  }

  protected cleanceVTMs(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body: string = this.form.getRawValue().bulkText;
    this.vtmControllerApi.cleanceVTMs(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('cleanceVTMs', error);
        this.submitting.set(false);
      },
    });
  }
}
