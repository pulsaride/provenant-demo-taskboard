import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { EnumControllerApi } from '../api/enum-controller.api';
import { RosterControllerApi } from '../api/roster-controller.api';
import { ShiftControllerApi } from '../api/shift-controller.api';

@Component({
  selector: 'app-hr-shift',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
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
      <div class="ui-growl ui-widget" id="messages">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-growl' + '-detail'">{{ message.detail }}</span>}</div>
            </div>
          </div>
        }
      </div>
      <label for="currentRoster">Roster</label>
      <select id="currentRoster" formControlName="currentRoster" (change)="ajax_currentRoster_valueChange()">
        @for (item of itemsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to currentRoster not reproduced: filter -->
      <button type="button" class="ui-button-success" (click)="createShiftList()" [disabled]="submitting()">Fill</button>
      <button type="button" class="ui-button-success" (click)="prepareAdd()" [disabled]="submitting()">Add</button>
      <!-- TODO(widget): p:command bound to delete not emitted: command_script_not_carried:onclick -->
      <!-- TODO(widget): p:selectOneListbox bound to current not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="roster" formControlName="roster" (change)="ajax_roster_change()">
        <option [ngValue]="null">Select Roster</option>
        @for (item of itemsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to roster not reproduced: filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="full-width" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="dayType" formControlName="dayType">
        @for (item of dayTypeForShiftOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget): p:inputText bound to shiftOrder not emitted: widget_attributes_unsupported (rendered) -->
      <!-- TODO(widget): p:calendar bound to startingTime not emitted: widget_type_unproven (inputStyleClass, timeOnly) -->
      <!-- TODO(widget): p:calendar bound to endingTime not emitted: widget_type_unproven (inputStyleClass, timeOnly) -->
      <label for="previousShift">Previous Shift</label>
      <select id="previousShift" formControlName="previousShift">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of availableShiftsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to previousShift not reproduced: filter, title -->
      <label for="nextShift">Next Shift</label>
      <select id="nextShift" formControlName="nextShift">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of availableShiftsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to nextShift not reproduced: filter, title -->
      <label for="leaveHourFull">Leave Hour Full</label>
      <input id="leaveHourFull" type="text" formControlName="leaveHourFull" class="full-width" />
      <label for="leaveHourHalf">Leave Hour Half</label>
      <input id="leaveHourHalf" type="text" formControlName="leaveHourHalf" class="full-width" />
      <!-- TODO(widget): output bound to shiftController.current.durationMin not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:spinner bound to mondayCount not emitted: widget_not_proven -->
      <!-- TODO(widget): p:spinner bound to tuesdayCount not emitted: widget_not_proven -->
      <!-- TODO(widget): p:spinner bound to wednesdayCount not emitted: widget_not_proven -->
      <!-- TODO(widget): p:spinner bound to thursdayCount not emitted: widget_not_proven -->
      <!-- TODO(widget): p:spinner bound to fridayCount not emitted: widget_not_proven -->
      <!-- TODO(widget): p:spinner bound to saturdayCount not emitted: widget_not_proven -->
      <!-- TODO(widget): p:spinner bound to sundayCount not emitted: widget_not_proven -->
      <!-- TODO(widget): p:spinner bound to poyaDayCount not emitted: widget_not_proven -->
      <!-- TODO(widget): p:spinner bound to publicHolidayCount not emitted: widget_not_proven -->
      <!-- TODO(widget): p:spinner bound to mercantileHolidayCount not emitted: widget_not_proven -->
      <label for="firstShift">First Shift</label>
      <input id="firstShift" type="checkbox" formControlName="firstShift" />
      <label for="lastShift">Last Shift</label>
      <input id="lastShift" type="checkbox" formControlName="lastShift" />
      <label for="halfShift">Half Shift</label>
      <input id="halfShift" type="checkbox" formControlName="halfShift" />
      <label for="hideShift">Hide Shift</label>
      <input id="hideShift" type="checkbox" formControlName="hideShift" />
      <!-- TODO(widget): output bound to shiftController.current.id not emitted: endpoint_not_available -->
      <button type="button" class="ui-button-warning" (click)="saveSelected()" [disabled]="submitting()">Save</button>
      <!-- TODO(widget): output bound to shiftController.current.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to shiftController.current.dayType not emitted: endpoint_not_available -->
      <span>{{ displayValues.shiftOrder }}</span>
      <span>{{ displayValues.startingTime }}</span>
      <span>{{ displayValues.endingTime }}</span>
      <span>{{ displayValues.leaveHourFull }}</span>
      <span>{{ displayValues.leaveHourHalf }}</span>
      <span>{{ displayValues.durationMin }}</span>
      <span>{{ displayValues.id }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <!-- TODO(p:commandButton event=action process=btnFill lstRosterSelect update=lstSelect gpDetail messages) bound to shiftController.createShiftList: ajax_process_target_unresolved:btnFill -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=gpDetail lstSelect btnDelete messages) bound to shiftController.prepareAdd: ajax_update_target_static:btnDelete -->
      <!-- TODO(p:commandButton event=action onclick=if (!confirm(&#39;Are you sure you want to delete this record?&#39;)) return false; process=lstSelect btnDelete update=gpDetail lstSelect btnDelete messages) bound to shiftController.delete: ajax_process_target_unresolved:lstSelect -->
      <!-- TODO(p:ajax event= process=&#64;this update=gpDetail btnDelete) bound to shiftController.current: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=change listener=#&#123;shiftController.createShiftList()&#125; process=&#64;this update=gpDetail lstSelect btnDelete messages) bound to roster: ajax_update_target_static:btnDelete -->
      <!-- TODO(f:ajax event=change process=&#64;this roster update=start) bound to dayType: ajax_process_search_expression:&#64;this roster -->
      <!-- TODO(p:commandButton event=action process=btnSave gpDetail update=lstSelect gpDetail messages) bound to shiftController.saveSelected: ajax_process_target_unresolved:btnSave -->
    </form>
  `,
})
export class HrShiftComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly dayTypeForShiftOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Shift>); not extracted yet
  protected readonly availableShiftsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { shiftOrder: number; startingTime: string; endingTime: string; leaveHourFull: number; leaveHourHalf: number; durationMin: number; id: number; createdAt: string } = { shiftOrder: 0, startingTime: '', endingTime: '', leaveHourFull: 0, leaveHourHalf: 0, durationMin: 0, id: 0, createdAt: '' };
  protected readonly form = this.fb.nonNullable.group({
    currentRoster: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    roster: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    name: [''],
    dayType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    previousShift: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    nextShift: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    leaveHourFull: [0],
    leaveHourHalf: [0],
    firstShift: [false],
    lastShift: [false],
    halfShift: [false],
    hideShift: [false],
  });


  protected enumController: { dayTypeForShift: Record<string, string>[] } = { dayTypeForShift: [] };

  protected rosterController: { items: Record<string, string>[] } = { items: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly rosterControllerApi: RosterControllerApi,
    private readonly shiftControllerApi: ShiftControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.rosterControllerApi.getItems().subscribe({
      next: (value) => { this.rosterController.items = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('rosterController.items', error); },
    });
    this.enumControllerApi.getDayTypeForShift().subscribe({
      next: (value) => { this.enumController.dayTypeForShift = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.dayTypeForShift', error); },
    });
    this.rosterControllerApi.getItems().subscribe({
      next: (value) => { this.itemsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('rosterController.items items', error); },
    });
    this.enumControllerApi.getDayTypeForShift().subscribe({
      next: (value) => { this.dayTypeForShiftOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.dayTypeForShift items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('currentRoster', this.itemsOptions(), (item) => item.value);
    this.defaultFirstOption('dayType', this.dayTypeForShiftOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected createShiftList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_target_unresolved:btnFill: shiftController.createShiftList
    // business logic not yet extracted for createShiftList — see eir::uir's module docs
    console.warn("createShiftList: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.shiftControllerApi.prepareAdd().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_gpDetail();
        this.reload_lstSelect();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('prepareAdd', error);
        this.submitting.set(false);
      },
    });
  }

  protected saveSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_target_unresolved:btnSave: shiftController.saveSelected
    // business logic not yet extracted for saveSelected — see eir::uir's module docs
    console.warn("saveSelected: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_currentRoster_valueChange(): void {
    if (this.form.controls['currentRoster'].invalid) {
      this.form.controls['currentRoster'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for shiftController.createShiftList
  }

  protected ajax_roster_change(): void {
    if (this.form.controls['roster'].invalid) {
      this.form.controls['roster'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for shiftController.createShiftList
  }

  private reload_gpDetail(): void {
    this.enumControllerApi.getDayTypeForShift().subscribe({
      next: (value) => { this.enumController.dayTypeForShift = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.dayTypeForShift', error); },
    });
    this.rosterControllerApi.getItems().subscribe({
      next: (value) => { this.rosterController.items = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('rosterController.items', error); },
    });
  }

  private reload_lstSelect(): void {
  }
}
