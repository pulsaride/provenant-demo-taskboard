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
import { InvestigationControllerApi } from '../api/investigation-controller.api';
import { InvestigationItemControllerApi } from '../api/investigation-item-controller.api';

@Component({
  selector: 'app-investigation-format',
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <button type="button" (click)="navigateToManageInvestigation()" [disabled]="submitting()">Back </button>
      <!-- TODO(widget): p:autoComplete bound to currentInvestigation not emitted: entity_converter_not_proven:converter_attribute (converter, maxResults) -->
      <button type="button" (click)="addNewLabel()" [disabled]="submitting()">Label</button>
      <button type="button" (click)="addNewValue()" [disabled]="submitting()">Value</button>
      <button type="button" (click)="addNewCalculation()" [disabled]="submitting()">Calculation</button>
      <button type="button" (click)="addNewReportImage()" [disabled]="submitting()">Analyzer Image</button>
      <!-- TODO(widget): p:selectOneButton bound to designerPage not emitted: widget_not_proven -->
      <button type="button" (click)="addPage()" [disabled]="submitting()">Add Page</button>
      <button type="button" (click)="removeLastPage()" [disabled]="submitting()">Remove Page</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="commonReport" type="checkbox" formControlName="commonReport" />
      <label for="commonReport">Show the common report (patient details) on this page</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pageNumber" type="checkbox" formControlName="pageNumber" />
      <label for="pageNumber">Print the page number on this page</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pageNumberText" type="text" formControlName="pageNumberText" />
      <!-- TODO(widget-attributes): attributes bound to pageNumberText not reproduced: autocomplete -->
      <button type="button" (click)="editPageNumberPlacement()" [disabled]="submitting()">Position</button>
      <button type="button" (click)="saveSelected()" [disabled]="submitting()">Save Position</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="background" formControlName="background">
        <option value="own">This page&#39;s own (falls back to page 1&#39;s)</option>
        <option value="page1">Same as page 1</option>
        <option value="none">None</option>
      </select>
      <button type="button" (click)="saveDesignerPageSettings()" [disabled]="submitting()">Save Page Settings</button>
      <button type="button" (click)="saveSelected()" [disabled]="submitting()">Save</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="current" formControlName="current">
        <option [ngValue]="null">Select</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to current not reproduced: class, filter -->
      <button type="button" (click)="removeItem()" [disabled]="submitting()">Remove </button>
      <!-- TODO(widget): output bound to investigationItemController.current.id not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="ixItemType" formControlName="ixItemType">
        <option [ngValue]="null">Please select</option>
        @for (item of investigationItemTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to ixItemType not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="ixItemValueType" formControlName="ixItemValueType">
        <option [ngValue]="null">Please select</option>
        @for (item of investigationItemValueTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to ixItemValueType not reproduced: class, filter, filterMatchMode -->
      <dialog id="dlg_dlgContents">
        <!-- TODO(ui_text): command_attribute_not_carried:oncomplete -->
        <!-- TODO(ui_text): command_text_not_carried -->
        <!-- TODO(widget): p:textEditor bound to htmltext not emitted: widget_not_proven -->
        <button type="button" (click)="hide_dlgContents()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(widget): p:inputTextarea bound to htmltext not emitted: widget_attributes_unsupported (scrollHeight) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="riLeft" type="text" formControlName="riLeft" />
      <!-- TODO(widget-attributes): attributes bound to riLeft not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="riTop" type="text" formControlName="riTop" />
      <!-- TODO(widget-attributes): attributes bound to riTop not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="riWidth" type="text" formControlName="riWidth" />
      <!-- TODO(widget-attributes): attributes bound to riWidth not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="riHeight" type="text" formControlName="riHeight" />
      <!-- TODO(widget-attributes): attributes bound to riHeight not reproduced: autocomplete, maxlength -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="htPix" type="text" formControlName="htPix" />
      <!-- TODO(widget-attributes): attributes bound to htPix not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="wtPix" type="text" formControlName="wtPix" />
      <!-- TODO(widget-attributes): attributes bound to wtPix not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="pageNo" formControlName="pageNo">
        @for (item of designerPageItemsOptions(); track $index) {
          <option [ngValue]="item">{{ item }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="cssTextAlign" formControlName="cssTextAlign">
        <!-- TODO(options): not emitted: literal_value_type_unproven -->
        <!-- TODO(options): not emitted: literal_value_type_unproven -->
        <!-- TODO(options): not emitted: literal_value_type_unproven -->
        <!-- TODO(options): not emitted: literal_value_type_unproven -->
        <!-- TODO(options): not emitted: literal_value_type_unproven -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to cssTextAlign not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="cssVerticalAlign" formControlName="cssVerticalAlign">
        @for (item of cssVerticalAlignOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to cssVerticalAlign not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="cssFontFamily" type="text" formControlName="cssFontFamily" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to cssFontFamily not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="riFontSize" type="text" formControlName="riFontSize" />
      <!-- TODO(widget-attributes): attributes bound to riFontSize not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="cssFontStyle" formControlName="cssFontStyle">
        <!-- TODO(options): not emitted: literal_value_type_unproven -->
        <!-- TODO(options): not emitted: literal_value_type_unproven -->
        <!-- TODO(options): not emitted: literal_value_type_unproven -->
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="cssFontWeight" formControlName="cssFontWeight">
        <option value="normal">Normal</option>
        <option value="bold">bold</option>
        <option value="bolder">bolder</option>
        <option value="initial">initial</option>
        <option value="lighter">lighter</option>
        <option value="100">100</option>
        <option value="200">200</option>
        <option value="300">300</option>
        <option value="400">400</option>
        <option value="500">500</option>
        <option value="600">600</option>
        <option value="700">700</option>
        <option value="800">800</option>
        <option value="900">900</option>
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="cssTextDecoration" formControlName="cssTextDecoration">
        <!-- TODO(options): not emitted: literal_value_type_unproven -->
        <!-- TODO(options): not emitted: literal_value_type_unproven -->
        <!-- TODO(options): not emitted: literal_value_type_unproven -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to cssTextDecoration not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="customCss" formControlName="customCss" class="w-100" rows="5"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="cssBackColor" type="text" formControlName="cssBackColor" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to cssBackColor not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="cssColor" type="text" formControlName="cssColor" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to cssColor not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="cssBorderRadius" type="text" formControlName="cssBorderRadius" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to cssBorderRadius not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="cssMargin" type="text" formControlName="cssMargin" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to cssMargin not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="cssPadding" type="text" formControlName="cssPadding" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to cssPadding not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="cssBorder" type="text" formControlName="cssBorder" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to cssBorder not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="automated" type="checkbox" formControlName="automated" />
      <label for="automated">Automated</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="sampleComponent" formControlName="sampleComponent">
        @for (item of currentReportComponantsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to sampleComponent not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="machine" formControlName="machine">
        <option [ngValue]="null">Select</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget): p:autoComplete bound to test not emitted: entity_converter_not_proven:force_selection_absent -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="resultCode" type="text" formControlName="resultCode" class="w-100" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="valueCodeSystem" type="text" formControlName="valueCodeSystem" class="w-100" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="valueCode" type="text" formControlName="valueCode" class="w-100" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="valueUnitCodeSystem" type="text" formControlName="valueUnitCodeSystem" class="w-100" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="valueUnitCode" type="text" formControlName="valueUnitCode" class="w-100" />
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="sample" formControlName="sample">
        <option [ngValue]="null">Please select a sample</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to sample not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="tube" formControlName="tube">
        <option [ngValue]="null">Please select a Tube</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to tube not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="absoluteLowValue" type="text" formControlName="absoluteLowValue" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="absoluteHighValue" type="text" formControlName="absoluteHighValue" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="canNotApproveIfValueIsEmpty" type="checkbox" formControlName="canNotApproveIfValueIsEmpty" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="emptyValueWarning" type="text" formControlName="emptyValueWarning" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="canNotApproveIfValueIsBelowAbsoluteLowValue" type="checkbox" formControlName="canNotApproveIfValueIsBelowAbsoluteLowValue" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="belowAbsoluteWarning" type="text" formControlName="belowAbsoluteWarning" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="canNotApproveIfValueIsAboveAbsoluteHighValue" type="checkbox" formControlName="canNotApproveIfValueIsAboveAbsoluteHighValue" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="aboveAbsoluteWarning" type="text" formControlName="aboveAbsoluteWarning" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="formatString" type="text" formControlName="formatString" />
      <!-- TODO(widget-attributes): attributes bound to formatString not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="formatPrefix" type="text" formControlName="formatPrefix" />
      <!-- TODO(widget-attributes): attributes bound to formatPrefix not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="formatSuffix" type="text" formControlName="formatSuffix" />
      <!-- TODO(widget-attributes): attributes bound to formatSuffix not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="allowToExportChart" type="checkbox" formControlName="allowToExportChart" />
      <dialog id="dlg_statusDialog">
        <header>Status</header>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:draggable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="id" type="text" formControlName="id" />
      <!-- TODO(widget): p:fileDownload bound to downloadingFile not emitted: widget_not_proven -->
      <!-- TODO(widget): p:selectOneButton bound to editMode not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="previewBackground" type="checkbox" formControlName="previewBackground" />
      @if (form.get('previewBackground')?.value) {<label for="previewBackground">Background shown</label>} @else {<label for="previewBackground">Background hidden</label>}
      <!-- TODO(widget-attributes): attributes bound to previewBackground not reproduced: class -->
      <!-- TODO(widget): ui:repeat bound to investigationItemController.items not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to investigationItemController.items not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to investigationItemController.current.htmltext not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to investigationItemController.items not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to investigationItemController.current.htmltext not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to investigationItemController.items not emitted: endpoint_not_available -->
      <span>{{ displayValues.designerPageNumberText }}</span>
      <!-- TODO(widget): p:fileUpload bound to file not emitted: widget_not_proven -->
      <!-- TODO(p:ajax event=itemSelect process=acPt update=:#&#123;p:resolveFirstComponentWithId(&#39;pPreview&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;pDetails&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;pIx&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;pPagesHolder&#39;,view).clientId&#125; ) bound to investigationItemController.currentInvestigation: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=&#64;this update=pPageSettings :#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39;,view).clientId&#125;) bound to investigationItemController.designerPage: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=&#64;this update=pPageSettings :#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39;,view).clientId&#125;) bound to commonReport: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39; -->
      <!-- TODO(p:ajax event= process=&#64;this update=pPageSettings :#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39;,view).clientId&#125;) bound to pageNumber: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39; -->
      <!-- TODO(p:ajax event=change process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39;,view).clientId&#125;) bound to pageNumberText: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39; -->
      <!-- TODO(p:commandButton class=ms-2 event=action process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;pDetails&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;dtbItem&#39;,view).clientId&#125;) bound to investigationItemController.editPageNumberPlacement: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ms-2 event=action process=&#64;this :#&#123;p:resolveFirstComponentWithId(&#39;pDetails&#39;,view).clientId&#125; update=:#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39;,view).clientId&#125;) bound to investigationItemController.saveSelected: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event= process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39;,view).clientId&#125;) bound to background: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39; -->
      <!-- TODO(p:commandButton class=mt-2 event=action process=pPageSettings update=:#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39;,view).clientId&#125;) bound to investigationItemController.saveDesignerPageSettings: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=change process=dtbItem update=:#&#123;p:resolveFirstComponentWithId(&#39;pDetails&#39;,view).clientId&#125; ) bound to current: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;pDetails&#39; -->
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:40554: ajax_owner_not_emitted -->
      <!-- TODO(p:commandLink event=action onclick=PF(&#39;dlgContents&#39;).show();) bound to offset:43194: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;dlgContents&#39;).hide() process=lblIiText update=txtContents) bound to offset:43434: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur process=txtContents update=dlgContents) bound to investigationItemController.current.htmltext: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39;,view).clientId&#125;) bound to riLeft: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39; -->
      <!-- TODO(p:ajax event=change process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39;,view).clientId&#125;) bound to riTop: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39; -->
      <!-- TODO(p:ajax event=change process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39;,view).clientId&#125;) bound to riWidth: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39; -->
      <!-- TODO(p:ajax event=change process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39;,view).clientId&#125;) bound to riHeight: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39; -->
      <!-- TODO(p:ajax event=change process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39;,view).clientId&#125;) bound to htPix: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39; -->
      <!-- TODO(p:ajax event=change process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39;,view).clientId&#125;) bound to wtPix: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39; -->
      <!-- TODO(p:ajax event=change process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;dtbItem&#39;,view).clientId&#125;) bound to pageNo: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39; -->
      <!-- TODO(p:ajax event=change process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39;,view).clientId&#125;) bound to cssTextAlign: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39; -->
      <!-- TODO(p:ajax event=change process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39;,view).clientId&#125;) bound to cssVerticalAlign: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39; -->
      <!-- TODO(p:ajax event=change process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39;,view).clientId&#125;) bound to cssFontFamily: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39; -->
      <!-- TODO(p:ajax event=change process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39;,view).clientId&#125;) bound to riFontSize: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39; -->
      <!-- TODO(p:ajax event=change process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39;,view).clientId&#125;) bound to cssFontStyle: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39; -->
      <!-- TODO(p:ajax event=change process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39;,view).clientId&#125;) bound to cssFontWeight: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39; -->
      <!-- TODO(p:ajax event=change process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39;,view).clientId&#125;) bound to cssTextDecoration: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39; -->
      <!-- TODO(p:ajax event=change process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39;,view).clientId&#125;) bound to customCss: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39; -->
      <!-- TODO(p:ajax event=change process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39;,view).clientId&#125;) bound to cssBackColor: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39; -->
      <!-- TODO(p:ajax event=change process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39;,view).clientId&#125;) bound to cssColor: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39; -->
      <!-- TODO(p:ajax event=change process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39;,view).clientId&#125;) bound to cssBorderRadius: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39; -->
      <!-- TODO(p:ajax event=change process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39;,view).clientId&#125;) bound to cssMargin: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39; -->
      <!-- TODO(p:ajax event=change process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39;,view).clientId&#125;) bound to cssPadding: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39; -->
      <!-- TODO(p:ajax event=change process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39;,view).clientId&#125;) bound to cssBorder: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;divPrint&#39; -->
      <!-- TODO(p:ajax event= process=btnModes update=divPrint) bound to investigationItemController.editMode: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=&#64;this update=divPrint) bound to previewBackground: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=focus listener=#&#123;investigationItemController.makeThisCurrent(myIi)&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;dtbItem&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;pDetails&#39;,view).clientId&#125; ) bound to htmltext: ajax_event_unsupported:focus -->
    </form>
  `,
})
export class InvestigationFormatComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly investigationItemTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly investigationItemValueTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly designerPageItemsOptions = signal<ReadonlyArray<number>>([]);
  protected readonly cssVerticalAlignOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Item>); not extracted yet
  protected readonly currentReportComponantsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { designerPageNumberText: string } = { designerPageNumberText: '' };
  protected readonly form = this.fb.nonNullable.group({
    commonReport: [false],
    pageNumber: [false],
    pageNumberText: [''],
    background: [''],
    current: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    name: [''],
    ixItemType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    ixItemValueType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    riLeft: [0],
    riTop: [0],
    riWidth: [0],
    riHeight: [0],
    htPix: [0],
    wtPix: [0],
    pageNo: [0],
    cssTextAlign: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    cssVerticalAlign: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    cssFontFamily: [''],
    riFontSize: [0],
    cssFontStyle: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    cssFontWeight: [''],
    cssTextDecoration: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    customCss: [''],
    cssBackColor: [''],
    cssColor: [''],
    cssBorderRadius: [''],
    cssMargin: [''],
    cssPadding: [''],
    cssBorder: [''],
    automated: [false],
    sampleComponent: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    machine: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    resultCode: [''],
    valueCodeSystem: [''],
    valueCode: [''],
    valueUnitCodeSystem: [''],
    valueUnitCode: [''],
    sample: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    tube: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    absoluteLowValue: [0],
    absoluteHighValue: [0],
    canNotApproveIfValueIsEmpty: [false],
    emptyValueWarning: [''],
    canNotApproveIfValueIsBelowAbsoluteLowValue: [false],
    belowAbsoluteWarning: [''],
    canNotApproveIfValueIsAboveAbsoluteHighValue: [false],
    aboveAbsoluteWarning: [''],
    formatString: [''],
    formatPrefix: [''],
    formatSuffix: [''],
    allowToExportChart: [false],
    id: [0],
    previewBackground: [false],
  });


  protected enumController: { investigationItemTypes: Record<string, string>[]; investigationItemValueTypes: Record<string, string>[]; cssVerticalAlign: Record<string, string>[] } = { investigationItemTypes: [], investigationItemValueTypes: [], cssVerticalAlign: [] };

  protected investigationItemController: { designerPage: number | null; designerPageItems: number[]; previewBackground: boolean | null; designerPageNumberText: string | null } = { designerPage: null, designerPageItems: [], previewBackground: null, designerPageNumberText: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly investigationControllerApi: InvestigationControllerApi,
    private readonly investigationItemControllerApi: InvestigationItemControllerApi,
  ) {}
  // TODO(nav): outcome "#{investigationItemController.addNewFlag() }" unresolved: action_expression_unsupported (source: src/main/webapp/admin/lims/investigation_format.xhtml@6409)
  // TODO(nav): outcome "#{investigationItemController.addNewImage() }" unresolved: action_expression_unsupported (source: src/main/webapp/admin/lims/investigation_format.xhtml@6570)
  // TODO(nav): outcome "#{investigationItemController.addNewHtml() }" unresolved: action_expression_unsupported (source: src/main/webapp/admin/lims/investigation_format.xhtml@6733)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-admin-lims-investigation-format-xhtml');
    this.investigationItemControllerApi.getDesignerPage().subscribe({
      next: (value) => { this.investigationItemController.designerPage = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('investigationItemController.designerPage', error); },
    });
    this.investigationItemControllerApi.getDesignerPageItems().subscribe({
      next: (value) => { this.investigationItemController.designerPageItems = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('investigationItemController.designerPageItems', error); },
    });
    this.enumControllerApi.getInvestigationItemTypes().subscribe({
      next: (value) => { this.enumController.investigationItemTypes = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.investigationItemTypes', error); },
    });
    this.enumControllerApi.getInvestigationItemValueTypes().subscribe({
      next: (value) => { this.enumController.investigationItemValueTypes = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.investigationItemValueTypes', error); },
    });
    this.enumControllerApi.getCssVerticalAlign().subscribe({
      next: (value) => { this.enumController.cssVerticalAlign = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.cssVerticalAlign', error); },
    });
    this.investigationItemControllerApi.getPreviewBackground().subscribe({
      next: (value) => { this.investigationItemController.previewBackground = value; /* TODO(read): scalar_control_not_proven: investigationItemController.previewBackground */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('investigationItemController.previewBackground', error); },
    });
    this.investigationItemControllerApi.getDesignerPageNumberText().subscribe({
      next: (value) => { this.investigationItemController.designerPageNumberText = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('investigationItemController.designerPageNumberText', error); },
    });
    this.enumControllerApi.getInvestigationItemTypes().subscribe({
      next: (value) => { this.investigationItemTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.investigationItemTypes items', error); },
    });
    this.enumControllerApi.getInvestigationItemValueTypes().subscribe({
      next: (value) => { this.investigationItemValueTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.investigationItemValueTypes items', error); },
    });
    this.investigationItemControllerApi.getDesignerPageItems().subscribe({
      next: (value) => { this.designerPageItemsOptions.set(value as unknown as ReadonlyArray<number>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('investigationItemController.designerPageItems items', error); },
    });
    this.enumControllerApi.getCssVerticalAlign().subscribe({
      next: (value) => { this.cssVerticalAlignOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.cssVerticalAlign items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('pageNo', this.designerPageItemsOptions(), (item) => item);
    this.defaultFirstOption('cssVerticalAlign', this.cssVerticalAlignOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected navigateToManageInvestigation(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/lims/investigation_format.xhtml)
    this.investigationControllerApi.navigateToManageInvestigation().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageInvestigation', error);
        this.submitting.set(false);
      },
    });
  }

  protected addNewLabel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: investigationItemController.addNewLabel
    // business logic not yet extracted for addNewLabel — see eir::uir's module docs
    console.warn("addNewLabel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addNewValue(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: investigationItemController.addNewValue
    // business logic not yet extracted for addNewValue — see eir::uir's module docs
    console.warn("addNewValue: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addNewCalculation(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: investigationItemController.addNewCalculation
    // business logic not yet extracted for addNewCalculation — see eir::uir's module docs
    console.warn("addNewCalculation: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addNewReportImage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: investigationItemController.addNewReportImage
    // business logic not yet extracted for addNewReportImage — see eir::uir's module docs
    console.warn("addNewReportImage: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addPage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: investigationItemController.addPage
    // business logic not yet extracted for addPage — see eir::uir's module docs
    console.warn("addPage: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected removeLastPage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: investigationItemController.removeLastPage
    // business logic not yet extracted for removeLastPage — see eir::uir's module docs
    console.warn("removeLastPage: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected editPageNumberPlacement(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: investigationItemController.editPageNumberPlacement
    // business logic not yet extracted for editPageNumberPlacement — see eir::uir's module docs
    console.warn("editPageNumberPlacement: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: investigationItemController.saveSelected
    // business logic not yet extracted for saveSelected — see eir::uir's module docs
    console.warn("saveSelected: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveDesignerPageSettings(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: investigationItemController.saveDesignerPageSettings
    // business logic not yet extracted for saveDesignerPageSettings — see eir::uir's module docs
    console.warn("saveDesignerPageSettings: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected removeItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: investigationItemController.removeItem
    // business logic not yet extracted for removeItem — see eir::uir's module docs
    console.warn("removeItem: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_dlgContents(): void {
    (document.getElementById('dlg_dlgContents') as HTMLDialogElement | null)?.show();
  }

  protected hide_dlgContents(): void {
    (document.getElementById('dlg_dlgContents') as HTMLDialogElement | null)?.close();
  }

  protected show_statusDialog(): void {
    (document.getElementById('dlg_statusDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_statusDialog(): void {
    (document.getElementById('dlg_statusDialog') as HTMLDialogElement | null)?.close();
  }
}
