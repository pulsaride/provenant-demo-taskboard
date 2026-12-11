import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { LoginForChannelingTabViewComponent } from '../login-for-channeling-tab-view/login-for-channeling-tab-view.component';
import { SelectDepartmentForChannelingTabViewComponent } from '../select-department-for-channeling-tab-view/select-department-for-channeling-tab-view.component';
import { ConversationContext } from '../api/conversation';
import { DialogHost } from '../ui/dialog-host';
import { BookingControllerApi } from '../api/booking-controller.api';
import { SessionControllerApi } from '../api/session-controller.api';

@Component({
  selector: 'app-channel-queue',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, FirstLoginComponent, LoginForChannelingTabViewComponent, SelectDepartmentForChannelingTabViewComponent],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): head_not_carried:title -->
      <!-- TODO(ui_text): script_not_carried -->
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <div class="d-flex justify-content-center align-items-center">
        <div class="ui-growl ui-widget" id="growl">
          @for (message of facesMessages.list(); track $index) {
            <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
              <div class="ui-growl-item">
                <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
              </div>
            </div>
          }
        </div>
      </div>
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g59') && gates.gate('g1')) {
        <app-login-for-channeling-tab-view></app-login-for-channeling-tab-view>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1518')) {
        <app-select-department-for-channeling-tab-view></app-select-department-for-channeling-tab-view>
      }
      @if (gates.gate('g66') && gates.gate('g1515')) {
        <app-first-login></app-first-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514')) {
        <!-- TODO(ui_text): html_element_not_carried:style -->
        <div class="row w-100">
          <div class="col-12">
            <nav class="navbar navbar-light p-2 sticky-top w-100" style="background-color: #e3f2fd;">
              <div class="d-flex align-items-center mx-4"><!-- TODO(ui_text): static_attribute_not_carried:not_listed -->Today&#39;s Session <!-- TODO(ui_text): output_label_text_not_carried --></div>
              <div>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, maxdate, showButtonBar) -->
                <button type="button" (click)="listSessionInstancesByDate()" [disabled]="submitting()">List Date</button>
                <button type="button" class="ui-button-success mx-1" (click)="listTodaysCompletedSesionInstances()" [disabled]="submitting()">List Completed</button>
                <button type="button" class="ui-button-info mx-1" (click)="listTodaysOngoingSesionInstances()" [disabled]="submitting()">List Ongoing</button>
                <button type="button" class="ui-button-warning mx-1" (click)="listTodaysPendingSesionInstances()" [disabled]="submitting()">List Pending</button>
                <button type="button" class="ui-button-primary mx-1" (click)="listTodaysAllSesionInstances()" [disabled]="submitting()">List All</button>
                <button type="button" (click)="logout()" [disabled]="submitting()">logout</button>
                <!-- TODO(ui_text): command_text_not_extracted -->
              </div>
            </nav>
          </div>
          <div class=" m-2">
            <div class="shadow-lg">
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="sessionInstanceFilter" type="text" formControlName="sessionInstanceFilter" (keyup)="ajax_sessionInstanceFilter_keyup()" class="w-100" placeholder="Search" />
            </div>
          </div>
          <!-- TODO(ui_text): panel_group_attribute:id -->
      <!-- TODO(widget): ui:repeat bound to bookingController.sessionInstancesFiltered not emitted: endpoint_not_available -->
        </div>
        <!-- TODO(ui_text): html_element_not_carried:script -->
      }
    </form>
  `,
})
export class ChannelQueueComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    sessionInstanceFilter: [''],
  });


  protected bookingController: { fromDate: string | null; sessionInstanceFilter: string | null } = { fromDate: null, sessionInstanceFilter: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly dialogHost: DialogHost,
    private readonly bookingControllerApi: BookingControllerApi,
    private readonly sessionControllerApi: SessionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-queue-xhtml');
    this.bookingControllerApi.getFromDate().subscribe({
      next: (value) => { this.bookingController.fromDate = value; /* TODO(read): scalar_control_not_proven: bookingController.fromDate */ },
      error: (error: unknown) => { console.error('bookingController.fromDate', error); },
    });
    this.bookingControllerApi.getSessionInstanceFilter().subscribe({
      next: (value) => { this.bookingController.sessionInstanceFilter = value; if (value != null) { this.form.patchValue({ sessionInstanceFilter: value }); } },
      error: (error: unknown) => { console.error('bookingController.sessionInstanceFilter', error); },
    });
  }

  protected listSessionInstancesByDate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: bookingController.listSessionInstancesByDate
    // business logic not yet extracted for listSessionInstancesByDate — see eir::uir's module docs
    console.warn("listSessionInstancesByDate: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected listTodaysCompletedSesionInstances(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: bookingController.listTodaysCompletedSesionInstances
    // business logic not yet extracted for listTodaysCompletedSesionInstances — see eir::uir's module docs
    console.warn("listTodaysCompletedSesionInstances: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected listTodaysOngoingSesionInstances(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: bookingController.listTodaysOngoingSesionInstances
    // business logic not yet extracted for listTodaysOngoingSesionInstances — see eir::uir's module docs
    console.warn("listTodaysOngoingSesionInstances: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected listTodaysPendingSesionInstances(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: bookingController.listTodaysPendingSesionInstances
    // business logic not yet extracted for listTodaysPendingSesionInstances — see eir::uir's module docs
    console.warn("listTodaysPendingSesionInstances: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected listTodaysAllSesionInstances(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: bookingController.listTodaysAllSesionInstances
    // business logic not yet extracted for listTodaysAllSesionInstances — see eir::uir's module docs
    console.warn("listTodaysAllSesionInstances: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected logout(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.sessionControllerApi.logout().subscribe({
      next: (answer) => {
        this.facesMessages.show(answer.messages ?? []);
        this.dialogHost.run(answer, { onReturn: () => {  }, update: (id) => { this.reloadTarget(id); } });
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('logout', error);
        this.submitting.set(false);
      },
    });
  }

  protected ajax_sessionInstanceFilter_keyup(): void {
    if (this.form.controls['sessionInstanceFilter'].invalid) {
      this.form.controls['sessionInstanceFilter'].markAsTouched();
      return;
    }
    const body: string = this.form.getRawValue().sessionInstanceFilter;
    this.bookingControllerApi.filterSessionInstances(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_tblSi();
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('filterSessionInstances', error);
      },
    });
  }

  private reload_tblSi(): void {
  }

  /** The ids a server answer asks to re-render; an id this screen does not hold is ignored. */
  private reloadTarget(id: string): void {
    switch (id.split(':').pop()) {
      case 'tblSi':
        this.reload_tblSi();
        break;
      default:
        break;
    }
  }
}
