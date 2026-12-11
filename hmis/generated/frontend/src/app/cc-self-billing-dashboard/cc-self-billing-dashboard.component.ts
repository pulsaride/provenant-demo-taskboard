import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ConversationContext } from '../api/conversation';
import { DialogHost } from '../ui/dialog-host';
import { CollectingCentreBillControllerApi } from '../api/collecting-centre-bill-controller.api';
import { CollectingCentreSelfCommonControllerApi } from '../api/collecting-centre-self-common-controller.api';
import { CollectingCentreSelfReportControllerApi } from '../api/collecting-centre-self-report-controller.api';
import { CollectingCentreSelfSearchControllerApi } from '../api/collecting-centre-self-search-controller.api';
import { SessionControllerApi } from '../api/session-controller.api';
import { UserNotificationControllerApi } from '../api/user-notification-controller.api';
import { CollectingCentreSelfCommonControllerViewingNotificationView } from '../api/models';

@Component({
  selector: 'app-cc-self-billing-dashboard',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to sessionController.loggedUser.webUserPerson.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to sessionController.loggedUser.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to sessionController.loggedUser.webUserPerson.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to sessionController.loggedUser.name not emitted: endpoint_not_available -->
      <button type="button" (click)="navigateToCollectingCentreSelfChangePassword()" [disabled]="submitting()">navigateToCollectingCentreSelfChangePassword</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="navigateToCollectingCentreSelfAuthenticator()" [disabled]="submitting()">navigateToCollectingCentreSelfAuthenticator</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="navigateToCollectingCentreSelfAbout()" [disabled]="submitting()">navigateToCollectingCentreSelfAbout</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(widget): p:badge bound to unseenCount not emitted: widget_not_proven -->
      <button type="button" (click)="resetFilters()" [disabled]="submitting()">resetFilters</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="filterNotificationsByCriteria()" [disabled]="submitting()">filterNotificationsByCriteria</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="resetFilters()" [disabled]="submitting()">resetFilters</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="filterNotificationsByCriteria()" [disabled]="submitting()">filterNotificationsByCriteria</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="logout()" [disabled]="submitting()">logout</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="navigateToCollectingCentreSelfBilling()" [disabled]="submitting()">navigateToCollectingCentreSelfBilling</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="navigateToSearchBills()" [disabled]="submitting()">navigateToSearchBills</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="navigateToReports()" [disabled]="submitting()">navigateToReports</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="navigateToCollectingCentreSelfStatement()" [disabled]="submitting()">navigateToCollectingCentreSelfStatement</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="navigateToCollectingCentreSelfSampleManagement()" [disabled]="submitting()">navigateToCollectingCentreSelfSampleManagement</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(widget): output bound to sessionController.loggedUser.webUserPerson.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to sessionController.loggedUser.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available -->
      <dialog id="dlg_dlgCcNotifications">
      <!-- TODO(widget): p:dataTable bound to userNotificationController.items not emitted: endpoint_not_available -->
        <button type="button" (click)="hide_dlgCcNotifications()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:fitViewport -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:responsive -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:style -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:styleClass -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <dialog id="dlg_dlgCcNotificationView">
        <span>{{ collectingCentreSelfCommonController.viewingNotification?.notification?.message }}</span>
        <span>{{ collectingCentreSelfCommonController.viewingNotification?.notification?.createdAt }}</span>
      <!-- TODO(widget): call bound to collectingCentreSelfCommonController.removeSelfNotification not emitted: endpoint_not_available -->
        <button type="button" (click)="hide_dlgCcNotificationView()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:fitViewport -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:responsive -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:style -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:styleClass -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;dlgCcNotifications&#39;).show(); process=&#64;this update=ccNotificationList) bound to userNotificationController.filterNotificationsByCriteria: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;dlgCcNotifications&#39;).show(); process=&#64;this update=ccNotificationList) bound to userNotificationController.filterNotificationsByCriteria: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;dlgCcNotificationView&#39;).show(); process=&#64;this update=:#&#123;cc.clientId&#125;:ccNotificationList :#&#123;cc.clientId&#125;:ccHeroActions :#&#123;cc.clientId&#125;:ccNotificationView) bound to collectingCentreSelfCommonController.viewSelfNotification: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=:#&#123;cc.clientId&#125;:ccNotificationList :#&#123;cc.clientId&#125;:ccHeroActions) bound to collectingCentreSelfCommonController.removeSelfNotification: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;dlgCcNotificationView&#39;).hide(); process=&#64;this update=:#&#123;cc.clientId&#125;:ccNotificationList :#&#123;cc.clientId&#125;:ccHeroActions :#&#123;cc.clientId&#125;:ccNotificationView) bound to collectingCentreSelfCommonController.removeSelfNotification: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;dlgCcNotificationView&#39;).hide();) bound to offset:31278: ajax_owner_not_emitted -->
    </form>
  `,
})
export class CcSelfBillingDashboardComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected collectingCentreSelfCommonController: { viewingNotification: CollectingCentreSelfCommonControllerViewingNotificationView | null } = { viewingNotification: null };

  protected userNotificationController: { unseenCount: number | null } = { unseenCount: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly conversation: ConversationContext,
    private readonly dialogHost: DialogHost,
    private readonly collectingCentreBillControllerApi: CollectingCentreBillControllerApi,
    private readonly collectingCentreSelfCommonControllerApi: CollectingCentreSelfCommonControllerApi,
    private readonly collectingCentreSelfReportControllerApi: CollectingCentreSelfReportControllerApi,
    private readonly collectingCentreSelfSearchControllerApi: CollectingCentreSelfSearchControllerApi,
    private readonly sessionControllerApi: SessionControllerApi,
    private readonly userNotificationControllerApi: UserNotificationControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.userNotificationControllerApi.getUnseenCount().subscribe({
      next: (value) => { this.userNotificationController.unseenCount = value;  },
      error: (error: unknown) => { console.error('userNotificationController.unseenCount', error); },
    });
    this.collectingCentreSelfCommonControllerApi.getViewingNotification().subscribe({
      next: (value) => { this.collectingCentreSelfCommonController.viewingNotification = value;  },
      error: (error: unknown) => { console.error('collectingCentreSelfCommonController.viewingNotification', error); },
    });
  }

  protected navigateToCollectingCentreSelfChangePassword(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.collectingCentreSelfCommonControllerApi.navigateToCollectingCentreSelfChangePassword().subscribe({
      next: () => {
        void this.router.navigateByUrl('/cc-self-change-password');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCollectingCentreSelfChangePassword', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCollectingCentreSelfAuthenticator(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.collectingCentreSelfCommonControllerApi.navigateToCollectingCentreSelfAuthenticator().subscribe({
      next: () => {
        void this.router.navigateByUrl('/cc-self-authenticator');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCollectingCentreSelfAuthenticator', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCollectingCentreSelfAbout(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.collectingCentreSelfCommonControllerApi.navigateToCollectingCentreSelfAbout().subscribe({
      next: () => {
        void this.router.navigateByUrl('/cc-self-about');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCollectingCentreSelfAbout', error);
        this.submitting.set(false);
      },
    });
  }

  protected resetFilters(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.userNotificationControllerApi.resetFilters().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('resetFilters', error);
        this.submitting.set(false);
      },
    });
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

  protected logout(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.sessionControllerApi.logout().subscribe({
      next: (answer) => {
        this.dialogHost.run(answer, { onReturn: () => {  }, update: (id) => { this.reloadTarget(id); } });
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('logout', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCollectingCentreSelfBilling(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/resources/ezcomp/cc_self_billing_dashboard.xhtml)
    this.collectingCentreBillControllerApi.navigateToCollectingCentreSelfBilling().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCollectingCentreSelfBilling', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSearchBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/resources/ezcomp/cc_self_billing_dashboard.xhtml)
    this.collectingCentreSelfSearchControllerApi.navigateToSearchBills().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSearchBills', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReports(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/resources/ezcomp/cc_self_billing_dashboard.xhtml)
    this.collectingCentreSelfReportControllerApi.navigateToReports().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToReports', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCollectingCentreSelfStatement(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/resources/ezcomp/cc_self_billing_dashboard.xhtml)
    this.collectingCentreSelfCommonControllerApi.navigateToCollectingCentreSelfStatement().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCollectingCentreSelfStatement', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCollectingCentreSelfSampleManagement(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/resources/ezcomp/cc_self_billing_dashboard.xhtml)
    this.collectingCentreSelfCommonControllerApi.navigateToCollectingCentreSelfSampleManagement().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCollectingCentreSelfSampleManagement', error);
        this.submitting.set(false);
      },
    });
  }

  private reload_ccHeroActions(): void {
    this.userNotificationControllerApi.getUnseenCount().subscribe({
      next: (value) => { this.userNotificationController.unseenCount = value;  },
      error: (error: unknown) => { console.error('userNotificationController.unseenCount', error); },
    });
  }

  private reload_ccNotificationList(): void {
  }

  private reload_ccNotificationView(): void {
    this.collectingCentreSelfCommonControllerApi.getViewingNotification().subscribe({
      next: (value) => { this.collectingCentreSelfCommonController.viewingNotification = value;  },
      error: (error: unknown) => { console.error('collectingCentreSelfCommonController.viewingNotification', error); },
    });
  }

  /** The ids a server answer asks to re-render; an id this screen does not hold is ignored. */
  private reloadTarget(id: string): void {
    switch (id.split(':').pop()) {
      case 'ccHeroActions':
        this.reload_ccHeroActions();
        break;
      case 'ccNotificationList':
        this.reload_ccNotificationList();
        break;
      case 'ccNotificationView':
        this.reload_ccNotificationView();
        break;
      default:
        break;
    }
  }

  protected show_dlgCcNotifications(): void {
    (document.getElementById('dlg_dlgCcNotifications') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlgCcNotifications(): void {
    (document.getElementById('dlg_dlgCcNotifications') as HTMLDialogElement | null)?.close();
  }

  protected show_dlgCcNotificationView(): void {
    (document.getElementById('dlg_dlgCcNotificationView') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlgCcNotificationView(): void {
    (document.getElementById('dlg_dlgCcNotificationView') as HTMLDialogElement | null)?.close();
  }
}
