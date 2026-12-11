import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ClinicalEntityControllerApi } from '../api/clinical-entity-controller.api';
import { OpdBillControllerApi } from '../api/opd-bill-controller.api';
import { PatientControllerApi } from '../api/patient-controller.api';

@Component({
  selector: 'app-patient-details-for-addmission',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(widget): call bound to patientController.saveSelected not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="quickSearchPhoneNumber" type="text" formControlName="quickSearchPhoneNumber" class="form-control-sm mx-1" placeholder="Phone Number" />
      <!-- TODO(widget-attributes): attributes bound to quickSearchPhoneNumber not reproduced: onfocus -->
      <!-- TODO(widget): call bound to patientController.quickSearchPatientLongPhoneNumber not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to patientController.quickSearchNewPatient not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to patientController.quickSearchPatientList not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to cc.attrs.controller.patientAllergies not emitted: repeat_source_unproven -->
      <!-- TODO(p:ajax event= process=&#64;this update=viewPatient editPatient btnDone edit) bound to offset:2315: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton alt=Save Patient Details class=ui-button-success event=action process=ptImp update=ptImp) bound to patientController.saveSelected: ajax_attribute_unsupported:alt -->
      <!-- TODO(p:commandButton event=action process=btnSearchbyPhoneNo txtQuickSearchPhoneNumber update=ptImp selectPatient editPatient viewPatient ptAl #&#123;cc.attrs.extraUpdateIds&#125;) bound to patientController.quickSearchPatientLongPhoneNumber: ajax_process_target_unresolved:btnSearchbyPhoneNo -->
      <!-- TODO(p:commandButton event=action process=btnAddNewPatient update=ptImp selectPatient editPatient viewPatient) bound to patientController.quickSearchNewPatient: ajax_process_target_unresolved:btnAddNewPatient -->
      <!-- TODO(p:commandButton event=action process=btnSelectPt tblPatients update=:#&#123;p:resolveFirstComponentWithId(&#39;ptImp&#39;,view).clientId&#125; #&#123;cc.attrs.extraUpdateIds&#125;) bound to patientController.selectQuickOneFromQuickSearchPatient: ajax_process_target_unresolved:btnSelectPt -->
      <!-- TODO(p:ajax event= process=cmbTitle update=cmbSex) bound to offset:7241: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change process=cmbTitle update=cmbSex) bound to offset:7241: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=blur process=&#64;this update=dpDob) bound to offset:10038: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=blur process=&#64;this update=dpDob) bound to offset:10786: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=blur process=&#64;this update=dpDob) bound to offset:11432: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=dateSelect process=&#64;this update=year month day) bound to offset:12072: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change process=&#64;this update=pnlAllergyEntry) bound to offset:29780: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=w-100 event=action process=btnAddAllergy selAllergyType pnlAllergyEntry update=ptAl selAllergyType pnlAllergyEntry msg) bound to offset:32295: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action process=btnRemove update=:#&#123;p:resolveClientId(&#39;&#64;id(ptAl)&#39;, view)&#125;) bound to offset:33518: ajax_owner_not_emitted -->
    </form>
  `,
})
export class PatientDetailsForAddmissionComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
    quickSearchPhoneNumber: [''],
  });


  protected clinicalEntityController: { religion: Record<string, string>[]; civilStatus: Record<string, string>[]; bloodGroup: Record<string, string>[]; occupation: Record<string, string>[] } = { religion: [], civilStatus: [], bloodGroup: [], occupation: [] };

  protected opdBillController: { title: Record<string, string>[]; sex: Record<string, string>[] } = { title: [], sex: [] };

  protected patientController: { quickSearchPhoneNumber: string | null; allPatientSpecificLabels: Record<string, string>[] } = { quickSearchPhoneNumber: null, allPatientSpecificLabels: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly clinicalEntityControllerApi: ClinicalEntityControllerApi,
    private readonly opdBillControllerApi: OpdBillControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_unresolved; action method cc.attrs.controller.removePatientAllergy(path): argument binding unproven, no call emitted (source: src/main/webapp/resources/ezcomp/common/patient_details_for_addmission.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_return_type_not_string; action method saveSelected(path): argument binding unproven, no call emitted (source: src/main/webapp/resources/ezcomp/common/patient_details_for_addmission.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.patientControllerApi.getQuickSearchPhoneNumber().subscribe({
      next: (value) => { this.patientController.quickSearchPhoneNumber = value; if (value != null) { this.form.patchValue({ quickSearchPhoneNumber: value }); } },
      error: (error: unknown) => { console.error('patientController.quickSearchPhoneNumber', error); },
    });
    this.opdBillControllerApi.getTitle().subscribe({
      next: (value) => { this.opdBillController.title = value;  },
      error: (error: unknown) => { console.error('opdBillController.title', error); },
    });
    this.opdBillControllerApi.getSex().subscribe({
      next: (value) => { this.opdBillController.sex = value;  },
      error: (error: unknown) => { console.error('opdBillController.sex', error); },
    });
    this.patientControllerApi.getAllPatientSpecificLabels().subscribe({
      next: (value) => { this.patientController.allPatientSpecificLabels = value;  },
      error: (error: unknown) => { console.error('patientController.allPatientSpecificLabels', error); },
    });
    this.clinicalEntityControllerApi.getReligion().subscribe({
      next: (value) => { this.clinicalEntityController.religion = value;  },
      error: (error: unknown) => { console.error('clinicalEntityController.religion', error); },
    });
    this.clinicalEntityControllerApi.getCivilStatus().subscribe({
      next: (value) => { this.clinicalEntityController.civilStatus = value;  },
      error: (error: unknown) => { console.error('clinicalEntityController.civilStatus', error); },
    });
    this.clinicalEntityControllerApi.getBloodGroup().subscribe({
      next: (value) => { this.clinicalEntityController.bloodGroup = value;  },
      error: (error: unknown) => { console.error('clinicalEntityController.bloodGroup', error); },
    });
    this.clinicalEntityControllerApi.getOccupation().subscribe({
      next: (value) => { this.clinicalEntityController.occupation = value;  },
      error: (error: unknown) => { console.error('clinicalEntityController.occupation', error); },
    });
  }
}
