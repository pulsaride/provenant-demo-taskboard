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
import { NursingDischargeControllerApi } from '../api/nursing-discharge-controller.api';
import { NursingDischargeControllerCancelNursingDischargeRequest, NursingDischargeControllerConfirmNursingDischargeRequest, NursingDischargeControllerLoadPendingLabInvestigationsRequest, NursingDischargeControllerLoadPendingPharmacyItemsRequest, NursingDischargeControllerPendingLabInvestigationsView, NursingDischargeControllerPendingPharmacyItemsView } from '../api/models';

@Component({
  selector: 'app-inward-nursing-discharge',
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
        <div class="ui-growl ui-widget" id="growl">
          @for (message of facesMessages.list(); track $index) {
            <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
              <div class="ui-growl-item">
                <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
              </div>
            </div>
          }
        </div>
        <div class="row">
          <div class="col-12 px-4">
            <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --></button>
            <!-- TODO(widget): f:setPropertyActionListener bound to currentEncounter not emitted: widget_not_proven -->
          </div>
        </div>
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to nursingDischargeController.currentEncounter.nursingDischargedBy.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to nursingDischargeController.currentEncounter.nursingDischargeDateTime not emitted: endpoint_not_available -->
        <table>
          <thead>
            <tr>
              <th>Bill No</th>
              <th>Requested At</th>
              <th>Requested By</th>
              <th>Requested To</th>
              <th>Pending Item</th>
            </tr>
          </thead>
          <tbody>
            @for (item of nursingDischargeController.pendingPharmacyItems; track $index) {
              <tr>
                <td>
                    {{ item.billNumber }}
                </td>
                <td>
                    <!-- TODO(ui_text): cell_value_type_not_proven:Date -->
                </td>
                <td>
                    {{ item.requestedBy }}
                </td>
                <td>
                    {{ item.requestedTo }}
                </td>
                <td>
                    {{ item.pendingTypeLabel }}
                </td>
              </tr>
            }
          </tbody>
        </table>
        <button type="button" (click)="loadPendingPharmacyItems()" [disabled]="submitting()">Refresh Pending Items</button>
        <table>
          <thead>
            <tr>
              <th>Investigation</th>
              <th>Ordered At</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            @for (item of nursingDischargeController.pendingLabInvestigations; track $index) {
              <tr>
                <td>
                    {{ item.investigationName }}
                </td>
                <td>
                    <!-- TODO(ui_text): cell_value_type_not_proven:Date -->
                </td>
                <td>
                    {{ item.statusLabel }}
                </td>
              </tr>
            }
          </tbody>
        </table>
        <button type="button" (click)="loadPendingLabInvestigations()" [disabled]="submitting()">Refresh Pending Items</button>
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="nursingDischargeNotes" formControlName="nursingDischargeNotes" class="w-100" placeholder="Patient education completed, medications explained, follow-up arranged, belongings collected, transport confirmed, etc." rows="6"></textarea>
        <!-- TODO(widget-attributes): attributes bound to nursingDischargeNotes not reproduced: autoResize -->
        <button type="button" (click)="confirmNursingDischarge()" [disabled]="submitting()">Confirm Nursing Discharge</button>
        <button type="button" (click)="cancelNursingDischarge()" [disabled]="submitting()">Cancel Nursing Discharge</button>
      }
      <!-- TODO(p:commandButton class=ui-button-secondary mx-1 mb-2 event=action update=pnlPendingPharmacy pnlActionButtons) bound to nursingDischargeController.loadPendingPharmacyItems: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-secondary mx-1 mb-2 event=action update=pnlPendingLabInvestigations pnlActionButtons) bound to nursingDischargeController.loadPendingLabInvestigations: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class InwardNursingDischargeComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    nursingDischargeNotes: [''],
  });


  protected nursingDischargeController: { pendingPharmacyItems: NursingDischargeControllerPendingPharmacyItemsView[]; pendingLabInvestigations: NursingDischargeControllerPendingLabInvestigationsView[] } = { pendingPharmacyItems: [], pendingLabInvestigations: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly admissionControllerApi: AdmissionControllerApi,
    private readonly nursingDischargeControllerApi: NursingDischargeControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-nursing-discharge-xhtml');
    this.nursingDischargeControllerApi.getPendingPharmacyItems().subscribe({
      next: (value) => { this.nursingDischargeController.pendingPharmacyItems = value;  },
      error: (error: unknown) => { console.error('nursingDischargeController.pendingPharmacyItems', error); },
    });
    this.nursingDischargeControllerApi.getPendingLabInvestigations().subscribe({
      next: (value) => { this.nursingDischargeController.pendingLabInvestigations = value;  },
      error: (error: unknown) => { console.error('nursingDischargeController.pendingLabInvestigations', error); },
    });
  }

  protected navigateToAdmissionProfilePage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_nursing_discharge.xhtml)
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

  protected loadPendingPharmacyItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentEncounterNursingDischargeNotes: this.form.getRawValue().nursingDischargeNotes } as unknown as NursingDischargeControllerLoadPendingPharmacyItemsRequest;
    this.nursingDischargeControllerApi.loadPendingPharmacyItems(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('loadPendingPharmacyItems', error);
        this.submitting.set(false);
      },
    });
  }

  protected loadPendingLabInvestigations(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentEncounterNursingDischargeNotes: this.form.getRawValue().nursingDischargeNotes } as unknown as NursingDischargeControllerLoadPendingLabInvestigationsRequest;
    this.nursingDischargeControllerApi.loadPendingLabInvestigations(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('loadPendingLabInvestigations', error);
        this.submitting.set(false);
      },
    });
  }

  protected confirmNursingDischarge(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentEncounterNursingDischargeNotes: this.form.getRawValue().nursingDischargeNotes } as unknown as NursingDischargeControllerConfirmNursingDischargeRequest;
    this.nursingDischargeControllerApi.confirmNursingDischarge(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('confirmNursingDischarge', error);
        this.submitting.set(false);
      },
    });
  }

  protected cancelNursingDischarge(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentEncounterNursingDischargeNotes: this.form.getRawValue().nursingDischargeNotes } as unknown as NursingDischargeControllerCancelNursingDischargeRequest;
    this.nursingDischargeControllerApi.cancelNursingDischarge(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('cancelNursingDischarge', error);
        this.submitting.set(false);
      },
    });
  }
}
