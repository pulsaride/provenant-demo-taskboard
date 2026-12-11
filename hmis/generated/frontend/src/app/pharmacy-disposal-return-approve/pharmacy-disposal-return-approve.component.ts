import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { DisposalReturnWorkflowControllerApi } from '../api/disposal-return-workflow-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';
import { UserSettingsControllerApi } from '../api/user-settings-controller.api';

@Component({
  selector: 'app-pharmacy-disposal-return-approve',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillDisposalReturnsToApprove()" data-legacy-body>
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
      <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven (inputStyleClass, placeholder) -->
      <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven (inputStyleClass, placeholder) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="patientName" type="text" formControlName="patientName" class="form-control" placeholder="Enter patient name" />
      <!-- TODO(widget-attributes): attributes bound to patientName not reproduced: autocomplete -->
      <button type="submit" [disabled]="submitting()">Search Consumption Returns</button>
      <!-- TODO(widget): p:dataTable bound to disposalReturnWorkflowController.disposalReturnsToApprove not emitted: table_attributes_unsupported (column:rendered, column:sortBy, filteredValue, sortMode) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDisposalReturnApproveFinalizedAtVisible" type="checkbox" formControlName="pharmacyDisposalReturnApproveFinalizedAtVisible" />
      <label for="pharmacyDisposalReturnApproveFinalizedAtVisible">Finalized At</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDisposalReturnApproveFinalizedByVisible" type="checkbox" formControlName="pharmacyDisposalReturnApproveFinalizedByVisible" />
      <label for="pharmacyDisposalReturnApproveFinalizedByVisible">Finalized by</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDisposalReturnApprovePatientVisible" type="checkbox" formControlName="pharmacyDisposalReturnApprovePatientVisible" />
      <label for="pharmacyDisposalReturnApprovePatientVisible">Patient</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDisposalReturnApproveReturnNoVisible" type="checkbox" formControlName="pharmacyDisposalReturnApproveReturnNoVisible" />
      <label for="pharmacyDisposalReturnApproveReturnNoVisible">Return No</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDisposalReturnApproveOriginalIssueBillVisible" type="checkbox" formControlName="pharmacyDisposalReturnApproveOriginalIssueBillVisible" />
      <label for="pharmacyDisposalReturnApproveOriginalIssueBillVisible">Original Issue Bill</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDisposalReturnApproveDepartmentVisible" type="checkbox" formControlName="pharmacyDisposalReturnApproveDepartmentVisible" />
      <label for="pharmacyDisposalReturnApproveDepartmentVisible">Department</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDisposalReturnApproveReturnValueVisible" type="checkbox" formControlName="pharmacyDisposalReturnApproveReturnValueVisible" />
      <label for="pharmacyDisposalReturnApproveReturnValueVisible">Return Value</label>
      <dialog id="provenant_confirm" #confirmDialog>
        <header>{{ confirmHeader }}</header>
        <p>{{ confirmMessage }}</p>
        <button type="button" (click)="answerConfirm(confirmDialog, true)">Yes</button>
        <button type="button" (click)="answerConfirm(confirmDialog, false)">No</button>
      </dialog>
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:hideEffect -->
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:responsive -->
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:showEffect -->
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:width -->
    </form>
  `,
})
export class PharmacyDisposalReturnApproveComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    patientName: [''],
    pharmacyDisposalReturnApproveFinalizedAtVisible: [false],
    pharmacyDisposalReturnApproveFinalizedByVisible: [false],
    pharmacyDisposalReturnApprovePatientVisible: [false],
    pharmacyDisposalReturnApproveReturnNoVisible: [false],
    pharmacyDisposalReturnApproveOriginalIssueBillVisible: [false],
    pharmacyDisposalReturnApproveDepartmentVisible: [false],
    pharmacyDisposalReturnApproveReturnValueVisible: [false],
  });


  protected searchController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  protected userSettingsController: { pharmacyDisposalReturnApproveFinalizedAtVisible: boolean | null; pharmacyDisposalReturnApproveFinalizedByVisible: boolean | null; pharmacyDisposalReturnApprovePatientVisible: boolean | null; pharmacyDisposalReturnApproveReturnNoVisible: boolean | null; pharmacyDisposalReturnApproveOriginalIssueBillVisible: boolean | null; pharmacyDisposalReturnApproveDepartmentVisible: boolean | null; pharmacyDisposalReturnApproveReturnValueVisible: boolean | null } = { pharmacyDisposalReturnApproveFinalizedAtVisible: null, pharmacyDisposalReturnApproveFinalizedByVisible: null, pharmacyDisposalReturnApprovePatientVisible: null, pharmacyDisposalReturnApproveReturnNoVisible: null, pharmacyDisposalReturnApproveOriginalIssueBillVisible: null, pharmacyDisposalReturnApproveDepartmentVisible: null, pharmacyDisposalReturnApproveReturnValueVisible: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly disposalReturnWorkflowControllerApi: DisposalReturnWorkflowControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
    private readonly userSettingsControllerApi: UserSettingsControllerApi,
  ) {}
  // TODO(nav): outcome "/pharmacy/pharmacy_search_issue_bill_for_return?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/pharmacy_disposal_return_approve.xhtml@1398)
  // TODO(nav): outcome "/pharmacy/pharmacy_disposal_return_finalize?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/pharmacy_disposal_return_approve.xhtml@2032)
  // TODO(nav): outcome "/pharmacy/pharmacy_disposal_return_approve?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/pharmacy_disposal_return_approve.xhtml@2651)
  // TODO(nav): outcome "/pharmacy/pharmacy_disposal_return_completed?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/pharmacy_disposal_return_approve.xhtml@3273)
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method navigateToProcessDisposalReturn(path): argument binding unproven, no call emitted (source: src/main/webapp/pharmacy/pharmacy_disposal_return_approve.xhtml)
  // TODO(nav): outcome "/pharmacy/pharmacy_bill_return_issue?faces-redirect=true" -> /pharmacy-bill-return-issue; action method navigateToProcessDisposalReturn(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_disposal_return_approve.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; /* TODO(read): scalar_control_not_proven: searchController.fromDate */ },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; /* TODO(read): scalar_control_not_proven: searchController.toDate */ },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
    this.userSettingsControllerApi.getPharmacyDisposalReturnApproveFinalizedAtVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDisposalReturnApproveFinalizedAtVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDisposalReturnApproveFinalizedAtVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDisposalReturnApproveFinalizedAtVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDisposalReturnApproveFinalizedByVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDisposalReturnApproveFinalizedByVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDisposalReturnApproveFinalizedByVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDisposalReturnApproveFinalizedByVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDisposalReturnApprovePatientVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDisposalReturnApprovePatientVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDisposalReturnApprovePatientVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDisposalReturnApprovePatientVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDisposalReturnApproveReturnNoVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDisposalReturnApproveReturnNoVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDisposalReturnApproveReturnNoVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDisposalReturnApproveReturnNoVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDisposalReturnApproveOriginalIssueBillVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDisposalReturnApproveOriginalIssueBillVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDisposalReturnApproveOriginalIssueBillVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDisposalReturnApproveOriginalIssueBillVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDisposalReturnApproveDepartmentVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDisposalReturnApproveDepartmentVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDisposalReturnApproveDepartmentVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDisposalReturnApproveDepartmentVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDisposalReturnApproveReturnValueVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDisposalReturnApproveReturnValueVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDisposalReturnApproveReturnValueVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDisposalReturnApproveReturnValueVisible', error); },
    });
  }

  protected fillDisposalReturnsToApprove(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.disposalReturnWorkflowControllerApi.fillDisposalReturnsToApprove().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('fillDisposalReturnsToApprove', error);
        this.submitting.set(false);
      },
    });
  }

  protected confirmHeader = '';
  protected confirmMessage = '';
  private confirmed = '';

  /** Opens the confirmation of a command; Yes runs the command, No closes. */
  protected ask(dialog: HTMLDialogElement, header: string, message: string, command: string): void {
    this.confirmHeader = header;
    this.confirmMessage = message;
    this.confirmed = command;
    dialog.showModal();
  }

  protected answerConfirm(dialog: HTMLDialogElement, yes: boolean): void {
    dialog.close();
    const command = this.confirmed;
    this.confirmed = '';
    if (!yes) {
      return;
    }
    switch (command) {
      default:
        break;
    }
  }
}
