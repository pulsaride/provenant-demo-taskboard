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
import { DialogHost } from '../ui/dialog-host';
import { AiChatControllerApi } from '../api/ai-chat-controller.api';
import { AiChatControllerAllConversationsView, AiChatControllerMyConversationsView } from '../api/models';

@Component({
  selector: 'app-ai-chat',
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
      <button type="button" (click)="startNewConversation()" [disabled]="submitting()">startNewConversation</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      @for (conv of aiChatController.myConversations; track $index) {
        <!-- TODO(ui_text): static_attribute_not_carried:class -->
        <span class="pi pi-comment aic-conv-icon"></span>
        <!-- TODO(ui_text): static_attribute_not_carried:title -->
        <span>{{ conv.title }}</span>
      <!-- TODO(widget): p:command bound to selectConversation not emitted: row_command_not_carried:row_argument -->
      }
      @for (conv of aiChatController.allConversations; track $index) {
        <span>{{ conv.webUser?.name }}</span>
        <span>{{ conv.title }}</span>
      <!-- TODO(widget): p:command bound to selectConversation not emitted: row_command_not_carried:row_argument -->
      }
      <!-- TODO(widget): ui:repeat bound to aiChatController.currentMessages not emitted: endpoint_not_available -->
      <span>{{ displayValues.pendingAttachmentName }}</span>
      <button type="button" (click)="clearAttachment()" [disabled]="submitting()">clearAttachment</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="userInput" formControlName="userInput" placeholder="Message AI Assistant…" rows="1"></textarea>
      <!-- TODO(widget-attributes): attributes bound to userInput not reproduced: autoResize -->
      <!-- TODO(widget): p:fileUpload bound to pendingAttachmentFile not emitted: widget_not_proven -->
      <button type="button" (click)="sendMessage()" [disabled]="submitting()">sendMessage</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <dialog id="dlg_renameDialog">
        <header>Rename Conversation</header>
        <table class="ui-panelgrid" style="width:100%">
          <tbody>
            <tr>
              <td class="ui-panelgrid-cell"></td>
            </tr>
            <tr>
              <td class="ui-panelgrid-cell">
                <label for="editingTitle">Conversation Title</label>
                <input id="editingTitle" type="text" formControlName="editingTitle" />
                <!-- TODO(widget-attributes): attributes bound to editingTitle not reproduced: validation_message:requiredMessage -->
              </td>
            </tr>
            <tr>
              <td class="ui-panelgrid-cell">
                <div style="display:flex; gap:0.4rem; justify-content:flex-end; margin-top:0.5rem;">
                  <!-- TODO(ui_text): command_attribute_not_carried:oncomplete -->
                  <button type="button" class="ui-button-success" (click)="saveConversationTitle()" [disabled]="submitting()">Save</button>
                  <!-- TODO(ui_text): command_text_not_carried -->
                </div>
              </td>
            </tr>
          </tbody>
        </table>
        <button type="button" (click)="hide_renameDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=:messagesPanel :headerPanel :sidebarList :growl) bound to aiChatController.startNewConversation: ajax_update_target_unresolved::growl -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=:messagesPanel :headerPanel :inputForm :growl) bound to aiChatController.selectConversation: ajax_update_target_unresolved::growl -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=:messagesPanel :headerPanel :inputForm :growl) bound to aiChatController.selectConversation: ajax_update_target_unresolved::growl -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;renameDialog&#39;).show()) bound to offset:29057: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=:inputForm :growl) bound to aiChatController.clearAttachment: ajax_update_target_unresolved::growl -->
      <!-- TODO(p:commandButton event=action oncomplete=if(!args.validationFailed) PF(&#39;renameDialog&#39;).hide() process=renameForm update=:headerPanel :sidebarList renameForm :growl) bound to aiChatController.saveConversationTitle: ajax_process_target_unresolved:renameForm -->
      <!-- TODO(p:commandButton event=action oncomplete=if(!args.validationFailed) PF(&#39;renameDialog&#39;).hide() process=renameForm update=:headerPanel :sidebarList renameForm :growl) bound to aiChatController.saveConversationTitle: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;renameDialog&#39;).hide()) bound to offset:42186: ajax_owner_not_emitted -->
    </form>
  `,
})
export class AiChatComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { pendingAttachmentName: string } = { pendingAttachmentName: '' };
  protected readonly form = this.fb.nonNullable.group({
    userInput: [''],
    editingTitle: ['', [Validators.required]],
  });


  protected aiChatController: { pendingAttachmentName: string | null; userInput: string | null; editingTitle: string | null; myConversations: AiChatControllerMyConversationsView[]; allConversations: AiChatControllerAllConversationsView[] } = { pendingAttachmentName: null, userInput: null, editingTitle: null, myConversations: [], allConversations: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly dialogHost: DialogHost,
    private readonly aiChatControllerApi: AiChatControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-ai-chat-xhtml');
    this.aiChatControllerApi.getPendingAttachmentName().subscribe({
      next: (value) => { this.aiChatController.pendingAttachmentName = value;  },
      error: (error: unknown) => { console.error('aiChatController.pendingAttachmentName', error); },
    });
    this.aiChatControllerApi.getUserInput().subscribe({
      next: (value) => { this.aiChatController.userInput = value; if (value != null) { this.form.patchValue({ userInput: value }); } },
      error: (error: unknown) => { console.error('aiChatController.userInput', error); },
    });
    this.aiChatControllerApi.getEditingTitle().subscribe({
      next: (value) => { this.aiChatController.editingTitle = value; if (value != null) { this.form.patchValue({ editingTitle: value }); } },
      error: (error: unknown) => { console.error('aiChatController.editingTitle', error); },
    });
    this.aiChatControllerApi.getMyConversations().subscribe({
      next: (value) => { this.aiChatController.myConversations = value;  },
      error: (error: unknown) => { console.error('aiChatController.myConversations', error); },
    });
    this.aiChatControllerApi.getAllConversations().subscribe({
      next: (value) => { this.aiChatController.allConversations = value;  },
      error: (error: unknown) => { console.error('aiChatController.allConversations', error); },
    });
  }

  protected startNewConversation(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.aiChatControllerApi.startNewConversation().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('startNewConversation', error);
        this.submitting.set(false);
      },
    });
  }

  protected clearAttachment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body: string = this.form.getRawValue().userInput;
    this.aiChatControllerApi.clearAttachment(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('clearAttachment', error);
        this.submitting.set(false);
      },
    });
  }

  protected sendMessage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body: string = this.form.getRawValue().userInput;
    this.aiChatControllerApi.sendMessage(body).subscribe({
      next: (answer) => {
        this.dialogHost.run(answer, { onReturn: () => {  }, update: (id) => { this.reloadTarget(id); } });
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('sendMessage', error);
        this.submitting.set(false);
      },
    });
  }

  protected saveConversationTitle(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_target_unresolved:renameForm: aiChatController.saveConversationTitle
    // business logic not yet extracted for saveConversationTitle — see eir::uir's module docs
    console.warn("saveConversationTitle: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  /** The ids a server answer asks to re-render; an id this screen does not hold is ignored. */
  private reloadTarget(id: string): void {
    switch (id.split(':').pop()) {
      default:
        break;
    }
  }

  protected show_renameDialog(): void {
    (document.getElementById('dlg_renameDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_renameDialog(): void {
    (document.getElementById('dlg_renameDialog') as HTMLDialogElement | null)?.close();
  }
}
