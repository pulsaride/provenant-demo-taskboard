import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';

@Component({
  selector: 'app-bht-issue-request-print-config-button',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="saveBhtIssueRequestReceiptConfig()">
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <dialog id="dlg_bhtIssueRequestPrintConfigDialog">
        <header>BHT Issue Request - Print Format Settings</header>
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <div class="mb-3">
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="bhtIssueRequestReceiptA4" type="checkbox" formControlName="bhtIssueRequestReceiptA4" />
          <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
          <label class="ms-2">A4 Paper</label>
        </div>
        <div class="mb-3">
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="bhtIssueRequestReceiptFiveFive" type="checkbox" formControlName="bhtIssueRequestReceiptFiveFive" />
          <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
          <label class="ms-2">5 x 5 Paper</label>
        </div>
        <div class="mb-3">
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="bhtIssueRequestReceiptPos" type="checkbox" formControlName="bhtIssueRequestReceiptPos" />
          <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
          <label class="ms-2">POS Paper</label>
        </div>
        <div class="ui-messages ui-widget" aria-live="polite">
          @for (message of facesMessages.list(); track $index) {
            <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
              <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-messages-' + message.severity.toLowerCase() + '-detail'">{{ message.detail }}</span>}</li></ul>
            </div>
          }
        </div>
        <div class="d-flex gap-2">
          <button type="submit" class="ui-button-success" [disabled]="submitting()">Apply &amp; Close</button>
          <!-- TODO(ui_text): command_text_not_carried -->
        </div>
        <button type="button" (click)="hide_bhtIssueRequestPrintConfigDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;bhtIssueRequestPrintConfigDialog&#39;).show();) bound to offset:516: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=open listener=#&#123;pharmacyConfigController.loadCurrentConfig&#125; update=bhtIssueRequestPrintConfigPanel) bound to offset:1720: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;bhtIssueRequestPrintConfigDialog&#39;).hide(); return false;) bound to offset:3422: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;bhtIssueRequestPrintConfigDialog&#39;).hide(); return false;) bound to offset:3422: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class BhtIssueRequestPrintConfigButtonComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    bhtIssueRequestReceiptA4: [false],
    bhtIssueRequestReceiptFiveFive: [false],
    bhtIssueRequestReceiptPos: [false],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
  ) {}

  protected saveBhtIssueRequestReceiptConfig(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: pharmacyConfigController.saveBhtIssueRequestReceiptConfig
    // business logic not yet extracted for saveBhtIssueRequestReceiptConfig — see eir::uir's module docs
    console.warn("saveBhtIssueRequestReceiptConfig: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_bhtIssueRequestPrintConfigDialog(): void {
    (document.getElementById('dlg_bhtIssueRequestPrintConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_bhtIssueRequestPrintConfigDialog(): void {
    (document.getElementById('dlg_bhtIssueRequestPrintConfigDialog') as HTMLDialogElement | null)?.close();
  }
}
