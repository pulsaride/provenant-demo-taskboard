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
import { InstitutionControllerApi } from '../api/institution-controller.api';

@Component({
  selector: 'app-lab-institution',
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title"><label>Manage Institutions</label><!-- TODO(ui_text): command_text_not_carried --></span></div>
          <div class="ui-panel-content">
            <div id="Temp" style="position: relative;left:0%;">
              <table class="alignTop">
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
                                <div class="ui-panel-titlebar">
                                  <span class="ui-panel-title">
                                    <label>Search</label>
                                    <button type="button" (click)="prepareAdd()" [disabled]="submitting()">Add New </button>
                                  </span>
                                </div>
                                <div class="ui-panel-content">
                                  <table>
                                    <!-- TODO(ui_text): layout_id_not_carried -->
                                    <tbody>
                                      <tr>
                                        <td>
                                          <!-- TODO(ui_text): label_not_extracted -->
                                          <input id="selectText" type="text" formControlName="selectText" />
                                          <!-- TODO(widget-attributes): attributes bound to selectText not reproduced: autocomplete -->
                                        </td>
                                      </tr>
                                      <tr>
                                        <td>
                                          <!-- TODO(widget): p:selectOneListbox bound to current not emitted: widget_not_proven -->
                                        </td>
                                      </tr>
                                    </tbody>
                                  </table>
                                  <!-- TODO(ui_text): layout_incomplete_row -->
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
                        <div class="ui-panel-titlebar">
                          <span class="ui-panel-title">
                            <label>Details</label>
                            <button type="button" class="buttons" (click)="saveSelected()" [disabled]="submitting()">Save </button>
                          </span>
                        </div>
                        <div class="ui-panel-content">
                          <table>
                            <!-- TODO(ui_text): layout_id_not_carried -->
                            <tbody>
                              <tr>
                                <td>
                                  <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                                  Name
                                  <!-- TODO(ui_text): label_not_extracted -->
                                  <input id="name" type="text" formControlName="name" class="longText" />
                                  <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
                                  Printi Name
                                  <!-- TODO(ui_text): label_not_extracted -->
                                  <input id="chequePrintingName" type="text" formControlName="chequePrintingName" class="longText" />
                                  <!-- TODO(widget-attributes): attributes bound to chequePrintingName not reproduced: autocomplete -->
                                  Code
                                  <!-- TODO(ui_text): label_not_extracted -->
                                  <input id="institutionCode" type="text" formControlName="institutionCode" />
                                  <!-- TODO(widget-attributes): attributes bound to institutionCode not reproduced: autocomplete -->
                                  Point of Issue No
                                  <!-- TODO(ui_text): label_not_extracted -->
                                  <input id="pointOfIssueNo" type="text" formControlName="pointOfIssueNo" />
                                  <!-- TODO(widget-attributes): attributes bound to pointOfIssueNo not reproduced: autocomplete -->
                                  Descreption
                                  <!-- TODO(ui_text): label_not_extracted -->
                                  <textarea id="descreption" formControlName="descreption" class="longText"></textarea>
                                  Type
                                  <!-- TODO(ui_text): label_not_extracted -->
                                  <select id="institutionType" formControlName="institutionType">
                                    <option [ngValue]="null">Select Institution Type</option>
                                    @for (item of institutionTypesOptions(); track $index) {
                                      <option [ngValue]="item.value">{{ item.label }}</option>
                                    }
                                  </select>
                                  Credit Limit
                                  <!-- TODO(ui_text): label_not_extracted -->
                                  <input id="allowedCredit" type="text" formControlName="allowedCredit" />
                                  <!-- TODO(widget-attributes): attributes bound to allowedCredit not reproduced: autocomplete -->
                                  Phone
                                  <!-- TODO(ui_text): label_not_extracted -->
                                  <input id="phone" type="text" formControlName="phone" />
                                  <!-- TODO(widget-attributes): attributes bound to phone not reproduced: autocomplete -->
                                  Fax
                                  <!-- TODO(ui_text): label_not_extracted -->
                                  <input id="fax" type="text" formControlName="fax" />
                                  <!-- TODO(widget-attributes): attributes bound to fax not reproduced: autocomplete -->
                                  Email
                                  <!-- TODO(ui_text): label_not_extracted -->
                                  <input id="email" type="text" formControlName="email" />
                                  <!-- TODO(widget-attributes): attributes bound to email not reproduced: autocomplete -->
                                  Owner Email
                                  <!-- TODO(ui_text): label_not_extracted -->
                                  <input id="ownerEmail" type="text" formControlName="ownerEmail" />
                                  <!-- TODO(widget-attributes): attributes bound to ownerEmail not reproduced: autocomplete -->
                                  Address
                                  <!-- TODO(ui_text): label_not_extracted -->
                                  <textarea id="address" formControlName="address" class="longText"></textarea>
                                  Web
                                  <!-- TODO(ui_text): label_not_extracted -->
                                  <input id="web" type="text" formControlName="web" />
                                  <!-- TODO(widget-attributes): attributes bound to web not reproduced: autocomplete -->
                                  Bank
                                  <!-- TODO(ui_text): component_library_not_modelled -->
                                  <!-- TODO(widget): au:completeBank_Branch bound to bankBranch not emitted: widget_not_proven -->
                                  Account No
                                  <!-- TODO(ui_text): label_not_extracted -->
                                  <input id="accountNo" type="text" formControlName="accountNo" />
                                  <!-- TODO(widget-attributes): attributes bound to accountNo not reproduced: autocomplete -->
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
        </div>
      }
      <!-- TODO(f:ajax event=keyup process=txtSearch update=lstSelect) bound to selectText: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=change process=lstSelect update=gpDetail) bound to institutionController.current: ajax_owner_not_emitted -->
    </form>
  `,
})
export class LabInstitutionComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly institutionTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    selectText: [''],
    name: [''],
    chequePrintingName: [''],
    institutionCode: [''],
    pointOfIssueNo: [''],
    descreption: [''],
    institutionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    allowedCredit: [0],
    phone: [''],
    fax: [''],
    email: [''],
    ownerEmail: [''],
    address: [''],
    web: [''],
    accountNo: [''],
  });


  protected institutionController: { selectText: string | null } = { selectText: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly institutionControllerApi: InstitutionControllerApi,
  ) {}
  // TODO(nav): outcome "/admin_mange_institutions_index" unresolved: target_view_not_captured (source: src/main/webapp/lab/institution.xhtml@978)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-lab-institution-xhtml');
    this.institutionControllerApi.getSelectText().subscribe({
      next: (value) => { this.institutionController.selectText = value; if (value != null) { this.form.patchValue({ selectText: value }); } },
      error: (error: unknown) => { console.error('institutionController.selectText', error); },
    });
    this.institutionControllerApi.getInstitutionTypes$2().subscribe({
      next: (value) => { this.institutionTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('institutionController.institutionTypes~2 items', error); },
    });
  }

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: institutionController.prepareAdd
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
    // TODO(call): entity_converter_not_proven:converter_not_unique: institutionController.delete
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
    // TODO(call): entity_converter_not_proven:converter_not_unique: institutionController.saveSelected
    // business logic not yet extracted for saveSelected — see eir::uir's module docs
    console.warn("saveSelected: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
