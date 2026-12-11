import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { BhtSummeryControllerApi } from '../api/bht-summery-controller.api';
import { BhtSummeryControllerCurrentView } from '../api/models';

@Component({
  selector: 'app-inward-bill-final',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
      <button type="button" (click)="navigateToInpatientProfile()" [disabled]="submitting()">Inpatient Dashboard</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
      <button type="button" (click)="processFinalBill()" [disabled]="submitting()">Process</button>
      <button type="button" (click)="createTempBill()" [disabled]="submitting()">Process Bill</button>
      <button type="button" (click)="settle()" [disabled]="submitting()">Save Final Bill</button>
      <label> : &#160; &#160;</label>
      <span>{{ displayValues.dateOfAdmission }}</span>
      <label> : &#160; &#160;</label>
      <span>{{ displayValues.dateOfDischarge }}</span>
      <label>Duration</label>
      <label> : &#160; &#160;</label>
      <span>{{ displayValues.duration }}</span>
      <label class="my-3">Printing Admission Time</label>
      <label> : &#160; &#160;</label>
      <!-- TODO(widget): p:calendar bound to printingAdmissionTime not emitted: widget_type_unproven -->
      <label class="my-3">Printing Discharge Time</label>
      <label> : &#160; &#160;</label>
      <!-- TODO(widget): p:calendar bound to printingDischargeTime not emitted: widget_type_unproven -->
      <label>Bill Level Discount </label>
      <label> : </label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="billLevelDiscount" type="text" formControlName="billLevelDiscount" />
      <label> : </label>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="discountComment" formControlName="discountComment" (change)="ajax_discountComment_change()" cols="30" maxlength="500" placeholder="Reason / approved by" rows="2" title="Reason for the discount or who approved it"></textarea>
      <!-- TODO(widget): ui:repeat bound to bhtSummeryController.creditCompanyAllocations not emitted: endpoint_not_available -->
      <label>Total Charges</label>
      <span>{{ displayValues.grantTotal }}</span>
      <span>{{ displayValues.grossTotal }}</span>
      <span>{{ displayValues.marginTotal }}</span>
      <label>Item Discounts</label>
      <span>{{ displayValues.itemDiscountTotal }}</span>
      <label>Charge Type Discounts</label>
      <span>{{ displayValues.chargeTypeDiscountTotal }}</span>
      <label>Bill Level Discount</label>
      <span>{{ displayValues.billLevelDiscount }}</span>
      <label>Total Discount</label>
      <span>{{ displayValues.discount }}</span>
      <label>Net Charges</label>
      <label>Paid By Patient</label>
      <span>{{ displayValues.paidByPatient }}</span>
      <label>Paid by Credit Company</label>
      <span>{{ displayValues.paidByCompany }}</span>
      <label>Paid </label>
      <span>{{ displayValues.paid }}</span>
      <span>{{ displayValues.due }}</span>
      <label>Adjusted Total </label>
      <span>{{ displayValues.adjustedTotal }}</span>
      <label>Different With Actual and Adjusted </label>
      <!-- TODO(widget): p:dataTable bound to bhtSummeryController.patientRooms not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryController.patientRooms not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryController.patientRooms not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryController.patientRooms not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryController.patientRooms not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryController.patientRooms not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryController.patientRooms not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryController.patientRooms not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryController.chargeItemTotals not emitted: table_attributes_unsupported (column:class, column:rendered, column:sortBy, column:title) -->
      <span>{{ displayValues.creditDueToAllocate }}</span>
      <button type="button" (click)="prepareNewCreditCompany()" [disabled]="submitting()">Add Credit Company</button>
      <!-- TODO(widget): p:dataTable bound to bhtSummeryController.creditCompanyAllocations not emitted: endpoint_not_available -->
      <dialog id="dlg_addCreditCompanyDlgWv">
        <header>Add Credit Company to BHT</header>
        <!-- TODO(widget): p:autoComplete bound to institution not emitted: widget_attributes_unsupported (maxResults) -->
        <!-- TODO(widget): p:inputText bound to creditLimit not emitted: converter_number_unsupported (child:f:convertNumber) -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="descreption" type="text" formControlName="descreption" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to descreption not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="policyNo" type="text" formControlName="policyNo" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to policyNo not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="referanceNo" type="text" formControlName="referanceNo" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to referanceNo not reproduced: autocomplete -->
        <button type="button" (click)="addNewCreditCompany()" [disabled]="submitting()">Add</button>
        <button type="button" (click)="hide_addCreditCompanyDlgWv()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:fitViewport -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:hideEffect -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:position -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:showEffect -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:style -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryController.groupedProfessionalFees not emitted: table_attributes_unsupported (ajax, draggableRows) -->
      <span>{{ displayValues.unattributedProfessionalChargeTotal }}</span>
      <dialog id="dlg_docFeeBreakdownDlgWv">
        <header>Fee Breakdown</header>
      <!-- TODO(widget): output bound to bhtSummeryController.selectedDoctorFeeGroup.staff.person.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to bhtSummeryController.selectedDoctorFeeGroup.fees not emitted: table_attributes_unsupported (columnGroup) -->
        <button type="button" (click)="hide_docFeeBreakdownDlgWv()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:fitViewport -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:hideEffect -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:position -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:showEffect -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:style -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(widget): p:media bound to finalBillPdfSnapshotStream not emitted: widget_not_proven -->
      <!-- TODO(widget): f:param bound to id not emitted: widget_not_proven -->
      <button type="button" (click)="navigateToInpatientProfile()" [disabled]="submitting()">Inpatient Dashboard</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="showOrginalBill" type="checkbox" formControlName="showOrginalBill" />
      <label for="showOrginalBill">Show Original Bill</label>
      <!-- TODO(widget-attributes): attributes bound to showOrginalBill not reproduced: class, label -->
      <!-- TODO(widget): call bound to inwardRawTextFinalBillController.streamFinalBill not emitted: endpoint_not_available -->
      <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">Check Interim </button>
      <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">Check Interim </button>
      <button type="button" (click)="navigateToCollectPayment()" [disabled]="submitting()">Collect Patient Payment</button>
      <button type="button" (click)="navigateToCollectPayment()" [disabled]="submitting()">Collect Patient Co-payment</button>
      <dialog id="dlg_saveFinalBillLoadingDlg">
        <header>Processing - Please Wait</header>
        <div style="padding: 20px;">
          <i class="pi pi-spin pi-spinner" style="font-size: 3rem; color: #4CAF50;"></i>
          <p style="margin-top: 15px; font-size: 1rem;">Saving the final bill, please wait...</p>
          <p style="color: #888; font-size: 0.85rem;">Do not refresh or close this page.</p>
        </div>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:appendTo -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:position -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:style -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:styleClass -->
      <button type="button" routerLink="/inward-bill-intrim">inward-bill-intrim</button>
      <!-- TODO(p:commandButton event=action process=&#64;this update=dList tot &#64;all settle) bound to bhtSummeryController.processFinalBill: ajax_update_search_expression:&#64;all -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=dList tot settle &#64;all printTempBill) bound to bhtSummeryController.createTempBill: ajax_update_search_expression:&#64;all -->
      <!-- TODO(p:ajax event=change listener=#&#123;bhtSummeryController.listnerDiscontAmmountChanged()&#125; process=&#64;this update=&#64;all) bound to billLevelDiscount: ajax_update_search_expression:&#64;all -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;patientRoomController.edit(b)&#125; process=&#64;this) bound to b.printRoomFacilityCharge: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change listener=#&#123;patientRoomController.edit(b)&#125; process=&#64;this) bound to printAdmittedAt: ajax_listener_unresolved -->
      <!-- TODO(p:ajax event=change listener=#&#123;patientRoomController.edit(b)&#125; process=&#64;this) bound to printDischargeAt: ajax_listener_unresolved -->
      <!-- TODO(p:ajax event=blur listener=#&#123;bhtSummeryController.changeDiscountListenerPatientRoomRoomCharge(b)&#125; process=&#64;this update=chargeNet) bound to b.discountRoomCharge: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;bhtSummeryController.changeIsMade()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;settle&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;saveProvisional&#39;,view).clientId&#125;) bound to b.discountRoomCharge: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;bhtSummeryController.changeAdjustedValueRoomCharge(b)&#125; process=&#64;this) bound to b.adjustedRoomCharge: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;bhtSummeryController.changeIsMade()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;settle&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;saveProvisional&#39;,view).clientId&#125;) bound to b.adjustedRoomCharge: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;bhtSummeryController.changeDiscountListenerPatientRoomMaintain(b)&#125; process=&#64;this update=mainNet) bound to b.discountMaintainCharge: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;bhtSummeryController.changeIsMade()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;settle&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;saveProvisional&#39;,view).clientId&#125;) bound to b.discountMaintainCharge: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;bhtSummeryController.changeAdjustedValueMaintain(b)&#125; process=&#64;this) bound to b.adjustedMaintainCharge: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;bhtSummeryController.changeIsMade()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;settle&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;saveProvisional&#39;,view).clientId&#125;) bound to b.adjustedMaintainCharge: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;bhtSummeryController.changeDiscountListenerPatientRoomMo(b)&#125; process=&#64;this update=moNet) bound to b.discountMoCharge: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;bhtSummeryController.changeIsMade()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;settle&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;saveProvisional&#39;,view).clientId&#125;) bound to b.discountMoCharge: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;bhtSummeryController.changeAdjustedValueMo(b)&#125; process=&#64;this) bound to b.adjustedMoCharge: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;bhtSummeryController.changeIsMade()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;settle&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;saveProvisional&#39;,view).clientId&#125;) bound to b.adjustedMoCharge: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;bhtSummeryController.changeDiscountListenerPatientRoomNursing(b)&#125; process=&#64;this update=nurNet) bound to b.discountNursingCharge: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;bhtSummeryController.changeIsMade()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;settle&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;saveProvisional&#39;,view).clientId&#125;) bound to b.discountNursingCharge: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;bhtSummeryController.changeAdjustedValueNursing(b)&#125; process=&#64;this) bound to b.ajdustedNursingCharge: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;bhtSummeryController.changeIsMade()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;settle&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;saveProvisional&#39;,view).clientId&#125;) bound to b.ajdustedNursingCharge: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;bhtSummeryController.changeDiscountListenerPatientRoomAdministration(b)&#125; process=&#64;this update=admNet) bound to b.discountAdministrationCharge: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;bhtSummeryController.changeIsMade()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;settle&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;saveProvisional&#39;,view).clientId&#125;) bound to b.discountAdministrationCharge: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;bhtSummeryController.changeAdjustedValueAdministration(b)&#125; process=&#64;this) bound to b.ajdustedAdministrationCharge: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;bhtSummeryController.changeIsMade()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;settle&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;saveProvisional&#39;,view).clientId&#125;) bound to b.ajdustedAdministrationCharge: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;bhtSummeryController.changeDiscountListenerPatientRoomMedicalCare(b)&#125; process=&#64;this update=medNet) bound to b.discountMedicalCareCharge: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;bhtSummeryController.changeIsMade()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;settle&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;saveProvisional&#39;,view).clientId&#125;) bound to b.discountMedicalCareCharge: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;bhtSummeryController.changeAdjustedValueMedicalCare(b)&#125; process=&#64;this) bound to b.ajdustedMedicalCareCharge: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;bhtSummeryController.changeIsMade()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;settle&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;saveProvisional&#39;,view).clientId&#125;) bound to b.ajdustedMedicalCareCharge: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;bhtSummeryController.changeDiscountListenerPatientRoomLinen(b)&#125; process=&#64;this update=linNet) bound to b.discountLinenCharge: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;bhtSummeryController.changeIsMade()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;settle&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;saveProvisional&#39;,view).clientId&#125;) bound to b.discountLinenCharge: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;bhtSummeryController.changeAdjustedValueLinen(b)&#125; process=&#64;this) bound to b.ajdustedLinenCharge: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;bhtSummeryController.changeIsMade()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;settle&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;saveProvisional&#39;,view).clientId&#125;) bound to b.ajdustedLinenCharge: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;bhtSummeryController.changeDiscountListener(c)&#125; process=&#64;this update=&#64;this catNetTotal :#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;dList&#39;,view).clientId&#125;) bound to c.chargeTypeDiscount: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;bhtSummeryController.changeIsMade()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;settle&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;saveProvisional&#39;,view).clientId&#125;) bound to c.chargeTypeDiscount: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;bhtSummeryController.updateTotal()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125; ) bound to c.adjustedTotal: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;bhtSummeryController.changeIsMade()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;settle&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;saveProvisional&#39;,view).clientId&#125;) bound to c.adjustedTotal: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;bhtSummeryController.changeIsMade()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;settle&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;saveProvisional&#39;,view).clientId&#125;) bound to comments: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;settle&#39; -->
      <!-- TODO(p:commandButton class=ui-button-success event=action oncomplete=PF(&#39;addCreditCompanyDlgWv&#39;).show() process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;addCreditCompanyContent&#39;,view).clientId&#125;) bound to bhtSummeryController.prepareNewCreditCompany: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=change listener=#&#123;bhtSummeryController.recalculatePatientPortion()&#125; process=&#64;this :#&#123;p:resolveFirstComponentWithId(&#39;creditAllocationPanel&#39;,view).clientId&#125; update=:#&#123;p:resolveFirstComponentWithId(&#39;creditAllocationPanel&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;creditSplitSummary&#39;,view).clientId&#125;) bound to alloc.allocatedAmount: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;creditAllocationPanel&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;creditSplitSummary&#39;,view).clientId&#125;) bound to alloc.allocatedAmount: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary ui-button-outlined event=action onclick=PF(&#39;addCreditCompanyDlgWv&#39;).hide(); return false; process=&#64;this) bound to offset:60644: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary ui-button-outlined event=action onclick=PF(&#39;addCreditCompanyDlgWv&#39;).hide(); return false; process=&#64;this) bound to offset:60644: ajax_script_not_carried:onclick -->
      <!-- TODO(p:commandButton class=ui-button-success event=action oncomplete=if (args &amp;&amp; args.creditCompanyAdded) &#123; PF(&#39;addCreditCompanyDlgWv&#39;).hide(); &#125; process=addCreditCompanyContent update=addCreditCompanyContent                                     :#&#123;p:resolveFirstComponentWithId(&#39;addCreditCompanyGrowl&#39;,view).clientId&#125;                                     :#&#123;p:resolveFirstComponentWithId(&#39;creditAllocationPanel&#39;,view).clientId&#125;                                     :#&#123;p:resolveFirstComponentWithId(&#39;creditSplitSummary&#39;,view).clientId&#125;) bound to bhtSummeryController.addNewCreditCompany: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-success event=action oncomplete=if (args &amp;&amp; args.creditCompanyAdded) &#123; PF(&#39;addCreditCompanyDlgWv&#39;).hide(); &#125; process=addCreditCompanyContent update=addCreditCompanyContent                                     :#&#123;p:resolveFirstComponentWithId(&#39;addCreditCompanyGrowl&#39;,view).clientId&#125;                                     :#&#123;p:resolveFirstComponentWithId(&#39;creditAllocationPanel&#39;,view).clientId&#125;                                     :#&#123;p:resolveFirstComponentWithId(&#39;creditSplitSummary&#39;,view).clientId&#125;) bound to bhtSummeryController.addNewCreditCompany: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:ajax event=rowReorder listener=#&#123;bhtSummeryController.onGroupedProfessionalFeeReorder&#125; process=&#64;this update=&#64;this) bound to bhtSummeryController.groupedProfessionalFees: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;bhtSummeryController.changeGroupedAdjustedValue(g)&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;professionalFeeTable&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;dList&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;unattributedProfessionalNoteWrap&#39;,view).clientId&#125;) bound to g.totalAdjusted: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;bhtSummeryController.changeIsMade()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;settle&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;saveProvisional&#39;,view).clientId&#125;) bound to g.totalAdjusted: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-info ui-button-outlined event=action oncomplete=PF(&#39;docFeeBreakdownDlgWv&#39;).show() process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;docFeeBreakdownContent&#39;,view).clientId&#125;) bound to offset:65056: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;bhtSummeryController.changeFeeAdjustedInBreakdown(fb)&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;breakdownTable&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;professionalFeeTable&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;dList&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;unattributedProfessionalNoteWrap&#39;,view).clientId&#125;) bound to fb.feeAdjusted: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;bhtSummeryController.changeIsMade()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;settle&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;saveProvisional&#39;,view).clientId&#125;) bound to fb.feeAdjusted: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=&#64;this update=&#64;all) bound to showOrginalBill: ajax_update_search_expression:&#64;all -->
      <!-- TODO(p:commandButton class=ui-button-info mx-1 event=action onclick=printCustom4Bill(&#39;#&#123;p:resolveFirstComponentWithId(&#39;custom4BillOnly&#39;,view).clientId&#125;&#39;, &#39;#&#123;resource[&#39;js:paged.polyfill.js&#39;]&#125;&#39;); return false;) bound to offset:78404: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-info mx-1 event=action onclick=printCustom4Bill(&#39;#&#123;p:resolveFirstComponentWithId(&#39;custom4BillOnly&#39;,view).clientId&#125;&#39;, &#39;#&#123;resource[&#39;js:paged.polyfill.js&#39;]&#125;&#39;); return false;) bound to offset:78404: ajax_script_not_carried:onclick -->
      <!-- TODO(p:commandButton class=ui-button-info mx-1 event=action onclick=printCustom4Bill(&#39;#&#123;p:resolveFirstComponentWithId(&#39;custom4BillOnlyDuplicate&#39;,view).clientId&#125;&#39;, &#39;#&#123;resource[&#39;js:paged.polyfill.js&#39;]&#125;&#39;); return false;) bound to offset:78800: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-info mx-1 event=action onclick=printCustom4Bill(&#39;#&#123;p:resolveFirstComponentWithId(&#39;custom4BillOnlyDuplicate&#39;,view).clientId&#125;&#39;, &#39;#&#123;resource[&#39;js:paged.polyfill.js&#39;]&#125;&#39;); return false;) bound to offset:78800: ajax_script_not_carried:onclick -->
      <!-- TODO(p:commandButton class=ui-button-info mx-1 event=action onclick=printCustom4Bill(&#39;#&#123;p:resolveFirstComponentWithId(&#39;c3ClaimPatient&#39;,view).clientId&#125;&#39;, &#39;#&#123;resource[&#39;js:paged.polyfill.js&#39;]&#125;&#39;); return false;) bound to offset:79429: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-info mx-1 event=action onclick=printCustom4Bill(&#39;#&#123;p:resolveFirstComponentWithId(&#39;c3ClaimPatient&#39;,view).clientId&#125;&#39;, &#39;#&#123;resource[&#39;js:paged.polyfill.js&#39;]&#125;&#39;); return false;) bound to offset:79429: ajax_script_not_carried:onclick -->
      <!-- TODO(p:commandButton class=ui-button-info mx-1 event=action onclick=printCustom4Bill(&#39;#&#123;p:resolveFirstComponentWithId(&#39;c3ClaimHospital&#39;,view).clientId&#125;&#39;, &#39;#&#123;resource[&#39;js:paged.polyfill.js&#39;]&#125;&#39;); return false;) bound to offset:79975: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-info mx-1 event=action onclick=printCustom4Bill(&#39;#&#123;p:resolveFirstComponentWithId(&#39;c3ClaimHospital&#39;,view).clientId&#125;&#39;, &#39;#&#123;resource[&#39;js:paged.polyfill.js&#39;]&#125;&#39;); return false;) bound to offset:79975: ajax_script_not_carried:onclick -->
      <!-- TODO(p:commandButton class=ui-button-info mx-1 event=action onclick=printCustom4Bill(&#39;#&#123;p:resolveFirstComponentWithId(&#39;c3ClaimDuplicate&#39;,view).clientId&#125;&#39;, &#39;#&#123;resource[&#39;js:paged.polyfill.js&#39;]&#125;&#39;); return false;) bound to offset:80525: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-info mx-1 event=action onclick=printCustom4Bill(&#39;#&#123;p:resolveFirstComponentWithId(&#39;c3ClaimDuplicate&#39;,view).clientId&#125;&#39;, &#39;#&#123;resource[&#39;js:paged.polyfill.js&#39;]&#125;&#39;); return false;) bound to offset:80525: ajax_script_not_carried:onclick -->
      <!-- TODO(p:commandButton class=ui-button-info mx-1 event=action onclick=printCustom4Bill(&#39;#&#123;p:resolveFirstComponentWithId(&#39;c3NoClaimPatient&#39;,view).clientId&#125;&#39;, &#39;#&#123;resource[&#39;js:paged.polyfill.js&#39;]&#125;&#39;); return false;) bound to offset:81345: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-info mx-1 event=action onclick=printCustom4Bill(&#39;#&#123;p:resolveFirstComponentWithId(&#39;c3NoClaimPatient&#39;,view).clientId&#125;&#39;, &#39;#&#123;resource[&#39;js:paged.polyfill.js&#39;]&#125;&#39;); return false;) bound to offset:81345: ajax_script_not_carried:onclick -->
      <!-- TODO(p:commandButton class=ui-button-info mx-1 event=action onclick=printCustom4Bill(&#39;#&#123;p:resolveFirstComponentWithId(&#39;c3NoClaimHospital&#39;,view).clientId&#125;&#39;, &#39;#&#123;resource[&#39;js:paged.polyfill.js&#39;]&#125;&#39;); return false;) bound to offset:81945: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-info mx-1 event=action onclick=printCustom4Bill(&#39;#&#123;p:resolveFirstComponentWithId(&#39;c3NoClaimHospital&#39;,view).clientId&#125;&#39;, &#39;#&#123;resource[&#39;js:paged.polyfill.js&#39;]&#125;&#39;); return false;) bound to offset:81945: ajax_script_not_carried:onclick -->
      <!-- TODO(p:commandButton class=ui-button-info mx-1 event=action onclick=printCustom4Bill(&#39;#&#123;p:resolveFirstComponentWithId(&#39;c3NoClaimDuplicate&#39;,view).clientId&#125;&#39;, &#39;#&#123;resource[&#39;js:paged.polyfill.js&#39;]&#125;&#39;); return false;) bound to offset:82549: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-info mx-1 event=action onclick=printCustom4Bill(&#39;#&#123;p:resolveFirstComponentWithId(&#39;c3NoClaimDuplicate&#39;,view).clientId&#125;&#39;, &#39;#&#123;resource[&#39;js:paged.polyfill.js&#39;]&#125;&#39;); return false;) bound to offset:82549: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class InwardBillFinalComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { dateOfAdmission: string; dateOfDischarge: string; duration: string; grantTotal: number; grossTotal: number; marginTotal: number; itemDiscountTotal: number; chargeTypeDiscountTotal: number; billLevelDiscount: number; discount: number; paidByPatient: number; paidByCompany: number; paid: number; due: number; adjustedTotal: number; creditDueToAllocate: number; unattributedProfessionalChargeTotal: number } = { dateOfAdmission: '', dateOfDischarge: '', duration: '', grantTotal: 0, grossTotal: 0, marginTotal: 0, itemDiscountTotal: 0, chargeTypeDiscountTotal: 0, billLevelDiscount: 0, discount: 0, paidByPatient: 0, paidByCompany: 0, paid: 0, due: 0, adjustedTotal: 0, creditDueToAllocate: 0, unattributedProfessionalChargeTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    billLevelDiscount: [0],
    discountComment: [''],
    descreption: [''],
    policyNo: [''],
    referanceNo: [''],
    showOrginalBill: [false],
  });


  protected bhtSummeryController: { duration: string | null; billLevelDiscount: number | null; discountComment: string | null; grantTotal: number | null; grossTotal: number | null; marginTotal: number | null; itemDiscountTotal: number | null; chargeTypeDiscountTotal: number | null; discount: number | null; paidByPatient: number | null; paidByCompany: number | null; paid: number | null; due: number | null; adjustedTotal: number | null; current: BhtSummeryControllerCurrentView | null; showOrginalBill: boolean | null } = { duration: null, billLevelDiscount: null, discountComment: null, grantTotal: null, grossTotal: null, marginTotal: null, itemDiscountTotal: null, chargeTypeDiscountTotal: null, discount: null, paidByPatient: null, paidByCompany: null, paid: null, due: null, adjustedTotal: null, current: null, showOrginalBill: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly bhtSummeryControllerApi: BhtSummeryControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-bill-final-xhtml');
    this.bhtSummeryControllerApi.getDuration().subscribe({
      next: (value) => { this.bhtSummeryController.duration = value;  },
      error: (error: unknown) => { console.error('bhtSummeryController.duration', error); },
    });
    this.bhtSummeryControllerApi.getBillLevelDiscount().subscribe({
      next: (value) => { this.bhtSummeryController.billLevelDiscount = value; /* TODO(read): scalar_control_not_proven: bhtSummeryController.billLevelDiscount */ },
      error: (error: unknown) => { console.error('bhtSummeryController.billLevelDiscount', error); },
    });
    this.bhtSummeryControllerApi.getDiscountComment().subscribe({
      next: (value) => { this.bhtSummeryController.discountComment = value; if (value != null) { this.form.patchValue({ discountComment: value }); } },
      error: (error: unknown) => { console.error('bhtSummeryController.discountComment', error); },
    });
    this.bhtSummeryControllerApi.getGrantTotal().subscribe({
      next: (value) => { this.bhtSummeryController.grantTotal = value;  },
      error: (error: unknown) => { console.error('bhtSummeryController.grantTotal', error); },
    });
    this.bhtSummeryControllerApi.getGrossTotal().subscribe({
      next: (value) => { this.bhtSummeryController.grossTotal = value;  },
      error: (error: unknown) => { console.error('bhtSummeryController.grossTotal', error); },
    });
    this.bhtSummeryControllerApi.getMarginTotal().subscribe({
      next: (value) => { this.bhtSummeryController.marginTotal = value;  },
      error: (error: unknown) => { console.error('bhtSummeryController.marginTotal', error); },
    });
    this.bhtSummeryControllerApi.getItemDiscountTotal().subscribe({
      next: (value) => { this.bhtSummeryController.itemDiscountTotal = value;  },
      error: (error: unknown) => { console.error('bhtSummeryController.itemDiscountTotal', error); },
    });
    this.bhtSummeryControllerApi.getChargeTypeDiscountTotal().subscribe({
      next: (value) => { this.bhtSummeryController.chargeTypeDiscountTotal = value;  },
      error: (error: unknown) => { console.error('bhtSummeryController.chargeTypeDiscountTotal', error); },
    });
    this.bhtSummeryControllerApi.getDiscount().subscribe({
      next: (value) => { this.bhtSummeryController.discount = value;  },
      error: (error: unknown) => { console.error('bhtSummeryController.discount', error); },
    });
    this.bhtSummeryControllerApi.getPaidByPatient().subscribe({
      next: (value) => { this.bhtSummeryController.paidByPatient = value;  },
      error: (error: unknown) => { console.error('bhtSummeryController.paidByPatient', error); },
    });
    this.bhtSummeryControllerApi.getPaidByCompany().subscribe({
      next: (value) => { this.bhtSummeryController.paidByCompany = value;  },
      error: (error: unknown) => { console.error('bhtSummeryController.paidByCompany', error); },
    });
    this.bhtSummeryControllerApi.getPaid().subscribe({
      next: (value) => { this.bhtSummeryController.paid = value;  },
      error: (error: unknown) => { console.error('bhtSummeryController.paid', error); },
    });
    this.bhtSummeryControllerApi.getDue().subscribe({
      next: (value) => { this.bhtSummeryController.due = value;  },
      error: (error: unknown) => { console.error('bhtSummeryController.due', error); },
    });
    this.bhtSummeryControllerApi.getAdjustedTotal().subscribe({
      next: (value) => { this.bhtSummeryController.adjustedTotal = value;  },
      error: (error: unknown) => { console.error('bhtSummeryController.adjustedTotal', error); },
    });
    this.bhtSummeryControllerApi.getCurrent().subscribe({
      next: (value) => { this.bhtSummeryController.current = value;  },
      error: (error: unknown) => { console.error('bhtSummeryController.current', error); },
    });
    this.bhtSummeryControllerApi.getShowOrginalBill().subscribe({
      next: (value) => { this.bhtSummeryController.showOrginalBill = value; /* TODO(read): scalar_control_not_proven: bhtSummeryController.showOrginalBill */ },
      error: (error: unknown) => { console.error('bhtSummeryController.showOrginalBill', error); },
    });
  }

  protected navigateToInpatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_bill_final.xhtml)
    this.bhtSummeryControllerApi.navigateToInpatientProfile().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInpatientProfile', error);
        this.submitting.set(false);
      },
    });
  }

  protected processFinalBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bhtSummeryController.processFinalBill
    // business logic not yet extracted for processFinalBill — see eir::uir's module docs
    console.warn("processFinalBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createTempBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bhtSummeryController.createTempBill
    // business logic not yet extracted for createTempBill — see eir::uir's module docs
    console.warn("createTempBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected settle(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bhtSummeryController.settle
    // business logic not yet extracted for settle — see eir::uir's module docs
    console.warn("settle: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected prepareNewCreditCompany(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bhtSummeryController.prepareNewCreditCompany
    // business logic not yet extracted for prepareNewCreditCompany — see eir::uir's module docs
    console.warn("prepareNewCreditCompany: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addNewCreditCompany(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bhtSummeryController.addNewCreditCompany
    // business logic not yet extracted for addNewCreditCompany — see eir::uir's module docs
    console.warn("addNewCreditCompany: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected prepareNewBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bhtSummeryController.prepareNewBill
    // business logic not yet extracted for prepareNewBill — see eir::uir's module docs
    console.warn("prepareNewBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToCollectPayment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bhtSummeryController.navigateToCollectPayment
    // business logic not yet extracted for navigateToCollectPayment — see eir::uir's module docs
    console.warn("navigateToCollectPayment: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_bill_final.xhtml)
    this.submitting.set(false);
  }

  protected ajax_discountComment_change(): void {
    if (this.form.controls['discountComment'].invalid) {
      this.form.controls['discountComment'].markAsTouched();
      return;
    }
  }

  protected show_addCreditCompanyDlgWv(): void {
    (document.getElementById('dlg_addCreditCompanyDlgWv') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_addCreditCompanyDlgWv(): void {
    (document.getElementById('dlg_addCreditCompanyDlgWv') as HTMLDialogElement | null)?.close();
  }

  protected show_docFeeBreakdownDlgWv(): void {
    (document.getElementById('dlg_docFeeBreakdownDlgWv') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_docFeeBreakdownDlgWv(): void {
    (document.getElementById('dlg_docFeeBreakdownDlgWv') as HTMLDialogElement | null)?.close();
  }

  protected show_saveFinalBillLoadingDlg(): void {
    (document.getElementById('dlg_saveFinalBillLoadingDlg') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_saveFinalBillLoadingDlg(): void {
    (document.getElementById('dlg_saveFinalBillLoadingDlg') as HTMLDialogElement | null)?.close();
  }
}
