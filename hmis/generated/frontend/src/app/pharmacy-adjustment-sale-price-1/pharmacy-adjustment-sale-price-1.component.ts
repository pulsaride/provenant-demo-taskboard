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
import { PharmacyAdjustmentControllerApi } from '../api/pharmacy-adjustment-controller.api';

@Component({
  selector: 'app-pharmacy-adjustment-sale-price-1',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="adjustRetailRate()" data-legacy-body>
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
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Department Sale Price Adjustment</span></div>
          <div class="ui-panel-content">
            <table class="ui-panelgrid">
              <tbody>
                <tr>
                  <td class="ui-panelgrid-cell"><label>Item</label></td>
                  <td class="ui-panelgrid-cell">
                    <!-- TODO(widget): p:autoComplete bound to stock not emitted: entity_converter_not_proven:source_shape (queryDelay) -->
                    <!-- TODO(ui_text): output_label_text_not_carried -->
                    <!-- TODO(ui_text): output_label_text_not_carried -->
                    <!-- TODO(ui_text): output_label_text_not_carried -->
                    <!-- TODO(ui_text): output_label_text_not_carried -->
                  </td>
                </tr>
                <tr>
                  <td class="ui-panelgrid-cell"><label>New Sale Rate</label></td>
                  <td class="ui-panelgrid-cell">
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="qty" type="text" formControlName="qty" />
                    <!-- TODO(widget-attributes): attributes bound to qty not reproduced: autocomplete -->
                  </td>
                </tr>
                <tr>
                  <td class="ui-panelgrid-cell"><label>Comment</label></td>
                  <td class="ui-panelgrid-cell">
                    <!-- TODO(ui_text): label_not_extracted -->
                    <textarea id="comment" formControlName="comment"></textarea>
                  </td>
                </tr>
                <tr>
                  <td class="ui-panelgrid-cell"></td>
                  <td class="ui-panelgrid-cell">
                    <button type="submit" [disabled]="submitting()">Make Adjustment</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      }
    </form>
  `,
})
export class PharmacyAdjustmentSalePrice1Component implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    qty: [0],
    comment: [''],
  });


  protected pharmacyAdjustmentController: { qty: number | null; comment: string | null } = { qty: null, comment: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly pharmacyAdjustmentControllerApi: PharmacyAdjustmentControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-adjustment-sale-price-1-xhtml');
    this.pharmacyAdjustmentControllerApi.getQty().subscribe({
      next: (value) => { this.pharmacyAdjustmentController.qty = value; /* TODO(read): scalar_control_not_proven: pharmacyAdjustmentController.qty */ },
      error: (error: unknown) => { console.error('pharmacyAdjustmentController.qty', error); },
    });
    this.pharmacyAdjustmentControllerApi.getComment().subscribe({
      next: (value) => { this.pharmacyAdjustmentController.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } },
      error: (error: unknown) => { console.error('pharmacyAdjustmentController.comment', error); },
    });
  }

  protected adjustRetailRate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: pharmacyAdjustmentController.adjustRetailRate
    // business logic not yet extracted for adjustRetailRate — see eir::uir's module docs
    console.warn("adjustRetailRate: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
