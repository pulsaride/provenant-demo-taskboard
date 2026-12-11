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
import { DepartmentControllerApi } from '../api/department-controller.api';
import { StoreIssueControllerApi } from '../api/store-issue-controller.api';
import { StoreIssueControllerBillItemView } from '../api/models';

@Component({
  selector: 'app-store-issue',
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520')) {
        <!-- TODO(ui_text): command_text_not_carried -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <span>{{ displayValues.errorMessage }}</span>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="toDepartment" type="text" autocomplete="off" [value]="label_toDepartment()" (input)="suggest_toDepartment($any($event.target).value)" (blur)="blur_toDepartment()" />
      <ul role="listbox" [hidden]="suggestions_toDepartment().length === 0">@for (suggestion of suggestions_toDepartment(); track suggestion['value']) {<li role="option" (mousedown)="pick_toDepartment(suggestion)">{{ suggestion['label'] }}</li>}</ul>
        <!-- TODO(widget-attributes): attributes bound to toDepartment not reproduced: autocomplete_columns_not_carried -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="invoiceNumber" type="text" formControlName="invoiceNumber" />
        <label>Medicines/Devices</label>
        <!-- TODO(widget): p:autoComplete bound to stock not emitted: entity_converter_not_proven:source_shape (accesskey, queryDelay) -->
        <label>Quentity</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="qty" type="text" formControlName="qty" />
        <!-- TODO(widget-attributes): attributes bound to qty not reproduced: accesskey, autocomplete -->
        <label>Rate</label>
        <span>{{ displayValues.netRate }}</span>
        <label>Value</label>
        <span>{{ displayValues.netValue }}</span>
        <button type="button" (click)="addBillItem()" [disabled]="submitting()">Add</button>
        <!-- TODO(widget): p:selectOneListbox bound to selectedAlternative not emitted: widget_not_proven -->
      <!-- TODO(widget): p:dataTable bound to storeIssueController.preBill.billItems not emitted: table_attributes_unsupported (ajax, editable, sortBy) -->
        <button type="button" (click)="settleBill()" [disabled]="submitting()">settleBill</button>
        <!-- TODO(ui_text): command_text_not_extracted -->
        <button type="button" (click)="calculateAllRates()" [disabled]="submitting()">calculateAllRates</button>
        <!-- TODO(ui_text): command_text_not_extracted -->
        <button type="button" (click)="resetAll()" [disabled]="submitting()">New Issue Bill</button>
        <label>Total</label>
        <span>{{ displayValues.total }}</span>
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <button type="button" (click)="resetAll()" [disabled]="submitting()">New Issue</button>
      }
      <button type="button" routerLink="/store-issue-2">store-issue-2</button>
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;storeIssueController.calculateAllRates&#125; process=acDept update=:#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;) bound to toDepartment: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:ajax event=focus process=acStock :#&#123;p:resolveFirstComponentWithId(&#39;acDept&#39;,view).clientId&#125;) bound to storeIssueController.stock: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;storeIssueController.handleSelect&#125; update=txtQty txtRate focusQty) bound to storeIssueController.stock: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;storeIssueController.calculateBillItemListner&#125; process=acStock txtQty :#&#123;p:resolveFirstComponentWithId(&#39;acDept&#39;,view).clientId&#125; update=txtRate txtVal) bound to qty: ajax_process_target_unresolved:acStock -->
      <!-- TODO(p:ajax event=blur listener=#&#123;storeIssueController.calculateBillItemListner&#125; process=acStock txtQty :#&#123;p:resolveFirstComponentWithId(&#39;acDept&#39;,view).clientId&#125; update=txtRate txtVal) bound to qty: ajax_process_target_unresolved:acStock -->
      <!-- TODO(p:commandButton accesskey=a event=action process=&#64;this acStock txtQty :#&#123;p:resolveFirstComponentWithId(&#39;acDept&#39;,view).clientId&#125; update=:#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;panelError&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;tblBillItem&#39;,view).clientId&#125; txtRate txtQty acStock focusItem tabI) bound to storeIssueController.addBillItem: ajax_attribute_unsupported:accesskey -->
      <!-- TODO(p:ajax event=change listener=#&#123;storeIssueController.selectReplaceableStocks&#125; process=lstSelectItems update=lstReplaceableBatch) bound to storeIssueController.selectedAlternative: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowEdit listener=#&#123;storeIssueController.onEdit&#125; update=&#64;this gros :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;) bound to storeIssueController.preBill.billItems: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowEditCancel listener=#&#123;storeIssueController.onEdit&#125; update=&#64;this gros :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;) bound to storeIssueController.preBill.billItems: ajax_owner_not_emitted -->
    </form>
  `,
})
export class StoreIssueComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { errorMessage: string; netRate: number; netValue: number; total: number } = { errorMessage: '', netRate: 0, netValue: 0, total: 0 };
  protected readonly form = this.fb.nonNullable.group({
    toDepartment: [''],
    invoiceNumber: [''],
    qty: [0],
  });


  protected storeIssueController: { errorMessage: string | null; qty: number | null; billItem: StoreIssueControllerBillItemView | null } = { errorMessage: null, qty: null, billItem: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly storeIssueControllerApi: StoreIssueControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/store/_store_issue.xhtml@761)
  // TODO(nav): outcome "/store_issue" unresolved: target_view_not_captured (source: src/main/webapp/store/_store_issue.xhtml@17148)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/store/_store_issue.xhtml@18478)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/store/_store_issue.xhtml@18732)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-store-store-issue-xhtml~1');
    this.storeIssueControllerApi.getErrorMessage().subscribe({
      next: (value) => { this.storeIssueController.errorMessage = value;  },
      error: (error: unknown) => { console.error('storeIssueController.errorMessage', error); },
    });
    this.storeIssueControllerApi.getQty().subscribe({
      next: (value) => { this.storeIssueController.qty = value; /* TODO(read): scalar_control_not_proven: storeIssueController.qty */ },
      error: (error: unknown) => { console.error('storeIssueController.qty', error); },
    });
    this.storeIssueControllerApi.getBillItem().subscribe({
      next: (value) => { this.storeIssueController.billItem = value;  },
      error: (error: unknown) => { console.error('storeIssueController.billItem', error); },
    });
  }

  protected addBillItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: storeIssueController.addBillItem
    // business logic not yet extracted for addBillItem — see eir::uir's module docs
    console.warn("addBillItem: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected settleBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: storeIssueController.settleBill
    // business logic not yet extracted for settleBill — see eir::uir's module docs
    console.warn("settleBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected calculateAllRates(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: storeIssueController.calculateAllRates
    // business logic not yet extracted for calculateAllRates — see eir::uir's module docs
    console.warn("calculateAllRates: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected resetAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: storeIssueController.resetAll
    // business logic not yet extracted for resetAll — see eir::uir's module docs
    console.warn("resetAll: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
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
