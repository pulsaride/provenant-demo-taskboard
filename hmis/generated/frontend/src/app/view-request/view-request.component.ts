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
import { RequestControllerApi } from '../api/request-controller.api';
import { RequestStatus, RequestType } from '../api/models';

@Component({
  selector: 'app-view-request',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="searchRequest()" data-legacy-body>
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
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <div class="d-flex justify-content-between">
                <div><label class="mx-4">Request Search </label></div>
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
                  <hr>
                  <button type="submit" [disabled]="submitting()">Search </button>
                  <!-- TODO(ui_text): command_text_not_carried -->
                  <hr>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="requestNo" type="text" formControlName="requestNo" class="w-100" placeholder="Request No" />
                  <!-- TODO(widget-attributes): attributes bound to requestNo not reproduced: autocomplete -->
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="billNo" type="text" formControlName="billNo" class="form-control mt-2" placeholder="Bill No" />
                  <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="bhtNo" type="text" formControlName="bhtNo" class="form-control mt-2" placeholder="BHT No" />
                  <!-- TODO(widget-attributes): attributes bound to bhtNo not reproduced: autocomplete -->
                  <!-- TODO(ui_text): label_not_extracted -->
                  <select id="requestType" formControlName="requestType">
                    <option [ngValue]="null">Any Type</option>
                    @for (item of requestTypesOptions(); track $index) {
                      <option [ngValue]="item.value">{{ item.label }}</option>
                    }
                  </select>
                  <!-- TODO(widget-attributes): attributes bound to requestType not reproduced: autoWidth, class, filter, placeholder -->
                  <!-- TODO(ui_text): label_not_extracted -->
                  <select id="status" formControlName="status">
                    <option [ngValue]="null">Any Status</option>
                    @for (item of requestStatusOptions(); track $index) {
                      <option [ngValue]="item.value">{{ item.label }}</option>
                    }
                  </select>
                  <!-- TODO(widget-attributes): attributes bound to status not reproduced: autoWidth, class, filter, placeholder -->
                  <!-- TODO(ui_text): label_not_extracted -->
                  <select id="visitType" formControlName="visitType">
                    <!-- TODO(options): not emitted: item_attributes_unsupported -->
                    <option value="OP">Out Patient (OP)</option>
                    <option value="IP">In Patient (IP)</option>
                    <option value="CC">Collecting Centre (CC)</option>
                  </select>
                  <!-- TODO(widget-attributes): attributes bound to visitType not reproduced: autoWidth, class, placeholder -->
                  <hr>
                </div>
              </div>
              <div class="col-md-10">
      <!-- TODO(widget): p:dataTable bound to requestController.requests not emitted: table_attributes_unsupported (column:class) -->
              </div>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class ViewRequestComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly requestTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly requestStatusOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    requestNo: [''],
    billNo: [''],
    bhtNo: [''],
    requestType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    status: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    visitType: [''],
  });


  protected enumController: { requestTypes: Record<string, string>[]; requestStatus: Record<string, string>[] } = { requestTypes: [], requestStatus: [] };

  protected requestController: { fromDate: string | null; toDate: string | null; requestNo: string | null; billNo: string | null; bhtNo: string | null; requestType: RequestType | null; status: RequestStatus | null; visitType: string | null } = { fromDate: null, toDate: null, requestNo: null, billNo: null, bhtNo: null, requestType: null, status: null, visitType: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly requestControllerApi: RequestControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-common-request-view-request-xhtml');
    this.requestControllerApi.getFromDate().subscribe({
      next: (value) => { this.requestController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('requestController.fromDate', error); },
    });
    this.requestControllerApi.getToDate().subscribe({
      next: (value) => { this.requestController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('requestController.toDate', error); },
    });
    this.requestControllerApi.getRequestNo().subscribe({
      next: (value) => { this.requestController.requestNo = value; if (value != null) { this.form.patchValue({ requestNo: value }); } },
      error: (error: unknown) => { console.error('requestController.requestNo', error); },
    });
    this.requestControllerApi.getBillNo().subscribe({
      next: (value) => { this.requestController.billNo = value; if (value != null) { this.form.patchValue({ billNo: value }); } },
      error: (error: unknown) => { console.error('requestController.billNo', error); },
    });
    this.requestControllerApi.getBhtNo().subscribe({
      next: (value) => { this.requestController.bhtNo = value; if (value != null) { this.form.patchValue({ bhtNo: value }); } },
      error: (error: unknown) => { console.error('requestController.bhtNo', error); },
    });
    this.requestControllerApi.getRequestType().subscribe({
      next: (value) => { this.requestController.requestType = value;  },
      error: (error: unknown) => { console.error('requestController.requestType', error); },
    });
    this.enumControllerApi.getRequestTypes().subscribe({
      next: (value) => { this.enumController.requestTypes = value;  },
      error: (error: unknown) => { console.error('enumController.requestTypes', error); },
    });
    this.requestControllerApi.getStatus().subscribe({
      next: (value) => { this.requestController.status = value;  },
      error: (error: unknown) => { console.error('requestController.status', error); },
    });
    this.enumControllerApi.getRequestStatus().subscribe({
      next: (value) => { this.enumController.requestStatus = value;  },
      error: (error: unknown) => { console.error('enumController.requestStatus', error); },
    });
    this.requestControllerApi.getVisitType().subscribe({
      next: (value) => { this.requestController.visitType = value; if (value != null) { this.form.patchValue({ visitType: value }); } },
      error: (error: unknown) => { console.error('requestController.visitType', error); },
    });
    this.enumControllerApi.getRequestTypes().subscribe({
      next: (value) => { this.requestTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.requestTypes items', error); },
    });
    this.enumControllerApi.getRequestStatus().subscribe({
      next: (value) => { this.requestStatusOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.requestStatus items', error); },
    });
  }

  protected searchRequest(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): control_condition_not_proven: bean_not_admitted: requestController.searchRequest
    // business logic not yet extracted for searchRequest — see eir::uir's module docs
    console.warn("searchRequest: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
