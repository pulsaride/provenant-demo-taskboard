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
import { BhtSummeryControllerApi } from '../api/bht-summery-controller.api';
import { BillBhtControllerApi } from '../api/bill-bht-controller.api';
import { ItemControllerApi } from '../api/item-controller.api';
import { PatientControllerApi } from '../api/patient-controller.api';

@Component({
  selector: 'app-inward-bill-surgery-service',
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
        <span class="opdPanel">
          <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
          <label>Type Surgery Name or BHT : </label>
          <!-- TODO(widget): p:autoComplete bound to batchBill not emitted: entity_converter_not_proven:source_shape -->
          <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
          <label>Type Surgery Name or BHT : </label>
          <!-- TODO(ui_text): label_not_extracted -->
          <select id="batchBill" formControlName="batchBill">
            <option [ngValue]="null">Select Surgery</option>
            <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
          </select>
          <!-- TODO(widget-attributes): attributes bound to batchBill not reproduced: child:p:column, var -->
          <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
          <button type="button" (click)="navigateToSearchPatients()" [disabled]="submitting()">Patient Lookup</button>
          <button type="button" (click)="navigateToOpdPatientProfile()" [disabled]="submitting()">Patient Profile</button>
          <button type="button" (click)="navigateToInpatientProfile()" [disabled]="submitting()">Inpatient Dashboard</button>
          <button type="button" (click)="resetBillData()" [disabled]="submitting()">New Bill</button>
          <button type="button" (click)="settleBillSurgery()" [disabled]="submitting()">Settle</button>
          <label>Name</label>
          <label class="mx-2">:</label>
      <!-- TODO(widget): output bound to billBhtController.batchBill.patientEncounter.patient.person.nameWithTitle not emitted: endpoint_not_available -->
          <label>Gender</label>
          <label class="mx-2">:</label>
      <!-- TODO(widget): output bound to billBhtController.batchBill.patientEncounter.patient.person.sex not emitted: endpoint_not_available -->
          <label>Age</label>
          <label class="mx-2">:</label>
      <!-- TODO(widget): output bound to billBhtController.batchBill.patientEncounter.patient.person.ageAsString not emitted: endpoint_not_available -->
          <label>Mobile No.</label>
          <label class="mx-2">:</label>
      <!-- TODO(widget): output bound to billBhtController.batchBill.patientEncounter.patient.person.mobile not emitted: endpoint_not_available -->
          <label>Phone No.</label>
          <label class="mx-2">:</label>
      <!-- TODO(widget): output bound to billBhtController.batchBill.patientEncounter.patient.person.phone not emitted: endpoint_not_available -->
          <label>NIC</label>
          <label class="mx-2">:</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="item" type="text" autocomplete="off" [value]="label_item()" (input)="suggest_item($any($event.target).value)" (blur)="blur_item()" />
      <ul role="listbox" [hidden]="suggestions_item().length === 0">@for (suggestion of suggestions_item(); track suggestion['value']) {<li role="option" (mousedown)="pick_item(suggestion)">{{ suggestion['label'] }}</li>}</ul>
          <!-- TODO(widget-attributes): attributes bound to item not reproduced: autocomplete_columns_not_carried, widgetVar -->
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="qty" type="text" formControlName="qty" />
          <!-- TODO(widget-attributes): attributes bound to qty not reproduced: autocomplete -->
          <!-- TODO(ui_text): label_not_extracted -->
          <textarea id="descreption" formControlName="descreption" class="w-100"></textarea>
          <button type="button" (click)="addToBillSurgery()" [disabled]="submitting()">Add</button>
      <!-- TODO(widget): p:dataTable bound to billBhtController.lstBillEntries not emitted: table_attributes_unsupported (column:rendered) -->
      <!-- TODO(widget): p:dataTable bound to billBhtController.lstBillComponents not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to billBhtController.lstBillFees not emitted: table_attributes_unsupported (column:rendered) -->
          <span>{{ displayValues.total }}</span>
          <span>{{ displayValues.netTotal }}</span>
          <span>{{ displayValues.vat }}</span>
          <span>{{ displayValues.vatPlusNetTotal }}</span>
          <!-- TODO(ui_text): conditional_rendering:content_not_static -->
          <button type="button" (click)="resetBillData()" [disabled]="submitting()">New Bill</button>
          <button type="button" (click)="cancellAll()" [disabled]="submitting()">Batch Cancel</button>
      <!-- TODO(widget): ui:repeat bound to billBhtController.bills not emitted: endpoint_not_available -->
        </span>
      }
      <button type="button" routerLink="/patient-surgery">patient-surgery</button>
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;billBhtController.selectSurgeryBillListener()&#125; process=&#64;this update=panSearch1 panSearch2) bound to billBhtController.batchBill: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect process=acIx update=&#64;all) bound to item: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:ajax event= process=btnRemove update=&#64;form) bound to billBhtController.removeBillItem: ajax_process_target_unresolved:btnRemove -->
      <!-- TODO(f:ajax event=keyup listener=#&#123;billBhtController.feeChangedSurgery(bif)&#125; process=&#64;this update= :#&#123;p:resolveFirstComponentWithId(&#39;tblRequests&#39;,view).clientId&#125;                                                                   :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125; matrix feeValue) bound to bif.feeGrossValue: ajax_owner_not_emitted -->
    </form>
  `,
})
export class InwardBillSurgeryServiceComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { total: number; netTotal: number; vat: number; vatPlusNetTotal: number } = { total: 0, netTotal: 0, vat: 0, vatPlusNetTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    batchBill: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    item: [''],
    qty: [0],
    descreption: [''],
  });


  protected billBhtController: { total: number | null; netTotal: number | null; vat: number | null; vatPlusNetTotal: number | null } = { total: null, netTotal: null, vat: null, vatPlusNetTotal: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly bhtSummeryControllerApi: BhtSummeryControllerApi,
    private readonly billBhtControllerApi: BillBhtControllerApi,
    private readonly itemControllerApi: ItemControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/theater/inward_bill_surgery_service.xhtml@27790)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-theater-inward-bill-surgery-service-xhtml');
    this.billBhtControllerApi.getTotal().subscribe({
      next: (value) => { this.billBhtController.total = value;  },
      error: (error: unknown) => { console.error('billBhtController.total', error); },
    });
    this.billBhtControllerApi.getNetTotal().subscribe({
      next: (value) => { this.billBhtController.netTotal = value;  },
      error: (error: unknown) => { console.error('billBhtController.netTotal', error); },
    });
    this.billBhtControllerApi.getVat().subscribe({
      next: (value) => { this.billBhtController.vat = value;  },
      error: (error: unknown) => { console.error('billBhtController.vat', error); },
    });
    this.billBhtControllerApi.getVatPlusNetTotal().subscribe({
      next: (value) => { this.billBhtController.vatPlusNetTotal = value;  },
      error: (error: unknown) => { console.error('billBhtController.vatPlusNetTotal', error); },
    });
  }

  protected navigateToSearchPatients(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientControllerApi.navigateToSearchPatients().subscribe({
      next: () => {
        void this.router.navigateByUrl('/opd-patient-search');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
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
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/theater/inward_bill_surgery_service.xhtml)
    this.patientControllerApi.navigateToOpdPatientProfile().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToOpdPatientProfile', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInpatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/theater/inward_bill_surgery_service.xhtml)
    this.bhtSummeryControllerApi.navigateToInpatientProfile().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInpatientProfile', error);
        this.submitting.set(false);
      },
    });
  }

  protected resetBillData(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: billBhtController.resetBillData
    // business logic not yet extracted for resetBillData — see eir::uir's module docs
    console.warn("resetBillData: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected settleBillSurgery(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: billBhtController.settleBillSurgery
    // business logic not yet extracted for settleBillSurgery — see eir::uir's module docs
    console.warn("settleBillSurgery: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addToBillSurgery(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: billBhtController.addToBillSurgery
    // business logic not yet extracted for addToBillSurgery — see eir::uir's module docs
    console.warn("addToBillSurgery: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected cancellAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: billBhtController.cancellAll
    // business logic not yet extracted for cancellAll — see eir::uir's module docs
    console.warn("cancellAll: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected readonly suggestions_item = signal<readonly Record<string, string>[]>([]);
  protected readonly label_item = signal<string>('');

  protected suggest_item(text: string): void {
    this.label_item.set(text);
    this.form.get('item')?.setValue('');
    if (text.length < 1) {
      this.suggestions_item.set([]);
      return;
    }
    this.itemControllerApi.getCompleteTheatreItems({ query: text }).subscribe({
      next: (list) => this.suggestions_item.set(list ?? []),
      error: (error: unknown) => console.error('completeTheatreItems', error),
    });
  }

  protected pick_item(suggestion: Record<string, string>): void {
    this.label_item.set(suggestion['label']);
    this.form.get('item')?.setValue(suggestion['value']);
    this.suggestions_item.set([]);
  }

  protected blur_item(): void {
    this.suggestions_item.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('item')?.value === '') {
      this.label_item.set('');
    }
  }
}
