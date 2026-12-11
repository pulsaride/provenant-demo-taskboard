import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { AdmissionControllerApi } from '../api/admission-controller.api';
import { NursingWorkBenchControllerApi } from '../api/nursing-work-bench-controller.api';
import { PatientControllerApi } from '../api/patient-controller.api';
import { PharmacySaleBhtControllerApi } from '../api/pharmacy-sale-bht-controller.api';

@Component({
  selector: 'app-inward-bill-surgery-issue',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <div class="ui-growl ui-widget" id="panelError">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
            </div>
          </div>
        }
      </div>
      <button type="button" (click)="navigateToBackNursingWorkBench()" [disabled]="submitting()">Nursing WorkBench</button>
      <label>Type Surgery Name or BHT : </label>
      <!-- TODO(widget): p:autoComplete bound to batchBill not emitted: entity_converter_not_proven:source_shape -->
      <button type="button" (click)="refreshPharmacyIssues()" [disabled]="submitting()">Surgery Dashboard</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to batchBill not emitted: widget_not_proven -->
      <button type="button" (click)="navigateToSearchPatients()" [disabled]="submitting()">Patient Lookup</button>
      <button type="button" (click)="navigateToOpdPatientProfile()" [disabled]="submitting()">Patient Profile</button>
      <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
      <button type="button" (click)="navigateToBackNursingWorkBench()" [disabled]="submitting()">Nursing WorkBench</button>
      <button type="button" (click)="resetAll()" [disabled]="submitting()">New Surgery Issue</button>
      <button type="button" (click)="settleSurgeryBhtIssue()" [disabled]="submitting()">Settle</button>
      <label>Medicines/Devices</label>
      <!-- TODO(widget): p:autoComplete bound to selectedStockDto not emitted: entity_converter_not_proven:source_shape (accesskey, converter, maxResults, queryDelay) -->
      <label>Quantity</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="qty" type="text" formControlName="qty" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to qty not reproduced: accesskey, autocomplete, onfocus -->
      <!-- TODO(widget): p:inputText bound to netValue not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <label>&#160;</label>
      <button type="button" (click)="addBillItem()" [disabled]="submitting()">Add</button>
      <!-- TODO(widget): p:dataTable bound to pharmacySaleBhtController.preBill.billItems not emitted: table_attributes_unsupported (ajax, editable, sortBy) -->
      <button type="button" (click)="refreshPharmacyIssues()" [disabled]="submitting()">Surgery Dashboard</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to batchBill not emitted: widget_not_proven -->
      <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
      <button type="button" (click)="navigateToBackNursingWorkBench()" [disabled]="submitting()">Nursing WorkBench</button>
      <button type="button" (click)="resetAll()" [disabled]="submitting()">New Pharmacy Bill</button>
      <button type="button" routerLink="/inward-bill-surgery-issue">inward-bill-surgery-issue</button>
      <button type="button" routerLink="/patient-surgery">patient-surgery</button>
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;pharmacySaleBhtController.selectSurgeryBillListener()&#125; process=&#64;this update=panSearch1 panSearch2) bound to pharmacySaleBhtController.batchBill: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;pharmacySaleBhtController.handleStockSelect&#125; process=acStock update=focusQty txtRate txtValue) bound to pharmacySaleBhtController.selectedStockDto: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;pharmacySaleBhtController.calculateBillItemListner&#125; process=acStock txtQty update=txtRate txtValue) bound to qty: ajax_process_target_unresolved:acStock -->
      <!-- TODO(p:ajax event=blur listener=#&#123;pharmacySaleBhtController.calculateBillItemListner&#125; process=acStock txtQty update=txtRate txtValue) bound to qty: ajax_process_target_unresolved:acStock -->
      <!-- TODO(p:commandButton accesskey=a class=ui-button-success event=action process=&#64;this txtQty acStock update=pBis acStock txtQty txtRate txtValue focusItem panelError) bound to pharmacySaleBhtController.addBillItem: ajax_attribute_unsupported:accesskey -->
      <!-- TODO(p:ajax event=rowEdit listener=#&#123;pharmacySaleBhtController.onEdit&#125;) bound to pharmacySaleBhtController.preBill.billItems: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowEditCancel listener=#&#123;pharmacySaleBhtController.onEdit&#125;) bound to pharmacySaleBhtController.preBill.billItems: ajax_owner_not_emitted -->
    </form>
  `,
})
export class InwardBillSurgeryIssueComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    qty: [0],
  });


  protected pharmacySaleBhtController: { qty: number | null } = { qty: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly facesMessages: FacesMessages,
    private readonly admissionControllerApi: AdmissionControllerApi,
    private readonly nursingWorkBenchControllerApi: NursingWorkBenchControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
    private readonly pharmacySaleBhtControllerApi: PharmacySaleBhtControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/theater/inward_bill_surgery_issue.xhtml@805)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.pharmacySaleBhtControllerApi.getQty().subscribe({
      next: (value) => { this.pharmacySaleBhtController.qty = value; /* TODO(read): scalar_control_not_proven: pharmacySaleBhtController.qty */ },
      error: (error: unknown) => { console.error('pharmacySaleBhtController.qty', error); },
    });
  }

  protected navigateToBackNursingWorkBench(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.nursingWorkBenchControllerApi.navigateToBackNursingWorkBench().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/webapp-nurse-index');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToBackNursingWorkBench', error);
        this.submitting.set(false);
      },
    });
  }

  protected refreshPharmacyIssues(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: surgeryBillController.refreshPharmacyIssues
    // business logic not yet extracted for refreshPharmacyIssues — see eir::uir's module docs
    console.warn("refreshPharmacyIssues: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToSearchPatients(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientControllerApi.navigateToSearchPatients().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/opd-patient-search');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToSearchPatients', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToOpdPatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/theater/inward_bill_surgery_issue.xhtml)
    this.patientControllerApi.navigateToOpdPatientProfile().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToOpdPatientProfile', error);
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
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/theater/inward_bill_surgery_issue.xhtml)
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

  protected resetAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySaleBhtControllerApi.resetAll().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('resetAll', error);
        this.submitting.set(false);
      },
    });
  }

  protected settleSurgeryBhtIssue(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacySaleBhtController.settleSurgeryBhtIssue
    // business logic not yet extracted for settleSurgeryBhtIssue — see eir::uir's module docs
    console.warn("settleSurgeryBhtIssue: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addBillItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacySaleBhtController.addBillItem
    // business logic not yet extracted for addBillItem — see eir::uir's module docs
    console.warn("addBillItem: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
