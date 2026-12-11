import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { CoveringLetterControllerApi } from '../api/covering-letter-controller.api';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { CoveringLetterControllerRowsView, CoveringLetterRecordType } from '../api/models';

@Component({
  selector: 'app-covering-letter-batch',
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
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <button type="button" (click)="navigateToCoveringLetterList()" [disabled]="submitting()">Saved Letters</button>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="recordType" formControlName="recordType" (change)="ajax_recordType_change()">
          @for (item of recordTypesOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="issuingInstitution" type="text" formControlName="issuingInstitution" />
        <!-- TODO(widget-attributes): attributes bound to issuingInstitution not reproduced: inputStyleClass -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="creditCompany" type="text" formControlName="creditCompany" />
        <!-- TODO(widget-attributes): attributes bound to creditCompany not reproduced: inputStyleClass, validation_message:requiredMessage -->
        <!-- TODO(widget): p:autoComplete bound to patient not emitted: entity_converter_not_proven:source_shape -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="fromDate" type="text" formControlName="fromDate" />
        <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: inputStyleClass, pattern -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="toDate" type="text" formControlName="toDate" />
        <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: inputStyleClass, pattern -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="admissionType" formControlName="admissionType">
          <!-- TODO(options): not emitted: item_attributes_unsupported -->
          <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
        </select>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="department" type="text" autocomplete="off" [value]="label_department()" (input)="suggest_department($any($event.target).value)" (blur)="blur_department()" />
      <ul role="listbox" [hidden]="suggestions_department().length === 0">@for (suggestion of suggestions_department(); track suggestion['value']) {<li role="option" (mousedown)="pick_department(suggestion)">{{ suggestion['label'] }}</li>}</ul>
        <!-- TODO(widget-attributes): attributes bound to department not reproduced: inputStyleClass -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="onlyUnsettled" type="checkbox" formControlName="onlyUnsettled" />
        <button type="button" (click)="fillRows()" [disabled]="submitting()">Fill</button>
      <!-- TODO(widget): p:dataTable bound to coveringLetterController.rows not emitted: table_attributes_unsupported (ajax, column:headerText, column:selectionBox, rowSelectMode, selection, selectionMode) -->
        <span>{{ displayValues.selectedTotal }}</span>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="selectedTemplate" formControlName="selectedTemplate">
          <!-- TODO(options): not emitted: item_attributes_unsupported -->
          @for (item of templatesOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <button type="button" (click)="generateLetter()" [disabled]="submitting()">Generate Letter</button>
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      }
      <!-- TODO(p:commandButton event=action process=&#64;form update=pnlResults pnlSelectedTotal msgCl) bound to coveringLetterController.fillRows: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowSelectCheckbox process=&#64;this update=:frmCl:pnlSelectedTotal) bound to coveringLetterController.rows: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowUnselectCheckbox process=&#64;this update=:frmCl:pnlSelectedTotal) bound to coveringLetterController.rows: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowSelect process=&#64;this update=:frmCl:pnlSelectedTotal) bound to coveringLetterController.rows: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowUnselect process=&#64;this update=:frmCl:pnlSelectedTotal) bound to coveringLetterController.rows: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=toggleSelect process=&#64;this update=:frmCl:pnlSelectedTotal) bound to coveringLetterController.rows: ajax_owner_not_emitted -->
    </form>
  `,
})
export class CoveringLetterBatchComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly recordTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(options): populate from the legacy items property (declared List<DocumentTemplate>); not extracted yet
  protected readonly templatesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { selectedTotal: number } = { selectedTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    recordType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    issuingInstitution: [''],
    creditCompany: ['', [Validators.required]],
    fromDate: [null as string | null],
    toDate: [null as string | null],
    admissionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [''],
    onlyUnsettled: [false],
    selectedTemplate: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected coveringLetterController: { recordType: CoveringLetterRecordType | null; recordTypes: Record<string, string>[]; fromDate: string | null; toDate: string | null; onlyUnsettled: boolean | null; selectedTotal: number | null; rows: CoveringLetterControllerRowsView[] } = { recordType: null, recordTypes: [], fromDate: null, toDate: null, onlyUnsettled: null, selectedTotal: null, rows: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly coveringLetterControllerApi: CoveringLetterControllerApi,
    private readonly departmentControllerApi: DepartmentControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-covering-letters-covering-letter-batch-xhtml');
    this.coveringLetterControllerApi.getRecordType().subscribe({
      next: (value) => { this.coveringLetterController.recordType = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('coveringLetterController.recordType', error); },
    });
    this.coveringLetterControllerApi.getRecordTypes().subscribe({
      next: (value) => { this.coveringLetterController.recordTypes = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('coveringLetterController.recordTypes', error); },
    });
    this.coveringLetterControllerApi.getFromDate().subscribe({
      next: (value) => { this.coveringLetterController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('coveringLetterController.fromDate', error); },
    });
    this.coveringLetterControllerApi.getToDate().subscribe({
      next: (value) => { this.coveringLetterController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('coveringLetterController.toDate', error); },
    });
    this.coveringLetterControllerApi.getOnlyUnsettled().subscribe({
      next: (value) => { this.coveringLetterController.onlyUnsettled = value; /* TODO(read): scalar_control_not_proven: coveringLetterController.onlyUnsettled */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('coveringLetterController.onlyUnsettled', error); },
    });
    this.coveringLetterControllerApi.getSelectedTotal().subscribe({
      next: (value) => { this.coveringLetterController.selectedTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('coveringLetterController.selectedTotal', error); },
    });
    this.coveringLetterControllerApi.getRows().subscribe({
      next: (value) => { this.coveringLetterController.rows = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('coveringLetterController.rows', error); },
    });
    this.coveringLetterControllerApi.getRecordTypes().subscribe({
      next: (value) => { this.recordTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('coveringLetterController.recordTypes items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('recordType', this.recordTypesOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected navigateToCoveringLetterList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: coveringLetterController.navigateToCoveringLetterList
    // business logic not yet extracted for navigateToCoveringLetterList — see eir::uir's module docs
    console.warn("navigateToCoveringLetterList: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /covering-letter-list; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/covering_letters/covering_letter_batch.xhtml)
    this.submitting.set(false);
  }

  protected fillRows(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: coveringLetterController.fillRows
    // business logic not yet extracted for fillRows — see eir::uir's module docs
    console.warn("fillRows: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected generateLetter(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: coveringLetterController.generateLetter
    // business logic not yet extracted for generateLetter — see eir::uir's module docs
    console.warn("generateLetter: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/covering_letters/covering_letter_batch.xhtml)
    this.submitting.set(false);
  }

  protected ajax_recordType_change(): void {
    if (this.form.controls['recordType'].invalid) {
      this.form.controls['recordType'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_needs_form_body for coveringLetterController.recordTypeChanged
  }

  protected readonly suggestions_department = signal<readonly Record<string, string>[]>([]);
  protected readonly label_department = signal<string>('');

  protected suggest_department(text: string): void {
    this.label_department.set(text);
    this.form.get('department')?.setValue('');
    if (text.length < 1) {
      this.suggestions_department.set([]);
      return;
    }
    this.departmentControllerApi.getCompleteDept({ query: text }).subscribe({
      next: (list) => this.suggestions_department.set(list ?? []),
      error: (error: unknown) => console.error('completeDept', error),
    });
  }

  protected pick_department(suggestion: Record<string, string>): void {
    this.label_department.set(suggestion['label']);
    this.form.get('department')?.setValue(suggestion['value']);
    this.suggestions_department.set([]);
  }

  protected blur_department(): void {
    this.suggestions_department.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('department')?.value === '') {
      this.label_department.set('');
    }
  }
}
