import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { IouBillControllerApi } from '../api/iou-bill-controller.api';

@Component({
  selector: 'app-convert-iou-to-cash',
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
      <button type="button" (click)="convertSelectedIousToCash()" [disabled]="submitting()">Convert to Cash</button>
      <button type="button" (click)="navigateToConvertIouToCash()" [disabled]="submitting()">Refresh</button>
      <!-- TODO(widget): p:dataTable bound to iouBillController.myIousToSettle not emitted: table_attributes_unsupported (column:selectionBox, selection, selectionMode) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="comment" formControlName="comment" placeholder="Enter a comment (required)" rows="5"></textarea>
      <button type="button" (click)="navigateToConvertIouToCash()" [disabled]="submitting()">Convert More IOUs</button>
    </form>
  `,
})
export class ConvertIouToCashComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    comment: [''],
  });


  protected iouBillController: { comment: string | null } = { comment: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly iouBillControllerApi: IouBillControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.iouBillControllerApi.getComment().subscribe({
      next: (value) => { this.iouBillController.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } },
      error: (error: unknown) => { console.error('iouBillController.comment', error); },
    });
  }

  protected convertSelectedIousToCash(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body: string = this.form.getRawValue().comment;
    this.iouBillControllerApi.convertSelectedIousToCash(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('convertSelectedIousToCash', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToConvertIouToCash(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/cashier/convert_iou_to_cash.xhtml)
    // TODO(nav): outcome "/cashier/convert_iou_to_cash?faces-redirect=true" -> /convert-iou-to-cash; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/cashier/convert_iou_to_cash.xhtml)
    const body: string = this.form.getRawValue().comment;
    this.iouBillControllerApi.navigateToConvertIouToCash(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToConvertIouToCash', error);
        this.submitting.set(false);
      },
    });
  }
}
