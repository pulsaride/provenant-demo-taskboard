import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { SearchControllerApi } from '../api/search-controller.api';
import { SearchControllerTransferRequestDtosView } from '../api/models';

@Component({
  selector: 'app-pharmacy-transfer-request-list',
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
      <!-- TODO(widget): p:dataTable bound to transferIssueNativeSqlController.blockingPendingDrafts not emitted: table_attributes_unsupported (size) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <button type="button" (click)="createRequestTableDto()" [disabled]="submitting()">Search </button>
      <button type="button" (click)="makeNull()" [disabled]="submitting()">Search</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="billNo" type="text" formControlName="billNo" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
      <table>
        <thead>
          <tr>
            <th>Request No</th>
            <th>From Department</th>
            <th>Requested At</th>
            <th>Requested By</th>
            <th>Status</th>
            <th>Action</th>
            <th>Issued</th>
          </tr>
        </thead>
        <tbody>
          @for (p of pageOf(searchController.transferRequestDtos, tablePage1(), tableSize1()); track $index) {
            <tr>
              <td>
      <!-- TODO(widget): element bound to searchController.transferRequestDtos not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to searchController.transferRequestDtos not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to searchController.transferRequestDtos not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to searchController.transferRequestDtos not emitted: not_modelled_in_repeat -->
              </td>
              <td>
                  <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              </td>
              <td>
      <!-- TODO(widget): p:command bound to navigateToViewPharmacyTransferRequestById not emitted: row_command_not_carried:property_action_listener -->
                  <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener -->
      <!-- TODO(widget): f:setPropertyActionListener bound to billId not emitted: widget_not_proven -->
      <!-- TODO(widget): p:command bound to navigateToIssueRequestNative not emitted: row_command_not_carried:property_action_listener -->
                  <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener -->
      <!-- TODO(widget): f:setPropertyActionListener bound to billId not emitted: widget_not_proven -->
              </td>
              <td>
                  <div class="d-flex flex-wrap gap-1">
                    @for (b of p.issuedBills; track $index) {
      <!-- TODO(widget): p:commandButton bound to deptId not emitted: widget_not_proven -->
      <!-- TODO(widget): p:command bound to navigateToViewBillByAtomicBillTypeBySelectedId not emitted: row_command_not_carried:property_action_listener -->
                      <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener -->
      <!-- TODO(widget): f:setPropertyActionListener bound to billId not emitted: widget_not_proven -->
                    }
                  </div>
              </td>
            </tr>
          }
        </tbody>
      </table>
      <nav class="paginator">
        <span class="report">({{ tablePage1() + 1 }} of {{ pageCount(searchController.transferRequestDtos, tableSize1()) }})</span>
        <button type="button" aria-label="first" (click)="goToPage(tablePage1, 0, pageCount(searchController.transferRequestDtos, tableSize1()))"></button>
        <button type="button" aria-label="previous" (click)="goToPage(tablePage1, tablePage1() - 1, pageCount(searchController.transferRequestDtos, tableSize1()))"></button>
        @for (n of pageNumbers(searchController.transferRequestDtos, tableSize1()); track n) {
          <span class="ui-paginator-page" role="button" tabindex="0" (click)="tablePage1.set(n - 1)" (keydown.enter)="tablePage1.set(n - 1)">{{ n }}</span>
        }
        <button type="button" aria-label="next" (click)="goToPage(tablePage1, tablePage1() + 1, pageCount(searchController.transferRequestDtos, tableSize1()))"></button>
        <button type="button" aria-label="last" (click)="goToPage(tablePage1, pageCount(searchController.transferRequestDtos, tableSize1()) - 1, pageCount(searchController.transferRequestDtos, tableSize1()))"></button>
        <select (change)="tableSize1.set(+$any($event.target).value); tablePage1.set(0)">
          <option value="5">5</option>
          <option value="10">10</option>
          <option value="15">15</option>
        </select>
      </nav>
    </form>
  `,
})
export class PharmacyTransferRequestListComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    billNo: [''],
  });


  protected searchController: { fromDate: string | null; toDate: string | null; transferRequestDtos: SearchControllerTransferRequestDtosView[] } = { fromDate: null, toDate: null, transferRequestDtos: [] };

  protected readonly tablePage1 = signal(0);
  protected readonly tableSize1 = signal(10);

  protected pageOf<T>(rows: readonly T[] | null | undefined, page: number, size: number): T[] {
    const all = rows ?? [];
    return size > 0 ? all.slice(page * size, page * size + size) : [...all];
  }

  protected pageCount(rows: readonly unknown[] | null | undefined, size: number): number {
    return size > 0 ? Math.max(1, Math.ceil((rows ?? []).length / size)) : 1;
  }

  protected pageNumbers(rows: readonly unknown[] | null | undefined, size: number): number[] {
    return Array.from({ length: this.pageCount(rows, size) }, (_, i) => i + 1);
  }

  protected goToPage(target: { set(value: number): void }, page: number, count: number): void {
    target.set(Math.min(Math.max(page, 0), count - 1));
  }

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}
  // TODO(nav): outcome "/admin/page_configuration_view?faces-redirect=true" -> /page-configuration-view; action method navigateToPageAdmin(literal): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_transfer_request_list.xhtml)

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
    this.searchControllerApi.getTransferRequestDtos().subscribe({
      next: (value) => { this.searchController.transferRequestDtos = value;  },
      error: (error: unknown) => { console.error('searchController.transferRequestDtos', error); },
    });
  }

  protected createRequestTableDto(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field toDepartment: entity_relation: searchController.createRequestTableDto
    // business logic not yet extracted for createRequestTableDto — see eir::uir's module docs
    console.warn("createRequestTableDto: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: transferIssueForRequestsController.makeNull
    // business logic not yet extracted for makeNull — see eir::uir's module docs
    console.warn("makeNull: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
