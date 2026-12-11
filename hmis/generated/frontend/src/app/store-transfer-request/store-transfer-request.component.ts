import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { ItemControllerApi } from '../api/item-controller.api';
import { StoreTransferRequestControllerApi } from '../api/store-transfer-request-controller.api';

@Component({
  selector: 'app-store-transfer-request',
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
        <span>{{ displayValues.name }}</span>
        <label>Select a Department to Request : </label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="toDepartment" type="text" autocomplete="off" [value]="label_toDepartment()" (input)="suggest_toDepartment($any($event.target).value)" (blur)="blur_toDepartment()" />
      <ul role="listbox" [hidden]="suggestions_toDepartment().length === 0">@for (suggestion of suggestions_toDepartment(); track suggestion['value']) {<li role="option" (mousedown)="pick_toDepartment(suggestion)">{{ suggestion['label'] }}</li>}</ul>
        <!-- TODO(widget-attributes): attributes bound to toDepartment not reproduced: class, inputStyleClass -->
        <button type="button" (click)="request()" [disabled]="submitting()">Request</button>
        <button type="button" (click)="recreate()" [disabled]="submitting()">New Bill</button>
        <button type="button" (click)="changeDepartment()" [disabled]="submitting()">Change Department</button>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="item" type="text" autocomplete="off" [value]="label_item()" (input)="suggest_item($any($event.target).value)" (blur)="blur_item()" />
      <ul role="listbox" [hidden]="suggestions_item().length === 0">@for (suggestion of suggestions_item(); track suggestion['value']) {<li role="option" (mousedown)="pick_item(suggestion)">{{ suggestion['label'] }}</li>}</ul>
        <!-- TODO(widget-attributes): attributes bound to item not reproduced: autocomplete_columns_not_carried, class, inputStyleClass -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="tmpQty" type="text" formControlName="tmpQty" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to tmpQty not reproduced: autocomplete, onfocus -->
        <button type="button" (click)="addItem()" [disabled]="submitting()">Add Item</button>
      <!-- TODO(widget): p:dataTable bound to storeTransferRequestController.billItems not emitted: table_attributes_unsupported (editable) -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <button type="button" (click)="recreate()" [disabled]="submitting()">New Bill</button>
      }
      <!-- TODO(f:ajax event=blur listener=#&#123;storeTransferRequestController.onEdit()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tab&#39;,view).clientId&#125;) bound to item: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;tab&#39; -->
      <!-- TODO(p:ajax event=change update=focusItem) bound to tmpQty: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=blur listener=#&#123;storeTransferRequestController.onEdit(bi)&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tab&#39;,view).clientId&#125; ) bound to tmpQty: ajax_listener_unresolved -->
      <!-- TODO(f:ajax event=focus listener=#&#123;storeTransferRequestController.onEdit(bi)&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tab&#39;,view).clientId&#125; ) bound to tmpQty: ajax_event_unsupported:focus -->
    </form>
  `,
})
export class StoreTransferRequestComponent {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string } = { name: '' };
  protected readonly form = this.fb.nonNullable.group({
    toDepartment: [''],
    item: [''],
    tmpQty: [0],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly itemControllerApi: ItemControllerApi,
    private readonly storeTransferRequestControllerApi: StoreTransferRequestControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-store-store-transfer-request-xhtml');
  }

  protected request(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: storeTransferRequestController.request
    // business logic not yet extracted for request — see eir::uir's module docs
    console.warn("request: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected recreate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.storeTransferRequestControllerApi.recreate().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('recreate', error);
        this.submitting.set(false);
      },
    });
  }

  protected changeDepartment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: storeTransferRequestController.changeDepartment
    // business logic not yet extracted for changeDepartment — see eir::uir's module docs
    console.warn("changeDepartment: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: storeTransferRequestController.addItem
    // business logic not yet extracted for addItem — see eir::uir's module docs
    console.warn("addItem: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_toDepartment_valueChange(): void {
    if (this.form.controls['toDepartment'].invalid) {
      this.form.controls['toDepartment'].markAsTouched();
      return;
    }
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

  protected readonly suggestions_item = signal<readonly Record<string, string>[]>([]);
  protected readonly label_item = signal<string>('');

  protected suggest_item(text: string): void {
    this.label_item.set(text);
    this.form.get('item')?.setValue('');
    if (text.length < 1) {
      this.suggestions_item.set([]);
      return;
    }
    this.itemControllerApi.getCompleteStoreItem({ query: text }).subscribe({
      next: (list) => this.suggestions_item.set(list ?? []),
      error: (error: unknown) => console.error('completeStoreItem', error),
    });
  }

  protected pick_item(suggestion: Record<string, string>): void {
    this.label_item.set(suggestion['label']);
    this.form.get('item')?.setValue(suggestion['value']);
    this.suggestions_item.set([]);
  }

  protected blur_item(): void {
    this.suggestions_item.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('item')?.value === '') {
      this.label_item.set('');
    }
  }
}
