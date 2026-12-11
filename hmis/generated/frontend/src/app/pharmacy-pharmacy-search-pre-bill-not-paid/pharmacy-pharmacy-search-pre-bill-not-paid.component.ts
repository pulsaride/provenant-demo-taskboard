import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ConversationContext } from '../api/conversation';
import { EnumControllerApi } from '../api/enum-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';
import { SearchControllerAddToStockRequest, SearchControllerCreatePreBillsNotPaidRequest, SearchControllerNavigateToAddToStockBillListRequest } from '../api/models';

@Component({
  selector: 'app-pharmacy-pharmacy-search-pre-bill-not-paid',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="fromDate" type="text" formControlName="fromDate" />
        <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: pattern -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="toDate" type="text" formControlName="toDate" />
        <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: navigator, pattern -->
        <button type="button" (click)="createPreBillsNotPaid()" [disabled]="submitting()">Process</button>
        <button type="button" (click)="addToStock()" [disabled]="submitting()">Add To Stock</button>
        <button type="button" (click)="makeNull()" [disabled]="submitting()">To Bill List</button>
        <button type="button" (click)="navigateToAddToStockBillList()" [disabled]="submitting()">To Bill List</button>
      <!-- TODO(widget): p:dataTable bound to searchController.bills not emitted: table_attributes_unsupported (ajax, column:selectionBox, selection, selectionMode, selectionPageOnly, selectionRowMode) -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <button type="button" (click)="makeListNull()" [disabled]="submitting()">Back Add To Stock</button>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="pharmacyBillPaperType" formControlName="pharmacyBillPaperType">
          <option [ngValue]="null">Please Select Paper Type</option>
          @for (item of paperTypesOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget): h:inputHidden bound to pharmacyBillPaperType not emitted: widget_type_mismatch -->
      }
      <!-- TODO(p:ajax event=rowSelectCheckbox update=:#&#123;p:resolveFirstComponentWithId(&#39;btnAddToStock&#39;, view).clientId&#125;) bound to searchController.bills: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowUnselectCheckbox update=:#&#123;p:resolveFirstComponentWithId(&#39;btnAddToStock&#39;, view).clientId&#125;) bound to searchController.bills: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=toggleSelect update=:#&#123;p:resolveFirstComponentWithId(&#39;btnAddToStock&#39;, view).clientId&#125;) bound to searchController.bills: ajax_owner_not_emitted -->
    </form>
  `,
})
export class PharmacyPharmacySearchPreBillNotPaidComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paperTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    pharmacyBillPaperType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected searchController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/pharmacy_search_pre_bill_not_paid.xhtml@11974)
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method navigateToViewBillByAtomicBillTypeByBillId(path): argument binding unproven, no call emitted (source: src/main/webapp/pharmacy/pharmacy_search_pre_bill_not_paid.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-search-pre-bill-not-paid-xhtml');
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
    this.enumControllerApi.getPaperTypes$2().subscribe({
      next: (value) => { this.paperTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paperTypes~2 items', error); },
    });
  }

  protected createPreBillsNotPaid(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as SearchControllerCreatePreBillsNotPaidRequest;
    this.searchControllerApi.createPreBillsNotPaid(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('createPreBillsNotPaid', error);
        this.submitting.set(false);
      },
    });
  }

  protected addToStock(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as SearchControllerAddToStockRequest;
    this.searchControllerApi.addToStock(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('addToStock', error);
        this.submitting.set(false);
      },
    });
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.makeNull().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('makeNull', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAddToStockBillList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as SearchControllerNavigateToAddToStockBillListRequest;
    this.searchControllerApi.navigateToAddToStockBillList(body).subscribe({
      next: () => {
        void this.router.navigateByUrl('/pharmacy-add-to-stock-search-bill');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAddToStockBillList', error);
        this.submitting.set(false);
      },
    });
  }

  protected makeListNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.makeListNull().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('makeListNull', error);
        this.submitting.set(false);
      },
    });
  }
}
