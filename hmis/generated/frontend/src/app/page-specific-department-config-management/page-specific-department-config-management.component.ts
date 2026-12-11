import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ConversationContext } from '../api/conversation';
import { ConfigOptionControllerApi } from '../api/config-option-controller.api';
import { ConfigOptionControllerOptionView } from '../api/models';

@Component({
  selector: 'app-page-specific-department-config-management',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" data-legacy-body>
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <!-- TODO(widget): output bound to pageAdminController.currentMetadata.pageName not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pageAdminController.currentMetadata.pagePath not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pageAdminController.currentMetadata.controllerClass not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to sessionController.department.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pageAdminController.currentMetadata.pageName not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to sessionController.department.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to pageAdminController.departmentConfigOptions not emitted: endpoint_not_available -->
      <dialog id="dlg_departmentOptionEditDialog">
        <header>Edit Department Configuration Option</header>
        <!-- TODO(ui_text): layout_attributes_unsupported:class -->
        <div class="d-flex">
          <div class="col-3"><!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown --><label class="w-100">Option Key</label></div>
          <div class="col-9">
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
          </div>
        </div>
        <hr>
        <div class="d-flex">
          <div class="col-3"><!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown --><label class="w-100">Department</label></div>
          <div class="col-9">
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(widget): output bound to sessionController.department.name not emitted: endpoint_not_available -->
          </div>
        </div>
        <hr>
        <div class="d-flex mt-3">
          <div class="col-3"><label>Key Value</label></div>
          <div class="col-9">
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="optionValue" type="text" formControlName="optionValue" class="w-100" />
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="optionValue" type="text" formControlName="optionValue" class="w-100" />
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): label_not_extracted -->
            <textarea id="optionValue" formControlName="optionValue" class="w-100" rows="5"></textarea>
            <!-- TODO(widget-attributes): attributes bound to optionValue not reproduced: autoResize -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="optionValue" type="text" formControlName="optionValue" class="w-100" />
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(widget): p:colorPicker bound to optionValue not emitted: widget_not_proven -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="optionValue" formControlName="optionValue">
              <!-- TODO(options): not emitted: item_attributes_unsupported -->
              <!-- TODO(options): not emitted: item_attributes_unsupported -->
            </select>
            <!-- TODO(widget-attributes): attributes bound to optionValue not reproduced: filter, filterMatchMode -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(widget): p:toggleSwitch bound to optionValue not emitted: widget_not_proven -->
          </div>
        </div>
        <hr>
        <div class="d-flex mt-4">
          <div class="col-3"></div>
          <div class="col-9">
            <!-- TODO(ui_text): command_attribute_not_carried:oncomplete -->
      <!-- TODO(widget): call bound to configOptionController.saveOption not emitted: endpoint_not_available -->
          </div>
        </div>
        <button type="button" (click)="hide_departmentOptionEditDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:style -->
      <button type="button" routerLink="/page-configuration-view" [queryParams]="conversation.carried()">page-configuration-view</button>
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;departmentOptionEditDialog&#39;).show() update=:departmentEditForm) bound to configOptionController.prepareOptionForApplicationEdit: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;departmentOptionEditDialog&#39;).hide(); process=&#64;this &#64;form update=:departmentConfigForm:departmentOptionsTable :departmentConfigForm:messages) bound to configOptionController.saveOption: ajax_process_search_expression:&#64;this &#64;form -->
    </form>
  `,
})
export class PageSpecificDepartmentConfigManagementComponent implements OnInit {
  // TODO(duplicate_control): optionValue is bound by widgets of different kind or type (text(readonly=false):string:-:disabled=false / TextArea:string:-:disabled=false); the first defines the form control
  // TODO(duplicate_control): optionValue is bound by widgets of different kind or type (text(readonly=false):string:-:disabled=false / select(multiple=false):string:-:disabled=false); the first defines the form control
  protected readonly form = this.fb.nonNullable.group({
    optionValue: [''],
  });


  protected configOptionController: { option: ConfigOptionControllerOptionView | null } = { option: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly configOptionControllerApi: ConfigOptionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-admin-page-specific-department-config-management-xhtml');
    this.configOptionControllerApi.getOption().subscribe({
      next: (value) => { this.configOptionController.option = value; if (value) { this.form.patchValue(value as unknown as typeof this.form.value); } },
      error: (error: unknown) => { console.error('configOptionController.option', error); },
    });
  }

  protected show_departmentOptionEditDialog(): void {
    (document.getElementById('dlg_departmentOptionEditDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_departmentOptionEditDialog(): void {
    (document.getElementById('dlg_departmentOptionEditDialog') as HTMLDialogElement | null)?.close();
  }
}
