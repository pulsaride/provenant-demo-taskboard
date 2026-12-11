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
import { StoreAdjustmentControllerApi } from '../api/store-adjustment-controller.api';
import { StoreAdjustmentControllerSelectedItemStockView } from '../api/models';

@Component({
  selector: 'app-store-adjustment-purchase-rate',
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
        <label>Item</label>
        <!-- TODO(widget): p:autoComplete bound to selectedItem not emitted: entity_converter_not_proven:force_selection_absent (maxResults) -->
        <label>Batches</label>
      <!-- TODO(widget): p:dataTable bound to storeAdjustmentController.selectedItemStock not emitted: table_attributes_unsupported (ajax, column:sortBy, selection, selectionMode) -->
        <label>Stock ID</label>
        <label>:</label>
        <span>{{ displayValues.id }}</span>
        <label>Item ID</label>
        <label>:</label>
        <span>{{ displayValues.id }}</span>
        <label>Name</label>
        <label>:</label>
        <span>{{ displayValues.name }}</span>
        <label>Code</label>
        <label>:</label>
        <span>{{ displayValues.code }}</span>
        <label>Purchase Rate</label>
        <label>:</label>
        <span>{{ displayValues.purcahseRate }}</span>
        <label>Retail Sale Rate</label>
        <label>:</label>
        <span>{{ displayValues.retailsaleRate }}</span>
        <label>Stocks</label>
        <label>:</label>
        <span>{{ displayValues.stock }}</span>
        <label>Expiry</label>
        <label>:</label>
        <span>{{ displayValues.dateOfExpire }}</span>
        <label>New Purchase Rate</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="pr" type="text" formControlName="pr" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to pr not reproduced: autocomplete -->
        <label>Comment</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="comment" formControlName="comment" class="w-100"></textarea>
        <button type="button" (click)="adjustPurchaseRate()" [disabled]="submitting()">Make Adjustment</button>
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <button type="button" (click)="makeNull()" [disabled]="submitting()">New Adjustment</button>
      }
      <!-- TODO(p:ajax event= listener=#&#123;storeAdjustmentController.fillselectedItemStocks&#125; process=acAmp update=tblStocks) bound to itemController.completeStoreItemOnly: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowSelect update=:#&#123;p:resolveFirstComponentWithId(&#39;det&#39;,view).clientId&#125;) bound to storeAdjustmentController.selectedItemStock: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowUnselect update=:#&#123;p:resolveFirstComponentWithId(&#39;det&#39;,view).clientId&#125;) bound to storeAdjustmentController.selectedItemStock: ajax_owner_not_emitted -->
    </form>
  `,
})
export class StoreAdjustmentPurchaseRateComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { id: number; name: string; code: string; purcahseRate: number; retailsaleRate: number; stock: number; dateOfExpire: string } = { id: 0, name: '', code: '', purcahseRate: 0, retailsaleRate: 0, stock: 0, dateOfExpire: '' };
  protected readonly form = this.fb.nonNullable.group({
    pr: [0],
    comment: [''],
  });


  protected storeAdjustmentController: { pr: number | null; comment: string | null; selectedItemStock: StoreAdjustmentControllerSelectedItemStockView[] } = { pr: null, comment: null, selectedItemStock: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly storeAdjustmentControllerApi: StoreAdjustmentControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-store-store-adjustment-purchase-rate-xhtml');
    this.storeAdjustmentControllerApi.getPr().subscribe({
      next: (value) => { this.storeAdjustmentController.pr = value; /* TODO(read): scalar_control_not_proven: storeAdjustmentController.pr */ },
      error: (error: unknown) => { console.error('storeAdjustmentController.pr', error); },
    });
    this.storeAdjustmentControllerApi.getComment().subscribe({
      next: (value) => { this.storeAdjustmentController.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } },
      error: (error: unknown) => { console.error('storeAdjustmentController.comment', error); },
    });
    this.storeAdjustmentControllerApi.getSelectedItemStock().subscribe({
      next: (value) => { this.storeAdjustmentController.selectedItemStock = value;  },
      error: (error: unknown) => { console.error('storeAdjustmentController.selectedItemStock', error); },
    });
  }

  protected adjustPurchaseRate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: storeAdjustmentController.adjustPurchaseRate
    // business logic not yet extracted for adjustPurchaseRate — see eir::uir's module docs
    console.warn("adjustPurchaseRate: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.storeAdjustmentControllerApi.makeNull().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('makeNull', error);
        this.submitting.set(false);
      },
    });
  }
}
