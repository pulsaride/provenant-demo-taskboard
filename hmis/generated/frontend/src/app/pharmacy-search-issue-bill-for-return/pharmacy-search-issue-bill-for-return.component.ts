import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { SearchControllerApi } from '../api/search-controller.api';
import { UserSettingsControllerApi } from '../api/user-settings-controller.api';
import { SearchControllerCreateTableByKeywordForPharmacyDisposalIssueRequest } from '../api/models';

@Component({
  selector: 'app-pharmacy-search-issue-bill-for-return',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createTableByKeywordForPharmacyDisposalIssue()" data-legacy-body>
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
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: inputStyleClass, navigator, pattern -->
      <button type="submit" [disabled]="submitting()">Search</button>
      <!-- TODO(widget): p:dataTable bound to searchController.bills not emitted: table_attributes_unsupported (column:rendered, column:sortBy, sortMode) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacySearchIssueBillForReturnIssueDateVisible" type="checkbox" formControlName="pharmacySearchIssueBillForReturnIssueDateVisible" />
      <label for="pharmacySearchIssueBillForReturnIssueDateVisible">Issue Date</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacySearchIssueBillForReturnBillNoVisible" type="checkbox" formControlName="pharmacySearchIssueBillForReturnBillNoVisible" />
      <label for="pharmacySearchIssueBillForReturnBillNoVisible">Bill No</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacySearchIssueBillForReturnPatientVisible" type="checkbox" formControlName="pharmacySearchIssueBillForReturnPatientVisible" />
      <label for="pharmacySearchIssueBillForReturnPatientVisible">Patient</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacySearchIssueBillForReturnFromDepartmentVisible" type="checkbox" formControlName="pharmacySearchIssueBillForReturnFromDepartmentVisible" />
      <label for="pharmacySearchIssueBillForReturnFromDepartmentVisible">From Department</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacySearchIssueBillForReturnToDepartmentVisible" type="checkbox" formControlName="pharmacySearchIssueBillForReturnToDepartmentVisible" />
      <label for="pharmacySearchIssueBillForReturnToDepartmentVisible">To Department</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacySearchIssueBillForReturnIssueValueVisible" type="checkbox" formControlName="pharmacySearchIssueBillForReturnIssueValueVisible" />
      <label for="pharmacySearchIssueBillForReturnIssueValueVisible">Issue Value</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyDirectPurchaseReturnListToApproveStatusVisible" type="checkbox" formControlName="pharmacyDirectPurchaseReturnListToApproveStatusVisible" />
      <label for="pharmacyDirectPurchaseReturnListToApproveStatusVisible">Status</label>
      <!-- TODO(p:commandButton event=action process=&#64;form update=disposalIssuesTable :messages) bound to searchController.createTableByKeywordForPharmacyDisposalIssue: ajax_update_target_unresolved::messages -->
    </form>
  `,
})
export class PharmacySearchIssueBillForReturnComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    pharmacySearchIssueBillForReturnIssueDateVisible: [false],
    pharmacySearchIssueBillForReturnBillNoVisible: [false],
    pharmacySearchIssueBillForReturnPatientVisible: [false],
    pharmacySearchIssueBillForReturnFromDepartmentVisible: [false],
    pharmacySearchIssueBillForReturnToDepartmentVisible: [false],
    pharmacySearchIssueBillForReturnIssueValueVisible: [false],
    pharmacyDirectPurchaseReturnListToApproveStatusVisible: [false],
  });


  protected searchController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  protected userSettingsController: { pharmacySearchIssueBillForReturnIssueDateVisible: boolean | null; pharmacySearchIssueBillForReturnBillNoVisible: boolean | null; pharmacySearchIssueBillForReturnPatientVisible: boolean | null; pharmacySearchIssueBillForReturnFromDepartmentVisible: boolean | null; pharmacySearchIssueBillForReturnToDepartmentVisible: boolean | null; pharmacySearchIssueBillForReturnIssueValueVisible: boolean | null; pharmacyDirectPurchaseReturnListToApproveStatusVisible: boolean | null } = { pharmacySearchIssueBillForReturnIssueDateVisible: null, pharmacySearchIssueBillForReturnBillNoVisible: null, pharmacySearchIssueBillForReturnPatientVisible: null, pharmacySearchIssueBillForReturnFromDepartmentVisible: null, pharmacySearchIssueBillForReturnToDepartmentVisible: null, pharmacySearchIssueBillForReturnIssueValueVisible: null, pharmacyDirectPurchaseReturnListToApproveStatusVisible: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly searchControllerApi: SearchControllerApi,
    private readonly userSettingsControllerApi: UserSettingsControllerApi,
  ) {}
  // TODO(nav): outcome "/pharmacy/pharmacy_search_issue_bill_for_return?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/pharmacy_search_issue_bill_for_return.xhtml@1431)
  // TODO(nav): outcome "/pharmacy/pharmacy_disposal_return_finalize?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/pharmacy_search_issue_bill_for_return.xhtml@2101)
  // TODO(nav): outcome "/pharmacy/pharmacy_disposal_return_approve?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/pharmacy_search_issue_bill_for_return.xhtml@2756)
  // TODO(nav): outcome "/pharmacy/pharmacy_disposal_return_completed?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/pharmacy_search_issue_bill_for_return.xhtml@3414)
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method navigateToReturnDisposalIssueBill(path): argument binding unproven, no call emitted (source: src/main/webapp/pharmacy/pharmacy_search_issue_bill_for_return.xhtml)
  // TODO(nav): outcome "/pharmacy/pharmacy_bill_return_issue?faces-redirect=true" -> /pharmacy-bill-return-issue; action method navigateToReturnDisposalIssueBill(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_search_issue_bill_for_return.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
    this.userSettingsControllerApi.getPharmacySearchIssueBillForReturnIssueDateVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacySearchIssueBillForReturnIssueDateVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacySearchIssueBillForReturnIssueDateVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacySearchIssueBillForReturnIssueDateVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacySearchIssueBillForReturnBillNoVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacySearchIssueBillForReturnBillNoVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacySearchIssueBillForReturnBillNoVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacySearchIssueBillForReturnBillNoVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacySearchIssueBillForReturnPatientVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacySearchIssueBillForReturnPatientVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacySearchIssueBillForReturnPatientVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacySearchIssueBillForReturnPatientVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacySearchIssueBillForReturnFromDepartmentVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacySearchIssueBillForReturnFromDepartmentVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacySearchIssueBillForReturnFromDepartmentVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacySearchIssueBillForReturnFromDepartmentVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacySearchIssueBillForReturnToDepartmentVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacySearchIssueBillForReturnToDepartmentVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacySearchIssueBillForReturnToDepartmentVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacySearchIssueBillForReturnToDepartmentVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacySearchIssueBillForReturnIssueValueVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacySearchIssueBillForReturnIssueValueVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacySearchIssueBillForReturnIssueValueVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacySearchIssueBillForReturnIssueValueVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyDirectPurchaseReturnListToApproveStatusVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyDirectPurchaseReturnListToApproveStatusVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyDirectPurchaseReturnListToApproveStatusVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyDirectPurchaseReturnListToApproveStatusVisible', error); },
    });
  }

  protected createTableByKeywordForPharmacyDisposalIssue(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as SearchControllerCreateTableByKeywordForPharmacyDisposalIssueRequest;
    this.searchControllerApi.createTableByKeywordForPharmacyDisposalIssue(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('createTableByKeywordForPharmacyDisposalIssue', error);
        this.submitting.set(false);
      },
    });
  }
}
