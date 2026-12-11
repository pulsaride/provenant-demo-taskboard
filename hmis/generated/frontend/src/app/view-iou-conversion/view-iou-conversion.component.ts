import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IouBillControllerApi } from '../api/iou-bill-controller.api';

@Component({
  selector: 'app-view-iou-conversion',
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
      <button type="button" (click)="navigateBackToMyIouConversions()" [disabled]="submitting()">Back to My Conversions</button>
      <!-- TODO(widget): output bound to iouBillController.selectedIouConversionBill.deptId not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to iouBillController.selectedIouConversionBill.createdAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to iouBillController.selectedIouConversionBill.creater.webUserPerson.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to iouBillController.selectedIouConversionBill.total not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to iouBillController.selectedIouConversionBill.comments not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to iouBillController.selectedIouConversionBill.payments not emitted: endpoint_not_available -->
      <label for="cancellationComment" class="fw-bold">Cancellation Comment *</label>
      <textarea id="cancellationComment" formControlName="cancellationComment" class="w-100 mt-1" placeholder="Please provide a reason for cancelling this conversion (required)" rows="3"></textarea>
      <button type="button" (click)="cancelIouConversion()" [disabled]="submitting()">Cancel Conversion</button>
    </form>
  `,
})
export class ViewIouConversionComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    cancellationComment: [''],
  });


  protected iouBillController: { cancellationComment: string | null } = { cancellationComment: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly iouBillControllerApi: IouBillControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.iouBillControllerApi.getCancellationComment().subscribe({
      next: (value) => { this.iouBillController.cancellationComment = value; if (value != null) { this.form.patchValue({ cancellationComment: value }); } },
      error: (error: unknown) => { console.error('iouBillController.cancellationComment', error); },
    });
  }

  protected navigateBackToMyIouConversions(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body: string = this.form.getRawValue().cancellationComment;
    this.iouBillControllerApi.navigateBackToMyIouConversions(body).subscribe({
      next: () => {
        void this.router.navigateByUrl('/my-iou-conversions');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateBackToMyIouConversions', error);
        this.submitting.set(false);
      },
    });
  }

  protected cancelIouConversion(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/cashier/view_iou_conversion.xhtml)
    const body: string = this.form.getRawValue().cancellationComment;
    this.iouBillControllerApi.cancelIouConversion(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('cancelIouConversion', error);
        this.submitting.set(false);
      },
    });
  }
}
