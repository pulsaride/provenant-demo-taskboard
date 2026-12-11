import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ConversationContext } from '../api/conversation';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { PharmacyIssueControllerApi } from '../api/pharmacy-issue-controller.api';
import { PharmacyIssueControllerPreBillView, PharmacyIssueControllerRecentToDepartmentsView } from '../api/models';

@Component({
  selector: 'app-pharmacy-pharmacy-issue',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
      <label>Select a Department to Issue : </label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDepartment" type="text" autocomplete="off" [value]="label_toDepartment()" (input)="suggest_toDepartment($any($event.target).value)" (blur)="blur_toDepartment()" />
      <ul role="listbox" [hidden]="suggestions_toDepartment().length === 0">@for (suggestion of suggestions_toDepartment(); track suggestion['value']) {<li role="option" (mousedown)="pick_toDepartment(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to toDepartment not reproduced: class, inputStyleClass -->
      <button type="button" (click)="processDisposalIssue()" [disabled]="submitting()">Select</button>
      @for (d of pharmacyIssueController.recentToDepartments; track $index) {
      <!-- TODO(widget): p:command bound to selectFromRecentDepartment not emitted: row_command_not_carried:row_argument -->
      <!-- TODO(widget): p:commandButton bound to name not emitted: widget_not_proven -->
      }
      <!-- TODO(widget): output bound to pharmacyIssueController.toDepartment.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to pageAdminController.navigateToPageAdmin not emitted: endpoint_not_available -->
      <button type="button" (click)="resetAll()" [disabled]="submitting()">New Consumption Issue Bill</button>
      <button type="button" (click)="saveDisposalIssueDraft()" [disabled]="submitting()">Save</button>
      <button type="button" (click)="finalizeCurrentDraft()" [disabled]="submitting()">Finalize</button>
      <!-- TODO(widget): call bound to pharmacyIssueController.approveDisposalIssue not emitted: endpoint_not_available -->
      <label>Medicines/Devices</label>
      <!-- TODO(widget): p:autoComplete bound to stockDto not emitted: entity_converter_not_proven:source_shape (accesskey, converter, maxResults, queryDelay) -->
      <label>Quantity</label>
      <!-- TODO(widget): p:inputText bound to qty not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <label>&#160;</label>
      <button type="button" (click)="addBillItem()" [disabled]="submitting()">Add</button>
      <!-- TODO(widget): p:inputText bound to lineGrossRate not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <!-- TODO(widget): p:inputText bound to retailsaleRate not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <!-- TODO(widget): p:inputText bound to purcahseRate not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <!-- TODO(widget): p:inputText bound to costRate not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <!-- TODO(widget): p:dataTable bound to pharmacyIssueController.activeBillItems not emitted: table_attributes_unsupported (column:rendered, editable, sortBy, stickyHeader) -->
      <label>Issuing Department</label>
      <!-- TODO(widget): output bound to pharmacyIssueController.toDepartment.name not emitted: endpoint_not_available -->
      <button type="button" (click)="changeDepartment()" [disabled]="submitting()">changeDepartment</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(widget): p:selectOneMenu bound to departmentType not emitted: widget_attributes_unsupported (disabled) -->
      <label>Request Number</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="invoiceNumber" type="text" formControlName="invoiceNumber" class="w-100" />
      <label>Comment</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="comments" formControlName="comments" class="w-100"></textarea>
      <label>Issue Category</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="referenceNumber" type="text" formControlName="referenceNumber" class="w-100" />
      <label class="fw-bold text-muted">Total Issue Value:</label>
      <!-- TODO(widget): p:inputText bound to netTotal not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <button type="button" (click)="resetAll()" [disabled]="submitting()">New Consumption Issue Bill</button>
      <dialog id="dlg_disposalIssueConfigDialog">
        <header>Consumption Issue Printer Configuration</header>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="disposalIssueA4Paper" type="checkbox" formControlName="disposalIssueA4Paper" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="disposalIssueCustom1" type="checkbox" formControlName="disposalIssueCustom1" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="disposalIssueCustom2" type="checkbox" formControlName="disposalIssueCustom2" />
        <button type="button" (click)="saveDisposalIssueConfig()" [disabled]="submitting()">Apply &amp; Close</button>
        <button type="button" (click)="hide_disposalIssueConfigDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:maximizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <button type="button" routerLink="/pharmacy-disposal-issue-list-to-approve" [queryParams]="conversation.carried()">pharmacy-disposal-issue-list-to-approve</button>
      <button type="button" routerLink="/pharmacy-disposal-issue-list-to-finalize" [queryParams]="conversation.carried()">pharmacy-disposal-issue-list-to-finalize</button>
      <button type="button" routerLink="/pharmacy-pharmacy-issue" [queryParams]="conversation.carried()">pharmacy-pharmacy-issue</button>
      <!-- TODO(p:ajax event= process=&#64;this update=btn) bound to toDepartment: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=focus process=acStock :#&#123;p:resolveFirstComponentWithId(&#39;acDept&#39;,view).clientId&#125;) bound to pharmacyIssueController.stockDto: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;pharmacyIssueController.handleSelect&#125; update=txtQty txtRate txtPRate txtPurchaseRate txtCostRate txtPVal txtRVal txtCostVal txtIssueVal focusQty) bound to pharmacyIssueController.stockDto: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;pharmacyIssueController.calculateBillItemAtQtyChange&#125; process=acStock txtQty :#&#123;p:resolveFirstComponentWithId(&#39;acDept&#39;,view).clientId&#125; update=txtRate txtPRate txtPurchaseRate txtCostRate txtPVal txtRVal txtCostVal txtIssueVal :growl) bound to pharmacyIssueController.qty: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton accesskey=a class=ui-button-success w-100 event=action process=&#64;this acStock txtQty :#&#123;p:resolveFirstComponentWithId(&#39;acDept&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;selDepartmentType&#39;,view).clientId&#125; update=:#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125; :growl :#&#123;p:resolveFirstComponentWithId(&#39;tblBillItem&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;selDepartmentType&#39;,view).clientId&#125; txtRate txtPRate txtPurchaseRate txtCostRate txtQty txtPVal txtRVal txtCostVal txtIssueVal acStock focusItem) bound to pharmacyIssueController.addBillItem: ajax_attribute_unsupported:accesskey -->
      <!-- TODO(p:commandButton class=ui-button-icon-only mx-3 event=action process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tab&#39;,view).clientId&#125;) bound to pharmacyIssueController.displayItemDetails: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=change process=&#64;this update=acDept acStock) bound to pharmacyIssueController.preBill.departmentType: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;disposalIssueConfigDialog&#39;).show();) bound to offset:54804: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=open listener=#&#123;pharmacyConfigController.loadCurrentConfig&#125; update=disposalIssueConfigForm) bound to offset:59579: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;disposalIssueConfigDialog&#39;).hide(); return false;) bound to offset:63916: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;disposalIssueConfigDialog&#39;).hide(); return false;) bound to offset:63916: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class PharmacyPharmacyIssueComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    toDepartment: [''],
    invoiceNumber: [''],
    comments: [''],
    referenceNumber: [''],
    disposalIssueA4Paper: [false],
    disposalIssueCustom1: [false],
    disposalIssueCustom2: [false],
  });


  protected pharmacyIssueController: { qty: number | null; preBill: PharmacyIssueControllerPreBillView | null; recentToDepartments: PharmacyIssueControllerRecentToDepartmentsView[] } = { qty: null, preBill: null, recentToDepartments: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly pharmacyIssueControllerApi: PharmacyIssueControllerApi,
  ) {}
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method approveDisposalIssue(path): argument binding unproven, no call emitted (source: src/main/webapp/pharmacy/pharmacy_issue.xhtml)
  // TODO(nav): outcome "/admin/page_configuration_view?faces-redirect=true" -> /page-configuration-view; action method navigateToPageAdmin(literal): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_issue.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method selectFromRecentDepartment(path): argument binding unproven, no call emitted (source: src/main/webapp/pharmacy/pharmacy_issue.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-issue-xhtml');
    this.pharmacyIssueControllerApi.getQty().subscribe({
      next: (value) => { this.pharmacyIssueController.qty = value; /* TODO(read): scalar_control_not_proven: pharmacyIssueController.qty */ },
      error: (error: unknown) => { console.error('pharmacyIssueController.qty', error); },
    });
    this.pharmacyIssueControllerApi.getPreBill().subscribe({
      next: (value) => { this.pharmacyIssueController.preBill = value;  },
      error: (error: unknown) => { console.error('pharmacyIssueController.preBill', error); },
    });
    this.pharmacyIssueControllerApi.getRecentToDepartments().subscribe({
      next: (value) => { this.pharmacyIssueController.recentToDepartments = value;  },
      error: (error: unknown) => { console.error('pharmacyIssueController.recentToDepartments', error); },
    });
  }

  protected processDisposalIssue(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: pharmacyIssueController.processDisposalIssue
    // business logic not yet extracted for processDisposalIssue — see eir::uir's module docs
    console.warn("processDisposalIssue: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/pharmacy/pharmacy_issue.xhtml)
    this.submitting.set(false);
  }

  protected resetAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyIssueControllerApi.resetAll().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('resetAll', error);
        this.submitting.set(false);
      },
    });
  }

  protected saveDisposalIssueDraft(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: pharmacyIssueController.saveDisposalIssueDraft
    // business logic not yet extracted for saveDisposalIssueDraft — see eir::uir's module docs
    console.warn("saveDisposalIssueDraft: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/pharmacy/pharmacy_issue.xhtml)
    this.submitting.set(false);
  }

  protected finalizeCurrentDraft(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: pharmacyIssueController.finalizeCurrentDraft
    // business logic not yet extracted for finalizeCurrentDraft — see eir::uir's module docs
    console.warn("finalizeCurrentDraft: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/pharmacy/pharmacy_issue.xhtml)
    this.submitting.set(false);
  }

  protected addBillItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: pharmacyIssueController.addBillItem
    // business logic not yet extracted for addBillItem — see eir::uir's module docs
    console.warn("addBillItem: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected changeDepartment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: pharmacyIssueController.changeDepartment
    // business logic not yet extracted for changeDepartment — see eir::uir's module docs
    console.warn("changeDepartment: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveDisposalIssueConfig(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: pharmacyConfigController.saveDisposalIssueConfig
    // business logic not yet extracted for saveDisposalIssueConfig — see eir::uir's module docs
    console.warn("saveDisposalIssueConfig: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_disposalIssueConfigDialog(): void {
    (document.getElementById('dlg_disposalIssueConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_disposalIssueConfigDialog(): void {
    (document.getElementById('dlg_disposalIssueConfigDialog') as HTMLDialogElement | null)?.close();
  }

  protected readonly suggestions_toDepartment = signal<readonly Record<string, string>[]>([]);
  protected readonly label_toDepartment = signal<string>('');

  protected suggest_toDepartment(text: string): void {
    this.label_toDepartment.set(text);
    this.form.get('toDepartment')?.setValue('');
    if (text.length < 1) {
      this.suggestions_toDepartment.set([]);
      return;
    }
    this.departmentControllerApi.getCompleteDept({ query: text }).subscribe({
      next: (list) => this.suggestions_toDepartment.set(list ?? []),
      error: (error: unknown) => console.error('completeDept', error),
    });
  }

  protected pick_toDepartment(suggestion: Record<string, string>): void {
    this.label_toDepartment.set(suggestion['label']);
    this.form.get('toDepartment')?.setValue(suggestion['value']);
    this.suggestions_toDepartment.set([]);
  }

  protected blur_toDepartment(): void {
    this.suggestions_toDepartment.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('toDepartment')?.value === '') {
      this.label_toDepartment.set('');
    }
  }
}
