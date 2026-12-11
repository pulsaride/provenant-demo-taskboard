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
import { EnumControllerApi } from '../api/enum-controller.api';
import { ItemControllerApi } from '../api/item-controller.api';
import { FeeType, ItemControllerAllItemFeesView, ItemControllerCreateAllItemsFeeListRequest, ItemControllerUpdateItemsAndFeesRequest } from '../api/models';

@Component({
  selector: 'app-bulk-update-items-fees',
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
        <div class="ui-panel">
          <!-- TODO(ui_text): layout_id_not_carried -->
          <div class="ui-panel-titlebar"><span class="ui-panel-title"><label>List of Service</label></span></div>
          <div class="ui-panel-content">
            <table class="alignTop">
              <tbody>
                <tr>
                  <td>
                    <div class="ui-panel">
                      <div class="ui-panel-content">
      <!-- TODO(widget): p:dataTable bound to itemController.allItemFees not emitted: table_attributes_unsupported (column:headerText, column:sortBy, selection, selectionMode) -->
                      </div>
                    </div>
                  </td>
                  <td>
                    <table>
                      <tbody>
                        <tr>
                          <td>
                            <div class="ui-panel">
                              <div class="ui-panel-content">
                                <!-- TODO(ui_text): label_not_extracted -->
                                <select id="feeType" formControlName="feeType">
                                  <option [ngValue]="null">Select Fee Type</option>
                                  @for (item of feeTypesOptions(); track $index) {
                                    <option [ngValue]="item.value">{{ item.label }}</option>
                                  }
                                </select>
                                <!-- TODO(widget-attributes): attributes bound to feeType not reproduced: size -->
                              </div>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div class="ui-panel">
                              <div class="ui-panel-content">
                                <button type="button" class="noPrintButton" (click)="createAllItemsFeeList()" [disabled]="submitting()">List All Items </button>
                              </div>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div class="ui-panel">
                              <div class="ui-panel-content">
                                <table>
                                  <tbody>
                                    <tr>
                                      <td><label>Institution</label></td>
                                      <td></td>
                                    </tr>
                                    <tr>
                                      <td><label>Department</label></td>
                                      <td>
                                        <!-- TODO(ui_text): label_not_extracted -->
                                        <select id="department" formControlName="department">
                                          <option [ngValue]="null">Select Department</option>
                                          @for (item of departmentsOptions(); track $index) {
                                            <option [ngValue]="item.value">{{ item.label }}</option>
                                          }
                                        </select>
                                      </td>
                                    </tr>
                                  </tbody>
                                </table>
                                <button type="button" (click)="updateItemsAndFees()" [disabled]="submitting()">Update Items</button>
                              </div>
                            </div>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      }
      <!-- TODO(f:ajax event= process=&#64;this update=cmbDept) bound to itemController.instituion: ajax_owner_not_emitted -->
    </form>
  `,
})
export class BulkUpdateItemsFeesComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly feeTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly departmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    feeType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected itemController: { feeType: FeeType | null; departments: Record<string, string>[]; allItemFees: ItemControllerAllItemFeesView[] } = { feeType: null, departments: [], allItemFees: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly itemControllerApi: ItemControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-data-admin-bulk-update-items-fees-xhtml');
    this.itemControllerApi.getFeeType().subscribe({
      next: (value) => { this.itemController.feeType = value;  },
      error: (error: unknown) => { console.error('itemController.feeType', error); },
    });
    this.itemControllerApi.getDepartments().subscribe({
      next: (value) => { this.itemController.departments = value;  },
      error: (error: unknown) => { console.error('itemController.departments', error); },
    });
    this.itemControllerApi.getAllItemFees().subscribe({
      next: (value) => { this.itemController.allItemFees = value;  },
      error: (error: unknown) => { console.error('itemController.allItemFees', error); },
    });
    this.enumControllerApi.getFeeTypes$1().subscribe({
      next: (value) => { this.feeTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.feeTypes~1 items', error); },
    });
    this.itemControllerApi.getDepartments().subscribe({
      next: (value) => { this.departmentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('itemController.departments items', error); },
    });
  }

  protected createAllItemsFeeList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { department: this.form.getRawValue().department, feeType: this.form.getRawValue().feeType } as unknown as ItemControllerCreateAllItemsFeeListRequest;
    this.itemControllerApi.createAllItemsFeeList(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('createAllItemsFeeList', error);
        this.submitting.set(false);
      },
    });
  }

  protected updateItemsAndFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { department: this.form.getRawValue().department, feeType: this.form.getRawValue().feeType } as unknown as ItemControllerUpdateItemsAndFeesRequest;
    this.itemControllerApi.updateItemsAndFees(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('updateItemsAndFees', error);
        this.submitting.set(false);
      },
    });
  }
}
