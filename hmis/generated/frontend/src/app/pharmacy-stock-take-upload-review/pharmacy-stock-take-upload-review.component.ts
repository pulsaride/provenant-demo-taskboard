import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';

@Component({
  selector: 'app-pharmacy-stock-take-upload-review',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" (ngSubmit)="confirmUploadAndApprove()" data-legacy-body>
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520') && gates.gate('g1531')) {
        <div class="container-fluid">
          <div class="card">
            <div class="card-header"> Review Uploaded Stock Count </div>
            <div class="card-body">
              <div class="row mb-4">
                <div class="col-lg-8">
                  <table class="ui-panelgrid ui-panelgrid-blank">
                    <tbody>
                      <tr>
                        <td class="ui-panelgrid-cell text-right pr-3 font-weight-bold">Summary:</td>
                        <td class="ui-panelgrid-cell text-left"><!-- TODO(ui_text): text_expression_not_carried --></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div class="col-lg-4 text-right">
                  <div class="btn-group" role="group">
                    <!-- TODO(ui_text): command_text_not_carried -->
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                    <button type="submit" [disabled]="submitting()">confirmUploadAndApprove</button>
                    <!-- TODO(ui_text): command_text_not_extracted -->
                  </div>
                </div>
              </div>
              <dialog id="provenant_confirm" #confirmDialog>
                <header>{{ confirmHeader }}</header>
                <p>{{ confirmMessage }}</p>
                <button type="button" (click)="answerConfirm(confirmDialog, true)">Yes</button>
                <button type="button" (click)="answerConfirm(confirmDialog, false)">No</button>
              </dialog>
              <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:hideEffect -->
              <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:showEffect -->
              <hr class="ui-separator">
      <!-- TODO(widget): p:dataTable bound to pharmacyStockTakeController.physicalCountBill.billItems not emitted: table_attributes_unsupported (column:sortBy, sortMode) -->
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/pharmacy-stock-take-upload">pharmacy-stock-take-upload</button>
    </form>
  `,
})
export class PharmacyStockTakeUploadReviewComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-stock-take-upload-review-xhtml');
  }

  protected confirmUploadAndApprove(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacyStockTakeController.confirmUploadAndApprove
    // business logic not yet extracted for confirmUploadAndApprove — see eir::uir's module docs
    console.warn("confirmUploadAndApprove: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/pharmacy/pharmacy_stock_take_upload_review.xhtml)
    // TODO(nav): outcome "/pharmacy/pharmacy_stock_take_print?faces-redirect=true" -> /pharmacy-stock-take-print; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_stock_take_upload_review.xhtml)
    this.submitting.set(false);
  }

  protected confirmHeader = '';
  protected confirmMessage = '';
  private confirmed = '';

  /** Opens the confirmation of a command; Yes runs the command, No closes. */
  protected ask(dialog: HTMLDialogElement, header: string, message: string, command: string): void {
    this.confirmHeader = header;
    this.confirmMessage = message;
    this.confirmed = command;
    dialog.showModal();
  }

  protected answerConfirm(dialog: HTMLDialogElement, yes: boolean): void {
    dialog.close();
    const command = this.confirmed;
    this.confirmed = '';
    if (!yes) {
      return;
    }
    switch (command) {
      default:
        break;
    }
  }
}
