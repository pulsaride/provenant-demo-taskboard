import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { DisposalReturnWorkflowControllerApi } from '../api/disposal-return-workflow-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';
import { UserSettingsControllerApi } from '../api/user-settings-controller.api';

@Component({
  selector: 'app-pharmacy-disposal-return-finalize',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillDisposalReturnsToFinalize()" data-legacy-body>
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
      <!-- TODO(widget): p:dataTable bound to disposalReturnWorkflowController.disposalReturnsToFinalize not emitted: table_attributes_unsupported (column:rendered, column:sortBy, filteredValue, sortMode) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDisposalReturnFinalizeCreatedAtVisible" type="checkbox" formControlName="pharmacyDisposalReturnFinalizeCreatedAtVisible" />
      <label for="pharmacyDisposalReturnFinalizeCreatedAtVisible">Created At</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDisposalReturnFinalizeCreatedByVisible" type="checkbox" formControlName="pharmacyDisposalReturnFinalizeCreatedByVisible" />
      <label for="pharmacyDisposalReturnFinalizeCreatedByVisible">Created by</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDisposalReturnFinalizePatientVisible" type="checkbox" formControlName="pharmacyDisposalReturnFinalizePatientVisible" />
      <label for="pharmacyDisposalReturnFinalizePatientVisible">Patient</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDisposalReturnFinalizeReturnNoVisible" type="checkbox" formControlName="pharmacyDisposalReturnFinalizeReturnNoVisible" />
      <label for="pharmacyDisposalReturnFinalizeReturnNoVisible">Return No</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDisposalReturnFinalizeOriginalIssueBillVisible" type="checkbox" formControlName="pharmacyDisposalReturnFinalizeOriginalIssueBillVisible" />
      <label for="pharmacyDisposalReturnFinalizeOriginalIssueBillVisible">Original Issue Bill</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDisposalReturnFinalizeDepartmentVisible" type="checkbox" formControlName="pharmacyDisposalReturnFinalizeDepartmentVisible" />
      <label for="pharmacyDisposalReturnFinalizeDepartmentVisible">Department</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDisposalReturnFinalizeReturnValueVisible" type="checkbox" formControlName="pharmacyDisposalReturnFinalizeReturnValueVisible" />
      <label for="pharmacyDisposalReturnFinalizeReturnValueVisible">Return Value</label>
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
export class PharmacyDisposalReturnFinalizeComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    patientName: [''],
    pharmacyDisposalReturnFinalizeCreatedAtVisible: [false],
    pharmacyDisposalReturnFinalizeCreatedByVisible: [false],
    pharmacyDisposalReturnFinalizePatientVisible: [false],
    pharmacyDisposalReturnFinalizeReturnNoVisible: [false],
    pharmacyDisposalReturnFinalizeOriginalIssueBillVisible: [false],
    pharmacyDisposalReturnFinalizeDepartmentVisible: [false],
    pharmacyDisposalReturnFinalizeReturnValueVisible: [false],
  });


  protected searchController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  protected userSettingsController: { pharmacyDisposalReturnFinalizeCreatedAtVisible: boolean | null; pharmacyDisposalReturnFinalizeCreatedByVisible: boolean | null; pharmacyDisposalReturnFinalizePatientVisible: boolean | null; pharmacyDisposalReturnFinalizeReturnNoVisible: boolean | null; pharmacyDisposalReturnFinalizeOriginalIssueBillVisible: boolean | null; pharmacyDisposalReturnFinalizeDepartmentVisible: boolean | null; pharmacyDisposalReturnFinalizeReturnValueVisible: boolean | null } = { pharmacyDisposalReturnFinalizeCreatedAtVisible: null, pharmacyDisposalReturnFinalizeCreatedByVisible: null, pharmacyDisposalReturnFinalizePatientVisible: null, pharmacyDisposalReturnFinalizeReturnNoVisible: null, pharmacyDisposalReturnFinalizeOriginalIssueBillVisible: null, pharmacyDisposalReturnFinalizeDepartmentVisible: null, pharmacyDisposalReturnFinalizeReturnValueVisible: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly disposalReturnWorkflowControllerApi: DisposalReturnWorkflowControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
    private readonly userSettingsControllerApi: UserSettingsControllerApi,
  ) {}
  // TODO(nav): outcome "/pharmacy/pharmacy_search_issue_bill_for_return?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/pharmacy_disposal_return_finalize.xhtml@1404)
  // TODO(nav): outcome "/pharmacy/pharmacy_disposal_return_finalize?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/pharmacy_disposal_return_finalize.xhtml@2038)
  // TODO(nav): outcome "/pharmacy/pharmacy_disposal_return_approve?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/pharmacy_disposal_return_finalize.xhtml@2657)
  // TODO(nav): outcome "/pharmacy/pharmacy_disposal_return_completed?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/pharmacy_disposal_return_finalize.xhtml@3279)
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method navigateToProcessDisposalReturn(path): argument binding unproven, no call emitted (source: src/main/webapp/pharmacy/pharmacy_disposal_return_finalize.xhtml)
  // TODO(nav): outcome "/pharmacy/pharmacy_bill_return_issue?faces-redirect=true" -> /pharmacy-bill-return-issue; action method navigateToProcessDisposalReturn(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_disposal_return_finalize.xhtml)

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
    this.userSettingsControllerApi.getPharmacyDisposalReturnFinalizeCreatedAtVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDisposalReturnFinalizeCreatedAtVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDisposalReturnFinalizeCreatedAtVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDisposalReturnFinalizeCreatedAtVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDisposalReturnFinalizeCreatedByVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDisposalReturnFinalizeCreatedByVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDisposalReturnFinalizeCreatedByVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDisposalReturnFinalizeCreatedByVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDisposalReturnFinalizePatientVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDisposalReturnFinalizePatientVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDisposalReturnFinalizePatientVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDisposalReturnFinalizePatientVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDisposalReturnFinalizeReturnNoVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDisposalReturnFinalizeReturnNoVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDisposalReturnFinalizeReturnNoVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDisposalReturnFinalizeReturnNoVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDisposalReturnFinalizeOriginalIssueBillVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDisposalReturnFinalizeOriginalIssueBillVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDisposalReturnFinalizeOriginalIssueBillVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDisposalReturnFinalizeOriginalIssueBillVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDisposalReturnFinalizeDepartmentVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDisposalReturnFinalizeDepartmentVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDisposalReturnFinalizeDepartmentVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDisposalReturnFinalizeDepartmentVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDisposalReturnFinalizeReturnValueVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDisposalReturnFinalizeReturnValueVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDisposalReturnFinalizeReturnValueVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDisposalReturnFinalizeReturnValueVisible', error); },
    });
  }

  protected fillDisposalReturnsToFinalize(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.disposalReturnWorkflowControllerApi.fillDisposalReturnsToFinalize().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('fillDisposalReturnsToFinalize', error);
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
