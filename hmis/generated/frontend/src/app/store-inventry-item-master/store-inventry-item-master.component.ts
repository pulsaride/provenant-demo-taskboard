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
  selector: 'app-store-inventry-item-master',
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
        <div class="ui-panel alignTop">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Manage Inventry Items</span></div>
          <div class="ui-panel-content">
            <table>
              <!-- TODO(ui_text): layout_id_not_carried -->
              <tbody>
                <tr>
                  <td>
                    <table class="alignTop">
                      <!-- TODO(ui_text): layout_id_not_carried -->
                      <tbody>
                        <tr>
                          <td>
                            <div class="ui-panel alignTop">
                              <div class="ui-panel-content">
                                <table>
                                  <!-- TODO(ui_text): layout_id_not_carried -->
                                  <tbody>
                                    <tr>
                                      <td><label>Search </label></td>
                                      <td>
                                        <!-- TODO(widget): p:autoComplete bound to current not emitted: entity_converter_not_proven:source_shape -->
                                        <!-- TODO(ui_text): output_label_text_not_carried -->
                                        <!-- TODO(ui_text): output_label_text_not_carried -->
                                        <!-- TODO(ui_text): output_label_text_not_carried -->
                                      </td>
                                    </tr>
                                    <tr>
                                      <td><!-- TODO(ui_text): command_text_not_carried --></td>
                                      <td></td>
                                    </tr>
                                  </tbody>
                                </table>
                                <!-- TODO(ui_text): layout_incomplete_row -->
                                <button type="button" class="buttons" (click)="prepareAdd()" [disabled]="submitting()">Add </button>
                                <button type="button" (click)="delete()" [disabled]="submitting()">Delete </button>
                              </div>
                            </div>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </td>
                  <td>
                    <div class="ui-panel">
                      <div class="ui-panel-content">
                        <table>
                          <!-- TODO(ui_text): layout_id_not_carried -->
                          <tbody>
                            <tr>
                              <td>
                                <table>
                                  <!-- TODO(ui_text): layout_id_not_carried -->
                                  <tbody>
                                    <tr>
                                      <td>
                                        <div class="ui-panel">
                                          <div class="ui-panel-content">
                                            <table class="ui-panelgrid">
                                              <tbody>
                                                <tr>
                                                  <td class="ui-panelgrid-cell"><label>Display Name</label></td>
                                                  <td class="ui-panelgrid-cell">
                                                    <!-- TODO(ui_text): label_not_extracted -->
                                                    <input id="name" type="text" formControlName="name" />
                                                    <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
                                                  </td>
                                                </tr>
                                                <tr>
                                                  <td class="ui-panelgrid-cell"><label>Item Code</label></td>
                                                  <td class="ui-panelgrid-cell">
                                                    <!-- TODO(ui_text): label_not_extracted -->
                                                    <input id="code" type="text" formControlName="code" />
                                                    <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete -->
                                                  </td>
                                                </tr>
                                                <tr>
                                                  <td class="ui-panelgrid-cell"><label>Bar Code</label></td>
                                                  <td class="ui-panelgrid-cell">
                                                    <!-- TODO(ui_text): label_not_extracted -->
                                                    <input id="barcode" type="text" formControlName="barcode" />
                                                    <!-- TODO(widget-attributes): attributes bound to barcode not reproduced: autocomplete -->
                                                  </td>
                                                </tr>
                                                <tr>
                                                  <td class="ui-panelgrid-cell"><label>Measurment Unit</label></td>
                                                  <td class="ui-panelgrid-cell">
                                                    <!-- TODO(ui_text): label_not_extracted -->
                                                    <select id="measurementUnit" formControlName="measurementUnit">
                                                      <option [ngValue]="null">Select Measurment Unit</option>
                                                      <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
                                                    </select>
                                                  </td>
                                                </tr>
                                                <tr>
                                                  <td class="ui-panelgrid-cell"><label>Manufacturer</label></td>
                                                  <td class="ui-panelgrid-cell">
                                                    <!-- TODO(ui_text): label_not_extracted -->
                                                    <input id="institution" type="text" formControlName="institution" />
                                                  </td>
                                                </tr>
                                                <tr>
                                                  <td class="ui-panelgrid-cell"><label>Item Category</label></td>
                                                  <td class="ui-panelgrid-cell">
                                                    <!-- TODO(widget): p:autoComplete bound to category not emitted: entity_converter_not_proven:source_shape -->
                                                  </td>
                                                </tr>
                                                <tr>
                                                  <td class="ui-panelgrid-cell"></td>
                                                  <td class="ui-panelgrid-cell">
                                                    <!-- TODO(ui_text): label_not_extracted -->
                                                    <input id="discountAllowed" type="checkbox" formControlName="discountAllowed" />
      <label for="discountAllowed">Discount Allowed</label>
                                                  </td>
                                                </tr>
                                                <tr>
                                                  <td class="ui-panelgrid-cell"><label>Creator</label></td>
                                                  <td class="ui-panelgrid-cell">
                                                    <span>{{ displayValues.nameWithTitle }}</span>
                                                  </td>
                                                </tr>
                                              </tbody>
                                            </table>
                                          </div>
                                        </div>
                                      </td>
                                    </tr>
                                  </tbody>
                                </table>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <!-- TODO(ui_text): layout_incomplete_row -->
                                <button type="button" class="buttons" (click)="saveSelected()" [disabled]="submitting()">Save </button>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      }
      <!-- TODO(f:ajax event=itemSelect process=lstSelect1 update=gpDetail) bound to storeInventryAmpController.current: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event= process=&#64;this update=btnAdd  btnDelete btnSave gpDetail ) bound to storeInventryAmpController.prepareAdd: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= process=gpDetail update=btnAdd  btnDelete btnSave  gpDetail) bound to storeInventryAmpController.saveSelected: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class StoreInventryItemMasterComponent {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { nameWithTitle: string } = { nameWithTitle: '' };
  protected readonly form = this.fb.nonNullable.group({
    name: [''],
    code: [''],
    barcode: [''],
    measurementUnit: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institution: [''],
    discountAllowed: [null as boolean | null],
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
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-store-store-inventry-item-master-xhtml');
  }

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: storeInventryAmpController.prepareAdd
    // business logic not yet extracted for prepareAdd — see eir::uir's module docs
    console.warn("prepareAdd: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected delete(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: storeInventryAmpController.delete
    // business logic not yet extracted for delete — see eir::uir's module docs
    console.warn("delete: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: storeInventryAmpController.saveSelected
    // business logic not yet extracted for saveSelected — see eir::uir's module docs
    console.warn("saveSelected: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
