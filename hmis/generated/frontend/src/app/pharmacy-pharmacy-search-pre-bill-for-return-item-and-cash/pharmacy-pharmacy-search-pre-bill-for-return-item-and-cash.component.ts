import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { RequestControllerApi } from '../api/request-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';
import { SearchControllerPreBillSearchDtosView } from '../api/models';

@Component({
  selector: 'app-pharmacy-pharmacy-search-pre-bill-for-return-item-and-cash',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="listBillsToReturnItemsAndPayments()" data-legacy-body>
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g59') && gates.gate('g1')) {
        <app-ezcomp-login></app-ezcomp-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g61')) {
        <app-menu></app-menu>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g60')) {
        <app-admin-change-password></app-admin-change-password>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1521')) {
        <app-my-authenticator></app-my-authenticator>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1518')) {
        <app-select-department></app-select-department>
      }
      @if (gates.gate('g66') && gates.gate('g1515')) {
        <app-first-login></app-first-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520')) {
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Search Bill for Return Item and Cash</span></div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-md-2">
                <label>From Date</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="fromDate" type="text" formControlName="fromDate" />
                <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
                <label>To Date</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="toDate" type="text" formControlName="toDate" />
                <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
                <button type="submit" [disabled]="submitting()">Search</button>
                <label>Item Name</label>
                <!-- TODO(widget): p:autoComplete bound to item not emitted: widget_attributes_unsupported (maxResults, queryDelay, scrollHeight) -->
                <!-- TODO(ui_text): output_label_text_not_carried -->
                <!-- TODO(ui_text): output_label_text_not_carried -->
                <label>Bill No</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="billNo" type="text" formControlName="billNo" class="w-100" />
                <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
                <label>Net Total</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="netTotal" type="text" formControlName="netTotal" class="w-100" />
                <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete -->
              </div>
              <div class="col-md-10">
      <!-- TODO(widget): p:dataTable bound to searchController.preBillSearchDtos not emitted: table_attributes_unsupported (column:class) -->
              </div>
            </div>
          </div>
        </div>
      }
      <!-- TODO(p:commandButton class=m-1 ui-button-info event=action onclick=PF(&#39;reqApprovalDlg#&#123;billDto.id&#125;&#39;).show();) bound to offset:10528: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=m-1 ui-button-info event=action onclick=PF(&#39;reqApprovalDlg#&#123;billDto.id&#125;&#39;).show();) bound to offset:10528: ajax_script_not_carried:onclick -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;reqApprovalDlg#&#123;billDto.id&#125;&#39;).hide();) bound to offset:12841: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;reqApprovalDlg#&#123;billDto.id&#125;&#39;).hide();) bound to offset:12841: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class PharmacyPharmacySearchPreBillForReturnItemAndCashComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    billNo: [''],
    netTotal: [''],
  });


  protected requestController: { comment: string | null } = { comment: null };

  protected searchController: { fromDate: string | null; toDate: string | null; preBillSearchDtos: SearchControllerPreBillSearchDtosView[] } = { fromDate: null, toDate: null, preBillSearchDtos: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly requestControllerApi: RequestControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}
  // TODO(nav): outcome "pharmacy_reprint_bill_sale?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/pharmacy_search_pre_bill_for_return_item_and_cash.xhtml@8803)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-search-pre-bill-for-return-item-and-cash-xhtml');
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
    this.requestControllerApi.getComment().subscribe({
      next: (value) => { this.requestController.comment = value; /* TODO(read): scalar_control_not_proven: requestController.comment */ },
      error: (error: unknown) => { console.error('requestController.comment', error); },
    });
    this.searchControllerApi.getPreBillSearchDtos().subscribe({
      next: (value) => { this.searchController.preBillSearchDtos = value;  },
      error: (error: unknown) => { console.error('searchController.preBillSearchDtos', error); },
    });
  }

  protected listBillsToReturnItemsAndPayments(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field toDepartment: entity_relation: searchController.listBillsToReturnItemsAndPayments
    // business logic not yet extracted for listBillsToReturnItemsAndPayments — see eir::uir's module docs
    console.warn("listBillsToReturnItemsAndPayments: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
