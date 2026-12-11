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
import { AdmissionControllerApi } from '../api/admission-controller.api';
import { InwardProfessionalBillControllerApi } from '../api/inward-professional-bill-controller.api';
import { InwardSearchApi } from '../api/inward-search.api';

@Component({
  selector: 'app-surgery-professional-fees-cancel',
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
      <span>{{ displayValues.deptId }}</span>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="comment" type="text" formControlName="comment" placeholder="Enter a reason to cancel" />
      <button type="button" (click)="cancelTheatreProfessionalFeeBill()" [disabled]="submitting()">Confirm Cancel</button>
      <!-- TODO(widget): call bound to inwardProfessionalBillController.navigateToSurgeryProfessionalFeesList not emitted: endpoint_not_available -->
      <label>Patient Name</label>
      <label>:</label>
      <label>BHT No</label>
      <label>:</label>
      <span>{{ displayValues.bhtNo }}</span>
      <label>Surgery</label>
      <label>:</label>
      <span>{{ displayValues.name }}</span>
      <label>Bill No</label>
      <label>:</label>
      <span>{{ displayValues.deptId }}</span>
      <label>Total</label>
      <label>:</label>
      <span>{{ displayValues.total }}</span>
      <label>Added By</label>
      <label>:</label>
      <span>{{ displayValues.name }}</span>
      <!-- TODO(widget): call bound to inwardProfessionalBillController.navigateToSurgeryProfessionalFeesList not emitted: endpoint_not_available -->
      <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
      <dialog id="dlg_profFeeCancelConfigDialog">
        <header>Print Settings</header>
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <table cellpadding="5">
          <tbody>
            <tr>
              <td>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="profFeeA4" type="checkbox" formControlName="profFeeA4" />
              </td>
              <td><!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown --><label>A4 Paper</label></td>
            </tr>
            <tr>
              <td>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="profFee5x5" type="checkbox" formControlName="profFee5x5" />
              </td>
              <td><!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown --><label>5x5 Inch Paper</label></td>
            </tr>
            <tr>
              <td>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="profFeePos" type="checkbox" formControlName="profFeePos" />
              </td>
              <td><!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown --><label>POS Paper</label></td>
            </tr>
          </tbody>
        </table>
        <button type="button" (click)="saveProfFeeConfig()" [disabled]="submitting()">Save</button>
        <button type="button" (click)="hide_profFeeCancelConfigDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:responsive -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:style -->
      <!-- TODO(p:commandButton class=ui-button event=action onclick=PF(&#39;profFeeCancelConfigDialog&#39;).show()) bound to offset:6936: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=open listener=#&#123;inwardProfessionalBillController.loadProfFeeConfig&#125; update=profFeeCancelConfigForm) bound to offset:11316: ajax_owner_not_emitted -->
    </form>
  `,
})
export class SurgeryProfessionalFeesCancelComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { deptId: string; bhtNo: string; name: string; total: number } = { deptId: '', bhtNo: '', name: '', total: 0 };
  protected readonly form = this.fb.nonNullable.group({
    comment: [''],
    profFeeA4: [false],
    profFee5x5: [false],
    profFeePos: [false],
  });


  protected inwardProfessionalBillController: { profFeeA4: boolean | null; profFee5x5: boolean | null; profFeePos: boolean | null } = { profFeeA4: null, profFee5x5: null, profFeePos: null };

  protected inwardSearch: { comment: string | null } = { comment: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly admissionControllerApi: AdmissionControllerApi,
    private readonly inwardProfessionalBillControllerApi: InwardProfessionalBillControllerApi,
    private readonly inwardSearchApi: InwardSearchApi,
  ) {}
  // TODO(nav): outcome "/theater/patient_surgery?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/theater/surgery_professional_fees_cancel.xhtml@8297)
  // TODO(nav): outcome "/theater/surgery_professional_fees_list?faces-redirect=true" -> /surgery-professional-fees-list; action method navigateToSurgeryProfessionalFeesList(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/theater/surgery_professional_fees_cancel.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-theater-surgery-professional-fees-cancel-xhtml');
    this.inwardSearchApi.getComment().subscribe({
      next: (value) => { this.inwardSearch.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } },
      error: (error: unknown) => { console.error('inwardSearch.comment', error); },
    });
    this.inwardProfessionalBillControllerApi.getProfFeeA4().subscribe({
      next: (value) => { this.inwardProfessionalBillController.profFeeA4 = value; /* TODO(read): scalar_control_not_proven: inwardProfessionalBillController.profFeeA4 */ },
      error: (error: unknown) => { console.error('inwardProfessionalBillController.profFeeA4', error); },
    });
    this.inwardProfessionalBillControllerApi.getProfFee5x5().subscribe({
      next: (value) => { this.inwardProfessionalBillController.profFee5x5 = value; /* TODO(read): scalar_control_not_proven: inwardProfessionalBillController.profFee5x5 */ },
      error: (error: unknown) => { console.error('inwardProfessionalBillController.profFee5x5', error); },
    });
    this.inwardProfessionalBillControllerApi.getProfFeePos().subscribe({
      next: (value) => { this.inwardProfessionalBillController.profFeePos = value; /* TODO(read): scalar_control_not_proven: inwardProfessionalBillController.profFeePos */ },
      error: (error: unknown) => { console.error('inwardProfessionalBillController.profFeePos', error); },
    });
  }

  protected cancelTheatreProfessionalFeeBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body: string = this.form.getRawValue().comment;
    this.inwardSearchApi.cancelTheatreProfessionalFeeBill(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('cancelTheatreProfessionalFeeBill', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAdmissionProfilePage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/theater/surgery_professional_fees_cancel.xhtml)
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

  protected saveProfFeeConfig(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: inwardProfessionalBillController.saveProfFeeConfig
    // business logic not yet extracted for saveProfFeeConfig — see eir::uir's module docs
    console.warn("saveProfFeeConfig: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_profFeeCancelConfigDialog(): void {
    (document.getElementById('dlg_profFeeCancelConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_profFeeCancelConfigDialog(): void {
    (document.getElementById('dlg_profFeeCancelConfigDialog') as HTMLDialogElement | null)?.close();
  }
}
