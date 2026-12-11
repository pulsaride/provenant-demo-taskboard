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
import { PharmaceuticalItemCategoryControllerApi } from '../api/pharmaceutical-item-category-controller.api';
import { PharmacyAdjustmentControllerApi } from '../api/pharmacy-adjustment-controller.api';
import { PharmacyControllerApi } from '../api/pharmacy-controller.api';

@Component({
  selector: 'app-pharmacy-adjustment-department-by-item-zero',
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
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <button type="button" (click)="newBill()" [disabled]="submitting()">Go To Adjustment</button>
        <label>Category</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="category" formControlName="category">
          <option [ngValue]="null">Select Category</option>
          @for (item of itemsOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to category not reproduced: class -->
        <label>Item</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="item" type="text" autocomplete="off" [value]="label_item()" (input)="suggest_item($any($event.target).value)" (blur)="blur_item()" />
      <ul role="listbox" [hidden]="suggestions_item().length === 0">@for (suggestion of suggestions_item(); track suggestion['value']) {<li role="option" (mousedown)="pick_item(suggestion)">{{ suggestion['label'] }}</li>}</ul>
        <!-- TODO(widget-attributes): attributes bound to item not reproduced: autocomplete_columns_not_carried, class, inputStyleClass -->
        <label>New Quantity</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="qty" type="text" formControlName="qty" [attr.disabled]="((pharmacyAdjustmentController.manualAdjust === true)) ? '' : null" (keyup)="ajax_qty_keyup()" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to qty not reproduced: autocomplete -->
        <label>Comment</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="comment" formControlName="comment" class="w-100"></textarea>
        <label>Manual Adjustment</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="manualAdjust" type="checkbox" formControlName="manualAdjust" />
        <button type="button" (click)="newBill()" [disabled]="submitting()">Clear</button>
        <button type="button" (click)="adjustDepartmentStockAllZero()" [disabled]="submitting()">Zero Adjustments</button>
        <button type="button" (click)="adjustDepartmentStockAllZero()" [disabled]="submitting()">Send for Approval</button>
      <!-- TODO(widget): p:dataTable bound to pharmacyAdjustmentController.stocks not emitted: table_attributes_unsupported (ajax, column:headerText, editable) -->
        <button type="button" (click)="newBill()" [disabled]="submitting()">New Adjustment</button>
      <!-- TODO(widget): ui:repeat bound to pharmacyAdjustmentController.bills not emitted: endpoint_not_available -->
      }
      <!-- TODO(f:ajax event=change process=&#64;this update=acStock) bound to category: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=itemSelect listener=#&#123;pharmacyAdjustmentController.listnerItemSelect&#125; process=&#64;this update=det) bound to item: ajax_event_unsupported:itemSelect -->
      <!-- TODO(f:ajax event=change process=&#64;this update=det input) bound to manualAdjust: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=rowEdit listener=#&#123;pharmacyAdjustmentController.onEdit&#125; update=:#&#123;p:resolveFirstComponentWithId(&#39;input&#39;,view).clientId&#125;) bound to pharmacyAdjustmentController.stocks: ajax_owner_not_emitted -->
    </form>
  `,
})
export class PharmacyAdjustmentDepartmentByItemZeroComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    category: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    item: [''],
    qty: [0],
    comment: [''],
    manualAdjust: [false],
  });


  protected pharmaceuticalItemCategoryController: { items: Record<string, string>[] } = { items: [] };

  protected pharmacyAdjustmentController: { qty: number | null; comment: string | null; manualAdjust: boolean | null; total: number | null } = { qty: null, comment: null, manualAdjust: null, total: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly pharmaceuticalItemCategoryControllerApi: PharmaceuticalItemCategoryControllerApi,
    private readonly pharmacyAdjustmentControllerApi: PharmacyAdjustmentControllerApi,
    private readonly pharmacyControllerApi: PharmacyControllerApi,
  ) {}
  // TODO(nav): outcome "pharmacy_adjustment_department_by_item" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/pharmacy_adjustment_department_by_item_zero.xhtml@1428)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-adjustment-department-by-item-zero-xhtml');
    this.pharmaceuticalItemCategoryControllerApi.getItems().subscribe({
      next: (value) => { this.pharmaceuticalItemCategoryController.items = value;  },
      error: (error: unknown) => { console.error('pharmaceuticalItemCategoryController.items', error); },
    });
    this.pharmacyAdjustmentControllerApi.getQty().subscribe({
      next: (value) => { this.pharmacyAdjustmentController.qty = value; /* TODO(read): scalar_control_not_proven: pharmacyAdjustmentController.qty */ },
      error: (error: unknown) => { console.error('pharmacyAdjustmentController.qty', error); },
    });
    this.pharmacyAdjustmentControllerApi.getComment().subscribe({
      next: (value) => { this.pharmacyAdjustmentController.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } },
      error: (error: unknown) => { console.error('pharmacyAdjustmentController.comment', error); },
    });
    this.pharmacyAdjustmentControllerApi.getManualAdjust().subscribe({
      next: (value) => { this.pharmacyAdjustmentController.manualAdjust = value; /* TODO(read): scalar_control_not_proven: pharmacyAdjustmentController.manualAdjust */ },
      error: (error: unknown) => { console.error('pharmacyAdjustmentController.manualAdjust', error); },
    });
    this.pharmacyAdjustmentControllerApi.getTotal().subscribe({
      next: (value) => { this.pharmacyAdjustmentController.total = value;  },
      error: (error: unknown) => { console.error('pharmacyAdjustmentController.total', error); },
    });
    this.pharmaceuticalItemCategoryControllerApi.getItems().subscribe({
      next: (value) => { this.itemsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('pharmaceuticalItemCategoryController.items items', error); },
    });
  }

  protected newBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacyAdjustmentController.newBill
    // business logic not yet extracted for newBill — see eir::uir's module docs
    console.warn("newBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected adjustDepartmentStockAllZero(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacyAdjustmentController.adjustDepartmentStockAllZero
    // business logic not yet extracted for adjustDepartmentStockAllZero — see eir::uir's module docs
    console.warn("adjustDepartmentStockAllZero: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_qty_keyup(): void {
    if (this.form.controls['qty'].invalid) {
      this.form.controls['qty'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for pharmacyAdjustmentController.listnerChangeAdjustedStock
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
    this.pharmacyControllerApi.getCompleteAllStockItems({ query: text }).subscribe({
      next: (list) => this.suggestions_item.set(list ?? []),
      error: (error: unknown) => console.error('completeAllStockItems', error),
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
