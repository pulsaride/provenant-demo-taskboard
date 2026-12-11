import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { AntibioticControllerApi } from '../api/antibiotic-controller.api';
import { InvestigationCategoryControllerApi } from '../api/investigation-category-controller.api';
import { InvestigationControllerApi } from '../api/investigation-controller.api';
import { InvestigationItemControllerApi } from '../api/investigation-item-controller.api';
import { InvestigationTubeControllerApi } from '../api/investigation-tube-controller.api';
import { ItemControllerApi } from '../api/item-controller.api';
import { LabReportExportImportControllerApi } from '../api/lab-report-export-import-controller.api';
import { PatientReportControllerApi } from '../api/patient-report-controller.api';
import { ReportFormatControllerApi } from '../api/report-format-controller.api';
import { SampleControllerApi } from '../api/sample-controller.api';
import { PatientReportControllerSendSmsRequest } from '../api/models';

@Component({
  selector: 'app-admin-lims-index',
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520')) {
        <div class="row">
          <div class="col-md-3">
            <div class="ui-panel">
              <div class="ui-panel-titlebar"><span class="ui-panel-title">Manage Lab Services</span></div>
              <div class="ui-panel-content">
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToManageInvestigationCategoris()" [disabled]="submitting()">Manage Categories</button>
                <button type="button" (click)="navigateToManageContainers()" [disabled]="submitting()">Manage Containers</button>
                <button type="button" (click)="navigateToManageSpecimens()" [disabled]="submitting()">Manage Specimens</button>
                <button type="button" (click)="navigateToManageAntibiotics()" [disabled]="submitting()">Manage Antibiotics</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToAddInvestigation()" [disabled]="submitting()">Add Investigation</button>
                <button type="button" (click)="navigateToListInvestigation()" [disabled]="submitting()">List Investigation</button>
                <button type="button" (click)="navigateToListReportFormats()" [disabled]="submitting()">List Report Formats</button>
                <button type="button" (click)="navigateToMultipleInvestigationUpdate()" [disabled]="submitting()">Multiple Investigation Update</button>
                <button type="button" (click)="navigateToInvestigationFees()" [disabled]="submitting()">Investigation Fees</button>
                <button type="button" (click)="navigateToInvestigations()" [disabled]="submitting()">Manage Investigations</button>
                <button type="button" (click)="navigateToInvestigationFormat()" [disabled]="submitting()">Upload Investigations</button>
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToEditPathologyFormat()" [disabled]="submitting()">Pathology Formats</button>
                <button type="button" (click)="navigateToReportTemplateImageUpload()" [disabled]="submitting()">Report Template Image Upload</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToListAllItems()" [disabled]="submitting()">Item List</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="makeAllInvestigationsAndItemsToMachIxDetails()" [disabled]="submitting()">Make All to Match Investigation </button>
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Lab Report Format Upload</button>
                <button type="button" (click)="listAllIxs()" [disabled]="submitting()">Report Samples</button>
                <button type="button" (click)="navigateToAddInvestigationForLabForExport()" [disabled]="submitting()">To Export</button>
                <button type="button" (click)="toUploadJsonToCreateAnInvestigation()" [disabled]="submitting()">Upload Investigations</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToManageInvestigationsForDevelopers()" [disabled]="submitting()">Investigation List</button>
                <button type="button" (click)="reloadItemsFromDatabase()" [disabled]="submitting()">Reload Items from Database</button>
                <button type="button" (click)="navigateToAddInvestigationForLab()" [disabled]="submitting()">Add New Investigation</button>
                <button type="button" (click)="navigateToListInvestigation()" [disabled]="submitting()">Investigation List</button>
                <button type="button" (click)="navigateToListInvestigation()" [disabled]="submitting()">Report Format Names</button>
                <button type="button" (click)="navigateToAddInvestigationForLab()" [disabled]="submitting()">Add New Investigation</button>
                <button type="button" (click)="navigateToListInvestigation()" [disabled]="submitting()">Investigation List</button>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="smsNumber" type="text" formControlName="smsNumber" />
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="smsMessage" type="text" formControlName="smsMessage" />
                <button type="button" (click)="sendSms()" [disabled]="submitting()">Send Message</button>
                <button type="button" (click)="listAllIxs()" [disabled]="submitting()">Report Samples</button>
                <button type="button" (click)="navigateToAddInvestigationForLabForExport()" [disabled]="submitting()">To Export</button>
                <button type="button" (click)="toUploadJsonToCreateAnInvestigation()" [disabled]="submitting()">Upload Investigations</button>
                <button type="button" (click)="navigateToInvestigations()" [disabled]="submitting()">Investigations</button>
                <button type="button" (click)="navigateToInvestigationFees()" [disabled]="submitting()">Investigation Fees</button>
                <button type="button" (click)="navigateToOpdServiceCategory()" [disabled]="submitting()">Service Categories</button>
                <button type="button" (click)="navigateToOpdServiceSubCategory()" [disabled]="submitting()">Service Subcategories</button>
                <button type="button" (click)="navigateToOpdService()" [disabled]="submitting()">Service</button>
                <button type="button" (click)="navigateToInwardService()" [disabled]="submitting()">Inward Service</button>
                <button type="button" (click)="navigateToTheatreService()" [disabled]="submitting()">Theatre Service</button>
                <button type="button" (click)="navigateToRelationships()" [disabled]="submitting()">Relationships</button>
                <button type="button" (click)="navigateToReligion()" [disabled]="submitting()">Religions</button>
                <button type="button" (click)="navigateToReligion()" [disabled]="submitting()">Nationalities</button>
                <button type="button" (click)="navigateToOpdListToRemove()" [disabled]="submitting()">Bulk Delete of Services</button>
                <button type="button" (click)="navigateToItemBulkDelete()" [disabled]="submitting()">Bulk Un-Delete of Services</button>
                <button type="button" (click)="navigateToRelationships()" [disabled]="submitting()">Relationships</button>
                <button type="button" (click)="navigateToFormFormatCategory()" [disabled]="submitting()">Forms</button>
                <button type="button" (click)="navigateToFormFormat()" [disabled]="submitting()">Form Format</button>
                <button type="button" (click)="navigateToMetaDataSuperCategory()" [disabled]="submitting()">Categories</button>
              </div>
            </div>
          </div>
          <div class="col-md-9"></div>
        </div>
      }
      <button type="button" routerLink="/analyzer-test">analyzer-test</button>
      <button type="button" routerLink="/check-sms">check-sms</button>
      <button type="button" routerLink="/create-items-for-new-institution">create-items-for-new-institution</button>
      <button type="button" routerLink="/department-machine">department-machine</button>
      <button type="button" routerLink="/import-report-format">import-report-format</button>
      <button type="button" routerLink="/lims-report-template">lims-report-template</button>
      <button type="button" routerLink="/machine">machine</button>
      <button type="button" routerLink="/report-samples">report-samples</button>
      <button type="button" routerLink="/report-template-availability">report-template-availability</button>
      <button type="button" routerLink="/report-template-names">report-template-names</button>
      <button type="button" routerLink="/sample-component">sample-component</button>
      <button type="button" routerLink="/setup">setup</button>
      <button type="button" routerLink="/upload-lab-items">upload-lab-items</button>
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:730: ajax_owner_not_emitted -->
    </form>
  `,
})
export class AdminLimsIndexComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    smsNumber: [''],
    smsMessage: [''],
  });


  protected patientReportController: { smsNumber: string | null; smsMessage: string | null } = { smsNumber: null, smsMessage: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly antibioticControllerApi: AntibioticControllerApi,
    private readonly investigationCategoryControllerApi: InvestigationCategoryControllerApi,
    private readonly investigationControllerApi: InvestigationControllerApi,
    private readonly investigationItemControllerApi: InvestigationItemControllerApi,
    private readonly investigationTubeControllerApi: InvestigationTubeControllerApi,
    private readonly itemControllerApi: ItemControllerApi,
    private readonly labReportExportImportControllerApi: LabReportExportImportControllerApi,
    private readonly patientReportControllerApi: PatientReportControllerApi,
    private readonly reportFormatControllerApi: ReportFormatControllerApi,
    private readonly sampleControllerApi: SampleControllerApi,
  ) {}
  // TODO(nav): outcome "create_items_for_new_institution" unresolved: target_view_not_captured (source: src/main/webapp/admin/lims/index.xhtml@10177)
  // TODO(nav): outcome "/admin/lims/lab_item_master.xhtml?faces-redirect=true" unresolved: target_view_not_captured (source: src/main/webapp/admin/lims/index.xhtml@13958)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-admin-lims-index-xhtml');
    this.patientReportControllerApi.getSmsNumber().subscribe({
      next: (value) => { this.patientReportController.smsNumber = value; if (value != null) { this.form.patchValue({ smsNumber: value }); } },
      error: (error: unknown) => { console.error('patientReportController.smsNumber', error); },
    });
    this.patientReportControllerApi.getSmsMessage().subscribe({
      next: (value) => { this.patientReportController.smsMessage = value; if (value != null) { this.form.patchValue({ smsMessage: value }); } },
      error: (error: unknown) => { console.error('patientReportController.smsMessage', error); },
    });
  }

  protected navigateToManageInvestigationCategoris(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationCategoryControllerApi.navigateToManageInvestigationCategoris().subscribe({
      next: () => {
        void this.router.navigateByUrl('/manage-categories');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageInvestigationCategoris', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageContainers(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationTubeControllerApi.navigateToManageContainers().subscribe({
      next: () => {
        void this.router.navigateByUrl('/manage-containers');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageContainers', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageSpecimens(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.sampleControllerApi.navigateToManageSpecimens().subscribe({
      next: () => {
        void this.router.navigateByUrl('/manage-specimens');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageSpecimens', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageAntibiotics(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.antibioticControllerApi.navigateToManageAntibiotics().subscribe({
      next: () => {
        void this.router.navigateByUrl('/manage-antibiotics');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageAntibiotics', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAddInvestigation(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationControllerApi.navigateToAddInvestigation().subscribe({
      next: () => {
        void this.router.navigateByUrl('/lims-investigation');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAddInvestigation', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListInvestigation(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationControllerApi.navigateToListInvestigation().subscribe({
      next: () => {
        void this.router.navigateByUrl('/lims-investigation-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListInvestigation', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListReportFormats(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationControllerApi.navigateToListReportFormats().subscribe({
      next: () => {
        void this.router.navigateByUrl('/report-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListReportFormats', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToMultipleInvestigationUpdate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationControllerApi.navigateToMultipleInvestigationUpdate().subscribe({
      next: () => {
        void this.router.navigateByUrl('/multiple-investigation-update');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToMultipleInvestigationUpdate', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInvestigationFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationCategoryControllerApi.navigateToInvestigationFees().subscribe({
      next: () => {
        void this.router.navigateByUrl('/investigation-fee');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInvestigationFees', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInvestigations(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationCategoryControllerApi.navigateToInvestigations().subscribe({
      next: () => {
        void this.router.navigateByUrl('/manage-investigation');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInvestigations', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInvestigationFormat(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/lims/index.xhtml)
    this.investigationCategoryControllerApi.navigateToInvestigationFormat().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInvestigationFormat', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToEditPathologyFormat(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationControllerApi.navigateToEditPathologyFormat().subscribe({
      next: () => {
        void this.router.navigateByUrl('/pathology-format');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToEditPathologyFormat', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReportTemplateImageUpload(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportFormatControllerApi.navigateToReportTemplateImageUpload().subscribe({
      next: () => {
        void this.router.navigateByUrl('/report-template-image-upload');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToReportTemplateImageUpload', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListAllItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemControllerApi.navigateToListAllItems().subscribe({
      next: () => {
        void this.router.navigateByUrl('/item-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListAllItems', error);
        this.submitting.set(false);
      },
    });
  }

  protected makeAllInvestigationsAndItemsToMachIxDetails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationItemControllerApi.makeAllInvestigationsAndItemsToMachIxDetails().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('makeAllInvestigationsAndItemsToMachIxDetails', error);
        this.submitting.set(false);
      },
    });
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.labReportExportImportControllerApi.makeNull().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('makeNull', error);
        this.submitting.set(false);
      },
    });
  }

  protected listAllIxs(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationControllerApi.listAllIxs().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('listAllIxs', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAddInvestigationForLabForExport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationControllerApi.navigateToAddInvestigationForLabForExport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/investigation-list-for-export');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAddInvestigationForLabForExport', error);
        this.submitting.set(false);
      },
    });
  }

  protected toUploadJsonToCreateAnInvestigation(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationItemControllerApi.toUploadJsonToCreateAnInvestigation().subscribe({
      next: () => {
        void this.router.navigateByUrl('/lab-investigation-upload');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toUploadJsonToCreateAnInvestigation', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageInvestigationsForDevelopers(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationControllerApi.navigateToManageInvestigationsForDevelopers().subscribe({
      next: () => {
        void this.router.navigateByUrl('/lab-investigation-list-for-developers');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageInvestigationsForDevelopers', error);
        this.submitting.set(false);
      },
    });
  }

  protected reloadItemsFromDatabase(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemControllerApi.reloadItemsFromDatabase().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('reloadItemsFromDatabase', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAddInvestigationForLab(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationControllerApi.navigateToAddInvestigationForLab().subscribe({
      next: () => {
        void this.router.navigateByUrl('/admin-lims-index');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAddInvestigationForLab', error);
        this.submitting.set(false);
      },
    });
  }

  protected sendSms(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { smsMessage: this.form.getRawValue().smsMessage, smsNumber: this.form.getRawValue().smsNumber } as unknown as PatientReportControllerSendSmsRequest;
    this.patientReportControllerApi.sendSms(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('sendSms', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToOpdServiceCategory(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationCategoryControllerApi.navigateToOpdServiceCategory().subscribe({
      next: () => {
        void this.router.navigateByUrl('/opd-service-category');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToOpdServiceCategory', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToOpdServiceSubCategory(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationCategoryControllerApi.navigateToOpdServiceSubCategory().subscribe({
      next: () => {
        void this.router.navigateByUrl('/opd-service-subcategory');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToOpdServiceSubCategory', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToOpdService(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationCategoryControllerApi.navigateToOpdService().subscribe({
      next: () => {
        void this.router.navigateByUrl('/opd-service');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToOpdService', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInwardService(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationCategoryControllerApi.navigateToInwardService().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-service');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInwardService', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToTheatreService(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationCategoryControllerApi.navigateToTheatreService().subscribe({
      next: () => {
        void this.router.navigateByUrl('/theatre-service');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToTheatreService', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToRelationships(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationCategoryControllerApi.navigateToRelationships().subscribe({
      next: () => {
        void this.router.navigateByUrl('/patients-relationships');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToRelationships', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReligion(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationCategoryControllerApi.navigateToReligion().subscribe({
      next: () => {
        void this.router.navigateByUrl('/religion');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToReligion', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToOpdListToRemove(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationCategoryControllerApi.navigateToOpdListToRemove().subscribe({
      next: () => {
        void this.router.navigateByUrl('/items-opd-service-list-to-remove');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToOpdListToRemove', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToItemBulkDelete(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationCategoryControllerApi.navigateToItemBulkDelete().subscribe({
      next: () => {
        void this.router.navigateByUrl('/item-bulk-un-delete');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToItemBulkDelete', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToFormFormatCategory(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationCategoryControllerApi.navigateToFormFormatCategory().subscribe({
      next: () => {
        void this.router.navigateByUrl('/form-format-category');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToFormFormatCategory', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToFormFormat(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationCategoryControllerApi.navigateToFormFormat().subscribe({
      next: () => {
        void this.router.navigateByUrl('/form-format');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToFormFormat', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToMetaDataSuperCategory(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationCategoryControllerApi.navigateToMetaDataSuperCategory().subscribe({
      next: () => {
        void this.router.navigateByUrl('/metadata-super-category');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToMetaDataSuperCategory', error);
        this.submitting.set(false);
      },
    });
  }
}
