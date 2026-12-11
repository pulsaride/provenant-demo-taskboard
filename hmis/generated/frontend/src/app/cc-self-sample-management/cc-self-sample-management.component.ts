import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { EnumControllerApi } from '../api/enum-controller.api';
import { PatientInvestigationControllerApi } from '../api/patient-investigation-controller.api';
import { CollectingCentreBillingType, PatientInvestigationStatus } from '../api/models';

@Component({
  selector: 'app-cc-self-sample-management',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, EzcompLoginComponent, FirstLoginComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): head_not_carried:title -->
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <div class="d-flex justify-content-center align-items-center">
        <div class="ui-growl ui-widget" id="growl">
          @for (message of facesMessages.list(); track $index) {
            <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
              <div class="ui-growl-item">
                <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
              </div>
            </div>
          }
        </div>
      </div>
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g59') && gates.gate('g1')) {
        <app-ezcomp-login></app-ezcomp-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1524')) {
        <app-my-authenticator></app-my-authenticator>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1518')) {
        <app-select-department></app-select-department>
      }
      @if (gates.gate('g66') && gates.gate('g1515')) {
        <app-first-login></app-first-login>
      }
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven (inputStyleClass, maxdate, timeControlType) -->
      <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven (inputStyleClass, maxdate, timeControlType) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="patientName" type="text" formControlName="patientName" class="w-100" placeholder="Enter patient name" />
      <!-- TODO(widget-attributes): attributes bound to patientName not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="sampleId" type="text" formControlName="sampleId" class="w-100" placeholder="Enter sample ID" />
      <!-- TODO(widget-attributes): attributes bound to sampleId not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="patientInvestigationStatus" formControlName="patientInvestigationStatus">
        <option [ngValue]="null">Any</option>
        @for (item of patientInvestigationStatusesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to patientInvestigationStatus not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="investigationName" type="text" formControlName="investigationName" class="w-100" placeholder="Enter investigation name" />
      <!-- TODO(widget-attributes): attributes bound to investigationName not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="collectingCentreBillingType" formControlName="collectingCentreBillingType">
        <option [ngValue]="null">All</option>
        @for (item of collectingCentreBillingTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to collectingCentreBillingType not reproduced: class -->
      <button type="button" (click)="searchSelfBills()" [disabled]="submitting()">Bills</button>
      <button type="button" (click)="searchSelfSamples()" [disabled]="submitting()">Samples</button>
      <button type="button" (click)="searchSelfReports()" [disabled]="submitting()">Reports</button>
      <button type="button" (click)="clearSelfSampleManagementFilters()" [disabled]="submitting()">Clear</button>
      <!-- TODO(widget): p:dataTable bound to patientInvestigationController.bills not emitted: table_attributes_unsupported (column:class) -->
      <!-- TODO(widget): p:dataTable bound to patientInvestigationController.patientSamples not emitted: table_attributes_unsupported (column:class, column:selectionBox, selection, selectionDisabled, selectionMode) -->
      <button type="button" (click)="collectSelfSamples()" [disabled]="submitting()">Collect Samples</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="sampleRejectionComment" type="text" formControlName="sampleRejectionComment" class="w-100" placeholder="Sample reject reason" />
      <!-- TODO(widget): p:toggleSwitch bound to requestReCollected not emitted: widget_not_proven -->
      <button type="button" (click)="rejectSelfSamples()" [disabled]="submitting()">Reject Samples</button>
      <button type="button" (click)="reGenerateSelfSamples()" [disabled]="submitting()">Re-Generate Samples</button>
      <!-- TODO(widget): p:dataTable bound to patientInvestigationController.items not emitted: table_attributes_unsupported (column:class) -->
      <!-- TODO(widget): p:dialog bound to  not emitted: dialog_attributes_unsupported:rendered -->
      <dialog id="dlg_dlgSampleDetails">
        <header>Sample Details</header>
        <!-- TODO(widget): c:set bound to currentPatientSample not emitted: widget_not_proven -->
        <button type="button" (click)="hide_dlgSampleDetails()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:responsive -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;dlgSampleDetails&#39;).show() process=&#64;this update=:form:dlgSampleDetails) bound to offset:25858: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-warning w-100 event=action onclick=PF(&#39;dlgSendSamples&#39;).show()) bound to offset:28566: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-warning w-100 event=action onclick=PF(&#39;dlgSendSamples&#39;).show()) bound to offset:28566: ajax_script_not_carried:onclick -->
      <!-- TODO(p:commandButton class=ui-button-info event=action process=&#64;this update=:form:msg) bound to collectingCentreSelfCommonController.navigateToSelfReportPrint: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;dlgSendSamples&#39;).hide()) bound to offset:47377: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;dlgSendSamples&#39;).hide()) bound to offset:47377: ajax_script_not_carried:onclick -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;dlgSampleDetails&#39;).hide()) bound to offset:55757: ajax_owner_not_emitted -->
    </form>
  `,
})
export class CcSelfSampleManagementComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly patientInvestigationStatusesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly collectingCentreBillingTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    patientName: [''],
    sampleId: [0],
    patientInvestigationStatus: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    investigationName: [''],
    collectingCentreBillingType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    sampleRejectionComment: [''],
  });


  protected enumController: { patientInvestigationStatuses: Record<string, string>[] } = { patientInvestigationStatuses: [] };

  protected patientInvestigationController: { fromDate: string | null; toDate: string | null; patientName: string | null; sampleId: number | null; patientInvestigationStatus: PatientInvestigationStatus | null; investigationName: string | null; collectingCentreBillingType: CollectingCentreBillingType | null; collectingCentreBillingTypes: Record<string, string>[]; sampleRejectionComment: string | null; requestReCollected: boolean | null } = { fromDate: null, toDate: null, patientName: null, sampleId: null, patientInvestigationStatus: null, investigationName: null, collectingCentreBillingType: null, collectingCentreBillingTypes: [], sampleRejectionComment: null, requestReCollected: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly patientInvestigationControllerApi: PatientInvestigationControllerApi,
  ) {}
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method navigateToSelfReportPrint(path): argument binding unproven, no call emitted (source: src/main/webapp/collecting_centre/cc_self_sample_management.xhtml)
  // TODO(nav): outcome "/collecting_centre/cc_self_report_print?faces-redirect=true" -> /cc-self-report-print; action method navigateToSelfReportPrint(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/collecting_centre/cc_self_sample_management.xhtml)
  // TODO(nav): outcome "/collecting_centre/cc_self_upload_report_print?faces-redirect=true" -> /cc-self-upload-report-print; action method navigateToSelfReportPrint(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/collecting_centre/cc_self_sample_management.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-collecting-centre-cc-self-sample-management-xhtml');
    this.patientInvestigationControllerApi.getFromDate().subscribe({
      next: (value) => { this.patientInvestigationController.fromDate = value; /* TODO(read): scalar_control_not_proven: patientInvestigationController.fromDate */ },
      error: (error: unknown) => { console.error('patientInvestigationController.fromDate', error); },
    });
    this.patientInvestigationControllerApi.getToDate().subscribe({
      next: (value) => { this.patientInvestigationController.toDate = value; /* TODO(read): scalar_control_not_proven: patientInvestigationController.toDate */ },
      error: (error: unknown) => { console.error('patientInvestigationController.toDate', error); },
    });
    this.patientInvestigationControllerApi.getPatientName().subscribe({
      next: (value) => { this.patientInvestigationController.patientName = value; if (value != null) { this.form.patchValue({ patientName: value }); } },
      error: (error: unknown) => { console.error('patientInvestigationController.patientName', error); },
    });
    this.patientInvestigationControllerApi.getSampleId().subscribe({
      next: (value) => { this.patientInvestigationController.sampleId = value; /* TODO(read): scalar_control_not_proven: patientInvestigationController.sampleId */ },
      error: (error: unknown) => { console.error('patientInvestigationController.sampleId', error); },
    });
    this.patientInvestigationControllerApi.getPatientInvestigationStatus().subscribe({
      next: (value) => { this.patientInvestigationController.patientInvestigationStatus = value;  },
      error: (error: unknown) => { console.error('patientInvestigationController.patientInvestigationStatus', error); },
    });
    this.enumControllerApi.getPatientInvestigationStatuses().subscribe({
      next: (value) => { this.enumController.patientInvestigationStatuses = value;  },
      error: (error: unknown) => { console.error('enumController.patientInvestigationStatuses', error); },
    });
    this.patientInvestigationControllerApi.getInvestigationName().subscribe({
      next: (value) => { this.patientInvestigationController.investigationName = value; if (value != null) { this.form.patchValue({ investigationName: value }); } },
      error: (error: unknown) => { console.error('patientInvestigationController.investigationName', error); },
    });
    this.patientInvestigationControllerApi.getCollectingCentreBillingType().subscribe({
      next: (value) => { this.patientInvestigationController.collectingCentreBillingType = value;  },
      error: (error: unknown) => { console.error('patientInvestigationController.collectingCentreBillingType', error); },
    });
    this.patientInvestigationControllerApi.getCollectingCentreBillingTypes().subscribe({
      next: (value) => { this.patientInvestigationController.collectingCentreBillingTypes = value;  },
      error: (error: unknown) => { console.error('patientInvestigationController.collectingCentreBillingTypes', error); },
    });
    this.patientInvestigationControllerApi.getSampleRejectionComment().subscribe({
      next: (value) => { this.patientInvestigationController.sampleRejectionComment = value; if (value != null) { this.form.patchValue({ sampleRejectionComment: value }); } },
      error: (error: unknown) => { console.error('patientInvestigationController.sampleRejectionComment', error); },
    });
    this.patientInvestigationControllerApi.getRequestReCollected().subscribe({
      next: (value) => { this.patientInvestigationController.requestReCollected = value;  },
      error: (error: unknown) => { console.error('patientInvestigationController.requestReCollected', error); },
    });
    this.enumControllerApi.getPatientInvestigationStatuses().subscribe({
      next: (value) => { this.patientInvestigationStatusesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.patientInvestigationStatuses items', error); },
    });
    this.patientInvestigationControllerApi.getCollectingCentreBillingTypes().subscribe({
      next: (value) => { this.collectingCentreBillingTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('patientInvestigationController.collectingCentreBillingTypes items', error); },
    });
  }

  protected searchSelfBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: collectingCentreSelfCommonController.searchSelfBills
    // business logic not yet extracted for searchSelfBills — see eir::uir's module docs
    console.warn("searchSelfBills: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected searchSelfSamples(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: collectingCentreSelfCommonController.searchSelfSamples
    // business logic not yet extracted for searchSelfSamples — see eir::uir's module docs
    console.warn("searchSelfSamples: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected searchSelfReports(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: collectingCentreSelfCommonController.searchSelfReports
    // business logic not yet extracted for searchSelfReports — see eir::uir's module docs
    console.warn("searchSelfReports: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected clearSelfSampleManagementFilters(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: collectingCentreSelfCommonController.clearSelfSampleManagementFilters
    // business logic not yet extracted for clearSelfSampleManagementFilters — see eir::uir's module docs
    console.warn("clearSelfSampleManagementFilters: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected collectSelfSamples(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: collectingCentreSelfCommonController.collectSelfSamples
    // business logic not yet extracted for collectSelfSamples — see eir::uir's module docs
    console.warn("collectSelfSamples: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected rejectSelfSamples(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: collectingCentreSelfCommonController.rejectSelfSamples
    // business logic not yet extracted for rejectSelfSamples — see eir::uir's module docs
    console.warn("rejectSelfSamples: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected reGenerateSelfSamples(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: collectingCentreSelfCommonController.reGenerateSelfSamples
    // business logic not yet extracted for reGenerateSelfSamples — see eir::uir's module docs
    console.warn("reGenerateSelfSamples: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_dlgSampleDetails(): void {
    (document.getElementById('dlg_dlgSampleDetails') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlgSampleDetails(): void {
    (document.getElementById('dlg_dlgSampleDetails') as HTMLDialogElement | null)?.close();
  }
}
