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
import { AdmissionChargeItemControllerApi } from '../api/admission-charge-item-controller.api';
import { AdmissionNumberControllerApi } from '../api/admission-number-controller.api';
import { AdmissionTypeControllerApi } from '../api/admission-type-controller.api';
import { AppointmentScheduleTemplateControllerApi } from '../api/appointment-schedule-template-controller.api';
import { DocumentTemplateControllerApi } from '../api/document-template-controller.api';
import { FeeMarginAllowedControllerApi } from '../api/fee-margin-allowed-controller.api';
import { InpatientPackageControllerApi } from '../api/inpatient-package-controller.api';
import { InwardDiscountMatrixControllerApi } from '../api/inward-discount-matrix-controller.api';
import { InwardPriceAdjustmntControllerApi } from '../api/inward-price-adjustmnt-controller.api';
import { TimedItemControllerApi } from '../api/timed-item-controller.api';
import { UploadControllerApi } from '../api/upload-controller.api';

@Component({
  selector: 'app-inward-administration',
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
          <div class="col-3">
            <div class="ui-panel">
              <div class="ui-panel-titlebar"><span class="ui-panel-title">Manage Inpatient Services</span></div>
              <div class="ui-panel-content">
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToManageAdmissionTypes()" [disabled]="submitting()">Admission Types </button>
                <button type="button" (click)="navigateToManageAdmissionCharges()" [disabled]="submitting()">Automatic Admission Charges</button>
                <button type="button" (click)="navigateToManageAdmissionNumbers()" [disabled]="submitting()">BHT Number Management</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToManageInpatientPackagesFromMenu()" [disabled]="submitting()">Manage Inpatient Packages </button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <button type="button" (click)="prepareAdd()" [disabled]="submitting()">Time-based Services</button>
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="prepareRoomCategoryPriceMatrixPage()" [disabled]="submitting()">Inward Price Adjustment - Room Facility Category  </button>
                <button type="button" (click)="preparedAdd()" [disabled]="submitting()">Inward Price Adjustment - Service  </button>
                <button type="button" (click)="preparedAdd()" [disabled]="submitting()">Inward Price Adjustment - Investigation  </button>
                <button type="button" (click)="preparedAdd()" [disabled]="submitting()">Inward Price Adjustment - Pharmacy  </button>
                <button type="button" (click)="preparedAdd()" [disabled]="submitting()">Inward Price Adjustment - Store  </button>
                <button type="button" (click)="navigateToManageFeeMarginAllowed()" [disabled]="submitting()">Service Charge Allowed - Fee Update  </button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToDiscountMatrixServiceInvestigation()" [disabled]="submitting()">Inward Discount Matrix - Services and Investigations</button>
                <button type="button" (click)="navigateToDiscountMatrixPharmacy()" [disabled]="submitting()">Inward Discount Matrix - Pharmacy</button>
                <button type="button" (click)="navigateToDiscountMatrixRoomCharges()" [disabled]="submitting()">Inward Discount Matrix - Room Facility Charges</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <span class="fw-bold text-muted small mt-1">Diagnosis Cards</span>
                <button type="button" (click)="navigateToAddDiagnosisCardTemplate()" [disabled]="submitting()">Add Diagnosis Card Template </button>
                <button type="button" (click)="navigateToListDiagnosisCardTemplates()" [disabled]="submitting()">List Diagnosis Card Templates </button>
                <span class="fw-bold text-muted small mt-2">Letters</span>
                <button type="button" (click)="navigateToAddLetterTemplate()" [disabled]="submitting()">Add Letter Template </button>
                <button type="button" (click)="navigateToListLetterTemplates()" [disabled]="submitting()">List Letter Templates </button>
                <span class="fw-bold text-muted small mt-2">Covering Letters</span>
                <button type="button" (click)="navigateToAddCoveringLetterTemplate()" [disabled]="submitting()">Add Covering Letter Template </button>
                <button type="button" (click)="navigateToListCoveringLetterTemplates()" [disabled]="submitting()">List Covering Letter Templates </button>
                <span class="fw-bold text-muted small mt-2">Legacy Uploaded Templates</span>
                <button type="button" (click)="toAddNewDiagnosisCardTemplateUpload()" [disabled]="submitting()">Add Uploaded Diagnosis Card Template </button>
                <button type="button" (click)="toListDiagnosisCardUploads()" [disabled]="submitting()">List Uploaded Diagnosis Card Templates </button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToManageTemplates()" [disabled]="submitting()">Appointment Schedule Templates</button>
                <button type="button" (click)="navigateToManageDateOverrides()" [disabled]="submitting()">Appointment Date Overrides</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): command_text_not_carried -->
              </div>
            </div>
          </div>
          <div class="col-9"></div>
        </div>
      }
      <button type="button" routerLink="/clinical-procedures" [queryParams]="conversation.carried()">clinical-procedures</button>
      <button type="button" routerLink="/inward-admission-edit" [queryParams]="conversation.carried()">inward-admission-edit</button>
      <button type="button" routerLink="/inward-charge-type-labels" [queryParams]="conversation.carried()">inward-charge-type-labels</button>
      <button type="button" routerLink="/inward-price-adjustment-investigation" [queryParams]="conversation.carried()">inward-price-adjustment-investigation</button>
      <button type="button" routerLink="/inward-price-adjustment-pharmacy" [queryParams]="conversation.carried()">inward-price-adjustment-pharmacy</button>
      <button type="button" routerLink="/inward-price-adjustment-room-category" [queryParams]="conversation.carried()">inward-price-adjustment-room-category</button>
      <button type="button" routerLink="/inward-price-adjustment-service" [queryParams]="conversation.carried()">inward-price-adjustment-service</button>
      <button type="button" routerLink="/inward-price-adjustment-store" [queryParams]="conversation.carried()">inward-price-adjustment-store</button>
      <button type="button" routerLink="/inward-room" [queryParams]="conversation.carried()">inward-room</button>
      <button type="button" routerLink="/inward-room-category" [queryParams]="conversation.carried()">inward-room-category</button>
      <button type="button" routerLink="/inward-room-facility" [queryParams]="conversation.carried()">inward-room-facility</button>
      <button type="button" routerLink="/inward-surgery-type" [queryParams]="conversation.carried()">inward-surgery-type</button>
      <button type="button" routerLink="/inward-timed-item" [queryParams]="conversation.carried()">inward-timed-item</button>
      <button type="button" routerLink="/inward-timed-item-category" [queryParams]="conversation.carried()">inward-timed-item-category</button>
      <button type="button" routerLink="/inward-timed-item-fee" [queryParams]="conversation.carried()">inward-timed-item-fee</button>
      <button type="button" routerLink="/surgeries-upload" [queryParams]="conversation.carried()">surgeries-upload</button>
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:711: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=w-100 event=action) bound to offset:4710: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=w-100 event=action) bound to timedItemController.prepareAdd: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=w-100 event=action) bound to offset:5159: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=w-100 event=action) bound to offset:5343: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=w-100 event=action) bound to offset:5517: ajax_owner_not_emitted -->
    </form>
  `,
})
export class InwardAdministrationComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly admissionChargeItemControllerApi: AdmissionChargeItemControllerApi,
    private readonly admissionNumberControllerApi: AdmissionNumberControllerApi,
    private readonly admissionTypeControllerApi: AdmissionTypeControllerApi,
    private readonly appointmentScheduleTemplateControllerApi: AppointmentScheduleTemplateControllerApi,
    private readonly documentTemplateControllerApi: DocumentTemplateControllerApi,
    private readonly feeMarginAllowedControllerApi: FeeMarginAllowedControllerApi,
    private readonly inpatientPackageControllerApi: InpatientPackageControllerApi,
    private readonly inwardDiscountMatrixControllerApi: InwardDiscountMatrixControllerApi,
    private readonly inwardPriceAdjustmntControllerApi: InwardPriceAdjustmntControllerApi,
    private readonly timedItemControllerApi: TimedItemControllerApi,
    private readonly uploadControllerApi: UploadControllerApi,
  ) {}
  // TODO(nav): outcome "/inward/?faces-redirect=true" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_administration.xhtml@10547)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-administration-xhtml');
  }

  protected navigateToManageAdmissionTypes(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.admissionTypeControllerApi.navigateToManageAdmissionTypes().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-admission-type');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageAdmissionTypes', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageAdmissionCharges(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.admissionChargeItemControllerApi.navigateToManageAdmissionCharges().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-admission-charge-item');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageAdmissionCharges', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageAdmissionNumbers(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.admissionNumberControllerApi.navigateToManageAdmissionNumbers().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-admission-number-management');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageAdmissionNumbers', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageInpatientPackagesFromMenu(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inpatientPackageControllerApi.navigateToManageInpatientPackagesFromMenu().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-inpatient-package');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageInpatientPackagesFromMenu', error);
        this.submitting.set(false);
      },
    });
  }

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.timedItemControllerApi.prepareAdd().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('prepareAdd', error);
        this.submitting.set(false);
      },
    });
  }

  protected prepareRoomCategoryPriceMatrixPage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inwardPriceAdjustmntControllerApi.prepareRoomCategoryPriceMatrixPage().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('prepareRoomCategoryPriceMatrixPage', error);
        this.submitting.set(false);
      },
    });
  }

  protected preparedAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inwardPriceAdjustmntControllerApi.preparedAdd().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('preparedAdd', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageFeeMarginAllowed(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.feeMarginAllowedControllerApi.navigateToManageFeeMarginAllowed().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-fee-margin-allowed');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageFeeMarginAllowed', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDiscountMatrixServiceInvestigation(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inwardDiscountMatrixControllerApi.navigateToDiscountMatrixServiceInvestigation().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-discount-matrix-service-investigation');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDiscountMatrixServiceInvestigation', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDiscountMatrixPharmacy(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inwardDiscountMatrixControllerApi.navigateToDiscountMatrixPharmacy().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-discount-matrix-pharmacy');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDiscountMatrixPharmacy', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToDiscountMatrixRoomCharges(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inwardDiscountMatrixControllerApi.navigateToDiscountMatrixRoomCharges().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-discount-matrix-room-charges');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDiscountMatrixRoomCharges', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAddDiagnosisCardTemplate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.documentTemplateControllerApi.navigateToAddDiagnosisCardTemplate().subscribe({
      next: () => {
        void this.router.navigateByUrl('/document-template');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAddDiagnosisCardTemplate', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListDiagnosisCardTemplates(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.documentTemplateControllerApi.navigateToListDiagnosisCardTemplates().subscribe({
      next: () => {
        void this.router.navigateByUrl('/document-templates');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListDiagnosisCardTemplates', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAddLetterTemplate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.documentTemplateControllerApi.navigateToAddLetterTemplate().subscribe({
      next: () => {
        void this.router.navigateByUrl('/document-template');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAddLetterTemplate', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListLetterTemplates(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.documentTemplateControllerApi.navigateToListLetterTemplates().subscribe({
      next: () => {
        void this.router.navigateByUrl('/document-templates');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListLetterTemplates', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAddCoveringLetterTemplate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.documentTemplateControllerApi.navigateToAddCoveringLetterTemplate().subscribe({
      next: () => {
        void this.router.navigateByUrl('/document-template');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAddCoveringLetterTemplate', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListCoveringLetterTemplates(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.documentTemplateControllerApi.navigateToListCoveringLetterTemplates().subscribe({
      next: () => {
        void this.router.navigateByUrl('/document-templates');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListCoveringLetterTemplates', error);
        this.submitting.set(false);
      },
    });
  }

  protected toAddNewDiagnosisCardTemplateUpload(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.uploadControllerApi.toAddNewDiagnosisCardTemplateUpload().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-upload');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toAddNewDiagnosisCardTemplateUpload', error);
        this.submitting.set(false);
      },
    });
  }

  protected toListDiagnosisCardUploads(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.uploadControllerApi.toListDiagnosisCardUploads().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-uploads');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toListDiagnosisCardUploads', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageTemplates(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.appointmentScheduleTemplateControllerApi.navigateToManageTemplates().subscribe({
      next: () => {
        void this.router.navigateByUrl('/appointment-schedule-templates');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageTemplates', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageDateOverrides(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.appointmentScheduleTemplateControllerApi.navigateToManageDateOverrides().subscribe({
      next: () => {
        void this.router.navigateByUrl('/appointment-schedule-date-overrides');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageDateOverrides', error);
        this.submitting.set(false);
      },
    });
  }
}
