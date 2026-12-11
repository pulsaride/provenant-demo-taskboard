import { ChangeDetectionStrategy, Component } from '@angular/core';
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
import { AdmissionControllerApi } from '../api/admission-controller.api';

@Component({
  selector: 'app-inward-manage-allergies',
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
        <div class="ui-growl ui-widget" id="msg">
          @for (message of facesMessages.list(); track $index) {
            <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
              <div class="ui-growl-item">
                <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
              </div>
            </div>
          }
        </div>
        <div class="ui-panel">
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <div class="d-flex justify-content-between align-items-center">
                <div><label class="m-2">Manage Patient Allergies</label></div>
                <div class="d-flex gap-2">
                  <button type="button" (click)="navigateToEditAdmissionDetails()" [disabled]="submitting()">Back to Edit BHT </button>
                  <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Back to Inpatient Dashboard <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --></button>
                  <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
                </div>
              </div>
            </span>
          </div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-6"><!-- TODO(ui_text): component_library_not_modelled --></div>
              <div class="col-6"><!-- TODO(ui_text): component_library_not_modelled --></div>
            </div>
            <div class="row mt-3">
              <div class="col-12">
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title">Add Patient Allergies</span></div>
                  <div class="ui-panel-content">
                    <div>
                      <div class="row">
                        <div class="col-10 d-flex">
                          <!-- TODO(ui_text): label_not_extracted -->
                          <select id="clinicalFindingValueType" formControlName="clinicalFindingValueType">
                            <!-- TODO(options): not emitted: literal_value_type_unproven -->
                            <!-- TODO(options): not emitted: literal_value_type_unproven -->
                            <!-- TODO(options): not emitted: literal_value_type_unproven -->
                            <!-- TODO(options): not emitted: literal_value_type_unproven -->
                          </select>
                          <!-- TODO(ui_text): panel_group_attribute:id -->
                          <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                          <!-- TODO(widget): p:autoComplete bound to itemValue not emitted: entity_converter_not_proven:source_shape (maxResults) -->
                          <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                          <!-- TODO(ui_text): label_not_extracted -->
                          <input id="allergyTextInput" type="text" formControlName="allergyTextInput" class="w-100" />
                          <!-- TODO(widget-attributes): attributes bound to allergyTextInput not reproduced: placeholder -->
                          <!-- TODO(ui_text): label_not_extracted -->
                          <input id="allergyRemarkInput" type="text" formControlName="allergyRemarkInput" class="mx-4 w-100" placeholder="Remark" />
                        </div>
                        <div class="col-2">
                          <button type="button" (click)="addPatientAllergy()" [disabled]="submitting()">Add </button>
                        </div>
                      </div>
                      <div class="row my-2">
                        <div class="col-12">
                          <!-- TODO(ui_text): panel_group_attribute:id -->
      <!-- TODO(widget): ui:repeat bound to bhtEditController.patientAllergies not emitted: endpoint_not_available -->
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      }
      <!-- TODO(p:ajax event=change process=&#64;this update=pnlAllergyEntry) bound to clinicalFindingValueType: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=w-100 event=action process=btnAddAllergy selAllergyType pnlAllergyEntry update=ptAl selAllergyType pnlAllergyEntry msg) bound to bhtEditController.addPatientAllergy: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action process=btnRemove update=:#&#123;p:resolveClientId(&#39;&#64;id(ptAl)&#39;, view)&#125;) bound to bhtEditController.removePatientAllergy: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class InwardManageAllergiesComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    clinicalFindingValueType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    allergyTextInput: [''],
    allergyRemarkInput: [''],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly admissionControllerApi: AdmissionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-manage-allergies-xhtml');
  }

  protected navigateToEditAdmissionDetails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:current.dateOfAdmission:widget_type_unproven: bhtEditController.navigateToEditAdmissionDetails
    // business logic not yet extracted for navigateToEditAdmissionDetails — see eir::uir's module docs
    console.warn("navigateToEditAdmissionDetails: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_manage_allergies.xhtml)
    this.submitting.set(false);
  }

  protected navigateToAdmissionProfilePage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_manage_allergies.xhtml)
    this.admissionControllerApi.navigateToAdmissionProfilePage().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToAdmissionProfilePage', error);
        this.submitting.set(false);
      },
    });
  }

  protected addPatientAllergy(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: bhtEditController.addPatientAllergy
    // business logic not yet extracted for addPatientAllergy — see eir::uir's module docs
    console.warn("addPatientAllergy: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
