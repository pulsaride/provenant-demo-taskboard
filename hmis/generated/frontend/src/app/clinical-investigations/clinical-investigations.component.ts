import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { InvestigationControllerApi } from '../api/investigation-controller.api';
import { InvestigationControllerMakeSymanticTypeForAllIxRequest } from '../api/models';

@Component({
  selector: 'app-clinical-investigations',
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Manage Investigation</span></div>
          <div class="ui-panel-content">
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
                              <div class="ui-panel-titlebar"><span class="ui-panel-title">Search Investigation</span></div>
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
                    <!-- TODO(ui_text): layout_attributes_unsupported:header -->
                    <button type="button" (click)="saveSelected()" [disabled]="submitting()">Save</button>
                    <table>
                      <!-- TODO(ui_text): layout_id_not_carried -->
                      <tbody>
                        <tr>
                          <td>
                            <table>
                              <!-- TODO(ui_text): layout_id_not_carried -->
                              <tbody>
                                <tr>
                                  <td>Name</td>
                                  <td>
                                    <!-- TODO(ui_text): label_not_extracted -->
                                    <input id="name" type="text" formControlName="name" />
                                    <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
                                  </td>
                                </tr>
                                <tr>
                                  <td>Printing Name</td>
                                  <td>
                                    <!-- TODO(ui_text): label_not_extracted -->
                                    <input id="printName" type="text" formControlName="printName" class="pdInputText" />
                                    <!-- TODO(widget-attributes): attributes bound to printName not reproduced: autocomplete -->
                                  </td>
                                </tr>
                                <tr>
                                  <td>Full Name</td>
                                  <td>
                                    <!-- TODO(ui_text): label_not_extracted -->
                                    <input id="fullName" type="text" formControlName="fullName" class="pdInputText" />
                                    <!-- TODO(widget-attributes): attributes bound to fullName not reproduced: autocomplete -->
                                  </td>
                                </tr>
                                <tr>
                                  <td><label>Item Code</label></td>
                                  <td>
                                    <!-- TODO(ui_text): label_not_extracted -->
                                    <input id="code" type="text" formControlName="code" />
                                    <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete -->
                                  </td>
                                </tr>
                              </tbody>
                            </table>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </td>
                </tr>
              </tbody>
            </table>
            <button type="button" (click)="makeSymanticTypeForAllIx()" [disabled]="submitting()">Set Symantic Type for All</button>
          </div>
        </div>
      }
      <!-- TODO(f:ajax event=keyup process=txtSearch update=lstSelect) bound to selectText: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=change process=lstSelect update=gpDetail) bound to investigationController.current: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event= process= update=btnAdd  btnDelete btnSave   lstSelect gpDetail ) bound to investigationController.prepareAdd: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class ClinicalInvestigationsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    selectText: [''],
    name: ['', [Validators.required]],
    printName: [''],
    fullName: [''],
    code: [''],
  });


  protected investigationController: { selectText: string | null } = { selectText: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly investigationControllerApi: InvestigationControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-clinical-clinical-investigations-xhtml');
    this.investigationControllerApi.getSelectText().subscribe({
      next: (value) => { this.investigationController.selectText = value; if (value != null) { this.form.patchValue({ selectText: value }); } },
      error: (error: unknown) => { console.error('investigationController.selectText', error); },
    });
  }

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationControllerApi.prepareAdd().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('prepareAdd', error);
        this.submitting.set(false);
      },
    });
  }

  protected delete(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: investigationController.delete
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
    // TODO(call): form_in_place_not_proven:other_bean_written: investigationController.saveSelected
    // business logic not yet extracted for saveSelected — see eir::uir's module docs
    console.warn("saveSelected: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected makeSymanticTypeForAllIx(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentCode: this.form.getRawValue().code, currentFullName: this.form.getRawValue().fullName, currentName: this.form.getRawValue().name, currentPrintName: this.form.getRawValue().printName, selectText: this.form.getRawValue().selectText } as unknown as InvestigationControllerMakeSymanticTypeForAllIxRequest;
    this.investigationControllerApi.makeSymanticTypeForAllIx(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('makeSymanticTypeForAllIx', error);
        this.submitting.set(false);
      },
    });
  }
}
