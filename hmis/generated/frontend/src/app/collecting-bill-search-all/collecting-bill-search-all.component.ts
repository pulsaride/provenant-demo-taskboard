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
import { SearchControllerApi } from '../api/search-controller.api';

@Component({
  selector: 'app-collecting-bill-search-all',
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
        <!-- TODO(ui_text): layout_attributes_unsupported:header -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="fromDate" type="text" formControlName="fromDate" />
        <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: navigator, pattern -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="toDate" type="text" formControlName="toDate" />
        <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: navigator, pattern -->
        <button type="button" (click)="createCollectingTable()" [disabled]="submitting()">Search</button>
        <button type="button" (click)="createCollectingTableAll()" [disabled]="submitting()">Search All</button>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="billNo" type="text" formControlName="billNo" />
        <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="patientName" type="text" formControlName="patientName" />
        <!-- TODO(widget-attributes): attributes bound to patientName not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="patientPhone" type="text" formControlName="patientPhone" />
        <!-- TODO(widget-attributes): attributes bound to patientPhone not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="total" type="text" formControlName="total" />
        <!-- TODO(widget-attributes): attributes bound to total not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="netTotal" type="text" formControlName="netTotal" />
        <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete -->
      <!-- TODO(widget): p:dataTable bound to searchController.bills not emitted: endpoint_not_available -->
      }
    </form>
  `,
})
export class CollectingBillSearchAllComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    billNo: [''],
    patientName: [''],
    patientPhone: [''],
    total: [''],
    netTotal: [''],
  });


  protected searchController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}
  // TODO(nav): outcome "/lab/bill_collecting_centre_reprint" unresolved: target_view_not_captured (source: src/main/webapp/lab/collecting_bill_search_all.xhtml@3629)
  // TODO(nav): outcome "/lab/bill_collecting_centre_reprint" unresolved: target_view_not_captured (source: src/main/webapp/lab/collecting_bill_search_all.xhtml@4083)
  // TODO(nav): outcome "/lab/bill_collecting_centre_reprint" unresolved: target_view_not_captured (source: src/main/webapp/lab/collecting_bill_search_all.xhtml@4543)
  // TODO(nav): outcome "/lab/bill_collecting_centre_reprint" unresolved: target_view_not_captured (source: src/main/webapp/lab/collecting_bill_search_all.xhtml@5032)
  // TODO(nav): outcome "/lab/bill_collecting_centre_reprint" unresolved: target_view_not_captured (source: src/main/webapp/lab/collecting_bill_search_all.xhtml@5676)
  // TODO(nav): outcome "/lab/bill_collecting_centre_reprint" unresolved: target_view_not_captured (source: src/main/webapp/lab/collecting_bill_search_all.xhtml@6316)
  // TODO(nav): outcome "/lab/bill_collecting_centre_reprint" unresolved: target_view_not_captured (source: src/main/webapp/lab/collecting_bill_search_all.xhtml@6793)
  // TODO(nav): outcome "/lab/bill_collecting_centre_reprint" unresolved: target_view_not_captured (source: src/main/webapp/lab/collecting_bill_search_all.xhtml@7256)
  // TODO(nav): outcome "/lab/bill_collecting_centre_reprint" unresolved: target_view_not_captured (source: src/main/webapp/lab/collecting_bill_search_all.xhtml@7727)
  // TODO(nav): outcome "/lab/bill_collecting_centre_reprint" unresolved: target_view_not_captured (source: src/main/webapp/lab/collecting_bill_search_all.xhtml@8289)
  // TODO(nav): outcome "/lab/bill_collecting_centre_reprint" unresolved: target_view_not_captured (source: src/main/webapp/lab/collecting_bill_search_all.xhtml@8855)
  // TODO(nav): outcome "/lab/bill_collecting_centre_reprint" unresolved: target_view_not_captured (source: src/main/webapp/lab/collecting_bill_search_all.xhtml@9426)
  // TODO(nav): outcome "/lab/bill_collecting_centre_reprint" unresolved: target_view_not_captured (source: src/main/webapp/lab/collecting_bill_search_all.xhtml@9952)
  // TODO(nav): outcome "/lab/bill_collecting_centre_reprint" unresolved: target_view_not_captured (source: src/main/webapp/lab/collecting_bill_search_all.xhtml@10620)
  // TODO(nav): outcome "/lab/bill_collecting_centre_reprint" unresolved: target_view_not_captured (source: src/main/webapp/lab/collecting_bill_search_all.xhtml@11143)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-lab-collecting-bill-search-all-xhtml');
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
  }

  protected createCollectingTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field toDepartment: entity_relation: searchController.createCollectingTable
    // business logic not yet extracted for createCollectingTable — see eir::uir's module docs
    console.warn("createCollectingTable: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createCollectingTableAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field toDepartment: entity_relation: searchController.createCollectingTableAll
    // business logic not yet extracted for createCollectingTableAll — see eir::uir's module docs
    console.warn("createCollectingTableAll: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
