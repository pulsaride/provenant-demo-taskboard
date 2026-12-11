import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { PharmacyUpdateBulkControllerApi } from '../api/pharmacy-update-bulk-controller.api';
import { PharmacyUpdateBulkControllerAmpsView } from '../api/models';

@Component({
  selector: 'app-membership-pharmacy-items-discountable-bulk',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520') && gates.gate('g1529')) {
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title"> Make All Pharmacy Items Discountable </span></div>
          <div class="ui-panel-content">
            <div class="ui-panel">
              <div class="ui-panel-titlebar"><span class="ui-panel-title">Items</span></div>
              <div class="ui-panel-content">
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title">Pharmacy Items Not Currently Discountable</span></div>
                  <div class="ui-panel-content">
                    <table>
                      <tbody>
                        <tr>
                          <td>
                            <button type="button" (click)="fillPharmacyDiscountDisAllowedItems()" [disabled]="submitting()">Process</button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <!-- TODO(ui_text): panel_group_attribute:id -->
      <!-- TODO(widget): p:dataTable bound to pharmacyUpdateBulkController.amps not emitted: table_attributes_unsupported (column:headerText, column:sortBy) -->
                  </div>
                </div>
              </div>
            </div>
            <div class="ui-panel">
              <div class="ui-panel-titlebar"><span class="ui-panel-title">Apply - Make All Discountable</span></div>
              <div class="ui-panel-content">
                <table class="ui-panelgrid">
                  <tbody>
                    <tr>
                      <td class="ui-panelgrid-cell">
                        <button type="button" (click)="updatePharmacyItemDiscountAllowed()" [disabled]="submitting()">Update</button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class MembershipPharmacyItemsDiscountableBulkComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected pharmacyUpdateBulkController: { amps: PharmacyUpdateBulkControllerAmpsView[] } = { amps: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly pharmacyUpdateBulkControllerApi: PharmacyUpdateBulkControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-membership-membership-pharmacy-items-discountable-bulk-xhtml');
    this.pharmacyUpdateBulkControllerApi.getAmps().subscribe({
      next: (value) => { this.pharmacyUpdateBulkController.amps = value;  },
      error: (error: unknown) => { console.error('pharmacyUpdateBulkController.amps', error); },
    });
  }

  protected fillPharmacyDiscountDisAllowedItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyUpdateBulkControllerApi.fillPharmacyDiscountDisAllowedItems().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillPharmacyDiscountDisAllowedItems', error);
        this.submitting.set(false);
      },
    });
  }

  protected updatePharmacyItemDiscountAllowed(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyUpdateBulkControllerApi.updatePharmacyItemDiscountAllowed().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('updatePharmacyItemDiscountAllowed', error);
        this.submitting.set(false);
      },
    });
  }
}
