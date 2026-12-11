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
  selector: 'app-investigation-values-to-delete',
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Manage Investigation Report Items</span></div>
          <div class="ui-panel-content">
            <table class="ui-panelgrid alignTop">
              <tbody>
                <tr>
                  <td class="ui-panelgrid-cell">
                    <table class="ui-panelgrid">
                      <!-- TODO(ui_text): layout_id_not_carried -->
                      <tbody>
                        <tr>
                          <td class="ui-panelgrid-cell">
                            <table>
                              <tbody>
                                <tr>
                                  <td>
                                    <button type="button" (click)="previousInvestigation()" [disabled]="submitting()">Previous</button>
                                  </td>
                                  <td>
                                    <button type="button" (click)="nextInvestigation()" [disabled]="submitting()">Next</button>
                                  </td>
                                </tr>
                              </tbody>
                            </table>
                          </td>
                        </tr>
                        <tr>
                          <td class="ui-panelgrid-cell"><label>Search Investigation</label></td>
                        </tr>
                        <tr>
                          <td class="ui-panelgrid-cell">
                            <!-- TODO(widget): p:autoComplete bound to currentInvestigation not emitted: entity_converter_not_proven:converter_attribute (converter, maxResults) -->
                            <!-- TODO(ui_text): output_label_text_not_carried -->
                            <!-- TODO(ui_text): output_label_text_not_carried -->
                            <!-- TODO(ui_text): output_label_text_not_carried -->
                            <!-- TODO(ui_text): output_label_text_not_carried -->
                          </td>
                        </tr>
                        <tr>
                          <td class="ui-panelgrid-cell">
                            <button type="button" (click)="retireSelectedItems()" [disabled]="submitting()">Delete Selected </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </td>
                  <td class="ui-panelgrid-cell">
                    <table class="ui-panelgrid">
                      <tbody>
                        <tr>
                          <td class="ui-panelgrid-cell">
      <!-- TODO(widget): p:dataTable bound to investigationItemController.items not emitted: table_attributes_unsupported (column:selectionBox, column:sortBy, selection) -->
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
      <!-- TODO(p:ajax event=itemSelect process=acPt update=tbl filters) bound to investigationItemController.currentInvestigation: ajax_owner_not_emitted -->
    </form>
  `,
})
export class InvestigationValuesToDeleteComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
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
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-admin-pricing-investigation-values-to-delete-xhtml');
  }

  protected previousInvestigation(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: investigationItemController.previousInvestigation
    // business logic not yet extracted for previousInvestigation — see eir::uir's module docs
    console.warn("previousInvestigation: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected nextInvestigation(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: investigationItemController.nextInvestigation
    // business logic not yet extracted for nextInvestigation — see eir::uir's module docs
    console.warn("nextInvestigation: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected retireSelectedItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: investigationItemController.retireSelectedItems
    // business logic not yet extracted for retireSelectedItems — see eir::uir's module docs
    console.warn("retireSelectedItems: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
