import { ChangeDetectionStrategy, Component, OnInit, OnDestroy } from '@angular/core';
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
import { InwardServiceRefundControllerApi } from '../api/inward-service-refund-controller.api';
import { InwardServiceRefundControllerNavigateBackToInpatientProfileRequest, InwardServiceRefundControllerNavigateBackToReprintRequest, InwardServiceRefundControllerNavigateToInwardServiceSearchRequest, InwardServiceRefundControllerRefundInwardServiceBillRequest } from '../api/models';

@Component({
  selector: 'app-inward-bill-service-refund',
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <button type="button" (click)="navigateBackToInpatientProfile()" [disabled]="submitting()">Inpatient Profile</button>
      <button type="button" (click)="navigateBackToReprint()" [disabled]="submitting()">Bill</button>
      <button type="button" (click)="navigateToInwardServiceSearch()" [disabled]="submitting()">Search</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="comment" type="text" formControlName="comment" class="p-2 m-1" placeholder="Enter Comments to Refund Bill" />
      <!-- TODO(widget-attributes): attributes bound to comment not reproduced: onkeydown -->
      <button type="button" (click)="refundInwardServiceBill()" [disabled]="submitting()">Refund Bill</button>
      <label>Bill No :</label>
      <span>{{ displayValues.deptId }}</span>
      <label>Total :</label>
      <span>{{ displayValues.total }}</span>
      <label>Discount :</label>
      <span>{{ displayValues.discount }}</span>
      <label>Net Total :</label>
      <span>{{ displayValues.netTotal }}</span>
      <label>Total Refund</label>
      <span>{{ displayValues.refundAmount }}</span>
      <!-- TODO(widget): p:dataTable bound to inwardSearch.billItems not emitted: table_attributes_unsupported (ajax, column:disabledSelection, column:selectionBox, selection, selectionMode) -->
      <label class="m-2">Paper Type</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="inwardServiceBillPaperType" formControlName="inwardServiceBillPaperType">
        <option [ngValue]="null">Please Select Paper Type</option>
        @for (item of paperTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to inwardServiceBillPaperType not reproduced: class -->
      <button type="button" (click)="navigateBackToInpatientProfile()" [disabled]="submitting()">Inpatient Profile</button>
      <button type="button" (click)="navigateBackToReprint()" [disabled]="submitting()">Bill</button>
      <button type="button" (click)="navigateToInwardServiceSearch()" [disabled]="submitting()">Search</button>
      <dialog id="dlg_inwardServiceRefundPrintConfigDialog">
        <header>Inward Service Bill Refund - Print Format Settings</header>
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="printFormatCustom1" type="checkbox" formControlName="printFormatCustom1" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="printFormatFiveFive" type="checkbox" formControlName="printFormatFiveFive" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="printFormatFiveFivePrinted" type="checkbox" formControlName="printFormatFiveFivePrinted" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="printFormatPos" type="checkbox" formControlName="printFormatPos" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="printFormatA4" type="checkbox" formControlName="printFormatA4" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="printFormatA4Printed" type="checkbox" formControlName="printFormatA4Printed" />
        <button type="button" (click)="savePrintConfig()" [disabled]="submitting()">Apply &amp; Close</button>
        <button type="button" (click)="hide_inwardServiceRefundPrintConfigDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(p:ajax event=rowSelectCheckbox listener=#&#123;inwardServiceRefundController.calculateRefundTotal()&#125; process=colSelect dtF update=:refundForm:txtTotal) bound to inwardSearch.billItems: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowUnselectCheckbox listener=#&#123;inwardServiceRefundController.calculateRefundTotal()&#125; process=colSelect dtF update=:refundForm:txtTotal) bound to inwardSearch.billItems: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=toggleSelect listener=#&#123;inwardServiceRefundController.calculateRefundTotal()&#125; process=colSelect dtF update=:refundForm:txtTotal) bound to inwardSearch.billItems: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary mx-1 m-1 event=action onclick=PF(&#39;inwardServiceRefundPrintConfigDialog&#39;).show();) bound to offset:10087: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=open listener=#&#123;inwardServiceRefundController.loadPrintConfig&#125; update=inwardServiceRefundPrintConfigForm) bound to offset:29420: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;inwardServiceRefundPrintConfigDialog&#39;).hide();                                                 return false;) bound to offset:33887: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;inwardServiceRefundPrintConfigDialog&#39;).hide();                                                 return false;) bound to offset:33887: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class InwardBillServiceRefundComponent implements OnInit, OnDestroy {
  protected readonly submitting = signal(false);

  protected readonly paperTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { deptId: string; total: number; discount: number; netTotal: number; refundAmount: number } = { deptId: '', total: 0, discount: 0, netTotal: 0, refundAmount: 0 };
  protected readonly form = this.fb.nonNullable.group({
    comment: [''],
    inwardServiceBillPaperType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    printFormatCustom1: [false],
    printFormatFiveFive: [false],
    printFormatFiveFivePrinted: [false],
    printFormatPos: [false],
    printFormatA4: [false],
    printFormatA4Printed: [false],
  });


  protected inwardServiceRefundController: { refundAmount: number | null } = { refundAmount: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly inwardServiceRefundControllerApi: InwardServiceRefundControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_bill_service_refund.xhtml@9776)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-bill-service-refund-xhtml');
    this.inwardServiceRefundControllerApi.getRefundAmount().subscribe({
      next: (value) => { this.inwardServiceRefundController.refundAmount = value;  },
      error: (error: unknown) => { console.error('inwardServiceRefundController.refundAmount', error); },
    });
    this.enumControllerApi.getPaperTypes$2().subscribe({
      next: (value) => { this.paperTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paperTypes~2 items', error); },
    });
  }

  ngOnDestroy(): void {
    this.conversation.endView();
  }

  protected navigateBackToInpatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/inward/inward_bill_service_refund.xhtml)
    const body = { comment: this.form.getRawValue().comment } as unknown as InwardServiceRefundControllerNavigateBackToInpatientProfileRequest;
    this.inwardServiceRefundControllerApi.navigateBackToInpatientProfile(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateBackToInpatientProfile', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateBackToReprint(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { comment: this.form.getRawValue().comment } as unknown as InwardServiceRefundControllerNavigateBackToReprintRequest;
    this.inwardServiceRefundControllerApi.navigateBackToReprint(body).subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-reprint-bill-service');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateBackToReprint', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInwardServiceSearch(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { comment: this.form.getRawValue().comment } as unknown as InwardServiceRefundControllerNavigateToInwardServiceSearchRequest;
    this.inwardServiceRefundControllerApi.navigateToInwardServiceSearch(body).subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-inward-search-service');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInwardServiceSearch', error);
        this.submitting.set(false);
      },
    });
  }

  protected refundInwardServiceBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/inward/inward_bill_service_refund.xhtml)
    const body = { comment: this.form.getRawValue().comment } as unknown as InwardServiceRefundControllerRefundInwardServiceBillRequest;
    this.inwardServiceRefundControllerApi.refundInwardServiceBill(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('refundInwardServiceBill', error);
        this.submitting.set(false);
      },
    });
  }

  protected savePrintConfig(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: inwardServiceRefundController.savePrintConfig
    // business logic not yet extracted for savePrintConfig — see eir::uir's module docs
    console.warn("savePrintConfig: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_inwardServiceRefundPrintConfigDialog(): void {
    (document.getElementById('dlg_inwardServiceRefundPrintConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_inwardServiceRefundPrintConfigDialog(): void {
    (document.getElementById('dlg_inwardServiceRefundPrintConfigDialog') as HTMLDialogElement | null)?.close();
  }
}
