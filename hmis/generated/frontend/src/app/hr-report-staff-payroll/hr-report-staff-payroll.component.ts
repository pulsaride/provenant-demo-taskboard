import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { CommonFunctionsProxyApi } from '../api/common-functions-proxy.api';
import { SalaryCycleControllerApi } from '../api/salary-cycle-controller.api';
import { SalaryCycleControllerFillStaffPayRollBlockedRequest, SalaryCycleControllerFillStaffPayRollRequest } from '../api/models';

@Component({
  selector: 'app-hr-report-staff-payroll',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
      <!-- TODO(ui_text): template_not_carried:nested_template_not_carried -->
      <!-- TODO(ui_text): define_without_template -->
      <label for="current" class="field-label">Salary cycle</label>
      <select id="current" formControlName="current">
        @for (item of salaryCyclesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to current not reproduced: appendTo, autoWidth, child:p:column, filter, filterMatchMode, var -->
      <!-- TODO(widget): hr:institution bound to institution not emitted: widget_not_proven -->
      <!-- TODO(widget): hr:department bound to department not emitted: widget_not_proven -->
      <!-- TODO(widget): hr:completeStaff bound to staff not emitted: widget_not_proven -->
      <!-- TODO(widget): hr:completeStaffCategory bound to staffCategory not emitted: widget_not_proven -->
      <!-- TODO(widget): hr:completeDesignation bound to designation not emitted: widget_not_proven -->
      <!-- TODO(widget): hr:completeRoster bound to roster not emitted: widget_not_proven -->
      <button type="button" class="btn-action" (click)="fillStaffPayRoll()" [disabled]="submitting()">Process</button>
      <button type="button" class="btn-action" (click)="fillStaffPayRollBlocked()" [disabled]="submitting()">Process hold list</button>
      <!-- TODO(widget): output bound to salaryCycleController.current.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to salaryCycleController.reportKeyWord.institution.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to salaryCycleController.reportKeyWord.department.name not emitted: endpoint_not_available -->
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
      <span>{{ displayValues.epfStaffVal }}</span>
      <!-- TODO(widget): ui:repeat bound to salaryCycleController.footerSub not emitted: repeat_source_unproven -->
      <span>{{ displayValues.epfComVal }}</span>
      <span>{{ displayValues.etfComVal }}</span>
      <!-- TODO(widget): output bound to sessionController.loggedUser.webUserPerson.name not emitted: endpoint_not_available -->
      <span>{{ displayValues.currentDateTime }}</span>
    </form>
  `,
})
export class HrReportStaffPayrollComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly salaryCyclesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { basicVal: number; mercAll: number; poyaAll: number; dayOffAll: number; adjstBasic: number; tranGrossSal: number; noPayBasic: number; epfDeduct: number; adjustAll: number; noPayValAll: number; transTotAll: number; epfStaffVal: number; epfComVal: number; etfComVal: number; currentDateTime: string } = { basicVal: 0, mercAll: 0, poyaAll: 0, dayOffAll: 0, adjstBasic: 0, tranGrossSal: 0, noPayBasic: 0, epfDeduct: 0, adjustAll: 0, noPayValAll: 0, transTotAll: 0, epfStaffVal: 0, epfComVal: 0, etfComVal: 0, currentDateTime: '' };
  protected readonly form = this.fb.nonNullable.group({
    current: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected commonFunctionsProxy: { currentDateTime: string | null } = { currentDateTime: null };

  protected salaryCycleController: { salaryCycles: Record<string, string>[]; basicVal: number | null; mercAll: number | null; poyaAll: number | null; dayOffAll: number | null; adjstBasic: number | null; tranGrossSal: number | null; noPayBasic: number | null; epfDeduct: number | null; adjustAll: number | null; noPayValAll: number | null; transTotAll: number | null; epfStaffVal: number | null; epfComVal: number | null; etfComVal: number | null } = { salaryCycles: [], basicVal: null, mercAll: null, poyaAll: null, dayOffAll: null, adjstBasic: null, tranGrossSal: null, noPayBasic: null, epfDeduct: null, adjustAll: null, noPayValAll: null, transTotAll: null, epfStaffVal: null, epfComVal: null, etfComVal: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly commonFunctionsProxyApi: CommonFunctionsProxyApi,
    private readonly salaryCycleControllerApi: SalaryCycleControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/hr/hr_report_staff_payroll.xhtml@12496)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.salaryCycleControllerApi.getSalaryCycles().subscribe({
      next: (value) => { this.salaryCycleController.salaryCycles = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.salaryCycles', error); },
    });
    this.salaryCycleControllerApi.getBasicVal().subscribe({
      next: (value) => { this.salaryCycleController.basicVal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.basicVal', error); },
    });
    this.salaryCycleControllerApi.getMercAll().subscribe({
      next: (value) => { this.salaryCycleController.mercAll = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.mercAll', error); },
    });
    this.salaryCycleControllerApi.getPoyaAll().subscribe({
      next: (value) => { this.salaryCycleController.poyaAll = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.poyaAll', error); },
    });
    this.salaryCycleControllerApi.getDayOffAll().subscribe({
      next: (value) => { this.salaryCycleController.dayOffAll = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.dayOffAll', error); },
    });
    this.salaryCycleControllerApi.getAdjstBasic().subscribe({
      next: (value) => { this.salaryCycleController.adjstBasic = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.adjstBasic', error); },
    });
    this.salaryCycleControllerApi.getTranGrossSal().subscribe({
      next: (value) => { this.salaryCycleController.tranGrossSal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.tranGrossSal', error); },
    });
    this.salaryCycleControllerApi.getNoPayBasic().subscribe({
      next: (value) => { this.salaryCycleController.noPayBasic = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.noPayBasic', error); },
    });
    this.salaryCycleControllerApi.getEpfDeduct().subscribe({
      next: (value) => { this.salaryCycleController.epfDeduct = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.epfDeduct', error); },
    });
    this.salaryCycleControllerApi.getAdjustAll().subscribe({
      next: (value) => { this.salaryCycleController.adjustAll = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.adjustAll', error); },
    });
    this.salaryCycleControllerApi.getNoPayValAll().subscribe({
      next: (value) => { this.salaryCycleController.noPayValAll = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.noPayValAll', error); },
    });
    this.salaryCycleControllerApi.getTransTotAll().subscribe({
      next: (value) => { this.salaryCycleController.transTotAll = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.transTotAll', error); },
    });
    this.salaryCycleControllerApi.getEpfStaffVal().subscribe({
      next: (value) => { this.salaryCycleController.epfStaffVal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.epfStaffVal', error); },
    });
    this.salaryCycleControllerApi.getEpfComVal().subscribe({
      next: (value) => { this.salaryCycleController.epfComVal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.epfComVal', error); },
    });
    this.salaryCycleControllerApi.getEtfComVal().subscribe({
      next: (value) => { this.salaryCycleController.etfComVal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.etfComVal', error); },
    });
    this.commonFunctionsProxyApi.getCurrentDateTime().subscribe({
      next: (value) => { this.commonFunctionsProxy.currentDateTime = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('commonFunctionsProxy.currentDateTime', error); },
    });
    this.salaryCycleControllerApi.getSalaryCycles().subscribe({
      next: (value) => { this.salaryCyclesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('salaryCycleController.salaryCycles items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('current', this.salaryCyclesOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected fillStaffPayRoll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { current: this.form.getRawValue().current } as unknown as SalaryCycleControllerFillStaffPayRollRequest;
    this.salaryCycleControllerApi.fillStaffPayRoll(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillStaffPayRoll', error);
        this.submitting.set(false);
      },
    });
  }

  protected fillStaffPayRollBlocked(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { current: this.form.getRawValue().current } as unknown as SalaryCycleControllerFillStaffPayRollBlockedRequest;
    this.salaryCycleControllerApi.fillStaffPayRollBlocked(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillStaffPayRollBlocked', error);
        this.submitting.set(false);
      },
    });
  }
}
