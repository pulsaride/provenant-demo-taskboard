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
import { EnumControllerApi } from '../api/enum-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';
import { BillType, SearchControllerCreateTableByBillTypeAllDepartmentRequest, SearchControllerCreateTableByBillTypeRequest } from '../api/models';

@Component({
  selector: 'app-store-search',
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
        <div class="ui-panel">
          <!-- TODO(ui_text): layout_id_not_carried -->
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <div class="d-flex justify-content-between">
                <div><label class="mx-4">STORE BILL SEARCH </label></div>
              </div>
            </span>
          </div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-md-2">
                <div class="form d-flex flex-column">
                  <!-- TODO(ui_text): panel_group_attribute:id -->
                  <label>From Date</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="fromDate" type="text" formControlName="fromDate" />
                  <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
                  <label>To Date</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="toDate" type="text" formControlName="toDate" />
                  <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
                  <!-- TODO(ui_text): label_not_extracted -->
                  <select id="billType" formControlName="billType" (change)="ajax_billType_change()">
                    <option [ngValue]="null">Select Bill Type</option>
                    @for (item of storeBillTypesOptions(); track $index) {
                      <option [ngValue]="item.value">{{ item.label }}</option>
                    }
                  </select>
                  <!-- TODO(widget-attributes): attributes bound to billType not reproduced: autoWidth, class -->
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="maxResult" type="text" formControlName="maxResult" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to maxResult not reproduced: autocomplete -->
                  <button type="button" (click)="createTableByBillType()" [disabled]="submitting()">Search Current</button>
                  <button type="button" (click)="createTableByBillTypeAllDepartment()" [disabled]="submitting()">Search in All Department</button>
                  <!-- TODO(ui_text): panel_group_attribute:id -->
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <label>Po No</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="refBillNo" type="text" formControlName="refBillNo" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to refBillNo not reproduced: autocomplete -->
                  <label>GRN No</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="billNo" type="text" formControlName="billNo" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
                  <label>Invoice No</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="number" type="text" formControlName="number" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to number not reproduced: autocomplete -->
                  <label>Supplier Name</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="fromInstitution" type="text" formControlName="fromInstitution" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to fromInstitution not reproduced: autocomplete -->
                  <label>Item Name</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="itemName" type="text" formControlName="itemName" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to itemName not reproduced: autocomplete -->
                  <label>Item Code</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="code" type="text" formControlName="code" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete -->
                  <label>Net Total</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="netTotal" type="text" formControlName="netTotal" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete -->
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <label>GRN Return No</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="billNo" type="text" formControlName="billNo" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
                  <label>GRN No</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="refBillNo" type="text" formControlName="refBillNo" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to refBillNo not reproduced: autocomplete -->
                  <label>Supplier Name</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="toInstitution" type="text" formControlName="toInstitution" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to toInstitution not reproduced: autocomplete -->
                  <label>Net Total</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="netTotal" type="text" formControlName="netTotal" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete -->
                  <label>Item Name</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="itemName" type="text" formControlName="itemName" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to itemName not reproduced: autocomplete -->
                  <label>Item Code</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="code" type="text" formControlName="code" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete -->
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <label>Request No</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="billNo" type="text" formControlName="billNo" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
                  <label>Supplier Name</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="toInstitution" type="text" formControlName="toInstitution" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to toInstitution not reproduced: autocomplete -->
                  <label>Net Total</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="netTotal" type="text" formControlName="netTotal" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete -->
                  <label>Item Name</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="itemName" type="text" formControlName="itemName" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to itemName not reproduced: autocomplete -->
                  <label>Item Code</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="code" type="text" formControlName="code" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete -->
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <label>Request No</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="billNo" type="text" formControlName="billNo" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
                  <label>To Department</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="department" type="text" formControlName="department" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to department not reproduced: autocomplete -->
                  <label>Net Total</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="netTotal" type="text" formControlName="netTotal" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete -->
                  <label>Item Name</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="itemName" type="text" formControlName="itemName" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to itemName not reproduced: autocomplete -->
                  <label>Item Code</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="code" type="text" formControlName="code" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete -->
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <label>Request No</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="billNo" type="text" formControlName="billNo" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
                  <label>Supplier Name</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="fromDepartment" type="text" formControlName="fromDepartment" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to fromDepartment not reproduced: autocomplete -->
                  <label>Net Total</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="netTotal" type="text" formControlName="netTotal" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete -->
                  <label>Item Name</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="itemName" type="text" formControlName="itemName" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to itemName not reproduced: autocomplete -->
                  <label>Item Code</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="code" type="text" formControlName="code" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete -->
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <label>Po No</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="billNo" type="text" formControlName="billNo" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
                  <label>Requested No</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="refBillNo" type="text" formControlName="refBillNo" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to refBillNo not reproduced: autocomplete -->
                  <label>Supplier Name</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="toInstitution" type="text" formControlName="toInstitution" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to toInstitution not reproduced: autocomplete -->
                  <label>Net Total</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="netTotal" type="text" formControlName="netTotal" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete -->
                  <label>Item Name</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="itemName" type="text" formControlName="itemName" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to itemName not reproduced: autocomplete -->
                  <label>Item Code</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="code" type="text" formControlName="code" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete -->
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <label>Bill No</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="billNo" type="text" formControlName="billNo" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
                  <label>Net Total</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="netTotal" type="text" formControlName="netTotal" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete -->
                  <label>Item Name</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="itemName" type="text" formControlName="itemName" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to itemName not reproduced: autocomplete -->
                  <label>Item Code</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="code" type="text" formControlName="code" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete -->
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <label>Bill No</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="billNo" type="text" formControlName="billNo" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
                  <label>Net Total</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="netTotal" type="text" formControlName="netTotal" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete -->
                  <label>Item Name</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="itemName" type="text" formControlName="itemName" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to itemName not reproduced: autocomplete -->
                  <label>Item Code</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="code" type="text" formControlName="code" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete -->
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <label>Return Note No</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="billNo" type="text" formControlName="billNo" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
                  <label>Purchase No</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="refBillNo" type="text" formControlName="refBillNo" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to refBillNo not reproduced: autocomplete -->
                  <label>Supplier Name</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="toInstitution" type="text" formControlName="toInstitution" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to toInstitution not reproduced: autocomplete -->
                  <label>Net Total</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="netTotal" type="text" formControlName="netTotal" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete -->
                  <label>Item Name</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="itemName" type="text" formControlName="itemName" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to itemName not reproduced: autocomplete -->
                  <label>Item Code</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="code" type="text" formControlName="code" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete -->
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <label>Bill No</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="billNo" type="text" formControlName="billNo" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
                  <label>Net Total</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="netTotal" type="text" formControlName="netTotal" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete -->
                  <label>Item Name</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="itemName" type="text" formControlName="itemName" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to itemName not reproduced: autocomplete -->
                  <label>Item Code</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="code" type="text" formControlName="code" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete -->
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <label>Bill No</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="billNo" type="text" formControlName="billNo" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
                  <label>Item Name</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="itemName" type="text" formControlName="itemName" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to itemName not reproduced: autocomplete -->
                  <label>Item Code</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="code" type="text" formControlName="code" class="w-100" />
                  <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete -->
                </div>
              </div>
              <div class="col-md-10"><!-- TODO(ui_text): panel_group_attribute:id --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></div>
            </div>
          </div>
        </div>
      }
      <!-- TODO(f:ajax event=change listener=#&#123;searchController.makeNull&#125; process=&#64;this update=detail textF) bound to billType: ajax_update_target_static:detail -->
    </form>
  `,
})
export class StoreSearchComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly storeBillTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    billType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    maxResult: [0],
    refBillNo: [''],
    billNo: [''],
    number: [''],
    fromInstitution: [''],
    itemName: [''],
    code: [''],
    netTotal: [''],
    toInstitution: [''],
    department: [''],
    fromDepartment: [''],
  });


  protected enumController: { storeBillTypes: Record<string, string>[] } = { storeBillTypes: [] };

  protected searchController: { fromDate: string | null; toDate: string | null; billType: BillType | null; maxResult: number | null } = { fromDate: null, toDate: null, billType: null, maxResult: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-store-store-search-xhtml');
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
    this.searchControllerApi.getBillType().subscribe({
      next: (value) => { this.searchController.billType = value;  },
      error: (error: unknown) => { console.error('searchController.billType', error); },
    });
    this.enumControllerApi.getStoreBillTypes().subscribe({
      next: (value) => { this.enumController.storeBillTypes = value;  },
      error: (error: unknown) => { console.error('enumController.storeBillTypes', error); },
    });
    this.searchControllerApi.getMaxResult().subscribe({
      next: (value) => { this.searchController.maxResult = value; /* TODO(read): scalar_control_not_proven: searchController.maxResult */ },
      error: (error: unknown) => { console.error('searchController.maxResult', error); },
    });
    this.enumControllerApi.getStoreBillTypes().subscribe({
      next: (value) => { this.storeBillTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.storeBillTypes items', error); },
    });
  }

  protected createTableByBillType(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, maxResult: this.form.getRawValue().maxResult, toDate: this.form.getRawValue().toDate } as unknown as SearchControllerCreateTableByBillTypeRequest;
    this.searchControllerApi.createTableByBillType(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('createTableByBillType', error);
        this.submitting.set(false);
      },
    });
  }

  protected createTableByBillTypeAllDepartment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, maxResult: this.form.getRawValue().maxResult, toDate: this.form.getRawValue().toDate } as unknown as SearchControllerCreateTableByBillTypeAllDepartmentRequest;
    this.searchControllerApi.createTableByBillTypeAllDepartment(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('createTableByBillTypeAllDepartment', error);
        this.submitting.set(false);
      },
    });
  }

  protected ajax_billType_change(): void {
    if (this.form.controls['billType'].invalid) {
      this.form.controls['billType'].markAsTouched();
      return;
    }
    this.searchControllerApi.makeNull().subscribe({
      next: () => {
        this.reload_textF();
      },
      error: (error: unknown) => {
        console.error('makeNull', error);
      },
    });
  }

  private reload_textF(): void {
  }
}
