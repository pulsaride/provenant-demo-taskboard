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
import { ConversationContext } from '../api/conversation';
import { CommonFunctionsProxyApi } from '../api/common-functions-proxy.api';
import { SalaryCycleControllerApi } from '../api/salary-cycle-controller.api';

@Component({
  selector: 'app-hr-staff-salary-1',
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
        <!-- TODO(ui_text): stylesheet_not_carried -->
        <div class="page-header noPrintButton">
          <p class="page-title">Staff payroll — selected staff</p>
          <p class="page-subtitle">Select staff from the list then process payroll in the Pay role tab</p>
        </div>
        <!-- TODO(ui_text): static_text_not_carried:inside_component -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="salaryCycle" formControlName="salaryCycle">
          <option [ngValue]="null">Select cycle</option>
          @for (item of salaryCyclesOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to salaryCycle not reproduced: appendTo, autoWidth, child:p:column, filter, filterMatchMode, var -->
        <!-- TODO(ui_text): text_expression_not_carried -->
        <!-- TODO(ui_text): text_expression_not_carried -->
        <!-- TODO(ui_text): text_expression_not_carried -->
        <label class="field-label">Institution</label>
        <!-- TODO(ui_text): component_library_not_modelled -->
        <!-- TODO(widget): hr:institution bound to institution not emitted: widget_not_proven -->
        <label class="field-label">Department</label>
        <!-- TODO(ui_text): component_library_not_modelled -->
        <!-- TODO(widget): hr:department bound to department not emitted: widget_not_proven -->
        <label class="field-label">Staff category</label>
        <!-- TODO(ui_text): component_library_not_modelled -->
        <!-- TODO(widget): hr:completeStaffCategory bound to staffCategory not emitted: widget_not_proven -->
        <label class="field-label">Designation</label>
        <!-- TODO(ui_text): component_library_not_modelled -->
        <!-- TODO(widget): hr:completeDesignation bound to designation not emitted: widget_not_proven -->
        <label class="field-label">Roster</label>
        <!-- TODO(ui_text): component_library_not_modelled -->
        <!-- TODO(widget): hr:completeRoster bound to roster not emitted: widget_not_proven -->
      <!-- TODO(widget): call bound to staffController.createActiveStaffTable not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to staffController.staffWithCode not emitted: table_attributes_unsupported (filteredValue, selection, selectionMode) -->
        <!-- TODO(ui_text): static_text_not_carried:inside_component -->
        <button type="button" class="btn-action" (click)="fillStaffPayRollSelectedStaff()" [disabled]="submitting()">Process</button>
        <button type="button" class="btn-action" (click)="fillStaffPayRollBlockedSelectedStaff()" [disabled]="submitting()">Process hold list</button>
        <!-- TODO(ui_text): script_not_carried -->
        <!-- TODO(ui_text): anchor_not_carried:attribute_not_listed -->
      <!-- TODO(widget): output bound to salaryCycleController.current.name not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to salaryCycleController.reportKeyWord.institution.name not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to salaryCycleController.reportKeyWord.department.name not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to salaryCycleController.reportKeyWord.roster.name not emitted: endpoint_not_available -->
        <!-- TODO(widget): ui:repeat bound to salaryCycleController.headersAdd not emitted: repeat_source_unproven -->
        <!-- TODO(widget): ui:repeat bound to salaryCycleController.headersSub not emitted: repeat_source_unproven -->
      <!-- TODO(widget): ui:repeat bound to salaryCycleController.staffSalarys not emitted: endpoint_not_available -->
        <span>{{ displayValues.basicVal }}</span>
        <span>{{ displayValues.mercAll }}</span>
        <span>{{ displayValues.poyaAll }}</span>
        <span>{{ displayValues.dayOffAll }}</span>
        <span>{{ displayValues.adjstBasic }}</span>
        <span>{{ displayValues.tranGrossSal }}</span>
        <span>{{ displayValues.noPayBasic }}</span>
        <span>{{ displayValues.epfDeduct }}</span>
        <!-- TODO(widget): ui:repeat bound to salaryCycleController.footerAdd not emitted: repeat_source_unproven -->
        <span>{{ displayValues.adjustAll }}</span>
        <span>{{ displayValues.noPayValAll }}</span>
        <span>{{ displayValues.transTotAll }}</span>
        <!-- TODO(ui_text): text_expression_not_carried -->
        <span>{{ displayValues.epfStaffVal }}</span>
        <!-- TODO(widget): ui:repeat bound to salaryCycleController.footerSub not emitted: repeat_source_unproven -->
        <!-- TODO(ui_text): text_expression_not_carried -->
        <!-- TODO(ui_text): text_expression_not_carried -->
        <span>{{ displayValues.epfComVal }}</span>
        <span>{{ displayValues.etfComVal }}</span>
        <span>Print by: <!-- TODO(widget): output bound to sessionController.loggedUser.webUserPerson.name not emitted: endpoint_not_available --></span>
        <span>{{ displayValues.currentDateTime }}</span>
        This is a system generated report.
      }
    </form>
  `,
})
export class HrStaffSalary1Component implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly salaryCyclesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { basicVal: number; mercAll: number; poyaAll: number; dayOffAll: number; adjstBasic: number; tranGrossSal: number; noPayBasic: number; epfDeduct: number; adjustAll: number; noPayValAll: number; transTotAll: number; epfStaffVal: number; epfComVal: number; etfComVal: number; currentDateTime: string } = { basicVal: 0, mercAll: 0, poyaAll: 0, dayOffAll: 0, adjstBasic: 0, tranGrossSal: 0, noPayBasic: 0, epfDeduct: 0, adjustAll: 0, noPayValAll: 0, transTotAll: 0, epfStaffVal: 0, epfComVal: 0, etfComVal: 0, currentDateTime: '' };
  protected readonly form = this.fb.nonNullable.group({
    salaryCycle: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected commonFunctionsProxy: { currentDateTime: string | null } = { currentDateTime: null };

  protected salaryCycleController: { salaryCycles: Record<string, string>[]; basicVal: number | null; mercAll: number | null; poyaAll: number | null; dayOffAll: number | null; adjstBasic: number | null; tranGrossSal: number | null; noPayBasic: number | null; epfDeduct: number | null; adjustAll: number | null; noPayValAll: number | null; transTotAll: number | null; epfStaffVal: number | null; epfComVal: number | null; etfComVal: number | null } = { salaryCycles: [], basicVal: null, mercAll: null, poyaAll: null, dayOffAll: null, adjstBasic: null, tranGrossSal: null, noPayBasic: null, epfDeduct: null, adjustAll: null, noPayValAll: null, transTotAll: null, epfStaffVal: null, epfComVal: null, etfComVal: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly commonFunctionsProxyApi: CommonFunctionsProxyApi,
    private readonly salaryCycleControllerApi: SalaryCycleControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-hr-hr-staff-salary-1-xhtml');
    this.salaryCycleControllerApi.getSalaryCycles().subscribe({
      next: (value) => { this.salaryCycleController.salaryCycles = value;  },
      error: (error: unknown) => { console.error('salaryCycleController.salaryCycles', error); },
    });
    this.salaryCycleControllerApi.getBasicVal().subscribe({
      next: (value) => { this.salaryCycleController.basicVal = value;  },
      error: (error: unknown) => { console.error('salaryCycleController.basicVal', error); },
    });
    this.salaryCycleControllerApi.getMercAll().subscribe({
      next: (value) => { this.salaryCycleController.mercAll = value;  },
      error: (error: unknown) => { console.error('salaryCycleController.mercAll', error); },
    });
    this.salaryCycleControllerApi.getPoyaAll().subscribe({
      next: (value) => { this.salaryCycleController.poyaAll = value;  },
      error: (error: unknown) => { console.error('salaryCycleController.poyaAll', error); },
    });
    this.salaryCycleControllerApi.getDayOffAll().subscribe({
      next: (value) => { this.salaryCycleController.dayOffAll = value;  },
      error: (error: unknown) => { console.error('salaryCycleController.dayOffAll', error); },
    });
    this.salaryCycleControllerApi.getAdjstBasic().subscribe({
      next: (value) => { this.salaryCycleController.adjstBasic = value;  },
      error: (error: unknown) => { console.error('salaryCycleController.adjstBasic', error); },
    });
    this.salaryCycleControllerApi.getTranGrossSal().subscribe({
      next: (value) => { this.salaryCycleController.tranGrossSal = value;  },
      error: (error: unknown) => { console.error('salaryCycleController.tranGrossSal', error); },
    });
    this.salaryCycleControllerApi.getNoPayBasic().subscribe({
      next: (value) => { this.salaryCycleController.noPayBasic = value;  },
      error: (error: unknown) => { console.error('salaryCycleController.noPayBasic', error); },
    });
    this.salaryCycleControllerApi.getEpfDeduct().subscribe({
      next: (value) => { this.salaryCycleController.epfDeduct = value;  },
      error: (error: unknown) => { console.error('salaryCycleController.epfDeduct', error); },
    });
    this.salaryCycleControllerApi.getAdjustAll().subscribe({
      next: (value) => { this.salaryCycleController.adjustAll = value;  },
      error: (error: unknown) => { console.error('salaryCycleController.adjustAll', error); },
    });
    this.salaryCycleControllerApi.getNoPayValAll().subscribe({
      next: (value) => { this.salaryCycleController.noPayValAll = value;  },
      error: (error: unknown) => { console.error('salaryCycleController.noPayValAll', error); },
    });
    this.salaryCycleControllerApi.getTransTotAll().subscribe({
      next: (value) => { this.salaryCycleController.transTotAll = value;  },
      error: (error: unknown) => { console.error('salaryCycleController.transTotAll', error); },
    });
    this.salaryCycleControllerApi.getEpfStaffVal().subscribe({
      next: (value) => { this.salaryCycleController.epfStaffVal = value;  },
      error: (error: unknown) => { console.error('salaryCycleController.epfStaffVal', error); },
    });
    this.salaryCycleControllerApi.getEpfComVal().subscribe({
      next: (value) => { this.salaryCycleController.epfComVal = value;  },
      error: (error: unknown) => { console.error('salaryCycleController.epfComVal', error); },
    });
    this.salaryCycleControllerApi.getEtfComVal().subscribe({
      next: (value) => { this.salaryCycleController.etfComVal = value;  },
      error: (error: unknown) => { console.error('salaryCycleController.etfComVal', error); },
    });
    this.commonFunctionsProxyApi.getCurrentDateTime().subscribe({
      next: (value) => { this.commonFunctionsProxy.currentDateTime = value;  },
      error: (error: unknown) => { console.error('commonFunctionsProxy.currentDateTime', error); },
    });
    this.salaryCycleControllerApi.getSalaryCycles().subscribe({
      next: (value) => { this.salaryCyclesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('salaryCycleController.salaryCycles items', error); },
    });
  }

  protected fillStaffPayRollSelectedStaff(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.salaryCycleControllerApi.fillStaffPayRollSelectedStaff().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillStaffPayRollSelectedStaff', error);
        this.submitting.set(false);
      },
    });
  }

  protected fillStaffPayRollBlockedSelectedStaff(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.salaryCycleControllerApi.fillStaffPayRollBlockedSelectedStaff().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillStaffPayRollBlockedSelectedStaff', error);
        this.submitting.set(false);
      },
    });
  }
}
