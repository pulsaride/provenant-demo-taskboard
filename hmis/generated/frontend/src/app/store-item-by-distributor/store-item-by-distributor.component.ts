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
import { StoreItemsDistributorsControllerApi } from '../api/store-items-distributors-controller.api';
import { StoreItemsDistributorsControllerSearchKeywordView } from '../api/models';

@Component({
  selector: 'app-store-item-by-distributor',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="createItemDistributorTable()" data-legacy-body>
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
        <!-- TODO(ui_text): layout_incomplete_row -->
        <label>Distributor</label>
        <label>Item Name</label>
        <label>Item Code</label>
        <label>Category</label>
        <button type="submit" [disabled]="submitting()">Search</button>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="institution" type="text" formControlName="institution" />
        <!-- TODO(widget-attributes): attributes bound to institution not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="itemName" type="text" formControlName="itemName" />
        <!-- TODO(widget-attributes): attributes bound to itemName not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="code" type="text" formControlName="code" />
        <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="category" type="text" formControlName="category" />
        <!-- TODO(widget-attributes): attributes bound to category not reproduced: autocomplete -->
      <!-- TODO(widget): p:dataTable bound to storeItemsDistributorsController.searchItems not emitted: endpoint_not_available -->
      }
    </form>
  `,
})
export class StoreItemByDistributorComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    institution: [''],
    itemName: [''],
    code: [''],
    category: [''],
  });


  protected storeItemsDistributorsController: { searchKeyword: StoreItemsDistributorsControllerSearchKeywordView | null } = { searchKeyword: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly storeItemsDistributorsControllerApi: StoreItemsDistributorsControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-store-store-item-by-distributor-xhtml');
    this.storeItemsDistributorsControllerApi.getSearchKeyword().subscribe({
      next: (value) => { this.storeItemsDistributorsController.searchKeyword = value; if (value) { this.form.patchValue(value as unknown as typeof this.form.value); } },
      error: (error: unknown) => { console.error('storeItemsDistributorsController.searchKeyword', error); },
    });
  }

  protected createItemDistributorTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field toDepartment: entity_relation: storeItemsDistributorsController.createItemDistributorTable
    // business logic not yet extracted for createItemDistributorTable — see eir::uir's module docs
    console.warn("createItemDistributorTable: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
