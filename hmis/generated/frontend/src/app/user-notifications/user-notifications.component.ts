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
import { UserNotificationControllerApi } from '../api/user-notification-controller.api';
import { UserNotificationControllerCurrentView } from '../api/models';

@Component({
  selector: 'app-user-notifications',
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <dialog id="dlg_dlgRemove">
        <header>Remove Notification</header>
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="retireComments" formControlName="retireComments" class="w-100" placeholder="Comment (optional)"></textarea>
        <div class="d-flex align-items-center justify-content-end m-2">
      <!-- TODO(widget): call bound to userNotificationController.removeUserNotification not emitted: endpoint_not_available -->
        </div>
        <button type="button" (click)="hide_dlgRemove()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <dialog id="dlg_confirmationDialog">
        <header>Confirm Clear</header>
        <p class="my-2">This will remove ALL notifications currently listed below. To clear only some, filter the list first. Continue?</p>
        <div class="d-flex mt-2 justify-content-end">
          <button type="button" (click)="clearNotificationsByCriteria()" [disabled]="submitting()">Yes, Clear Listed</button>
          <!-- TODO(ui_text): command_text_not_carried -->
        </div>
        <button type="button" (click)="hide_confirmationDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:minHeight -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <label for="todayNotification" class="mx-1">Today Only</label>
      <input id="todayNotification" type="checkbox" formControlName="todayNotification" />
      <label for="seenFilter" class="mx-1">Seen</label>
      <select id="seenFilter" formControlName="seenFilter">
        <option value="ALL">All</option>
        <option value="UNSEEN">Unseen</option>
        <option value="SEEN">Seen</option>
      </select>
      <label for="completionFilter" class="mx-1">Status</label>
      <select id="completionFilter" formControlName="completionFilter">
        <option value="ALL">All</option>
        <option value="PENDING">Pending</option>
        <option value="COMPLETED">Completed</option>
      </select>
      <label for="canceldRequests" class="mx-1">Cancelled Bills Only</label>
      <input id="canceldRequests" type="checkbox" formControlName="canceldRequests" />
      <label for="showCleared" class="mx-1">Show Cleared</label>
      <input id="showCleared" type="checkbox" formControlName="showCleared" />
      <button type="button" (click)="filterNotificationsByCriteria()" [disabled]="submitting()">Filter</button>
      <!-- TODO(widget): p:dataTable bound to userNotificationController.items not emitted: endpoint_not_available -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;confirmationDialog&#39;).hide();) bound to offset:3810: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=m-2 ui-button-success event=action process=btnFilter criteria update=reNot) bound to userNotificationController.filterNotificationsByCriteria: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=m-2 ui-button-danger event=action onclick=PF(&#39;confirmationDialog&#39;).show();) bound to offset:6881: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-danger mx-2 event=action oncomplete=PF(&#39;dlgRemove&#39;).show(); process=&#64;this) bound to offset:17850: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-success mx-2 event=action process=&#64;this update=&#64;form) bound to userNotificationController.restoreUserNotification: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class UserNotificationsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    retireComments: [''],
    todayNotification: [false],
    seenFilter: [''],
    completionFilter: [''],
    canceldRequests: [false],
    showCleared: [false],
  });


  protected userNotificationController: { current: UserNotificationControllerCurrentView | null; todayNotification: boolean | null; seenFilter: string | null; completionFilter: string | null; canceldRequests: boolean | null; showCleared: boolean | null } = { current: null, todayNotification: null, seenFilter: null, completionFilter: null, canceldRequests: null, showCleared: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly userNotificationControllerApi: UserNotificationControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToCurrentNotificationRequest(path): argument binding unproven, no call emitted (source: src/main/webapp/Notification/user_notifications.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-notification-user-notifications-xhtml');
    this.userNotificationControllerApi.getCurrent().subscribe({
      next: (value) => { this.userNotificationController.current = value;  },
      error: (error: unknown) => { console.error('userNotificationController.current', error); },
    });
    this.userNotificationControllerApi.getTodayNotification().subscribe({
      next: (value) => { this.userNotificationController.todayNotification = value; /* TODO(read): scalar_control_not_proven: userNotificationController.todayNotification */ },
      error: (error: unknown) => { console.error('userNotificationController.todayNotification', error); },
    });
    this.userNotificationControllerApi.getSeenFilter().subscribe({
      next: (value) => { this.userNotificationController.seenFilter = value; if (value != null) { this.form.patchValue({ seenFilter: value }); } },
      error: (error: unknown) => { console.error('userNotificationController.seenFilter', error); },
    });
    this.userNotificationControllerApi.getCompletionFilter().subscribe({
      next: (value) => { this.userNotificationController.completionFilter = value; if (value != null) { this.form.patchValue({ completionFilter: value }); } },
      error: (error: unknown) => { console.error('userNotificationController.completionFilter', error); },
    });
    this.userNotificationControllerApi.getCanceldRequests().subscribe({
      next: (value) => { this.userNotificationController.canceldRequests = value; /* TODO(read): scalar_control_not_proven: userNotificationController.canceldRequests */ },
      error: (error: unknown) => { console.error('userNotificationController.canceldRequests', error); },
    });
    this.userNotificationControllerApi.getShowCleared().subscribe({
      next: (value) => { this.userNotificationController.showCleared = value; /* TODO(read): scalar_control_not_proven: userNotificationController.showCleared */ },
      error: (error: unknown) => { console.error('userNotificationController.showCleared', error); },
    });
  }

  protected clearNotificationsByCriteria(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: userNotificationController.clearNotificationsByCriteria
    // business logic not yet extracted for clearNotificationsByCriteria — see eir::uir's module docs
    console.warn("clearNotificationsByCriteria: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected filterNotificationsByCriteria(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: userNotificationController.filterNotificationsByCriteria
    // business logic not yet extracted for filterNotificationsByCriteria — see eir::uir's module docs
    console.warn("filterNotificationsByCriteria: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_dlgRemove(): void {
    (document.getElementById('dlg_dlgRemove') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlgRemove(): void {
    (document.getElementById('dlg_dlgRemove') as HTMLDialogElement | null)?.close();
  }

  protected show_confirmationDialog(): void {
    (document.getElementById('dlg_confirmationDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_confirmationDialog(): void {
    (document.getElementById('dlg_confirmationDialog') as HTMLDialogElement | null)?.close();
  }
}
