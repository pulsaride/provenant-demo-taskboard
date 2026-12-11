import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { ChannelScheduleControllerApi } from '../api/channel-schedule-controller.api';

@Component({
  selector: 'app-all-doctor-channel',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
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
      <div class="ui-growl ui-widget" id="msg">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
            </div>
          </div>
        }
      </div>
      <!-- TODO(widget): p:selectCheckboxMenu bound to selectedItems not emitted: widget_not_proven -->
      <!-- TODO(widget): p:calendar bound to sessionStartingDate not emitted: widget_type_unproven (inputStyleClass, placeholder) -->
      <!-- TODO(widget): call bound to channelScheduleController.channelSheduleForAllDoctor not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:schedule bound to eventModel not emitted: widget_not_proven -->
      <dialog id="dlg_eventDialog">
        <header>Session Details</header>
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <span>{{ displayValues.name }}</span>
        <span>{{ displayValues.sessionDate }}</span>
        <span>{{ displayValues.startingTime }}</span>
        <span>{{ displayValues.endingTime }}</span>
        <span>{{ displayValues.name }}</span>
        <span>{{ displayValues.nameWithTitle }}</span>
        <span>{{ displayValues.maxNo }}</span>
        <div class="d-flex justify-content-end mt-3 gap-2"><!-- TODO(ui_text): command_text_not_carried --></div>
        <button type="button" (click)="hide_eventDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:hideEffect -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:position -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:showEffect -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(p:ajax event=eventSelect listener=#&#123;channelScheduleController.onEventSelect&#125; oncomplete=PF(&#39;eventDialog&#39;).show(); update=eventDetails) bound to channelScheduleController.eventModel: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;eventDialog&#39;).hide();) bound to offset:7090: ajax_owner_not_emitted -->
    </form>
  `,
})
export class AllDoctorChannelComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; sessionDate: string; startingTime: string; endingTime: string; nameWithTitle: string; maxNo: number } = { name: '', sessionDate: '', startingTime: '', endingTime: '', nameWithTitle: '', maxNo: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected channelScheduleController: { sessionStartingDate: string | null } = { sessionStartingDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly channelScheduleControllerApi: ChannelScheduleControllerApi,
  ) {}
  // TODO(nav): outcome "/channel/all_doctor_channel?faces-redirect=true" -> /all-doctor-channel; action method channelSheduleForAllDoctor(literal): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/channel/all_doctor_channel.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.channelScheduleControllerApi.getSessionStartingDate().subscribe({
      next: (value) => { this.channelScheduleController.sessionStartingDate = value; /* TODO(read): scalar_control_not_proven: channelScheduleController.sessionStartingDate */ },
      error: (error: unknown) => { console.error('channelScheduleController.sessionStartingDate', error); },
    });
  }

  protected show_eventDialog(): void {
    (document.getElementById('dlg_eventDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_eventDialog(): void {
    (document.getElementById('dlg_eventDialog') as HTMLDialogElement | null)?.close();
  }
}
