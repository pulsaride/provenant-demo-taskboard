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
import { PracticeBookingControllerApi } from '../api/practice-booking-controller.api';

@Component({
  selector: 'app-clinical-queue',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="listCompleteAndToCompleteBillSessions()" data-legacy-body>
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
        <div id="panelQueue" class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title"><span class="fw-bold">Clinical Queue</span></span></div>
          <div class="ui-panel-content">
            <div class="ui-growl ui-widget" id="msg">
              @for (message of facesMessages.list(); track $index) {
                <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
                  <div class="ui-growl-item">
                    <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-growl' + '-detail'">{{ message.detail }}</span>}</div>
                  </div>
                </div>
              }
            </div>
            <div class="row g-3 align-items-end">
              <div class="col-12 col-md-3">
                <label for="sessionDate" class="form-label fw-bold">Date</label>
                <input id="sessionDate" type="text" formControlName="sessionDate" (change)="ajax_sessionDate_dateSelect()" />
                <!-- TODO(widget-attributes): attributes bound to sessionDate not reproduced: navigator, pattern -->
              </div>
              <div class="col-12 col-md-3">
                <!-- TODO(ui_text): label_for_not_carried:label_target_not_a_field -->
                <label class="form-label fw-bold">Speciality</label>
                <!-- TODO(widget): p:autoComplete bound to speciality not emitted: entity_converter_not_proven:force_selection_absent (maxResults) -->
              </div>
              <div class="col-12 col-md-3">
                <!-- TODO(ui_text): label_for_not_carried:label_target_not_a_field -->
                <label class="form-label fw-bold">Doctor</label>
                <!-- TODO(widget): p:autoComplete bound to doctor not emitted: entity_converter_not_proven:force_selection_absent (maxResults) -->
              </div>
              <div class="col-12 col-md-3">
                <button type="submit" class="ui-button-warning w-100" [disabled]="submitting()">Process</button>
              </div>
            </div>
      <!-- TODO(widget): p:dataTable bound to practiceBookingController.toCompleteSessions not emitted: table_attributes_unsupported (selection, selectionMode) -->
      <!-- TODO(widget): p:dataTable bound to practiceBookingController.completedSessions not emitted: table_attributes_unsupported (selection, selectionMode) -->
          </div>
        </div>
      }
      <!-- TODO(f:ajax event=itemSelect process=acSpeciality update=acStaff) bound to practiceBookingController.speciality: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=itemSelect listener=#&#123;practiceBookingController.listCompleteAndToCompleteBillSessions&#125; process=&#64;this update=:queueForm) bound to practiceBookingController.doctor: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ClinicalQueueComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    sessionDate: [null as string | null],
  });


  protected practiceBookingController: { sessionDate: string | null } = { sessionDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly practiceBookingControllerApi: PracticeBookingControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-clinical-clinical-queue-xhtml');
    this.practiceBookingControllerApi.getSessionDate().subscribe({
      next: (value) => { this.practiceBookingController.sessionDate = value; if (value != null) { this.form.patchValue({ sessionDate: value }); } },
      error: (error: unknown) => { console.error('practiceBookingController.sessionDate', error); },
    });
  }

  protected listCompleteAndToCompleteBillSessions(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: calendar_pattern_text_root_replaced: practiceBookingController.listCompleteAndToCompleteBillSessions
    // business logic not yet extracted for listCompleteAndToCompleteBillSessions — see eir::uir's module docs
    console.warn("listCompleteAndToCompleteBillSessions: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_sessionDate_dateSelect(): void {
    if (this.form.controls['sessionDate'].invalid) {
      this.form.controls['sessionDate'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for practiceBookingController.listCompleteAndToCompleteBillSessions
  }
}
