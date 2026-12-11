import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { BookingControllerApi } from '../api/booking-controller.api';

@Component({
  selector: 'app-channel-queue-session',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, EzcompLoginComponent, FirstLoginComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): head_not_carried:title -->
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
        <app-ezcomp-login></app-ezcomp-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1524')) {
        <app-my-authenticator></app-my-authenticator>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1518')) {
        <app-select-department></app-select-department>
      }
      @if (gates.gate('g66') && gates.gate('g1515')) {
        <app-first-login></app-first-login>
      }
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <!-- TODO(widget): output bound to bookingController.selectedSessionInstance.staff.person.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to bookingController.selectedSessionInstance.originatingSession.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to bookingController.selectedSessionInstance.roomNo not emitted: endpoint_not_available -->
      <button type="button" class="ui-button-secondary mx-1" (click)="navigateToChannelQueueFromConsultantRoom()" [disabled]="submitting()">Back</button>
      <button type="button" (click)="markAsArrived()" [disabled]="submitting()">Arrived</button>
      <button type="button" class="ui-button-warning mx-1" (click)="reopenSessionInstance()" [disabled]="submitting()">Reopen</button>
      <button type="button" class="ui-button-secondary mx-1" (click)="reloadSessionInstance()" [disabled]="submitting()">Reload</button>
      <dialog id="dlg_ChannelRoomNumberChange">
        <header>Room Number Change</header>
        <!-- TODO(ui_text): layout_attributes_unsupported:class -->
        <label>Current Room Number</label>
        <label>:</label>
        <span>{{ displayValues.roomNo }}</span>
        <label>New Room Number</label>
        <label>:</label>
        <!-- TODO(widget): p:inputNumber bound to roomNo not emitted: widget_not_proven -->
        <button type="button" (click)="saveSelectedSessionInstance()" [disabled]="submitting()">Save</button>
        <button type="button" (click)="hide_ChannelRoomNumberChange()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:minHeight -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <dialog id="dlg_completeSessionWarn">
        <header>Confirmation</header>
        <p>Are you sure you want to complete this channel session?</p>
        <button type="button" (click)="markSessionInstanceAsCompleted()" [disabled]="submitting()">Yes</button>
        <button type="button" (click)="hide_completeSessionWarn()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:minHeight -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <dialog id="dlg_startSessionWarn">
        <header>Confirmation</header>
        <p>Are you sure you want to start this channel session?</p>
        <button type="button" (click)="markSessionInstanceAsStarted()" [disabled]="submitting()">Yes</button>
        <button type="button" (click)="hide_startSessionWarn()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:minHeight -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <dialog id="dlg_refundPatientWarn">
        <header>Confirmation</header>
        <p>Are you sure you want to mark as refund this patient of the channel session?</p>
        <button type="button" (click)="markToRefund()" [disabled]="submitting()">Yes</button>
        <button type="button" (click)="hide_refundPatientWarn()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:minHeight -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <dialog id="dlg_attendPatientWarn">
        <header>Confirmation</header>
        <p>Are you sure you want to attend this patient to the channel session?</p>
        <button type="button" (click)="patientAttend()" [disabled]="submitting()">Yes</button>
        <button type="button" (click)="hide_attendPatientWarn()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:minHeight -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <span>{{ displayValues.bookedPatientCount }}</span>
      <span>{{ displayValues.paidPatientCount }}</span>
      <span>{{ displayValues.completedPatientCount }}</span>
      <span>{{ displayValues.reportPatients }}</span>
      <span>{{ displayValues.cancelPatientCount }}</span>
      <button type="button" class="ui-button-outlined ui-button-help mx-1" (click)="addReportPatient()" [disabled]="submitting()">R+</button>
      <button type="button" (click)="removeReportPatient()" [disabled]="submitting()">R-</button>
      <!-- TODO(widget): ui:repeat bound to bookingController.filteredBillSessions not emitted: endpoint_not_available -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;ChannelRoomNumberChange&#39;).show()) bound to offset:4540: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=mx-2 ui-button-danger event=action onclick=PF(&#39;ChannelRoomNumberChange&#39;).hide();) bound to offset:6994: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=mx-2 ui-button-danger event=action onclick=PF(&#39;completeSessionWarn&#39;).hide();) bound to offset:7889: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=mx-2 ui-button-danger event=action onclick=PF(&#39;startSessionWarn&#39;).hide();) bound to offset:8766: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=mx-2 ui-button-danger event=action onclick=PF(&#39;refundPatientWarn&#39;).hide();) bound to offset:9650: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=mx-2 ui-button-danger event=action onclick=PF(&#39;attendPatientWarn&#39;).hide();) bound to offset:10528: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;startSessionWarn&#39;).show()) bound to offset:15895: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;completeSessionWarn&#39;).show()) bound to offset:16413: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;attendPatientWarn&#39;).show() process=btnCall update=btnCallundo btnActions pnlAct pnlActionButton) bound to offset:23398: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;dlg2&#39;).show();) bound to offset:25663: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;refundPatientWarn&#39;).show() process=btnRefund update=pnlActionButton pnlAct) bound to offset:26677: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=actMark update=:#&#123;p:resolveFirstComponentWithId(&#39;pnlActivities&#39;,view).clientId&#125;) bound to bookingController.markActivity: ajax_process_target_unresolved:actMark -->
      <!-- TODO(p:commandButton event=action process=actUnMark update=:#&#123;p:resolveFirstComponentWithId(&#39;pnlActivities&#39;,view).clientId&#125;) bound to bookingController.unmarkActivity: ajax_process_target_unresolved:actUnMark -->
    </form>
  `,
})
export class ChannelQueueSessionComponent {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { roomNo: number; bookedPatientCount: number; paidPatientCount: number; completedPatientCount: number; reportPatients: number; cancelPatientCount: number } = { roomNo: 0, bookedPatientCount: 0, paidPatientCount: 0, completedPatientCount: 0, reportPatients: 0, cancelPatientCount: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly bookingControllerApi: BookingControllerApi,
  ) {}
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method navigateToListSessionInstanceActivities(path, path): argument binding unproven, no call emitted (source: src/main/webapp/channel/channel_queue_session.xhtml)
  // TODO(nav): outcome "/channel/channel_session_activities?faces-redirect=true" -> /channel-session-activities; action method navigateToListSessionInstanceActivities(path, path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/channel/channel_queue_session.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-queue-session-xhtml');
  }

  protected navigateToChannelQueueFromConsultantRoom(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.bookingControllerApi.navigateToChannelQueueFromConsultantRoom().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/channel-queue');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToChannelQueueFromConsultantRoom', error);
        this.submitting.set(false);
      },
    });
  }

  protected markAsArrived(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.bookingControllerApi.markAsArrived().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('markAsArrived', error);
        this.submitting.set(false);
      },
    });
  }

  protected reopenSessionInstance(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.bookingControllerApi.reopenSessionInstance().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('reopenSessionInstance', error);
        this.submitting.set(false);
      },
    });
  }

  protected reloadSessionInstance(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.bookingControllerApi.reloadSessionInstance().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('reloadSessionInstance', error);
        this.submitting.set(false);
      },
    });
  }

  protected saveSelectedSessionInstance(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.bookingControllerApi.saveSelectedSessionInstance().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('saveSelectedSessionInstance', error);
        this.submitting.set(false);
      },
    });
  }

  protected markSessionInstanceAsCompleted(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.bookingControllerApi.markSessionInstanceAsCompleted().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('markSessionInstanceAsCompleted', error);
        this.submitting.set(false);
      },
    });
  }

  protected markSessionInstanceAsStarted(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.bookingControllerApi.markSessionInstanceAsStarted().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('markSessionInstanceAsStarted', error);
        this.submitting.set(false);
      },
    });
  }

  protected markToRefund(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.bookingControllerApi.markToRefund().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('markToRefund', error);
        this.submitting.set(false);
      },
    });
  }

  protected patientAttend(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.bookingControllerApi.patientAttend().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('patientAttend', error);
        this.submitting.set(false);
      },
    });
  }

  protected addReportPatient(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.bookingControllerApi.addReportPatient().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('addReportPatient', error);
        this.submitting.set(false);
      },
    });
  }

  protected removeReportPatient(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.bookingControllerApi.removeReportPatient().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('removeReportPatient', error);
        this.submitting.set(false);
      },
    });
  }

  protected show_ChannelRoomNumberChange(): void {
    (document.getElementById('dlg_ChannelRoomNumberChange') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_ChannelRoomNumberChange(): void {
    (document.getElementById('dlg_ChannelRoomNumberChange') as HTMLDialogElement | null)?.close();
  }

  protected show_completeSessionWarn(): void {
    (document.getElementById('dlg_completeSessionWarn') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_completeSessionWarn(): void {
    (document.getElementById('dlg_completeSessionWarn') as HTMLDialogElement | null)?.close();
  }

  protected show_startSessionWarn(): void {
    (document.getElementById('dlg_startSessionWarn') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_startSessionWarn(): void {
    (document.getElementById('dlg_startSessionWarn') as HTMLDialogElement | null)?.close();
  }

  protected show_refundPatientWarn(): void {
    (document.getElementById('dlg_refundPatientWarn') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_refundPatientWarn(): void {
    (document.getElementById('dlg_refundPatientWarn') as HTMLDialogElement | null)?.close();
  }

  protected show_attendPatientWarn(): void {
    (document.getElementById('dlg_attendPatientWarn') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_attendPatientWarn(): void {
    (document.getElementById('dlg_attendPatientWarn') as HTMLDialogElement | null)?.close();
  }
}
