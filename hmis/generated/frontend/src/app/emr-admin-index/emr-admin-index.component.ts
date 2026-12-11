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
import { ClinicalEntityControllerApi } from '../api/clinical-entity-controller.api';
import { DataUploadControllerApi } from '../api/data-upload-controller.api';
import { DiagnosisControllerApi } from '../api/diagnosis-controller.api';
import { FavouriteControllerApi } from '../api/favourite-controller.api';
import { InvestigationControllerApi } from '../api/investigation-controller.api';
import { PlanControllerApi } from '../api/plan-controller.api';
import { ProcedureControllerApi } from '../api/procedure-controller.api';
import { SignControllerApi } from '../api/sign-controller.api';
import { SymptomControllerApi } from '../api/symptom-controller.api';
import { VocabularyControllerApi } from '../api/vocabulary-controller.api';

@Component({
  selector: 'app-emr-admin-index',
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">EMR Administration</span></div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-md-3">
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToManageVocabularies()" [disabled]="submitting()">Vocabularies</button>
                <button type="button" (click)="navigateToManageSymptoms()" [disabled]="submitting()">Symptoms</button>
                <button type="button" (click)="navigateToManageSigns()" [disabled]="submitting()">Signs</button>
                <button type="button" (click)="navigateToManageDiagnoses()" [disabled]="submitting()">Diagnosis</button>
                <button type="button" (click)="navigateToManageInvestigationForEmr()" [disabled]="submitting()">Investigations</button>
                <button type="button" (click)="navigateToManageProcedures()" [disabled]="submitting()">Procedures</button>
                <button type="button" (click)="navigateToManagePlans()" [disabled]="submitting()">Plan of actions</button>
                <button type="button" (click)="navigateToManageClinicalEntities()" [disabled]="submitting()">Clinical Entities</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToFavoriteMedicineByAge()" [disabled]="submitting()">Favourite Medicines By Age</button>
                <button type="button" (click)="navigateToFavoriteMedicineByWeight()" [disabled]="submitting()">Favourite Medicines By Weight</button>
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="toAddFavDig()" [disabled]="submitting()">Favourite Diagnosis By Age</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="navigateToUploadDiagnoses()" [disabled]="submitting()">Diagnosis</button>
                <button type="button" (click)="toUploadPatients()" [disabled]="submitting()">Upload Patients</button>
                <button type="button" (click)="navigateToUploadVisits()" [disabled]="submitting()">Upload Visits</button>
              </div>
              <div class="col-md-9"></div>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/clinical-favourite-item" [queryParams]="conversation.carried()">clinical-favourite-item</button>
    </form>
  `,
})
export class EmrAdminIndexComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly clinicalEntityControllerApi: ClinicalEntityControllerApi,
    private readonly dataUploadControllerApi: DataUploadControllerApi,
    private readonly diagnosisControllerApi: DiagnosisControllerApi,
    private readonly favouriteControllerApi: FavouriteControllerApi,
    private readonly investigationControllerApi: InvestigationControllerApi,
    private readonly planControllerApi: PlanControllerApi,
    private readonly procedureControllerApi: ProcedureControllerApi,
    private readonly signControllerApi: SignControllerApi,
    private readonly symptomControllerApi: SymptomControllerApi,
    private readonly vocabularyControllerApi: VocabularyControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-emr-admin-index-xhtml');
  }

  protected navigateToManageVocabularies(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.vocabularyControllerApi.navigateToManageVocabularies().subscribe({
      next: () => {
        void this.router.navigateByUrl('/vocabularies');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageVocabularies', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageSymptoms(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.symptomControllerApi.navigateToManageSymptoms().subscribe({
      next: () => {
        void this.router.navigateByUrl('/symptoms');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageSymptoms', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageSigns(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.signControllerApi.navigateToManageSigns().subscribe({
      next: () => {
        void this.router.navigateByUrl('/signs');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageSigns', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageDiagnoses(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.diagnosisControllerApi.navigateToManageDiagnoses().subscribe({
      next: () => {
        void this.router.navigateByUrl('/admin-diagnoses');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageDiagnoses', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageInvestigationForEmr(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationControllerApi.navigateToManageInvestigationForEmr().subscribe({
      next: () => {
        void this.router.navigateByUrl('/investigations');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageInvestigationForEmr', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageProcedures(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.procedureControllerApi.navigateToManageProcedures().subscribe({
      next: () => {
        void this.router.navigateByUrl('/procedures');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageProcedures', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManagePlans(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.planControllerApi.navigateToManagePlans().subscribe({
      next: () => {
        void this.router.navigateByUrl('/plans');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManagePlans', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageClinicalEntities(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.clinicalEntityControllerApi.navigateToManageClinicalEntities().subscribe({
      next: () => {
        void this.router.navigateByUrl('/clinical-entities');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageClinicalEntities', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToFavoriteMedicineByAge(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.favouriteControllerApi.navigateToFavoriteMedicineByAge().subscribe({
      next: () => {
        void this.router.navigateByUrl('/clinical-favourite-item-by-age');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToFavoriteMedicineByAge', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToFavoriteMedicineByWeight(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.favouriteControllerApi.navigateToFavoriteMedicineByWeight().subscribe({
      next: () => {
        void this.router.navigateByUrl('/clinical-favourite-item-by-weight');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToFavoriteMedicineByWeight', error);
        this.submitting.set(false);
      },
    });
  }

  protected toAddFavDig(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.favouriteControllerApi.toAddFavDig().subscribe({
      next: () => {
        void this.router.navigateByUrl('/clinical-favourite-diagnosis');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toAddFavDig', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToUploadDiagnoses(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.dataUploadControllerApi.navigateToUploadDiagnoses().subscribe({
      next: () => {
        void this.router.navigateByUrl('/upload-diagnoses');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToUploadDiagnoses', error);
        this.submitting.set(false);
      },
    });
  }

  protected toUploadPatients(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.dataUploadControllerApi.toUploadPatients().subscribe({
      next: () => {
        void this.router.navigateByUrl('/upload-patients');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toUploadPatients', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToUploadVisits(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.dataUploadControllerApi.navigateToUploadVisits().subscribe({
      next: () => {
        void this.router.navigateByUrl('/upload-visits');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToUploadVisits', error);
        this.submitting.set(false);
      },
    });
  }
}
