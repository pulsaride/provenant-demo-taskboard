import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { BillReturnControllerApi } from '../api/bill-return-controller.api';
import { BillReturnControllerOriginalBillItemsAvailableToReturnView } from '../api/models';

@Component({
  selector: 'app-collecting-centre-bill-return',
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
        <!-- TODO(ui_text): layout_attributes_unsupported:class -->
        <div class="row">
          <div class="col-6">
            <!-- TODO(ui_text): layout_attributes_unsupported:class -->
            <button type="button" (click)="selectAllItems()" [disabled]="submitting()">Select All</button>
            <button type="button" (click)="unSelectAllItems()" [disabled]="submitting()">Unselect All</button>
      <!-- TODO(widget): p:dataTable bound to billReturnController.originalBillItemsAvailableToReturn not emitted: table_attributes_unsupported (ajax, column:selectionBox, selection, selectionDisabled) -->
            <!-- TODO(ui_text): layout_attributes_unsupported:class -->
            <!-- TODO(ui_text): layout_attributes_unsupported:layout -->
            <label>Bill No :</label>
            <span>{{ displayValues.deptId }}</span>
            <label>Referance No :</label>
            <span>{{ displayValues.referenceNumber }}</span>
            <label>Collection Centre Code :</label>
            <span>{{ displayValues.code }}</span>
            <label>Collection Centre Name :</label>
            <span>{{ displayValues.name }}</span>
            <label>Total :</label>
            <span>{{ displayValues.total }}</span>
            <label>Discount :</label>
            <span>{{ displayValues.discount }}</span>
            <label>Net Total :</label>
            <span>{{ displayValues.netTotal }}</span>
          </div>
          <div class="col-6">
            <div class="ui-panel">
              <div class="ui-panel-titlebar"><span class="ui-panel-title">Return</span></div>
              <div class="ui-panel-content">
                <!-- TODO(ui_text): layout_attributes_unsupported:layout -->
                <label>Return Value</label>
                <span>{{ displayValues.refundingTotalAmount }}</span>
                <label>Return Comments</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <textarea id="refundComment" formControlName="refundComment" class="w-100"></textarea>
                <!-- TODO(ui_text): command_attribute_not_carried:oncomplete -->
                <button type="button" (click)="settleCCReturnBill()" [disabled]="submitting()">Return Selected Items </button>
              </div>
            </div>
            <!-- TODO(ui_text): layout_attributes_unsupported:class -->
            <!-- TODO(ui_text): component_library_not_modelled -->
          </div>
        </div>
        <div class="ui-growl ui-widget">
          @for (message of facesMessages.list(); track $index) {
            <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
              <div class="ui-growl-item">
                <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
              </div>
            </div>
          }
        </div>
      }
      <!-- TODO(p:commandButton event=action process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;panelItems&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;refundingAmound&#39;,view).clientId&#125;) bound to billReturnController.selectAllItems: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;panelItems&#39; -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;panelItems&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;refundingAmound&#39;,view).clientId&#125;) bound to billReturnController.unSelectAllItems: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;panelItems&#39; -->
      <!-- TODO(p:ajax event=rowSelectCheckbox listener=#&#123;billReturnController.calculateRefundingAmount()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;refundingAmound&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;panelItems&#39;,view).clientId&#125;) bound to billReturnController.originalBillItemsAvailableToReturn: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowUnselectCheckbox listener=#&#123;billReturnController.calculateRefundingAmount()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;refundingAmound&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;panelItems&#39;,view).clientId&#125;) bound to billReturnController.originalBillItemsAvailableToReturn: ajax_owner_not_emitted -->
    </form>
  `,
})
export class CollectingCentreBillReturnComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { deptId: string; referenceNumber: string; code: string; name: string; total: number; discount: number; netTotal: number; refundingTotalAmount: number } = { deptId: '', referenceNumber: '', code: '', name: '', total: 0, discount: 0, netTotal: 0, refundingTotalAmount: 0 };
  protected readonly form = this.fb.nonNullable.group({
    refundComment: [''],
  });


  protected billReturnController: { refundingTotalAmount: number | null; refundComment: string | null; originalBillItemsAvailableToReturn: BillReturnControllerOriginalBillItemsAvailableToReturnView[] } = { refundingTotalAmount: null, refundComment: null, originalBillItemsAvailableToReturn: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly billReturnControllerApi: BillReturnControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-collecting-centre-bill-return-xhtml');
    this.billReturnControllerApi.getRefundingTotalAmount().subscribe({
      next: (value) => { this.billReturnController.refundingTotalAmount = value;  },
      error: (error: unknown) => { console.error('billReturnController.refundingTotalAmount', error); },
    });
    this.billReturnControllerApi.getRefundComment().subscribe({
      next: (value) => { this.billReturnController.refundComment = value; if (value != null) { this.form.patchValue({ refundComment: value }); } },
      error: (error: unknown) => { console.error('billReturnController.refundComment', error); },
    });
    this.billReturnControllerApi.getOriginalBillItemsAvailableToReturn().subscribe({
      next: (value) => { this.billReturnController.originalBillItemsAvailableToReturn = value;  },
      error: (error: unknown) => { console.error('billReturnController.originalBillItemsAvailableToReturn', error); },
    });
  }

  protected selectAllItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body: string = this.form.getRawValue().refundComment;
    this.billReturnControllerApi.selectAllItems(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('selectAllItems', error);
        this.submitting.set(false);
      },
    });
  }

  protected unSelectAllItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body: string = this.form.getRawValue().refundComment;
    this.billReturnControllerApi.unSelectAllItems(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('unSelectAllItems', error);
        this.submitting.set(false);
      },
    });
  }

  protected settleCCReturnBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/collecting_centre/bill_return.xhtml)
    // TODO(nav): outcome "/collecting_centre/cc_bill_return_print?faces-redirect=true" -> /cc-bill-return-print; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/collecting_centre/bill_return.xhtml)
    const body: string = this.form.getRawValue().refundComment;
    this.billReturnControllerApi.settleCCReturnBill(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('settleCCReturnBill', error);
        this.submitting.set(false);
      },
    });
  }
}
