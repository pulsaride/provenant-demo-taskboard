import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { DisposalReturnWorkflowControllerApi } from '../api/disposal-return-workflow-controller.api';
import { UserSettingsControllerApi } from '../api/user-settings-controller.api';

@Component({
  selector: 'app-pharmacy-disposal-return-completed',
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
      <div class="ui-messages ui-widget" aria-live="polite" id="messages">
        @for (message of facesMessages.list(); track $index) {
          <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
            <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-messages-' + message.severity.toLowerCase() + '-detail'">{{ message.detail }}</span>}</li></ul>
          </div>
        }
      </div>
      <button type="button" (click)="navigateToFinalizeDisposalReturn()" [disabled]="submitting()">List Returns to Finalize</button>
      <button type="button" (click)="navigateToApproveDisposalReturn()" [disabled]="submitting()">List Returns To Approve</button>
      <button type="button" (click)="navigateToCompletedDisposalReturns()" [disabled]="submitting()">Completed Returns</button>
      <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven (inputStyleClass, placeholder) -->
      <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven (inputStyleClass, placeholder) -->
      <button type="button" (click)="fillCompletedDisposalReturns()" [disabled]="submitting()">Search Completed Returns</button>
      <!-- TODO(widget): p:dataTable bound to disposalReturnWorkflowController.completedDisposalReturns not emitted: table_attributes_unsupported (column:rendered, column:sortBy, filteredValue, sortMode) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDisposalReturnCompletedCompletedAtVisible" type="checkbox" formControlName="pharmacyDisposalReturnCompletedCompletedAtVisible" />
      <label for="pharmacyDisposalReturnCompletedCompletedAtVisible">Completed At</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDisposalReturnCompletedCompletedByVisible" type="checkbox" formControlName="pharmacyDisposalReturnCompletedCompletedByVisible" />
      <label for="pharmacyDisposalReturnCompletedCompletedByVisible">Completed by</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDisposalReturnCompletedPatientVisible" type="checkbox" formControlName="pharmacyDisposalReturnCompletedPatientVisible" />
      <label for="pharmacyDisposalReturnCompletedPatientVisible">Patient</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDisposalReturnCompletedReturnNoVisible" type="checkbox" formControlName="pharmacyDisposalReturnCompletedReturnNoVisible" />
      <label for="pharmacyDisposalReturnCompletedReturnNoVisible">Return No</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDisposalReturnCompletedOriginalIssueBillVisible" type="checkbox" formControlName="pharmacyDisposalReturnCompletedOriginalIssueBillVisible" />
      <label for="pharmacyDisposalReturnCompletedOriginalIssueBillVisible">Original Issue Bill</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDisposalReturnCompletedDepartmentVisible" type="checkbox" formControlName="pharmacyDisposalReturnCompletedDepartmentVisible" />
      <label for="pharmacyDisposalReturnCompletedDepartmentVisible">Department</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDisposalReturnCompletedReturnValueVisible" type="checkbox" formControlName="pharmacyDisposalReturnCompletedReturnValueVisible" />
      <label for="pharmacyDisposalReturnCompletedReturnValueVisible">Return Value</label>
    </form>
  `,
})
export class PharmacyDisposalReturnCompletedComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    pharmacyDisposalReturnCompletedCompletedAtVisible: [false],
    pharmacyDisposalReturnCompletedCompletedByVisible: [false],
    pharmacyDisposalReturnCompletedPatientVisible: [false],
    pharmacyDisposalReturnCompletedReturnNoVisible: [false],
    pharmacyDisposalReturnCompletedOriginalIssueBillVisible: [false],
    pharmacyDisposalReturnCompletedDepartmentVisible: [false],
    pharmacyDisposalReturnCompletedReturnValueVisible: [false],
  });


  protected disposalReturnWorkflowController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  protected userSettingsController: { pharmacyDisposalReturnCompletedCompletedAtVisible: boolean | null; pharmacyDisposalReturnCompletedCompletedByVisible: boolean | null; pharmacyDisposalReturnCompletedPatientVisible: boolean | null; pharmacyDisposalReturnCompletedReturnNoVisible: boolean | null; pharmacyDisposalReturnCompletedOriginalIssueBillVisible: boolean | null; pharmacyDisposalReturnCompletedDepartmentVisible: boolean | null; pharmacyDisposalReturnCompletedReturnValueVisible: boolean | null } = { pharmacyDisposalReturnCompletedCompletedAtVisible: null, pharmacyDisposalReturnCompletedCompletedByVisible: null, pharmacyDisposalReturnCompletedPatientVisible: null, pharmacyDisposalReturnCompletedReturnNoVisible: null, pharmacyDisposalReturnCompletedOriginalIssueBillVisible: null, pharmacyDisposalReturnCompletedDepartmentVisible: null, pharmacyDisposalReturnCompletedReturnValueVisible: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly facesMessages: FacesMessages,
    private readonly disposalReturnWorkflowControllerApi: DisposalReturnWorkflowControllerApi,
    private readonly userSettingsControllerApi: UserSettingsControllerApi,
  ) {}
  // TODO(nav): outcome "/pharmacy/pharmacy_reprint_bill_unit_issue_return?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/pharmacy_disposal_return_completed.xhtml@12057)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.disposalReturnWorkflowControllerApi.getFromDate().subscribe({
      next: (value) => { this.disposalReturnWorkflowController.fromDate = value; /* TODO(read): scalar_control_not_proven: disposalReturnWorkflowController.fromDate */ },
      error: (error: unknown) => { console.error('disposalReturnWorkflowController.fromDate', error); },
    });
    this.disposalReturnWorkflowControllerApi.getToDate().subscribe({
      next: (value) => { this.disposalReturnWorkflowController.toDate = value; /* TODO(read): scalar_control_not_proven: disposalReturnWorkflowController.toDate */ },
      error: (error: unknown) => { console.error('disposalReturnWorkflowController.toDate', error); },
    });
    this.userSettingsControllerApi.getPharmacyDisposalReturnCompletedCompletedAtVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDisposalReturnCompletedCompletedAtVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDisposalReturnCompletedCompletedAtVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDisposalReturnCompletedCompletedAtVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDisposalReturnCompletedCompletedByVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDisposalReturnCompletedCompletedByVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDisposalReturnCompletedCompletedByVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDisposalReturnCompletedCompletedByVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDisposalReturnCompletedPatientVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDisposalReturnCompletedPatientVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDisposalReturnCompletedPatientVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDisposalReturnCompletedPatientVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDisposalReturnCompletedReturnNoVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDisposalReturnCompletedReturnNoVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDisposalReturnCompletedReturnNoVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDisposalReturnCompletedReturnNoVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDisposalReturnCompletedOriginalIssueBillVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDisposalReturnCompletedOriginalIssueBillVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDisposalReturnCompletedOriginalIssueBillVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDisposalReturnCompletedOriginalIssueBillVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDisposalReturnCompletedDepartmentVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDisposalReturnCompletedDepartmentVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDisposalReturnCompletedDepartmentVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDisposalReturnCompletedDepartmentVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDisposalReturnCompletedReturnValueVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDisposalReturnCompletedReturnValueVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDisposalReturnCompletedReturnValueVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDisposalReturnCompletedReturnValueVisible', error); },
    });
  }

  protected navigateToFinalizeDisposalReturn(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.disposalReturnWorkflowControllerApi.navigateToFinalizeDisposalReturn().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/pharmacy-disposal-return-finalize');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToFinalizeDisposalReturn', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToApproveDisposalReturn(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.disposalReturnWorkflowControllerApi.navigateToApproveDisposalReturn().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/pharmacy-disposal-return-approve');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToApproveDisposalReturn', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCompletedDisposalReturns(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.disposalReturnWorkflowControllerApi.navigateToCompletedDisposalReturns().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/pharmacy-disposal-return-completed');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToCompletedDisposalReturns', error);
        this.submitting.set(false);
      },
    });
  }

  protected fillCompletedDisposalReturns(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: disposalReturnWorkflowController.fillCompletedDisposalReturns
    // business logic not yet extracted for fillCompletedDisposalReturns — see eir::uir's module docs
    console.warn("fillCompletedDisposalReturns: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
