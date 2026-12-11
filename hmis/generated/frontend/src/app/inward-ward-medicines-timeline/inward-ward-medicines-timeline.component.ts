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
import { AdmissionControllerApi } from '../api/admission-controller.api';

@Component({
  selector: 'app-inward-ward-medicines-timeline',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="navigateToAdmissionProfilePage()" data-legacy-body>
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
      <button type="submit" [disabled]="submitting()">Inpatient Dashboard <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --></button>
      <!-- TODO(widget): f:setPropertyActionListener bound to parentAdmission not emitted: widget_not_proven -->
      <!-- TODO(widget): p:timeline bound to wardMedicineTimelineModel not emitted: widget_not_proven -->
      <dialog id="dlg_dlgMedicineDetail">
        <header>Prescription Details</header>
        <div class="p-3"><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(widget): output bound to inpatientClinicalDataController.selectedTimelineMedicine.prescription.item.name not emitted: endpoint_not_available --><!-- TODO(widget): output bound to inpatientClinicalDataController.selectedTimelineMedicine.prescription.formattedPrescription not emitted: endpoint_not_available --><!-- TODO(widget): output bound to inpatientClinicalDataController.selectedTimelineMedicine.prescription.prescribedBy.name not emitted: endpoint_not_available --><!-- TODO(widget): output bound to inpatientClinicalDataController.selectedTimelineMedicine.prescription.prescribedAt not emitted: endpoint_not_available --><!-- TODO(widget): output bound to inpatientClinicalDataController.selectedTimelineMedicine.prescription.prescribedTo not emitted: endpoint_not_available --><!-- TODO(widget): output bound to inpatientClinicalDataController.selectedTimelineMedicine.prescription.duration not emitted: endpoint_not_available --><!-- TODO(widget): output bound to inpatientClinicalDataController.selectedTimelineMedicine.prescription.omittedAt not emitted: endpoint_not_available --><!-- TODO(widget): output bound to inpatientClinicalDataController.selectedTimelineMedicine.prescription.omittedBy.name not emitted: endpoint_not_available --><!-- TODO(widget): output bound to inpatientClinicalDataController.selectedTimelineMedicine.prescription.omissionReason not emitted: endpoint_not_available --> </div>
        <button type="button" (click)="hide_dlgMedicineDetail()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <dialog id="dlg_dlgAdministrationDetail">
        <header>Medicine Administration</header>
        <div class="p-3"><!-- TODO(ui_text): conditional_rendering:content_not_static --><!-- TODO(widget): output bound to inpatientClinicalDataController.selectedTimelineAdministration.item.name not emitted: endpoint_not_available --><!-- TODO(widget): output bound to inpatientClinicalDataController.selectedTimelineAdministration.status.label not emitted: endpoint_not_available --><!-- TODO(widget): output bound to inpatientClinicalDataController.selectedTimelineAdministration.administeredAt not emitted: endpoint_not_available --><!-- TODO(widget): output bound to inpatientClinicalDataController.selectedTimelineAdministration.administeredBy.person.name not emitted: endpoint_not_available --><!-- TODO(widget): output bound to inpatientClinicalDataController.selectedTimelineAdministration.qty not emitted: endpoint_not_available --><!-- TODO(widget): output bound to inpatientClinicalDataController.selectedTimelineAdministration.itemBatch.batchNo not emitted: endpoint_not_available --><!-- TODO(widget): output bound to inpatientClinicalDataController.selectedTimelineAdministration.comments not emitted: endpoint_not_available --> </div>
        <button type="button" (click)="hide_dlgAdministrationDetail()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(p:ajax event=select listener=#&#123;inpatientClinicalDataController.onTimelineSelect&#125; update=panelMedicineDetail panelAdministrationDetail) bound to inpatientClinicalDataController.wardMedicineTimelineModel: ajax_owner_not_emitted -->
    </form>
  `,
})
export class InwardWardMedicinesTimelineComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly admissionControllerApi: AdmissionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-ward-medicines-timeline-xhtml');
  }

  protected navigateToAdmissionProfilePage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_ward_medicines_timeline.xhtml)
    this.admissionControllerApi.navigateToAdmissionProfilePage().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAdmissionProfilePage', error);
        this.submitting.set(false);
      },
    });
  }

  protected show_dlgMedicineDetail(): void {
    (document.getElementById('dlg_dlgMedicineDetail') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlgMedicineDetail(): void {
    (document.getElementById('dlg_dlgMedicineDetail') as HTMLDialogElement | null)?.close();
  }

  protected show_dlgAdministrationDetail(): void {
    (document.getElementById('dlg_dlgAdministrationDetail') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlgAdministrationDetail(): void {
    (document.getElementById('dlg_dlgAdministrationDetail') as HTMLDialogElement | null)?.close();
  }
}
