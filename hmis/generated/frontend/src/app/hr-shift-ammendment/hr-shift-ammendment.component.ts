import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ShiftControllerApi } from '../api/shift-controller.api';

@Component({
  selector: 'app-hr-shift-ammendment',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="change()" data-legacy-body>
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
        <!-- TODO(ui_text): layout_incomplete_row -->
        <button type="submit" [disabled]="submitting()">Change</button>
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Staff 1</span></div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): layout_attributes_unsupported:child -->
            <!-- TODO(widget): p:autoComplete bound to staff not emitted: entity_converter_not_proven:source_shape -->
            <!-- TODO(ui_text): component_library_not_modelled -->
            <table>
              <tbody>
                <tr>
                  <td><label>From Date</label></td>
                  <td>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="fromDate" type="text" formControlName="fromDate" />
                    <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: navigator, pattern -->
                  </td>
                </tr>
                <tr>
                  <td><label>From Shift</label></td>
                  <td>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="fromShift" type="text" autocomplete="off" [value]="label_fromShift()" (input)="suggest_fromShift($any($event.target).value)" (blur)="blur_fromShift()" />
      <ul role="listbox" [hidden]="suggestions_fromShift().length === 0">@for (suggestion of suggestions_fromShift(); track suggestion['value']) {<li role="option" (mousedown)="pick_fromShift(suggestion)">{{ suggestion['label'] }}</li>}</ul>
                  </td>
                </tr>
                <tr>
                  <td><label>To Date</label></td>
                  <td>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="toDate" type="text" formControlName="toDate" />
                    <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: navigator, pattern -->
                  </td>
                </tr>
                <tr>
                  <td><label>From Shift</label></td>
                  <td>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="toShift" type="text" autocomplete="off" [value]="label_toShift()" (input)="suggest_toShift($any($event.target).value)" (blur)="blur_toShift()" />
      <ul role="listbox" [hidden]="suggestions_toShift().length === 0">@for (suggestion of suggestions_toShift(); track suggestion['value']) {<li role="option" (mousedown)="pick_toShift(suggestion)">{{ suggestion['label'] }}</li>}</ul>
                  </td>
                </tr>
                <tr>
                  <td><label>Reason</label></td>
                  <td>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <textarea id="comments" formControlName="comments"></textarea>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Staff 2</span></div>
          <div class="ui-panel-content"></div>
        </div>
      }
      <!-- TODO(p:ajax event=itemSelect process=&#64;this update=stf1) bound to shiftAmendmentController.shiftAmendment1.staff: ajax_owner_not_emitted -->
    </form>
  `,
})
export class HrShiftAmmendmentComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    fromShift: [''],
    toDate: [null as string | null],
    toShift: [''],
    comments: [''],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly shiftControllerApi: ShiftControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-hr-hr-shift-ammendment-xhtml');
  }

  protected change(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: shiftAmendmentController.change
    // business logic not yet extracted for change — see eir::uir's module docs
    console.warn("change: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected readonly suggestions_fromShift = signal<readonly Record<string, string>[]>([]);
  protected readonly label_fromShift = signal<string>('');

  protected suggest_fromShift(text: string): void {
    this.label_fromShift.set(text);
    this.form.get('fromShift')?.setValue('');
    if (text.length < 1) {
      this.suggestions_fromShift.set([]);
      return;
    }
    this.shiftControllerApi.getCompleteShift({ query: text }).subscribe({
      next: (list) => this.suggestions_fromShift.set(list ?? []),
      error: (error: unknown) => console.error('completeShift', error),
    });
  }

  protected pick_fromShift(suggestion: Record<string, string>): void {
    this.label_fromShift.set(suggestion['label']);
    this.form.get('fromShift')?.setValue(suggestion['value']);
    this.suggestions_fromShift.set([]);
  }

  protected blur_fromShift(): void {
    this.suggestions_fromShift.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('fromShift')?.value === '') {
      this.label_fromShift.set('');
    }
  }

  protected readonly suggestions_toShift = signal<readonly Record<string, string>[]>([]);
  protected readonly label_toShift = signal<string>('');

  protected suggest_toShift(text: string): void {
    this.label_toShift.set(text);
    this.form.get('toShift')?.setValue('');
    if (text.length < 1) {
      this.suggestions_toShift.set([]);
      return;
    }
    this.shiftControllerApi.getCompleteShift({ query: text }).subscribe({
      next: (list) => this.suggestions_toShift.set(list ?? []),
      error: (error: unknown) => console.error('completeShift', error),
    });
  }

  protected pick_toShift(suggestion: Record<string, string>): void {
    this.label_toShift.set(suggestion['label']);
    this.form.get('toShift')?.setValue(suggestion['value']);
    this.suggestions_toShift.set([]);
  }

  protected blur_toShift(): void {
    this.suggestions_toShift.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('toShift')?.value === '') {
      this.label_toShift.set('');
    }
  }
}
