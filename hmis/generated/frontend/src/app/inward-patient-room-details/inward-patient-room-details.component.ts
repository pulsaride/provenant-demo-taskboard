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
import { AdmissionControllerApi } from '../api/admission-controller.api';
import { BhtSummeryControllerApi } from '../api/bht-summery-controller.api';
import { BhtSummeryControllerUnifiedGanttBarsView } from '../api/models';

@Component({
  selector: 'app-inward-patient-room-details',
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
      <div class="ui-messages ui-widget" aria-live="polite" id="pageMessages">
        @for (message of facesMessages.list(); track $index) {
          <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
            <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span></li></ul>
          </div>
        }
      </div>
      <dialog id="provenant_confirm" #confirmDialog>
        <header>{{ confirmHeader }}</header>
        <p>{{ confirmMessage }}</p>
        <button type="button" (click)="answerConfirm(confirmDialog, true)">Yes</button>
        <button type="button" (click)="answerConfirm(confirmDialog, false)">No</button>
      </dialog>
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:hideEffect -->
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:responsive -->
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:showEffect -->
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:width -->
      <dialog id="dlg_dlgRoomOverlapConfirm">
        <header>⚠ Room Time Overlap Warning</header>
        <div style="padding:12px">
          <p style="color:#b71c1c; font-weight:bold; font-size:1.1em;"> ⚠ WARNING: This room&#39;s time range overlaps another room stay - either another stay for this patient, or another patient recorded in the same bed. </p>
          <p style="color:#b71c1c;">
            <span>{{ displayValues.pendingOverlapDescription }}</span>
          </p>
          <p>Are you sure you want to save this room with the overlapping time range?</p>
          <div class="d-flex justify-content-end gap-2 mt-3">
            <!-- TODO(ui_text): command_text_not_carried -->
            <!-- TODO(ui_text): command_attribute_not_carried:oncomplete -->
            <button type="button" (click)="confirmUpdatePatientRoomWithOverlap()" [disabled]="submitting()">Yes, Save Anyway</button>
          </div>
        </div>
        <button type="button" (click)="hide_dlgRoomOverlapConfirm()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:style -->
      <!-- TODO(widget): output bound to bhtSummeryController.patientEncounter.patient.person.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to bhtSummeryController.patientEncounter.bhtNo not emitted: endpoint_not_available -->
      <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --></button>
      <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
      <button type="button" (click)="navigateToIntrimBillFromPatientProfile()" [disabled]="submitting()">Interim Bill </button>
      <!-- TODO(widget): p:dataTable bound to bhtSummeryController.patientRooms not emitted: table_attributes_unsupported (rowExpansion) -->
      @for (bar of bhtSummeryController.unifiedGanttBars; track $index) {
        <span>{{ bar.roomName }}</span>
        <span>{{ bar.roomName }}</span>
      }
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;dlgRoomOverlapConfirm&#39;).hide(); return false;) bound to offset:2680: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;dlgRoomOverlapConfirm&#39;).hide(); return false;) bound to offset:2680: ajax_script_not_carried:onclick -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action oncomplete=PF(&#39;dlgRoomOverlapConfirm&#39;).hide(); update=&#64;form) bound to bhtSummeryController.confirmUpdatePatientRoomWithOverlap: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-info event=action update=&#64;form) bound to bhtSummeryController.checkBeforeUpdatePatientRoom: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-success event=action update=&#64;form) bound to bhtSummeryController.updateChargesForRoom: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-warning event=action process=&#64;this update=&#64;form) bound to roomChangeController.dischargeWithCurrentTime: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action process=&#64;this update=&#64;form) bound to roomChangeController.dischargeCancel: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger mx-2 event=action process=&#64;this update=&#64;form) bound to roomChangeController.removeRoom: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class InwardPatientRoomDetailsComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { pendingOverlapDescription: string } = { pendingOverlapDescription: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected bhtSummeryController: { unifiedGanttBars: BhtSummeryControllerUnifiedGanttBarsView[] } = { unifiedGanttBars: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly admissionControllerApi: AdmissionControllerApi,
    private readonly bhtSummeryControllerApi: BhtSummeryControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToRoomDischargeReceipt(path): argument binding unproven, no call emitted (source: src/main/webapp/inward/inward_patient_room_details.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-patient-room-details-xhtml');
    this.bhtSummeryControllerApi.getUnifiedGanttBars().subscribe({
      next: (value) => { this.bhtSummeryController.unifiedGanttBars = value;  },
      error: (error: unknown) => { console.error('bhtSummeryController.unifiedGanttBars', error); },
    });
  }

  protected confirmUpdatePatientRoomWithOverlap(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bhtSummeryController.confirmUpdatePatientRoomWithOverlap
    // business logic not yet extracted for confirmUpdatePatientRoomWithOverlap — see eir::uir's module docs
    console.warn("confirmUpdatePatientRoomWithOverlap: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToAdmissionProfilePage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_patient_room_details.xhtml)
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

  protected navigateToIntrimBillFromPatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_patient_room_details.xhtml)
    this.bhtSummeryControllerApi.navigateToIntrimBillFromPatientProfile().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToIntrimBillFromPatientProfile', error);
        this.submitting.set(false);
      },
    });
  }

  protected show_dlgRoomOverlapConfirm(): void {
    (document.getElementById('dlg_dlgRoomOverlapConfirm') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlgRoomOverlapConfirm(): void {
    (document.getElementById('dlg_dlgRoomOverlapConfirm') as HTMLDialogElement | null)?.close();
  }

  protected confirmHeader = '';
  protected confirmMessage = '';
  private confirmed = '';

  /** Opens the confirmation of a command; Yes runs the command, No closes. */
  protected ask(dialog: HTMLDialogElement, header: string, message: string, command: string): void {
    this.confirmHeader = header;
    this.confirmMessage = message;
    this.confirmed = command;
    dialog.showModal();
  }

  protected answerConfirm(dialog: HTMLDialogElement, yes: boolean): void {
    dialog.close();
    const command = this.confirmed;
    this.confirmed = '';
    if (!yes) {
      return;
    }
    switch (command) {
      default:
        break;
    }
  }
}
