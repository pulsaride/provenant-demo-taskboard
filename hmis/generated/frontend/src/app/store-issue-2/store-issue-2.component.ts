import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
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
  selector: 'app-store-issue-2',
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
        <div class="ui-growl ui-widget" id="panelError">
          @for (message of facesMessages.list(); track $index) {
            <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
              <div class="ui-growl-item">
                <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
              </div>
            </div>
          }
        </div>
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <button type="button" (click)="resetAll()" [disabled]="submitting()">New Issue Bill</button>
        <label>Issuing Department</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="toDepartment" type="text" autocomplete="off" placeholder="Issuing Department" [value]="label_toDepartment()" (input)="suggest_toDepartment($any($event.target).value)" (blur)="blur_toDepartment()" />
      <ul role="listbox" [hidden]="suggestions_toDepartment().length === 0">@for (suggestion of suggestions_toDepartment(); track suggestion['value']) {<li role="option" (mousedown)="pick_toDepartment(suggestion)">{{ suggestion['label'] }}</li>}</ul>
        <!-- TODO(widget-attributes): attributes bound to toDepartment not reproduced: autocomplete_columns_not_carried, class, inputStyleClass -->
        <label>Request Number</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="invoiceNumber" type="text" formControlName="invoiceNumber" class="w-100" placeholder="Request Number" />
        <label>Comment</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="comments" formControlName="comments" class="w-100" placeholder="Comment"></textarea>
        <button type="button" (click)="settleBill()" [disabled]="submitting()">Issue</button>
        <button type="button" (click)="calculateAllRates()" [disabled]="submitting()">Issue</button>
        <label>Total</label>
        <span>{{ displayValues.total }}</span>
        <label>Margin</label>
        <span>{{ displayValues.margin }}</span>
        <label>Net Total</label>
        <span>{{ displayValues.netTotal }}</span>
        <label>Items</label>
        <!-- TODO(widget): p:autoComplete bound to stock not emitted: entity_converter_not_proven:source_shape (accesskey) -->
        <label>Quantity</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="qty" type="text" formControlName="qty" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to qty not reproduced: accesskey, autocomplete, onfocus -->
        <label>Rate</label>
        <!-- TODO(widget): p:inputText bound to netRate not emitted: converter_number_unsupported (child:f:convertNumber) -->
        <label>Value</label>
        <!-- TODO(widget): p:inputText bound to netValue not emitted: converter_number_unsupported (child:f:convertNumber) -->
        <button type="button" (click)="addBillItem()" [disabled]="submitting()">Add</button>
      <!-- TODO(widget): p:dataTable bound to storeIssueController.preBill.billItems not emitted: table_attributes_unsupported (ajax, editable, sortBy) -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <button type="button" (click)="resetAll()" [disabled]="submitting()">New Issue Bill</button>
      }
      <button type="button" routerLink="/store-issue-2">store-issue-2</button>
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;storeIssueController.calculateAllRates&#125; process=acDept update=:#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125; #&#123;p:resolveFirstComponentWithId(&#39;tblBillItem&#39;,view).clientId&#125; ) bound to toDepartment: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:ajax event=focus process=acStock :#&#123;p:resolveFirstComponentWithId(&#39;acDept&#39;,view).clientId&#125;) bound to storeIssueController.stock: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;storeIssueController.handleSelect&#125; update=txtQty txtRate focusQty panelError) bound to storeIssueController.stock: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;storeIssueController.calculateBillItemListner&#125; process=acStock txtQty :#&#123;p:resolveFirstComponentWithId(&#39;acDept&#39;,view).clientId&#125; update=txtRate txtVal) bound to qty: ajax_process_target_unresolved:acStock -->
      <!-- TODO(p:ajax event=blur listener=#&#123;storeIssueController.calculateBillItemListner&#125; process=acStock txtQty :#&#123;p:resolveFirstComponentWithId(&#39;acDept&#39;,view).clientId&#125; update=txtRate txtVal) bound to qty: ajax_process_target_unresolved:acStock -->
      <!-- TODO(p:commandButton accesskey=a class=ui-button-success w-100 event=action process=&#64;this acStock txtQty :#&#123;p:resolveFirstComponentWithId(&#39;acDept&#39;,view).clientId&#125; update=:#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;panelError&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;tblBillItem&#39;,view).clientId&#125; txtRate txtQty txtVal acStock focusItem) bound to storeIssueController.addBillItem: ajax_attribute_unsupported:accesskey -->
      <!-- TODO(p:ajax event=rowEdit listener=#&#123;storeIssueController.onEdit&#125; update=&#64;this gros :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;) bound to storeIssueController.preBill.billItems: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowEditCancel listener=#&#123;storeIssueController.onEdit&#125; update=&#64;this gros :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;) bound to storeIssueController.preBill.billItems: ajax_owner_not_emitted -->
    </form>
  `,
})
export class StoreIssue2Component implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { total: number; margin: number; netTotal: number } = { total: 0, margin: 0, netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    toDepartment: [''],
    invoiceNumber: [''],
    comments: [''],
    qty: [0],
  });


  protected storeIssueController: { qty: number | null; billItem: StoreIssueControllerBillItemView | null } = { qty: null, billItem: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly storeIssueControllerApi: StoreIssueControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/store/store_issue.xhtml@20014)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/store/store_issue.xhtml@20268)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-store-store-issue-xhtml~2');
    this.storeIssueControllerApi.getQty().subscribe({
      next: (value) => { this.storeIssueController.qty = value; /* TODO(read): scalar_control_not_proven: storeIssueController.qty */ },
      error: (error: unknown) => { console.error('storeIssueController.qty', error); },
    });
    this.storeIssueControllerApi.getBillItem().subscribe({
      next: (value) => { this.storeIssueController.billItem = value;  },
      error: (error: unknown) => { console.error('storeIssueController.billItem', error); },
    });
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
