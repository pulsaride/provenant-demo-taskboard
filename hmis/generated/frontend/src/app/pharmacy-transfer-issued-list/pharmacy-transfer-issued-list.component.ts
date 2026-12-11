import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { SearchControllerApi } from '../api/search-controller.api';

@Component({
  selector: 'app-pharmacy-transfer-issued-list',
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
      <!-- TODO(widget): call bound to pageAdminController.navigateToPageAdmin not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <button type="button" (click)="listTransferIssuesToReceiveForLoggedDepartment()" [disabled]="submitting()">Search</button>
      <button type="button" (click)="listFullyReceivedTransferIssues()" [disabled]="submitting()">Fully Received</button>
      <button type="button" (click)="listYetToReceiveTransferIssues()" [disabled]="submitting()">Yet to Receive</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="billNo" type="text" formControlName="billNo" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDepartment" type="text" formControlName="fromDepartment" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to fromDepartment not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="staffName" type="text" formControlName="staffName" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to staffName not reproduced: autocomplete -->
      <!-- TODO(widget): p:dataTable bound to searchController.transferIssuedListDtos not emitted: table_attributes_unsupported (summary) -->
    </form>
  `,
})
export class PharmacyTransferIssuedListComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    billNo: [''],
    fromDepartment: [''],
    staffName: [''],
  });


  protected searchController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method cancelPendingReceive(path): argument binding unproven, no call emitted (source: src/main/webapp/pharmacy/pharmacy_transfer_issued_list.xhtml)
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method loadPendingReceiveForApprove(path): argument binding unproven, no call emitted (source: src/main/webapp/pharmacy/pharmacy_transfer_issued_list.xhtml)
  // TODO(nav): outcome "/pharmacy/pharmacy_transfer_receive_native_approval?faces-redirect=true" -> /pharmacy-transfer-receive-native-approval; action method loadPendingReceiveForApprove(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_transfer_issued_list.xhtml)
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method loadPendingReceiveForFinalize(path): argument binding unproven, no call emitted (source: src/main/webapp/pharmacy/pharmacy_transfer_issued_list.xhtml)
  // TODO(nav): outcome "/pharmacy/pharmacy_transfer_receive_native_with_approval?faces-redirect=true" -> /pharmacy-transfer-receive-native-with-approval; action method loadPendingReceiveForFinalize(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_transfer_issued_list.xhtml)
  // TODO(nav): outcome "/admin/page_configuration_view?faces-redirect=true" -> /page-configuration-view; action method navigateToPageAdmin(literal): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_transfer_issued_list.xhtml)
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method viewByBillId(path): argument binding unproven, no call emitted (source: src/main/webapp/pharmacy/pharmacy_transfer_issued_list.xhtml)
  // TODO(nav): outcome "/pharmacy/pharmacy_transfer_issue_native?faces-redirect=true" -> /pharmacy-transfer-issue-native; action method viewByBillId(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_transfer_issued_list.xhtml)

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
  }

  protected listTransferIssuesToReceiveForLoggedDepartment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field toDepartment: entity_relation: searchController.listTransferIssuesToReceiveForLoggedDepartment
    // business logic not yet extracted for listTransferIssuesToReceiveForLoggedDepartment — see eir::uir's module docs
    console.warn("listTransferIssuesToReceiveForLoggedDepartment: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected listFullyReceivedTransferIssues(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field toDepartment: entity_relation: searchController.listFullyReceivedTransferIssues
    // business logic not yet extracted for listFullyReceivedTransferIssues — see eir::uir's module docs
    console.warn("listFullyReceivedTransferIssues: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected listYetToReceiveTransferIssues(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field toDepartment: entity_relation: searchController.listYetToReceiveTransferIssues
    // business logic not yet extracted for listYetToReceiveTransferIssues — see eir::uir's module docs
    console.warn("listYetToReceiveTransferIssues: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
