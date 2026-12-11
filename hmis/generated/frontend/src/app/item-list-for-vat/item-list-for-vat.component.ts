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
import { DataAdministrationControllerApi } from '../api/data-administration-controller.api';

@Component({
  selector: 'app-item-list-for-vat',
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Set Vatable to Items</span></div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): layout_attributes_unsupported:child_rendered -->
            <label>Item Type :</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="item" formControlName="item" (change)="ajax_item_change()">
              <option value="1">All</option>
              <option value="2">Investigation</option>
              <option value="3">Service</option>
            </select>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="itemCategory" formControlName="itemCategory">
              <option [ngValue]="null">Please select a category</option>
              @for (item of itemsOptions(); track $index) {
                <option [ngValue]="item.value">{{ item.label }}</option>
              }
            </select>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(widget): p:autoComplete bound to itemCategory not emitted: entity_converter_not_proven:source_shape -->
            <table>
              <tbody>
                <tr>
                  <td>
                    <table>
                      <tbody>
                        <tr>
                          <td>Show Only Vatable Items</td>
                          <td>
                            <!-- TODO(ui_text): label_not_extracted -->
                            <input id="vatableItem" type="checkbox" formControlName="vatableItem" (change)="ajax_vatableItem_change()" />
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td>
                    <!-- TODO(ui_text): layout_attributes_unsupported:child_rendered -->
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="editableVatableItem" type="checkbox" formControlName="editableVatableItem" />
                  </td>
                </tr>
                <tr>
                  <td>
                    <table>
                      <!-- TODO(ui_text): layout_id_not_carried -->
                      <tbody>
                        <tr>
                          <td>Set Vatable Status</td>
                          <td>
                            <!-- TODO(ui_text): label_not_extracted -->
                            <input id="vatableStatus" type="checkbox" formControlName="vatableStatus" />
                          </td>
                          <td><span>({{ dataAdministrationController.vatableStatus }})</span></td>
                        </tr>
                      </tbody>
                    </table>
                  </td>
                </tr>
              </tbody>
            </table>
            <!-- TODO(ui_text): layout_attributes_unsupported:child_rendered -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): layout_attributes_unsupported:child_rendered -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="vatPrecentage" type="text" formControlName="vatPrecentage" />
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="addVatableToVatableItems()" [disabled]="submitting()">Add VAT For Selected Items</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="removeVatableFromVatableItems()" [disabled]="submitting()">Remove VAT For Selected Items</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="editVatableOfVatableItems()" [disabled]="submitting()">Edit VAT For Selected Items</button>
            <div class="ui-panel">
              <div class="ui-panel-content">
      <!-- TODO(widget): p:dataTable bound to dataAdministrationController.items not emitted: table_attributes_unsupported (column:headerText, column:rendered, selection, selectionMode) -->
              </div>
            </div>
          </div>
        </div>
      }
      <!-- TODO(p:ajax event=change process=chk1 update=pan2) bound to editableVatableItem: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=change process=chk2 update=txt) bound to vatableStatus: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class ItemListForVatComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<InvestigationCategory>); not extracted yet
  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    item: [''],
    itemCategory: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    vatableItem: [false],
    editableVatableItem: [false],
    vatableStatus: [false],
    vatPrecentage: [0],
  });


  protected dataAdministrationController: { item: string | null; vatableItem: boolean | null; editableVatableItem: boolean | null; vatableStatus: boolean | null; vatPrecentage: number | null } = { item: null, vatableItem: null, editableVatableItem: null, vatableStatus: null, vatPrecentage: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly dataAdministrationControllerApi: DataAdministrationControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-data-admin-item-list-for-vat-xhtml');
    this.dataAdministrationControllerApi.getItem().subscribe({
      next: (value) => { this.dataAdministrationController.item = value; if (value != null) { this.form.patchValue({ item: value }); } },
      error: (error: unknown) => { console.error('dataAdministrationController.item', error); },
    });
    this.dataAdministrationControllerApi.getVatableItem().subscribe({
      next: (value) => { this.dataAdministrationController.vatableItem = value; /* TODO(read): scalar_control_not_proven: dataAdministrationController.vatableItem */ },
      error: (error: unknown) => { console.error('dataAdministrationController.vatableItem', error); },
    });
    this.dataAdministrationControllerApi.getEditableVatableItem().subscribe({
      next: (value) => { this.dataAdministrationController.editableVatableItem = value; /* TODO(read): scalar_control_not_proven: dataAdministrationController.editableVatableItem */ },
      error: (error: unknown) => { console.error('dataAdministrationController.editableVatableItem', error); },
    });
    this.dataAdministrationControllerApi.getVatableStatus().subscribe({
      next: (value) => { this.dataAdministrationController.vatableStatus = value; /* TODO(read): scalar_control_not_proven: dataAdministrationController.vatableStatus */ },
      error: (error: unknown) => { console.error('dataAdministrationController.vatableStatus', error); },
    });
    this.dataAdministrationControllerApi.getVatPrecentage().subscribe({
      next: (value) => { this.dataAdministrationController.vatPrecentage = value; /* TODO(read): scalar_control_not_proven: dataAdministrationController.vatPrecentage */ },
      error: (error: unknown) => { console.error('dataAdministrationController.vatPrecentage', error); },
    });
  }

  protected addVatableToVatableItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: dataAdministrationController.addVatableToVatableItems
    // business logic not yet extracted for addVatableToVatableItems — see eir::uir's module docs
    console.warn("addVatableToVatableItems: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected removeVatableFromVatableItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: dataAdministrationController.removeVatableFromVatableItems
    // business logic not yet extracted for removeVatableFromVatableItems — see eir::uir's module docs
    console.warn("removeVatableFromVatableItems: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected editVatableOfVatableItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: dataAdministrationController.editVatableOfVatableItems
    // business logic not yet extracted for editVatableOfVatableItems — see eir::uir's module docs
    console.warn("editVatableOfVatableItems: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_item_change(): void {
    if (this.form.controls['item'].invalid) {
      this.form.controls['item'].markAsTouched();
      return;
    }
    const body: string = this.form.getRawValue().item;
    this.dataAdministrationControllerApi.itemChangeListener(body).subscribe({
      next: () => {
        this.reload_pan1();
      },
      error: (error: unknown) => {
        console.error('itemChangeListener', error);
      },
    });
  }

  protected ajax_vatableItem_change(): void {
    if (this.form.controls['vatableItem'].invalid) {
      this.form.controls['vatableItem'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for dataAdministrationController.createInvestigationsAndServiceTable
  }

  private reload_pan1(): void {
    this.dataAdministrationControllerApi.getEditableVatableItem().subscribe({
      next: (value) => { this.dataAdministrationController.editableVatableItem = value; /* TODO(read): scalar_control_not_proven: dataAdministrationController.editableVatableItem */ },
      error: (error: unknown) => { console.error('dataAdministrationController.editableVatableItem', error); },
    });
    this.dataAdministrationControllerApi.getItem().subscribe({
      next: (value) => { this.dataAdministrationController.item = value; if (value != null) { this.form.patchValue({ item: value }); } },
      error: (error: unknown) => { console.error('dataAdministrationController.item', error); },
    });
    this.dataAdministrationControllerApi.getVatableItem().subscribe({
      next: (value) => { this.dataAdministrationController.vatableItem = value; /* TODO(read): scalar_control_not_proven: dataAdministrationController.vatableItem */ },
      error: (error: unknown) => { console.error('dataAdministrationController.vatableItem', error); },
    });
    this.dataAdministrationControllerApi.getVatableStatus().subscribe({
      next: (value) => { this.dataAdministrationController.vatableStatus = value; /* TODO(read): scalar_control_not_proven: dataAdministrationController.vatableStatus */ },
      error: (error: unknown) => { console.error('dataAdministrationController.vatableStatus', error); },
    });
  }
}
