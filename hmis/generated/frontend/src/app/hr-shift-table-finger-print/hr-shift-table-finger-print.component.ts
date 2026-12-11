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
import { RosterControllerApi } from '../api/roster-controller.api';
import { ShiftFingerPrintAnalysisControllerApi } from '../api/shift-finger-print-analysis-controller.api';
import { ShiftFingerPrintAnalysisControllerMakeTableNullRequest, ShiftFingerPrintAnalysisControllerSelectRosterLstenerRequest } from '../api/models';

@Component({
  selector: 'app-hr-shift-table-finger-print',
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
        <!-- TODO(ui_text): html_element_not_carried:style -->
        <div class="sfa-wrapper">
          <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
          <!-- TODO(widget): ui:repeat bound to shiftFingerPrintAnalysisController.errorMessage not emitted: repeat_source_unproven -->
          <div class="sfa-toolbar">
            <div class="ui-panel">
              <div class="ui-panel-titlebar"><span class="ui-panel-title">Filters</span></div>
              <div class="ui-panel-content">
                <table class="sfa-filters-grid">
                  <tbody>
                    <tr>
                      <td></td>
                      <td>
                        <label for="fromDate">From Date</label>
                        <input id="fromDate" type="text" formControlName="fromDate" />
                        <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: pattern, showOn -->
                      </td>
                    </tr>
                    <tr>
                      <td></td>
                      <td>
                        <label for="toDate">To Date</label>
                        <input id="toDate" type="text" formControlName="toDate" />
                        <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: pattern, showOn -->
                      </td>
                    </tr>
                    <tr>
                      <td></td>
                      <td>
                        <label for="roster">Roster</label>
                        <select id="roster" formControlName="roster" (change)="ajax_roster_change()">
                          <option [ngValue]="null">Select Roster</option>
                          @for (item of itemsOptions(); track $index) {
                            <option [ngValue]="item.value">{{ item.label }}</option>
                          }
                        </select>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div class="sfa-actions">
                  <button type="button" class="ui-button-info" (click)="makeTableNull()" [disabled]="submitting()">Fill</button>
                  <button type="button" (click)="createShiftTable()" [disabled]="submitting()">Fill</button>
                  <button type="button" class="ui-button-info" (click)="makeTableNull()" [disabled]="submitting()">Fill Additional Only</button>
                  <button type="button" (click)="createShiftTableAdditional()" [disabled]="submitting()">Fill Additional Only</button>
                  <button type="button" class="ui-button-success" (click)="save()" [disabled]="submitting()">Save</button>
                  <span class="sfa-spacer"></span>
                  <button type="button" class="ui-button-danger" (click)="makeTableNull()" [disabled]="submitting()">Reset &amp; Fill</button>
                  <button type="button" (click)="createShiftTableReset()" [disabled]="submitting()">Reset &amp; Fill</button>
                </div>
              </div>
            </div>
            <div class="ui-panel">
              <div class="ui-panel-titlebar"><span class="ui-panel-title">Links</span></div>
              <div class="ui-panel-content">
                <table class="sfa-links-grid">
                  <tbody>
                    <tr>
                      <td>
                        <button type="button" (click)="navigateToShiftTable()" [disabled]="submitting()">Roster Table</button>
                        <button type="button" (click)="toShiftTableController()" [disabled]="submitting()">Roster Table</button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <!-- TODO(ui_text): data_component_not_modelled -->
      <!-- TODO(widget): p:dataGrid bound to shiftFingerPrintAnalysisController.shiftTables not emitted: data_component_not_modelled -->
        </div>
      }
      <!-- TODO(p:commandButton event=action process=&#64;this frmDate toDate roster update=lst) bound to shiftFingerPrintAnalysisController.createShiftTable: ajax_process_search_expression:&#64;this frmDate toDate roster -->
      <!-- TODO(p:commandButton event=action process=&#64;this frmDate toDate roster update=lst) bound to shiftFingerPrintAnalysisController.createShiftTableAdditional: ajax_process_search_expression:&#64;this frmDate toDate roster -->
      <!-- TODO(p:commandButton event=action process=&#64;form update=lst panelError) bound to shiftFingerPrintAnalysisController.save: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=&#64;this frmDate toDate roster update=lst) bound to shiftFingerPrintAnalysisController.createShiftTableReset: ajax_process_search_expression:&#64;this frmDate toDate roster -->
      <!-- TODO(f:ajax event=change listener=#&#123;shiftFingerPrintAnalysisController.fingerPrintSelectListenerStartRecord(sts)&#125; process=&#64;this update=strRc) bound to startRecord: ajax_listener_unresolved -->
      <!-- TODO(f:ajax event=change listener=#&#123;shiftFingerPrintAnalysisController.fingerPrintSelectListenerEndRecord(sts)&#125; process=&#64;this update=endRc) bound to endRecord: ajax_listener_unresolved -->
      <!-- TODO(p:ajax event=dateSelect listener=#&#123;shiftFingerPrintAnalysisController.listenStart(sts)&#125; process=&#64;this update=&#64;this) bound to recordTimeStamp: ajax_listener_unresolved -->
      <!-- TODO(p:ajax event=change listener=#&#123;shiftFingerPrintAnalysisController.listenStart(sts)&#125; process=&#64;this update=&#64;this) bound to recordTimeStamp: ajax_listener_unresolved -->
      <!-- TODO(p:ajax event=dateSelect listener=#&#123;shiftFingerPrintAnalysisController.listenEnd(sts)&#125; process=&#64;this update=&#64;this) bound to recordTimeStamp: ajax_listener_unresolved -->
      <!-- TODO(p:ajax event=change listener=#&#123;shiftFingerPrintAnalysisController.listenEnd(sts)&#125; process=&#64;this update=&#64;this) bound to recordTimeStamp: ajax_listener_unresolved -->
    </form>
  `,
})
export class HrShiftTableFingerPrintComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    roster: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected rosterController: { items: Record<string, string>[] } = { items: [] };

  protected shiftFingerPrintAnalysisController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly rosterControllerApi: RosterControllerApi,
    private readonly shiftFingerPrintAnalysisControllerApi: ShiftFingerPrintAnalysisControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-hr-hr-shift-table-finger-print-xhtml');
    this.shiftFingerPrintAnalysisControllerApi.getFromDate().subscribe({
      next: (value) => { this.shiftFingerPrintAnalysisController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('shiftFingerPrintAnalysisController.fromDate', error); },
    });
    this.shiftFingerPrintAnalysisControllerApi.getToDate().subscribe({
      next: (value) => { this.shiftFingerPrintAnalysisController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('shiftFingerPrintAnalysisController.toDate', error); },
    });
    this.rosterControllerApi.getItems().subscribe({
      next: (value) => { this.rosterController.items = value;  },
      error: (error: unknown) => { console.error('rosterController.items', error); },
    });
    this.rosterControllerApi.getItems().subscribe({
      next: (value) => { this.itemsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('rosterController.items items', error); },
    });
  }

  protected makeTableNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as ShiftFingerPrintAnalysisControllerMakeTableNullRequest;
    this.shiftFingerPrintAnalysisControllerApi.makeTableNull(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('makeTableNull', error);
        this.submitting.set(false);
      },
    });
  }

  protected createShiftTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_search_expression:@this frmDate toDate roster: shiftFingerPrintAnalysisController.createShiftTable
    // business logic not yet extracted for createShiftTable — see eir::uir's module docs
    console.warn("createShiftTable: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createShiftTableAdditional(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_target_unresolved:roster: shiftFingerPrintAnalysisController.createShiftTableAdditional
    // business logic not yet extracted for createShiftTableAdditional — see eir::uir's module docs
    console.warn("createShiftTableAdditional: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: shiftFingerPrintAnalysisController.save
    // business logic not yet extracted for save — see eir::uir's module docs
    console.warn("save: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createShiftTableReset(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_search_expression:@this frmDate toDate roster: shiftFingerPrintAnalysisController.createShiftTableReset
    // business logic not yet extracted for createShiftTableReset — see eir::uir's module docs
    console.warn("createShiftTableReset: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToShiftTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: staffShiftController.navigateToShiftTable
    // business logic not yet extracted for navigateToShiftTable — see eir::uir's module docs
    console.warn("navigateToShiftTable: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /hr-shift-table; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/hr/hr_shift_table_finger_print.xhtml)
    this.submitting.set(false);
  }

  protected toShiftTableController(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: shiftFingerPrintAnalysisController.toShiftTableController
    // business logic not yet extracted for toShiftTableController — see eir::uir's module docs
    console.warn("toShiftTableController: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_roster_change(): void {
    if (this.form.controls['roster'].invalid) {
      this.form.controls['roster'].markAsTouched();
      return;
    }
    const body = { roster: this.form.getRawValue().roster } as unknown as ShiftFingerPrintAnalysisControllerSelectRosterLstenerRequest;
    this.shiftFingerPrintAnalysisControllerApi.selectRosterLstener(body).subscribe({
      next: () => {
        this.reload_lst();
      },
      error: (error: unknown) => {
        console.error('selectRosterLstener', error);
      },
    });
  }

  private reload_lst(): void {
  }
}
