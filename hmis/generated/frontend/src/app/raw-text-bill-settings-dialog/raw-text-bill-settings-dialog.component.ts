import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { OpdRawTextBillControllerApi } from '../api/opd-raw-text-bill-controller.api';

@Component({
  selector: 'app-raw-text-bill-settings-dialog',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="saveSettings()">
      <dialog id="dlg_opdRawTextSettingsDialog">
        <header>Raw Text Print Settings (Dot-Matrix)</header>
        <div class="ui-messages ui-widget" aria-live="polite" id="opdRawTextSettingsMsg">
          @for (message of facesMessages.list(); track $index) {
            <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
              <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span></li></ul>
            </div>
          }
        </div>
        <div class="card">
          <div class="card-header"><i class="fas fa-ruler-horizontal me-2"></i> Page Layout </div>
          <div class="card-body">
            <table style="width: 100%;" cellpadding="4">
              <tbody>
                <tr>
                  <td><!-- TODO(ui_text): label_for_not_carried:label_target_not_a_field --><label>Top margin (lines)</label></td>
                  <td>
                    <!-- TODO(widget): p:inputNumber bound to topMarginLines not emitted: widget_not_proven -->
                  </td>
                </tr>
                <tr>
                  <td><!-- TODO(ui_text): label_for_not_carried:label_target_not_a_field --><label>Left margin (columns)</label></td>
                  <td>
                    <!-- TODO(widget): p:inputNumber bound to leftMarginColumns not emitted: widget_not_proven -->
                  </td>
                </tr>
                <tr>
                  <td><!-- TODO(ui_text): label_for_not_carried:label_target_not_a_field --><label>Right border (last printed column)</label></td>
                  <td>
                    <!-- TODO(widget): p:inputNumber bound to rightBorderColumn not emitted: widget_not_proven -->
                  </td>
                </tr>
                <tr>
                  <td></td>
                  <td>
                    <label for="charactersPerInch">Characters per inch</label>
                    <select id="charactersPerInch" formControlName="charactersPerInch">
                      <!-- TODO(options): not emitted: item_attributes_unsupported -->
                      <!-- TODO(options): not emitted: item_attributes_unsupported -->
                      <!-- TODO(options): not emitted: item_attributes_unsupported -->
                    </select>
                  </td>
                </tr>
                <tr>
                  <td><!-- TODO(ui_text): label_for_not_carried:label_target_not_a_field --><label>Form length (lines, 0 = printer setting)</label></td>
                  <td>
                    <!-- TODO(widget): p:inputNumber bound to formLengthLines not emitted: widget_not_proven -->
                  </td>
                </tr>
                <tr>
                  <td></td>
                  <td>
                    <label for="emitEscP">Send ESC/P printer codes</label>
                    <input id="emitEscP" type="checkbox" formControlName="emitEscP" />
                  </td>
                </tr>
              </tbody>
            </table>
            <div class="text-muted mt-2" style="font-size: 0.85em;"> Every value on the bill ends exactly at the right border column. If the right-most digits are lost off the edge of the paper, reduce the right border. </div>
          </div>
        </div>
        <div class="d-flex gap-2 mt-3">
          <button type="submit" [disabled]="submitting()">Save</button>
          <!-- TODO(ui_text): command_text_not_carried -->
        </div>
        <button type="button" (click)="hide_opdRawTextSettingsDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;opdRawTextSettingsDialog&#39;).hide(); return false;) bound to offset:3872: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;opdRawTextSettingsDialog&#39;).hide(); return false;) bound to offset:3872: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class RawTextBillSettingsDialogComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    charactersPerInch: [0],
    emitEscP: [false],
  });


  protected opdRawTextBillController: { topMarginLines: number | null; leftMarginColumns: number | null; rightBorderColumn: number | null; formLengthLines: number | null } = { topMarginLines: null, leftMarginColumns: null, rightBorderColumn: null, formLengthLines: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly opdRawTextBillControllerApi: OpdRawTextBillControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.opdRawTextBillControllerApi.getTopMarginLines().subscribe({
      next: (value) => { this.opdRawTextBillController.topMarginLines = value;  },
      error: (error: unknown) => { console.error('opdRawTextBillController.topMarginLines', error); },
    });
    this.opdRawTextBillControllerApi.getLeftMarginColumns().subscribe({
      next: (value) => { this.opdRawTextBillController.leftMarginColumns = value;  },
      error: (error: unknown) => { console.error('opdRawTextBillController.leftMarginColumns', error); },
    });
    this.opdRawTextBillControllerApi.getRightBorderColumn().subscribe({
      next: (value) => { this.opdRawTextBillController.rightBorderColumn = value;  },
      error: (error: unknown) => { console.error('opdRawTextBillController.rightBorderColumn', error); },
    });
    this.opdRawTextBillControllerApi.getFormLengthLines().subscribe({
      next: (value) => { this.opdRawTextBillController.formLengthLines = value;  },
      error: (error: unknown) => { console.error('opdRawTextBillController.formLengthLines', error); },
    });
  }

  protected saveSettings(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: opdRawTextBillController.saveSettings
    // business logic not yet extracted for saveSettings — see eir::uir's module docs
    console.warn("saveSettings: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_opdRawTextSettingsDialog(): void {
    (document.getElementById('dlg_opdRawTextSettingsDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_opdRawTextSettingsDialog(): void {
    (document.getElementById('dlg_opdRawTextSettingsDialog') as HTMLDialogElement | null)?.close();
  }
}
