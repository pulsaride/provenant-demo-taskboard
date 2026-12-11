import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ClinicalFindingItemControllerApi } from '../api/clinical-finding-item-controller.api';

@Component({
  selector: 'app-clinical-finding-item',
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
        <div class="ui-growl ui-widget">
          @for (message of facesMessages.list(); track $index) {
            <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
              <div class="ui-growl-item">
                <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
              </div>
            </div>
          }
        </div>
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Manage Clinical Fingings</span></div>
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
                                <table>
                                  <!-- TODO(ui_text): layout_id_not_carried -->
                                  <tbody>
                                    <tr>
                                      <td>
                                        <!-- TODO(ui_text): label_not_extracted -->
                                        <select id="current" formControlName="current">
                                          <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
                                        </select>
                                        <!-- TODO(widget-attributes): attributes bound to current not reproduced: size -->
                                      </td>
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
                                <!-- TODO(ui_text): layout_incomplete_row -->
                                Name
                                <!-- TODO(ui_text): label_not_extracted -->
                                <input id="name" type="text" formControlName="name" />
                                <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
                                <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
                                <label>OrderNo:</label>
                                <!-- TODO(ui_text): label_not_extracted -->
                                <input id="orderNo" type="text" formControlName="orderNo" />
                                <!-- TODO(widget-attributes): attributes bound to orderNo not reproduced: autocomplete, title -->
                                <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
                                <label>Descreption:</label>
                                <!-- TODO(ui_text): label_not_extracted -->
                                <textarea id="descreption" formControlName="descreption" cols="30" rows="4" title="Descreption"></textarea>
                                <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
                                <label>ParentItem:</label>
                                <!-- TODO(ui_text): label_not_extracted -->
                                <select id="parentItem" formControlName="parentItem">
                                  <option [ngValue]="null">Select Parent Item</option>
                                  @for (item of itemsOptions(); track $index) {
                                    <option [ngValue]="item.value">{{ item.label }}</option>
                                  }
                                </select>
                                <!-- TODO(widget-attributes): attributes bound to parentItem not reproduced: title -->
                                <!-- TODO(ui_text): label_not_extracted -->
                                <input id="discountAllowed" type="text" formControlName="discountAllowed" />
                                <!-- TODO(widget-attributes): attributes bound to discountAllowed not reproduced: autocomplete, title -->
                                <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
                                <label>Speciality:</label>
                                <!-- TODO(ui_text): label_not_extracted -->
                                <select id="speciality" formControlName="speciality">
                                  <!-- TODO(options): not emitted: item_attributes_unsupported -->
                                </select>
                                <!-- TODO(widget-attributes): attributes bound to speciality not reproduced: title -->
                                <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
                                <label>Staff:</label>
                                <!-- TODO(ui_text): label_not_extracted -->
                                <select id="staff" formControlName="staff">
                                  <!-- TODO(options): not emitted: item_attributes_unsupported -->
                                </select>
                                <!-- TODO(widget-attributes): attributes bound to staff not reproduced: title -->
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
      <!-- TODO(f:ajax event= process=lstSelect update=gpDetail) bound to current: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= process= update=btnAdd  btnDelete btnSave   lstSelect gpDetail detailFocus) bound to clinicalFindingItemController.prepareAdd: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= process=gpDetail update=btnAdd  btnDelete btnSave   lstSelect gpDetail selectFocus) bound to clinicalFindingItemController.saveSelected: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class ClinicalFindingItemComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    current: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    name: [''],
    orderNo: [0],
    descreption: [''],
    parentItem: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    discountAllowed: [false],
    speciality: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    staff: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected clinicalFindingItemController: { items: Record<string, string>[] } = { items: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly clinicalFindingItemControllerApi: ClinicalFindingItemControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-clinical-clinical-finding-item-xhtml');
    this.clinicalFindingItemControllerApi.getItems().subscribe({
      next: (value) => { this.clinicalFindingItemController.items = value;  },
      error: (error: unknown) => { console.error('clinicalFindingItemController.items', error); },
    });
    this.clinicalFindingItemControllerApi.getItems().subscribe({
      next: (value) => { this.itemsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('clinicalFindingItemController.items items', error); },
    });
  }

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: clinicalFindingItemController.prepareAdd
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
    // TODO(call): dto_not_derivable: entity_relation: clinicalFindingItemController.delete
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
    // TODO(call): dto_not_derivable: entity_relation: clinicalFindingItemController.saveSelected
    // business logic not yet extracted for saveSelected — see eir::uir's module docs
    console.warn("saveSelected: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
