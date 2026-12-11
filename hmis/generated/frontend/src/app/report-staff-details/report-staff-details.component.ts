import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { FormFormatControllerApi } from '../api/form-format-controller.api';
import { FormFormatControllerFillStaffDetailReportRequest } from '../api/models';

@Component({
  selector: 'app-report-staff-details',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillStaffDetailReport()" data-legacy-body>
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
        <div class="ui-growl ui-widget">
          @for (message of facesMessages.list(); track $index) {
            <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
              <div class="ui-growl-item">
                <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
              </div>
            </div>
          }
        </div>
        <!-- TODO(ui_text): stylesheet_not_carried -->
        <div class="page-header">
          <p class="page-title">Staff Details Report</p>
          <p class="page-subtitle">Select a form, filter by institution or department, then process to generate</p>
        </div>
        <div class="ui-panel controls-panel">
          <div class="ui-panel-content">
            <div class="controls-grid">
              <div class="fields-grid">
                <div class="field-group">
                  <label for="formCategory" class="field-label">Form</label>
                  <select id="formCategory" formControlName="formCategory">
                    <option [ngValue]="null">Select form</option>
                    @for (item of itemsOptions(); track $index) {
                      <option [ngValue]="item.value">{{ item.label }}</option>
                    }
                  </select>
                  <!-- TODO(widget-attributes): attributes bound to formCategory not reproduced: appendTo, autoWidth -->
                </div>
                <div class="field-group">
                  <label class="field-label">Institution</label>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(widget): hr:institution bound to institution not emitted: widget_not_proven -->
                </div>
                <div class="field-group">
                  <label class="field-label">Department</label>
                  <!-- TODO(ui_text): component_library_not_modelled -->
                  <!-- TODO(widget): hr:department bound to department not emitted: widget_not_proven -->
                </div>
              </div>
              <div class="controls-actions">
                <button type="submit" class="btn-action" [disabled]="submitting()">Process</button>
                <!-- TODO(ui_text): script_not_carried -->
                <!-- TODO(ui_text): anchor_not_carried:attribute_not_listed -->
              </div>
            </div>
          </div>
        </div>
        <div class="ui-panel report-panel">
          <div class="ui-panel-content">
            <table class="standardTable" id="tbl">
              <tr>
                <th>Name</th>
                <th>Full Name</th>
                <th>Name with Initials</th>
                <th>NIC / Passport No</th>
                <th>Gender</th>
                <th>Finger Print ID</th>
                <th>Code</th>
                <th>EPF</th>
                <th>Registration</th>
                <th>Qualification</th>
                <th>Date Joined</th>
                <th>Speciality</th>
      <!-- TODO(widget): ui:repeat bound to formFormatController.formItems not emitted: endpoint_not_available -->
              </tr>
      <!-- TODO(widget): ui:repeat bound to formFormatController.staffes not emitted: endpoint_not_available -->
            </table>
          </div>
        </div>
      }
    </form>
  `,
})
export class ReportStaffDetailsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    formCategory: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected formFormatController: { items: Record<string, string>[] } = { items: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly formFormatControllerApi: FormFormatControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-hr-report-staff-details-xhtml');
    this.formFormatControllerApi.getItems().subscribe({
      next: (value) => { this.formFormatController.items = value;  },
      error: (error: unknown) => { console.error('formFormatController.items', error); },
    });
    this.formFormatControllerApi.getItems().subscribe({
      next: (value) => { this.itemsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('formFormatController.items items', error); },
    });
  }

  protected fillStaffDetailReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { formCategory: this.form.getRawValue().formCategory } as unknown as FormFormatControllerFillStaffDetailReportRequest;
    this.formFormatControllerApi.fillStaffDetailReport(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('fillStaffDetailReport', error);
        this.submitting.set(false);
      },
    });
  }
}
