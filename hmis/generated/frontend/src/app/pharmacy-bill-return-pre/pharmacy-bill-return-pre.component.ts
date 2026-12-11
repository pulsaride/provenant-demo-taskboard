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
import { PreReturnControllerApi } from '../api/pre-return-controller.api';
import { PreReturnControllerBillView, PreReturnControllerReturnBillView } from '../api/models';

@Component({
  selector: 'app-pharmacy-bill-return-pre',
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
      <!-- TODO(widget): call bound to pageAdminController.navigateToPageAdmin not emitted: endpoint_not_available -->
        <span>{{ displayValues.total }}</span>
        <label>Bill No :</label>
        <span>{{ displayValues.deptId }}</span>
        <label>Bill Date :</label>
        <span>{{ displayValues.billDate }}</span>
        <label>Bill Total :</label>
        <span>{{ displayValues.netTotal }}</span>
        <button type="button" (click)="settle()" [disabled]="submitting()">Return Items</button>
        <label class="font-weight-bold">Return Comments:</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="comment" type="text" formControlName="comment" class="w-100 mt-2" placeholder="Enter reason for return..." />
        <button type="button" (click)="fillReturningQty()" [disabled]="submitting()">Fill All Quantities</button>
      <!-- TODO(widget): p:dataTable bound to preReturnController.billItems not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): call bound to billSearch.navigateToViewBillByAtomicBillTypeByBillId not emitted: el_property_not_on_wire -->
        <button type="button" (click)="makeNull()" [disabled]="submitting()">Back</button>
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <!-- TODO(widget): p:dialog bound to  not emitted: dialog_attributes_unsupported:rendered -->
        <!-- TODO(ui_text): html_element_not_carried:style -->
      }
      <!-- TODO(p:commandButton class=ui-button-info event=action process=&#64;this update=itemList :#&#123;p:resolveFirstComponentWithId(&#39;total&#39;,view).clientId&#125;) bound to preReturnController.fillReturningQty: ajax_attribute_unsupported:class -->
      <!-- TODO(f:ajax event=blur listener=#&#123;preReturnController.onEdit(ph)&#125; process=&#64;this update=&#64;this returnValue returnStatus :#&#123;p:resolveFirstComponentWithId(&#39;total&#39;,view).clientId&#125;) bound to qty: ajax_listener_unresolved -->
      <!-- TODO(p:commandButton class=ui-button-secondary mx-1 event=action onclick=PF(&#39;billReturnConfigDialog&#39;).show();) bound to offset:14254: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary mx-1 event=action onclick=PF(&#39;billReturnConfigDialog&#39;).show();) bound to offset:14254: ajax_script_not_carried:onclick -->
      <!-- TODO(p:commandButton class=ui-button-secondary ms-2 event=action onclick=PF(&#39;billReturnConfigDialog&#39;).hide();) bound to offset:19346: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary ms-2 event=action onclick=PF(&#39;billReturnConfigDialog&#39;).hide();) bound to offset:19346: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class PharmacyBillReturnPreComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { total: number; deptId: string; billDate: string; netTotal: number } = { total: 0, deptId: '', billDate: '', netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    comment: [''],
  });


  protected preReturnController: { returnBill: PreReturnControllerReturnBillView | null; bill: PreReturnControllerBillView | null; comment: string | null } = { returnBill: null, bill: null, comment: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly preReturnControllerApi: PreReturnControllerApi,
  ) {}
  // TODO(nav): outcome "pharmacy_search_sale_bill" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/pharmacy_bill_return_pre.xhtml@15347)
  // TODO(nav): outcome "/admin/page_configuration_view?faces-redirect=true" -> /page-configuration-view; action method navigateToPageAdmin(literal): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_bill_return_pre.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method navigateToViewBillByAtomicBillTypeByBillId(path): argument binding unproven, no call emitted (source: src/main/webapp/pharmacy/pharmacy_bill_return_pre.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-bill-return-pre-xhtml');
    this.preReturnControllerApi.getReturnBill().subscribe({
      next: (value) => { this.preReturnController.returnBill = value;  },
      error: (error: unknown) => { console.error('preReturnController.returnBill', error); },
    });
    this.preReturnControllerApi.getBill().subscribe({
      next: (value) => { this.preReturnController.bill = value;  },
      error: (error: unknown) => { console.error('preReturnController.bill', error); },
    });
    this.preReturnControllerApi.getComment().subscribe({
      next: (value) => { this.preReturnController.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } },
      error: (error: unknown) => { console.error('preReturnController.comment', error); },
    });
  }

  protected settle(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: preReturnController.settle
    // business logic not yet extracted for settle — see eir::uir's module docs
    console.warn("settle: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillReturningQty(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: preReturnController.fillReturningQty
    // business logic not yet extracted for fillReturningQty — see eir::uir's module docs
    console.warn("fillReturningQty: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: preReturnController.makeNull
    // business logic not yet extracted for makeNull — see eir::uir's module docs
    console.warn("makeNull: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
