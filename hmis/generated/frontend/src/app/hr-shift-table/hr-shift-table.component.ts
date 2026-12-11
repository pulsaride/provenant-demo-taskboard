import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { RosterControllerApi } from '../api/roster-controller.api';
import { ShiftTableControllerApi } from '../api/shift-table-controller.api';
import { ShiftTableControllerAddingToCellView, ShiftTableControllerAddingToShiftView, ShiftTableControllerFetchShiftTableRequest, ShiftTableControllerGenerateAutoRosterRequest, ShiftTableControllerMakeNullRequest, ShiftTableControllerMakeTableNullRequest, ShiftTableControllerSaveRequest, ShiftTableControllerSelectRosterLstenerRequest } from '../api/models';

@Component({
  selector: 'app-hr-shift-table',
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <label for="fromDate">From Date</label>
      <input id="fromDate" type="text" formControlName="fromDate" title="Roster start date" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: navigator, pattern -->
      <label for="toDate">To Date</label>
      <input id="toDate" type="text" formControlName="toDate" title="Roster end date" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: navigator, pattern -->
      <label for="roster">Roster</label>
      <select id="roster" formControlName="roster" (change)="ajax_roster_change()">
        <option [ngValue]="null">Select Roster</option>
        @for (item of itemsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to roster not reproduced: title -->
      <button type="button" (click)="makeTableNull()" [disabled]="submitting()">Fill New</button>
      <button type="button" (click)="generateAutoRoster()" [disabled]="submitting()">Fill New</button>
      <button type="button" (click)="makeTableNull()" [disabled]="submitting()">Fill Old Roster</button>
      <button type="button" (click)="fetchShiftTable()" [disabled]="submitting()">Fill Old Roster</button>
      <button type="button" (click)="makeNull()" [disabled]="submitting()">Go to Roster Table</button>
      <button type="button" (click)="save()" [disabled]="submitting()">Save</button>
      <button type="button" (click)="makeNull()" [disabled]="submitting()">Clear</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="selectedFilterStaffId" formControlName="selectedFilterStaffId" (change)="ajax_selectedFilterStaffId_change()">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: item_mapping_unresolved -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to selectedFilterStaffId not reproduced: filter, filterMatchMode, title -->
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <!-- TODO(widget): ui:repeat bound to shiftTableController.rosterTable.warnings not emitted: repeat_source_unproven -->
      <!-- TODO(widget): ui:repeat bound to shiftTableController.rosterTable.dates not emitted: repeat_source_unproven -->
      <!-- TODO(widget): ui:repeat bound to shiftTableController.rosterTable.dates not emitted: repeat_source_unproven -->
      <!-- TODO(widget): ui:repeat bound to shiftTableController.rosterTable.rows not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:accordionPanel bound to dateGroups not emitted: widget_not_proven -->
      <!-- TODO(widget): output bound to dayGroup.date not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to dayGroup.shiftGroups not emitted: endpoint_not_available -->
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <!-- TODO(widget): ui:repeat bound to shiftTableController.rosterTable.dates not emitted: repeat_source_unproven -->
      <!-- TODO(widget): ui:repeat bound to shiftTableController.rosterTable.dates not emitted: repeat_source_unproven -->
      <!-- TODO(widget): ui:repeat bound to shiftTableController.rosterTable.rows not emitted: endpoint_not_available -->
      <dialog id="dlg_addStaffDlg">
        <header>Add Staff to Shift</header>
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <span>{{ shiftTableController.addingToShift?.name }}</span>
        <span>{{ shiftTableController.addingToCell?.date }}</span>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="staffToAddId" formControlName="staffToAddId">
          <!-- TODO(options): not emitted: item_mapping_unresolved -->
        </select>
        <!-- TODO(widget-attributes): attributes bound to staffToAddId not reproduced: filter, filterMatchMode, title -->
        <button type="button" (click)="confirmAddStaff()" [disabled]="submitting()">Add</button>
        <button type="button" (click)="hide_addStaffDlg()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <button type="button" routerLink="/hr-shift-table-finger-print">hr-shift-table-finger-print</button>
      <!-- TODO(p:commandButton event=action process=&#64;this update=:form:viewModePanel) bound to offset:5179: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=:form:viewModePanel) bound to offset:6369: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=tabChange process=&#64;this) bound to shiftTableController.dateGroups: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=tabClose process=&#64;this) bound to shiftTableController.dateGroups: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change listener=#&#123;shiftTableController.onShiftChange&#125; process=&#64;this update=:form:viewModePanel) bound to shiftTableController.selectedShiftId: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=:form:viewModePanel) bound to shiftTableController.removeStaffFromCell: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;addStaffDlg&#39;).show() process=&#64;this update=:form:addStaffDialog) bound to shiftTableController.openAddStaffDialog: ajax_owner_not_emitted -->
      <!-- TODO(p:commandLink event=action process=&#64;this update=:form:viewModePanel) bound to shiftTableController.toggleStaffInCell: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;addStaffDlg&#39;).hide(); return false;) bound to offset:35262: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;addStaffDlg&#39;).hide(); return false;) bound to offset:35262: ajax_script_not_carried:onclick -->
      <!-- TODO(p:commandButton event=action oncomplete=if (args &amp;&amp; !args.validationFailed) PF(&#39;addStaffDlg&#39;).hide(); process=&#64;this addStaffContent update=:form:viewModePanel :form:addStaffDialog) bound to shiftTableController.confirmAddStaff: ajax_process_search_expression:&#64;this addStaffContent -->
      <!-- TODO(p:commandButton event=action oncomplete=if (args &amp;&amp; !args.validationFailed) PF(&#39;addStaffDlg&#39;).hide(); process=&#64;this addStaffContent update=:form:viewModePanel :form:addStaffDialog) bound to shiftTableController.confirmAddStaff: ajax_script_not_carried:oncomplete -->
    </form>
  `,
})
export class HrShiftTableComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string } = { fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    roster: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    selectedFilterStaffId: [0],
    staffToAddId: [0],
  });


  protected rosterController: { items: Record<string, string>[] } = { items: [] };

  protected shiftTableController: { fromDate: string | null; toDate: string | null; selectedFilterStaffId: number | null; selectedShiftId: number | null; addingToShift: ShiftTableControllerAddingToShiftView | null; addingToCell: ShiftTableControllerAddingToCellView | null; staffToAddId: number | null } = { fromDate: null, toDate: null, selectedFilterStaffId: null, selectedShiftId: null, addingToShift: null, addingToCell: null, staffToAddId: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly rosterControllerApi: RosterControllerApi,
    private readonly shiftTableControllerApi: ShiftTableControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/hr/hr_shift_table.xhtml@15530)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/hr/hr_shift_table.xhtml@32461)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-hr-hr-shift-table-xhtml');
    this.shiftTableControllerApi.getFromDate().subscribe({
      next: (value) => { this.shiftTableController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('shiftTableController.fromDate', error); },
    });
    this.shiftTableControllerApi.getToDate().subscribe({
      next: (value) => { this.shiftTableController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('shiftTableController.toDate', error); },
    });
    this.rosterControllerApi.getItems().subscribe({
      next: (value) => { this.rosterController.items = value;  },
      error: (error: unknown) => { console.error('rosterController.items', error); },
    });
    this.shiftTableControllerApi.getSelectedFilterStaffId().subscribe({
      next: (value) => { this.shiftTableController.selectedFilterStaffId = value; /* TODO(read): scalar_control_not_proven: shiftTableController.selectedFilterStaffId */ },
      error: (error: unknown) => { console.error('shiftTableController.selectedFilterStaffId', error); },
    });
    this.shiftTableControllerApi.getSelectedShiftId().subscribe({
      next: (value) => { this.shiftTableController.selectedShiftId = value; /* TODO(read): scalar_control_not_proven: shiftTableController.selectedShiftId */ },
      error: (error: unknown) => { console.error('shiftTableController.selectedShiftId', error); },
    });
    this.shiftTableControllerApi.getAddingToShift().subscribe({
      next: (value) => { this.shiftTableController.addingToShift = value;  },
      error: (error: unknown) => { console.error('shiftTableController.addingToShift', error); },
    });
    this.shiftTableControllerApi.getAddingToCell().subscribe({
      next: (value) => { this.shiftTableController.addingToCell = value;  },
      error: (error: unknown) => { console.error('shiftTableController.addingToCell', error); },
    });
    this.shiftTableControllerApi.getStaffToAddId().subscribe({
      next: (value) => { this.shiftTableController.staffToAddId = value; /* TODO(read): scalar_control_not_proven: shiftTableController.staffToAddId */ },
      error: (error: unknown) => { console.error('shiftTableController.staffToAddId', error); },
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
    const body = { fromDate: this.form.getRawValue().fromDate, roster: this.form.getRawValue().roster, toDate: this.form.getRawValue().toDate } as unknown as ShiftTableControllerMakeTableNullRequest;
    this.shiftTableControllerApi.makeTableNull(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('makeTableNull', error);
        this.submitting.set(false);
      },
    });
  }

  protected generateAutoRoster(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: shiftTableController.generateAutoRoster
    // business logic not yet extracted for generateAutoRoster — see eir::uir's module docs
    console.warn("generateAutoRoster: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fetchShiftTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: shiftTableController.fetchShiftTable
    // business logic not yet extracted for fetchShiftTable — see eir::uir's module docs
    console.warn("fetchShiftTable: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: shiftTableController.makeNull
    // business logic not yet extracted for makeNull — see eir::uir's module docs
    console.warn("makeNull: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: shiftTableController.save
    // business logic not yet extracted for save — see eir::uir's module docs
    console.warn("save: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected confirmAddStaff(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_search_expression:@this addStaffContent: shiftTableController.confirmAddStaff
    // business logic not yet extracted for confirmAddStaff — see eir::uir's module docs
    console.warn("confirmAddStaff: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_roster_change(): void {
    if (this.form.controls['roster'].invalid) {
      this.form.controls['roster'].markAsTouched();
      return;
    }
    const body = { roster: this.form.getRawValue().roster } as unknown as ShiftTableControllerSelectRosterLstenerRequest;
    this.shiftTableControllerApi.selectRosterLstener(body).subscribe({
      next: () => {
        this.reload_viewModePanel();
      },
      error: (error: unknown) => {
        console.error('selectRosterLstener', error);
      },
    });
  }

  protected ajax_selectedFilterStaffId_change(): void {
    if (this.form.controls['selectedFilterStaffId'].invalid) {
      this.form.controls['selectedFilterStaffId'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_needs_form_body for shiftTableController.onFilterStaffChange
  }

  private reload_viewModePanel(): void {
    this.shiftTableControllerApi.getFromDate().subscribe({
      next: (value) => { this.shiftTableController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('shiftTableController.fromDate', error); },
    });
    this.shiftTableControllerApi.getSelectedFilterStaffId().subscribe({
      next: (value) => { this.shiftTableController.selectedFilterStaffId = value; /* TODO(read): scalar_control_not_proven: shiftTableController.selectedFilterStaffId */ },
      error: (error: unknown) => { console.error('shiftTableController.selectedFilterStaffId', error); },
    });
    this.shiftTableControllerApi.getSelectedShiftId().subscribe({
      next: (value) => { this.shiftTableController.selectedShiftId = value; /* TODO(read): scalar_control_not_proven: shiftTableController.selectedShiftId */ },
      error: (error: unknown) => { console.error('shiftTableController.selectedShiftId', error); },
    });
    this.shiftTableControllerApi.getToDate().subscribe({
      next: (value) => { this.shiftTableController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('shiftTableController.toDate', error); },
    });
  }

  protected show_addStaffDlg(): void {
    (document.getElementById('dlg_addStaffDlg') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_addStaffDlg(): void {
    (document.getElementById('dlg_addStaffDlg') as HTMLDialogElement | null)?.close();
  }
}
