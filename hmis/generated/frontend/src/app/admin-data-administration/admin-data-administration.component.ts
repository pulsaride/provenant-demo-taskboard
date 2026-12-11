import { ChangeDetectionStrategy, Component } from '@angular/core';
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
import { ConversationContext } from '../api/conversation';
import { DataAdministrationControllerApi } from '../api/data-administration-controller.api';
import { DataUploadControllerApi } from '../api/data-upload-controller.api';
import { DatabaseMigrationControllerApi } from '../api/database-migration-controller.api';
import { DesignComponentControllerApi } from '../api/design-component-controller.api';
import { HistoricalRecordControllerApi } from '../api/historical-record-controller.api';
import { ItemBatchArchivalControllerApi } from '../api/item-batch-archival-controller.api';
import { PatientControllerApi } from '../api/patient-controller.api';
import { PatientMergeControllerApi } from '../api/patient-merge-controller.api';
import { ProcessDefinitionControllerApi } from '../api/process-definition-controller.api';
import { ProcessStepActionDefinitionControllerApi } from '../api/process-step-action-definition-controller.api';
import { ProcessStepDefinitionControllerApi } from '../api/process-step-definition-controller.api';
import { ReportTemplateControllerApi } from '../api/report-template-controller.api';
import { ScheduledProcessConfigurationControllerApi } from '../api/scheduled-process-configuration-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';
import { StockHistoryArchivalControllerApi } from '../api/stock-history-archival-controller.api';
import { TemplateComponentControllerApi } from '../api/template-component-controller.api';
import { UploadControllerApi } from '../api/upload-controller.api';
import { WebContentControllerApi } from '../api/web-content-controller.api';
import { WebLanguageControllerApi } from '../api/web-language-controller.api';
import { WebTemplateControllerApi } from '../api/web-template-controller.api';

@Component({
  selector: 'app-admin-data-administration',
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
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Manage Metadata</span></div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-md-3">
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToManageProcessDefinitions()" [disabled]="submitting()">Process Definition</button>
                <button type="button" (click)="navigateToManageProcessStepDefinitions()" [disabled]="submitting()">Process Definition Step</button>
                <button type="button" (click)="navigateToManageProcessStepActionDefinitions()" [disabled]="submitting()">Process Definition Step Action</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToManageScheduledProcessConfigurations()" [disabled]="submitting()">Scheduled Process Configuration</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToUploadMembers()" [disabled]="submitting()">Members</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToAddNewReportTemplate()" [disabled]="submitting()">Add New Template </button>
                <button type="button" (click)="navigateToReportTemplateList()" [disabled]="submitting()">List Templates </button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="toAddNewShortWebContent()" [disabled]="submitting()">Add New Short Contents</button>
                <button type="button" (click)="toAddNewLongWebContent()" [disabled]="submitting()">Add New Long Contents</button>
                <button type="button" (click)="toAddNewWebContent()" [disabled]="submitting()">Add New List Contents</button>
                <button type="button" (click)="toListWebContent()" [disabled]="submitting()">List Web Contents</button>
                <button type="button" (click)="toAddNewUpload()" [disabled]="submitting()">Add Web Image</button>
                <button type="button" (click)="toListUploads()" [disabled]="submitting()">List Images</button>
                <button type="button" (click)="toAddNewWebLanguage()" [disabled]="submitting()">Add Language</button>
                <button type="button" (click)="toListWebLanguage()" [disabled]="submitting()">List Languages</button>
                <button type="button" (click)="navigateToAddNewTemplate()" [disabled]="submitting()">Add New Template</button>
                <button type="button" (click)="navigateToListWebTemplates()" [disabled]="submitting()">List Templates</button>
                <button type="button" (click)="navigateToAddNewTemplateComponent()" [disabled]="submitting()">Add New Template Componant</button>
                <button type="button" (click)="navigateToListTemplateComponent()" [disabled]="submitting()">List Templates Componants</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToAddNewDataEntryForm()" [disabled]="submitting()">Add Data Entry Form</button>
                <button type="button" (click)="navigateToListDataEntryForms()" [disabled]="submitting()">List Data Entry Forms</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToArchiveStockHistory()" [disabled]="submitting()">Archive StockHistory</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToArchiveItemBatch()" [disabled]="submitting()">Archive ItemBatch</button>
                <button type="button" class="w-100 ui-button-warning" (click)="navigateToHistoricalRecordGenerate()" [disabled]="submitting()">Generate Historical Record</button>
                <button type="button" class="w-100 ui-button-success" (click)="navigateToHistoricalRecordList()" [disabled]="submitting()">Historical Record List</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="toSearchBills()" [disabled]="submitting()">Search Any Bill</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToListBillsWithErrors()" [disabled]="submitting()">Bills with Errors</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="toListAllBills()" [disabled]="submitting()">List All Bills</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="toListAllPayments()" [disabled]="submitting()">List All Payments</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToConvertOldPatientPhoneNumbers()" [disabled]="submitting()">Convert Phone Number</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToPatientDataManagement()" [disabled]="submitting()">Patient Data Management</button>
                <button type="button" (click)="navigateToInactivePatients()" [disabled]="submitting()">Inactive Patients</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToCheckMissingFields()" [disabled]="submitting()">Update Database Structure</button>
                <button type="button" (click)="navigateToDatabaseMigration()" [disabled]="submitting()">Database Migration</button>
                <button type="button" (click)="navigateToDownloadLogFiles()" [disabled]="submitting()">To Download Log Files</button>
                <button type="button" (click)="navigateToReportExecutionLogs()" [disabled]="submitting()">Process Execution Logs</button>
                <button type="button" (click)="navigateToNameToCode()" [disabled]="submitting()">Name To Code</button>
                <!-- TODO(ui_text): command_text_not_carried -->
                <button type="button" class="ui-button-danger w-100 m-1" (click)="causeError()" [disabled]="submitting()">Test Error Handling</button>
              </div>
              <div class="col-md-9"></div>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/admin-functions" [queryParams]="conversation.carried()">admin-functions</button>
      <button type="button" routerLink="/all-audit-events" [queryParams]="conversation.carried()">all-audit-events</button>
      <button type="button" routerLink="/config-option-changes" [queryParams]="conversation.carried()">config-option-changes</button>
      <button type="button" routerLink="/config-option-events" [queryParams]="conversation.carried()">config-option-events</button>
      <button type="button" routerLink="/data-admin-downloads" [queryParams]="conversation.carried()">data-admin-downloads</button>
      <button type="button" routerLink="/items-and-fees" [queryParams]="conversation.carried()">items-and-fees</button>
      <button type="button" routerLink="/report-analytics" [queryParams]="conversation.carried()">report-analytics</button>
      <button type="button" routerLink="/report-execution-logs" [queryParams]="conversation.carried()">report-execution-logs</button>
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:742: ajax_owner_not_emitted -->
    </form>
  `,
})
export class AdminDataAdministrationComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly dataAdministrationControllerApi: DataAdministrationControllerApi,
    private readonly dataUploadControllerApi: DataUploadControllerApi,
    private readonly databaseMigrationControllerApi: DatabaseMigrationControllerApi,
    private readonly designComponentControllerApi: DesignComponentControllerApi,
    private readonly historicalRecordControllerApi: HistoricalRecordControllerApi,
    private readonly itemBatchArchivalControllerApi: ItemBatchArchivalControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
    private readonly patientMergeControllerApi: PatientMergeControllerApi,
    private readonly processDefinitionControllerApi: ProcessDefinitionControllerApi,
    private readonly processStepActionDefinitionControllerApi: ProcessStepActionDefinitionControllerApi,
    private readonly processStepDefinitionControllerApi: ProcessStepDefinitionControllerApi,
    private readonly reportTemplateControllerApi: ReportTemplateControllerApi,
    private readonly scheduledProcessConfigurationControllerApi: ScheduledProcessConfigurationControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
    private readonly stockHistoryArchivalControllerApi: StockHistoryArchivalControllerApi,
    private readonly templateComponentControllerApi: TemplateComponentControllerApi,
    private readonly uploadControllerApi: UploadControllerApi,
    private readonly webContentControllerApi: WebContentControllerApi,
    private readonly webLanguageControllerApi: WebLanguageControllerApi,
    private readonly webTemplateControllerApi: WebTemplateControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-data-admin-admin-data-administration-xhtml');
  }

  protected navigateToManageProcessDefinitions(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.processDefinitionControllerApi.navigateToManageProcessDefinitions().subscribe({
      next: () => {
        void this.router.navigateByUrl('/admin-process-definitions');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageProcessDefinitions', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageProcessStepDefinitions(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.processStepDefinitionControllerApi.navigateToManageProcessStepDefinitions().subscribe({
      next: () => {
        void this.router.navigateByUrl('/admin-process-step-definitions');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageProcessStepDefinitions', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageProcessStepActionDefinitions(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.processStepActionDefinitionControllerApi.navigateToManageProcessStepActionDefinitions().subscribe({
      next: () => {
        void this.router.navigateByUrl('/admin-process-step-action-definitions');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageProcessStepActionDefinitions', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageScheduledProcessConfigurations(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.scheduledProcessConfigurationControllerApi.navigateToManageScheduledProcessConfigurations().subscribe({
      next: () => {
        void this.router.navigateByUrl('/scheduled-process-configurations');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageScheduledProcessConfigurations', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToUploadMembers(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.dataUploadControllerApi.navigateToUploadMembers().subscribe({
      next: () => {
        void this.router.navigateByUrl('/upload-members');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToUploadMembers', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAddNewReportTemplate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportTemplateControllerApi.navigateToAddNewReportTemplate().subscribe({
      next: () => {
        void this.router.navigateByUrl('/data-admin-report-template');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAddNewReportTemplate', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReportTemplateList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportTemplateControllerApi.navigateToReportTemplateList().subscribe({
      next: () => {
        void this.router.navigateByUrl('/report-template-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToReportTemplateList', error);
        this.submitting.set(false);
      },
    });
  }

  protected toAddNewShortWebContent(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/dataAdmin/admin_data_administration.xhtml)
    this.webContentControllerApi.toAddNewShortWebContent().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toAddNewShortWebContent', error);
        this.submitting.set(false);
      },
    });
  }

  protected toAddNewLongWebContent(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/dataAdmin/admin_data_administration.xhtml)
    this.webContentControllerApi.toAddNewLongWebContent().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toAddNewLongWebContent', error);
        this.submitting.set(false);
      },
    });
  }

  protected toAddNewWebContent(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.webContentControllerApi.toAddNewWebContent().subscribe({
      next: () => {
        void this.router.navigateByUrl('/web-content');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toAddNewWebContent', error);
        this.submitting.set(false);
      },
    });
  }

  protected toListWebContent(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.webContentControllerApi.toListWebContent().subscribe({
      next: () => {
        void this.router.navigateByUrl('/web-contents');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toListWebContent', error);
        this.submitting.set(false);
      },
    });
  }

  protected toAddNewUpload(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.uploadControllerApi.toAddNewUpload().subscribe({
      next: () => {
        void this.router.navigateByUrl('/webcontent-upload');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toAddNewUpload', error);
        this.submitting.set(false);
      },
    });
  }

  protected toListUploads(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.uploadControllerApi.toListUploads().subscribe({
      next: () => {
        void this.router.navigateByUrl('/webcontent-uploads');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toListUploads', error);
        this.submitting.set(false);
      },
    });
  }

  protected toAddNewWebLanguage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.webLanguageControllerApi.toAddNewWebLanguage().subscribe({
      next: () => {
        void this.router.navigateByUrl('/web-language');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toAddNewWebLanguage', error);
        this.submitting.set(false);
      },
    });
  }

  protected toListWebLanguage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.webLanguageControllerApi.toListWebLanguage().subscribe({
      next: () => {
        void this.router.navigateByUrl('/web-languages');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toListWebLanguage', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAddNewTemplate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.webTemplateControllerApi.navigateToAddNewTemplate().subscribe({
      next: () => {
        void this.router.navigateByUrl('/webcontent-template');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAddNewTemplate', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListWebTemplates(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.webTemplateControllerApi.navigateToListWebTemplates().subscribe({
      next: () => {
        void this.router.navigateByUrl('/templates');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListWebTemplates', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAddNewTemplateComponent(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.templateComponentControllerApi.navigateToAddNewTemplateComponent().subscribe({
      next: () => {
        void this.router.navigateByUrl('/template-component');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAddNewTemplateComponent', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListTemplateComponent(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.templateComponentControllerApi.navigateToListTemplateComponent().subscribe({
      next: () => {
        void this.router.navigateByUrl('/template-components');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListTemplateComponent', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAddNewDataEntryForm(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.designComponentControllerApi.navigateToAddNewDataEntryForm().subscribe({
      next: () => {
        void this.router.navigateByUrl('/forms-data-entry-form');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAddNewDataEntryForm', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListDataEntryForms(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.designComponentControllerApi.navigateToListDataEntryForms().subscribe({
      next: () => {
        void this.router.navigateByUrl('/data-entry-forms');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListDataEntryForms', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToArchiveStockHistory(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.stockHistoryArchivalControllerApi.navigateToArchiveStockHistory().subscribe({
      next: () => {
        void this.router.navigateByUrl('/archive-stock-history');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToArchiveStockHistory', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToArchiveItemBatch(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemBatchArchivalControllerApi.navigateToArchiveItemBatch().subscribe({
      next: () => {
        void this.router.navigateByUrl('/archive-item-batch');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToArchiveItemBatch', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToHistoricalRecordGenerate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.historicalRecordControllerApi.navigateToHistoricalRecordGenerate().subscribe({
      next: () => {
        void this.router.navigateByUrl('/historical-record-generate');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToHistoricalRecordGenerate', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToHistoricalRecordList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.historicalRecordControllerApi.navigateToHistoricalRecordList().subscribe({
      next: () => {
        void this.router.navigateByUrl('/historical-record-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToHistoricalRecordList', error);
        this.submitting.set(false);
      },
    });
  }

  protected toSearchBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.toSearchBills().subscribe({
      next: () => {
        void this.router.navigateByUrl('/search-bill');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toSearchBills', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListBillsWithErrors(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.navigateToListBillsWithErrors().subscribe({
      next: () => {
        void this.router.navigateByUrl('/bills-with-errors');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListBillsWithErrors', error);
        this.submitting.set(false);
      },
    });
  }

  protected toListAllBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.toListAllBills().subscribe({
      next: () => {
        void this.router.navigateByUrl('/list-bills');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toListAllBills', error);
        this.submitting.set(false);
      },
    });
  }

  protected toListAllPayments(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.searchControllerApi.toListAllPayments().subscribe({
      next: () => {
        void this.router.navigateByUrl('/list-payments');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toListAllPayments', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToConvertOldPatientPhoneNumbers(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientControllerApi.navigateToConvertOldPatientPhoneNumbers().subscribe({
      next: () => {
        void this.router.navigateByUrl('/phone-number-converter');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToConvertOldPatientPhoneNumbers', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPatientDataManagement(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientMergeControllerApi.navigateToPatientDataManagement().subscribe({
      next: () => {
        void this.router.navigateByUrl('/patient-data-management');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPatientDataManagement', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInactivePatients(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/dataAdmin/admin_data_administration.xhtml)
    // TODO(nav): outcome "/admin/patients/inactive_patients?faces-redirect=true" -> /inactive-patients; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/dataAdmin/admin_data_administration.xhtml)
    this.patientControllerApi.navigateToInactivePatients().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInactivePatients', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCheckMissingFields(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.dataAdministrationControllerApi.navigateToCheckMissingFields().subscribe({
      next: () => {
        void this.router.navigateByUrl('/missing-database-fields');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCheckMissingFields', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDatabaseMigration(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome "/admin/database_migration?faces-redirect=true" -> /database-migration; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/dataAdmin/admin_data_administration.xhtml)
    // TODO(nav): outcome "/index1?faces-redirect=true" -> /index1; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/dataAdmin/admin_data_administration.xhtml)
    this.databaseMigrationControllerApi.navigateToDatabaseMigration().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDatabaseMigration', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDownloadLogFiles(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.dataAdministrationControllerApi.navigateToDownloadLogFiles().subscribe({
      next: () => {
        void this.router.navigateByUrl('/download-log-files');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDownloadLogFiles', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReportExecutionLogs(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome "/dataAdmin/report_execution_logs?faces-redirect=true" unresolved: target_view_not_captured (source: src/main/webapp/dataAdmin/admin_data_administration.xhtml)
    this.dataAdministrationControllerApi.navigateToReportExecutionLogs().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToReportExecutionLogs', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToNameToCode(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.dataAdministrationControllerApi.navigateToNameToCode().subscribe({
      next: () => {
        void this.router.navigateByUrl('/name-to-code');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToNameToCode', error);
        this.submitting.set(false);
      },
    });
  }

  protected causeError(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.dataAdministrationControllerApi.causeError().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('causeError', error);
        this.submitting.set(false);
      },
    });
  }
}
