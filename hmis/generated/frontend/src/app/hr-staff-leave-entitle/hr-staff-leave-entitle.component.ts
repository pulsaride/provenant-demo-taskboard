import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { EnumControllerApi } from '../api/enum-controller.api';
import { StaffLeaveEntitleControllerApi } from '../api/staff-leave-entitle-controller.api';
import { LeaveType } from '../api/models';

@Component({
  selector: 'app-hr-staff-leave-entitle',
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
      <span>{{ displayValues.dateJoined }}</span>
      <span>{{ displayValues.leaveEntitle }}</span>
      <span>{{ displayValues.leaved }}</span>
      <!-- TODO(widget): p:autoComplete bound to staff not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="leaveType" formControlName="leaveType">
        <option [ngValue]="null">Select Leave Type</option>
        @for (item of leaveTypeOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="count" type="text" formControlName="count" />
      <button type="button" class="ui-button-warning" (click)="saveSelected()" [disabled]="submitting()">Save</button>
      <button type="button" class="ui-button-danger" (click)="delete()" [disabled]="submitting()">Delete</button>
      <!-- TODO(widget): hr:completeStaff bound to staff not emitted: widget_not_proven -->
      <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven (inputStyleClass) -->
      <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven (inputStyleClass) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="leaveType" formControlName="leaveType">
        <option [ngValue]="null">Select Leave Type</option>
        @for (item of leaveTypeOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <button type="button" class="ui-button-warning" (click)="createItems()" [disabled]="submitting()">Search</button>
      <button type="button" class="ui-button-secondary" (click)="resetDate()" [disabled]="submitting()">Reset</button>
      <!-- TODO(widget): p:dataTable bound to staffLeaveEntitleController.selectedItems not emitted: endpoint_not_available -->
      <button type="button" class="ui-button-warning" (click)="createAllItems()" [disabled]="submitting()">Search</button>
      <!-- TODO(widget): p:dataTable bound to staffLeaveEntitleController.selectedAllItems not emitted: table_attributes_unsupported (column:headerText) -->
      <button type="button" routerLink="/hr-form-staff-leave">hr-form-staff-leave</button>
      <!-- TODO(p:ajax event=itemSelect process=&#64;this staff update=stfDetail) bound to staffLeaveEntitleController.current.staff: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=dateSelect listener=#&#123;staffLeaveEntitleController.completeStaffDetail&#125; process=&#64;this frmDate update=stfDetail) bound to fromDate: ajax_process_search_expression:&#64;this frmDate -->
      <!-- TODO(f:ajax event= process=&#64;this update=&#64;all) bound to offset:12503: ajax_owner_not_emitted -->
    </form>
  `,
})
export class HrStaffLeaveEntitleComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly leaveTypeOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { dateJoined: string; leaveEntitle: number; leaved: number } = { dateJoined: '', leaveEntitle: 0, leaved: 0 };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    leaveType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    count: [0],
  });


  protected enumController: { leaveType: Record<string, string>[] } = { leaveType: [] };

  protected staffLeaveEntitleController: { leaveEntitle: number | null; leaved: number | null; fromDate: string | null; toDate: string | null; leaveType: LeaveType | null } = { leaveEntitle: null, leaved: null, fromDate: null, toDate: null, leaveType: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly staffLeaveEntitleControllerApi: StaffLeaveEntitleControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/hr/hr_staff_leave_entitle.xhtml@15053)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.staffLeaveEntitleControllerApi.getLeaveEntitle().subscribe({
      next: (value) => { this.staffLeaveEntitleController.leaveEntitle = value;  },
      error: (error: unknown) => { console.error('staffLeaveEntitleController.leaveEntitle', error); },
    });
    this.staffLeaveEntitleControllerApi.getLeaved().subscribe({
      next: (value) => { this.staffLeaveEntitleController.leaved = value;  },
      error: (error: unknown) => { console.error('staffLeaveEntitleController.leaved', error); },
    });
    this.enumControllerApi.getLeaveType().subscribe({
      next: (value) => { this.enumController.leaveType = value;  },
      error: (error: unknown) => { console.error('enumController.leaveType', error); },
    });
    this.staffLeaveEntitleControllerApi.getFromDate().subscribe({
      next: (value) => { this.staffLeaveEntitleController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('staffLeaveEntitleController.fromDate', error); },
    });
    this.staffLeaveEntitleControllerApi.getToDate().subscribe({
      next: (value) => { this.staffLeaveEntitleController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('staffLeaveEntitleController.toDate', error); },
    });
    this.staffLeaveEntitleControllerApi.getLeaveType().subscribe({
      next: (value) => { this.staffLeaveEntitleController.leaveType = value;  },
      error: (error: unknown) => { console.error('staffLeaveEntitleController.leaveType', error); },
    });
    this.enumControllerApi.getLeaveType().subscribe({
      next: (value) => { this.leaveTypeOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.leaveType items', error); },
    });
  }

  protected saveSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:current.fromDate:widget_type_unproven: staffLeaveEntitleController.saveSelected
    // business logic not yet extracted for saveSelected — see eir::uir's module docs
    console.warn("saveSelected: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected delete(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:current.fromDate:widget_type_unproven: staffLeaveEntitleController.delete
    // business logic not yet extracted for delete — see eir::uir's module docs
    console.warn("delete: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:current.fromDate:widget_type_unproven: staffLeaveEntitleController.createItems
    // business logic not yet extracted for createItems — see eir::uir's module docs
    console.warn("createItems: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected resetDate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:current.fromDate:widget_type_unproven: staffLeaveEntitleController.resetDate
    // business logic not yet extracted for resetDate — see eir::uir's module docs
    console.warn("resetDate: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createAllItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:current.fromDate:widget_type_unproven: staffLeaveEntitleController.createAllItems
    // business logic not yet extracted for createAllItems — see eir::uir's module docs
    console.warn("createAllItems: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
