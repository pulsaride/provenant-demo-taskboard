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
  selector: 'app-pharmacy-purhcase-order-list-to-finalize',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillOnlySavedPharmacyPo()" data-legacy-body>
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
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven (inputStyleClass, placeholder) -->
        <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven (inputStyleClass, placeholder) -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="toInstitution" type="text" formControlName="toInstitution" class="form-control" placeholder="Enter supplier name" />
        <!-- TODO(widget-attributes): attributes bound to toInstitution not reproduced: autocomplete -->
        <button type="submit" [disabled]="submitting()">Search Orders</button>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="creator" type="text" formControlName="creator" class="form-control" placeholder="Enter user name" />
        <!-- TODO(widget-attributes): attributes bound to creator not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="department" type="text" formControlName="department" class="form-control" placeholder="Enter department" />
        <!-- TODO(widget-attributes): attributes bound to department not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="refBillNo" type="text" formControlName="refBillNo" class="form-control" placeholder="Enter PO number" />
        <!-- TODO(widget-attributes): attributes bound to refBillNo not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="total" type="text" formControlName="total" class="form-control" placeholder="Enter amount" />
        <!-- TODO(widget-attributes): attributes bound to total not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="netTotal" type="text" formControlName="netTotal" class="form-control" placeholder="Enter approved amount" />
        <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="maxResult" type="text" formControlName="maxResult" class="form-control" placeholder="Max number of results" />
        <!-- TODO(widget-attributes): attributes bound to maxResult not reproduced: autocomplete -->
      <!-- TODO(widget): p:dataTable bound to searchController.pharmacyPurchaseOrderDtos not emitted: table_attributes_unsupported (column:rendered, column:sortBy, size, sortMode, stripedRows) -->
      }
    </form>
  `,
})
export class PharmacyPurhcaseOrderListToFinalizeComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    toInstitution: [''],
    creator: [''],
    department: [''],
    refBillNo: [''],
    total: [''],
    netTotal: [''],
    maxResult: [0],
  });


  protected searchController: { fromDate: string | null; toDate: string | null; maxResult: number | null } = { fromDate: null, toDate: null, maxResult: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToUpdatePurchaseOrder(path): argument binding unproven, no call emitted (source: src/main/webapp/pharmacy/pharmacy_purhcase_order_list_to_finalize.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-purhcase-order-list-to-finalize-xhtml');
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; /* TODO(read): scalar_control_not_proven: searchController.fromDate */ },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; /* TODO(read): scalar_control_not_proven: searchController.toDate */ },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
    this.searchControllerApi.getMaxResult().subscribe({
      next: (value) => { this.searchController.maxResult = value; /* TODO(read): scalar_control_not_proven: searchController.maxResult */ },
      error: (error: unknown) => { console.error('searchController.maxResult', error); },
    });
  }

  protected fillOnlySavedPharmacyPo(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field toDepartment: entity_relation: searchController.fillOnlySavedPharmacyPo
    // business logic not yet extracted for fillOnlySavedPharmacyPo — see eir::uir's module docs
    console.warn("fillOnlySavedPharmacyPo: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
