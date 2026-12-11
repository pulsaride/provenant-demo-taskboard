import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { SearchControllerApi } from '../api/search-controller.api';
import { SessionControllerApi } from '../api/session-controller.api';

@Component({
  selector: 'app-reports-new-1',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillUserPatientReportMobile()" data-legacy-body>
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): head_not_carried:stylesheet -->
      <!-- TODO(ui_text): head_not_carried:link -->
      <!-- TODO(ui_text): static_attribute_not_carried:not_listed -->
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h1 class="text-center">My Lab Report</h1>
          </div>
          <div class="modal-body clearfix">
            <div class="form col-md-12 center-block">
              <!-- TODO(ui_text): static_attribute_not_carried:style -->
              <!-- TODO(ui_text): anchor_not_carried:attribute_not_listed -->
              <strong>Warning! </strong>
      <!-- TODO(widget): output bound to searchController.reportKeyWord.string not emitted: endpoint_not_available -->
              <div class="form-group  clearfix">
                <!-- TODO(ui_text): static_attribute_not_carried:not_listed -->
                Bill Number
                <div class="col-sm-8">
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="billNo" type="text" formControlName="billNo" class="form-control input-lg" placeholder="Bill No" />
                  <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
                </div>
              </div>
              <div class="form-group  clearfix">
                <!-- TODO(ui_text): static_attribute_not_carried:not_listed -->
                Phone Number
                <div class="col-sm-8">
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="phoneNo" type="text" formControlName="phoneNo" class="form-control input-lg" placeholder="Phone Number" />
                  <!-- TODO(widget-attributes): attributes bound to phoneNo not reproduced: autocomplete, maxlength -->
                </div>
              </div>
              <div class="form-group  clearfix">
                <button type="submit" [disabled]="submitting()">View Reports</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
    </form>
  `,
})
export class ReportsNew1Component implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    billNo: [''],
    phoneNo: [''],
  });


  protected sessionController: { billNo: string | null; phoneNo: string | null } = { billNo: null, phoneNo: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly searchControllerApi: SearchControllerApi,
    private readonly sessionControllerApi: SessionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.sessionControllerApi.getBillNo().subscribe({
      next: (value) => { this.sessionController.billNo = value; if (value != null) { this.form.patchValue({ billNo: value }); } },
      error: (error: unknown) => { console.error('sessionController.billNo', error); },
    });
    this.sessionControllerApi.getPhoneNo().subscribe({
      next: (value) => { this.sessionController.phoneNo = value; if (value != null) { this.form.patchValue({ phoneNo: value }); } },
      error: (error: unknown) => { console.error('sessionController.phoneNo', error); },
    });
  }

  protected fillUserPatientReportMobile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/reports_new_1.xhtml)
    this.searchControllerApi.fillUserPatientReportMobile().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillUserPatientReportMobile', error);
        this.submitting.set(false);
      },
    });
  }
}
