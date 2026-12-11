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

@Component({
  selector: 'app-donation',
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
        <button type="button" (click)="settleDonationBillFinally()" [disabled]="submitting()">Settle</button>
        <button type="button" (click)="navigateToStartNewDonationBill()" [disabled]="submitting()">New Donation Bill</button>
        <label>Donator</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="fromInstitution" type="text" formControlName="fromInstitution" />
        <!-- TODO(widget-attributes): attributes bound to fromInstitution not reproduced: class, inputStyleClass -->
        <label class="w-100 m-1">Select Item</label>
        <!-- TODO(widget): p:autoComplete bound to item not emitted: widget_attributes_unsupported (maxResults, queryDelay) -->
        <label class="w-100 m-1">Quantity</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="quantity" type="text" formControlName="quantity" (blur)="ajax_quantity_blur()" class="w-100 m-1 text-end" />
        <!-- TODO(widget-attributes): attributes bound to quantity not reproduced: autocomplete, onfocus -->
        <label class="w-100 m-1">Cost Rate</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="lineCostRate" type="text" formControlName="lineCostRate" (blur)="ajax_lineCostRate_blur()" class="w-100 m-1 text-end" />
        <!-- TODO(widget-attributes): attributes bound to lineCostRate not reproduced: autocomplete, onfocus -->
        <label class="w-100 m-1">Purchase Rate</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="lineGrossRate" type="text" formControlName="lineGrossRate" (blur)="ajax_lineGrossRate_blur()" class="w-100 m-1 text-end" />
        <!-- TODO(widget-attributes): attributes bound to lineGrossRate not reproduced: autocomplete, onfocus -->
        <label class="w-100 m-1">Retail Rate</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="retailSaleRate" type="text" formControlName="retailSaleRate" (blur)="ajax_retailSaleRate_blur()" class="w-100 m-1 text-end" />
        <!-- TODO(widget-attributes): attributes bound to retailSaleRate not reproduced: autocomplete, onfocus -->
        <label class="w-100 m-1">DOE</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="doe" type="text" formControlName="doe" (change)="ajax_doe_dateSelect()" />
        <!-- TODO(widget-attributes): attributes bound to doe not reproduced: class, inputStyleClass, navigator, pattern -->
        <label class="w-100 m-1">&#160;</label>
        <button type="button" (click)="addItem()" [disabled]="submitting()">Add</button>
      <!-- TODO(widget): p:dataTable bound to pharmacyDonationController.billItems not emitted: endpoint_not_available -->
        <button type="button" (click)="navigateToStartNewDonationBill()" [disabled]="submitting()">New Bill</button>
      }
      <!-- TODO(p:ajax event=itemSelect process=acItem update=txtQty txtCostRate txtPrate txtRetailRate calDoe) bound to pharmacyDonationController.currentBillItem.item: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-success w-100 event=action update=itemList itemselectgrid msg focusItem) bound to pharmacyDonationController.addItem: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class DonationComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromInstitution: [''],
    quantity: [0],
    lineCostRate: [0],
    lineGrossRate: [0],
    retailSaleRate: [0],
    doe: [null as string | null],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-donation-xhtml');
  }

  protected settleDonationBillFinally(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: pharmacyDonationController.settleDonationBillFinally
    // business logic not yet extracted for settleDonationBillFinally — see eir::uir's module docs
    console.warn("settleDonationBillFinally: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToStartNewDonationBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: pharmacyDonationController.navigateToStartNewDonationBill
    // business logic not yet extracted for navigateToStartNewDonationBill — see eir::uir's module docs
    console.warn("navigateToStartNewDonationBill: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /donation; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/pharmacy/donation.xhtml)
    this.submitting.set(false);
  }

  protected addItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: pharmacyDonationController.addItem
    // business logic not yet extracted for addItem — see eir::uir's module docs
    console.warn("addItem: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_quantity_blur(): void {
    if (this.form.controls['quantity'].invalid) {
      this.form.controls['quantity'].markAsTouched();
      return;
    }
  }

  protected ajax_lineCostRate_blur(): void {
    if (this.form.controls['lineCostRate'].invalid) {
      this.form.controls['lineCostRate'].markAsTouched();
      return;
    }
  }

  protected ajax_lineGrossRate_blur(): void {
    if (this.form.controls['lineGrossRate'].invalid) {
      this.form.controls['lineGrossRate'].markAsTouched();
      return;
    }
  }

  protected ajax_retailSaleRate_blur(): void {
    if (this.form.controls['retailSaleRate'].invalid) {
      this.form.controls['retailSaleRate'].markAsTouched();
      return;
    }
  }

  protected ajax_doe_dateSelect(): void {
    if (this.form.controls['doe'].invalid) {
      this.form.controls['doe'].markAsTouched();
      return;
    }
  }
}
