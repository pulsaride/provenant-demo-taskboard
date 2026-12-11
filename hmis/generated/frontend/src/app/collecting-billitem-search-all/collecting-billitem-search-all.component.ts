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
  selector: 'app-collecting-billitem-search-all',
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
        <button type="button" (click)="createCollectingBillItemTable()" [disabled]="submitting()">Search</button>
        <button type="button" (click)="createCollectingBillItemTableAll()" [disabled]="submitting()">Search All</button>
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
        <input id="itemName" type="text" formControlName="itemName" />
        <!-- TODO(widget-attributes): attributes bound to itemName not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="netTotal" type="text" formControlName="netTotal" />
        <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete -->
      <!-- TODO(widget): p:dataTable bound to searchController.billItems not emitted: endpoint_not_available -->
      }
    </form>
  `,
})
export class CollectingBillitemSearchAllComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    billNo: [''],
    patientName: [''],
    patientPhone: [''],
    total: [''],
    itemName: [''],
    netTotal: [''],
  });


  protected searchController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}
  // TODO(nav): outcome "/lab/bill_collecting_centre_reprint" unresolved: target_view_not_captured (source: src/main/webapp/lab/collecting_billitem_search_all.xhtml@3779)
  // TODO(nav): outcome "/lab/bill_collecting_centre_reprint" unresolved: target_view_not_captured (source: src/main/webapp/lab/collecting_billitem_search_all.xhtml@4234)
  // TODO(nav): outcome "/lab/bill_collecting_centre_reprint" unresolved: target_view_not_captured (source: src/main/webapp/lab/collecting_billitem_search_all.xhtml@4692)
  // TODO(nav): outcome "/lab/bill_collecting_centre_reprint" unresolved: target_view_not_captured (source: src/main/webapp/lab/collecting_billitem_search_all.xhtml@5158)
  // TODO(nav): outcome "/lab/bill_collecting_centre_reprint" unresolved: target_view_not_captured (source: src/main/webapp/lab/collecting_billitem_search_all.xhtml@5656)
  // TODO(nav): outcome "/lab/bill_collecting_centre_reprint" unresolved: target_view_not_captured (source: src/main/webapp/lab/collecting_billitem_search_all.xhtml@6306)
  // TODO(nav): outcome "/lab/bill_collecting_centre_reprint" unresolved: target_view_not_captured (source: src/main/webapp/lab/collecting_billitem_search_all.xhtml@6952)
  // TODO(nav): outcome "/lab/bill_collecting_centre_reprint" unresolved: target_view_not_captured (source: src/main/webapp/lab/collecting_billitem_search_all.xhtml@7435)
  // TODO(nav): outcome "/lab/bill_collecting_centre_reprint" unresolved: target_view_not_captured (source: src/main/webapp/lab/collecting_billitem_search_all.xhtml@7904)
  // TODO(nav): outcome "/lab/bill_collecting_centre_reprint" unresolved: target_view_not_captured (source: src/main/webapp/lab/collecting_billitem_search_all.xhtml@8381)
  // TODO(nav): outcome "/lab/bill_collecting_centre_reprint" unresolved: target_view_not_captured (source: src/main/webapp/lab/collecting_billitem_search_all.xhtml@8949)
  // TODO(nav): outcome "/lab/bill_collecting_centre_reprint" unresolved: target_view_not_captured (source: src/main/webapp/lab/collecting_billitem_search_all.xhtml@9521)
  // TODO(nav): outcome "/lab/bill_collecting_centre_reprint" unresolved: target_view_not_captured (source: src/main/webapp/lab/collecting_billitem_search_all.xhtml@10098)
  // TODO(nav): outcome "/lab/bill_collecting_centre_reprint" unresolved: target_view_not_captured (source: src/main/webapp/lab/collecting_billitem_search_all.xhtml@10633)
  // TODO(nav): outcome "/lab/bill_collecting_centre_reprint" unresolved: target_view_not_captured (source: src/main/webapp/lab/collecting_billitem_search_all.xhtml@11310)
  // TODO(nav): outcome "/lab/bill_collecting_centre_reprint" unresolved: target_view_not_captured (source: src/main/webapp/lab/collecting_billitem_search_all.xhtml@11842)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-lab-collecting-billitem-search-all-xhtml');
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
  }

  protected createCollectingBillItemTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field toDepartment: entity_relation: searchController.createCollectingBillItemTable
    // business logic not yet extracted for createCollectingBillItemTable — see eir::uir's module docs
    console.warn("createCollectingBillItemTable: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createCollectingBillItemTableAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field toDepartment: entity_relation: searchController.createCollectingBillItemTableAll
    // business logic not yet extracted for createCollectingBillItemTableAll — see eir::uir's module docs
    console.warn("createCollectingBillItemTableAll: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
