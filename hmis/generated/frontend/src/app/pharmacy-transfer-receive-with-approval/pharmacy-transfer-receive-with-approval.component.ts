import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { TransferReceiveControllerApi } from '../api/transfer-receive-controller.api';

@Component({
  selector: 'app-pharmacy-transfer-receive-with-approval',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <div class="ui-messages ui-widget" aria-live="polite" id="messages">
        @for (message of facesMessages.list(); track $index) {
          <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
            <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-messages-' + message.severity.toLowerCase() + '-detail'">{{ message.detail }}</span>}</li></ul>
          </div>
        }
      </div>
      <button type="button" (click)="navigateBackToRecieveList()" [disabled]="submitting()">Back to Recieve List</button>
      <button type="button" (click)="finalizeRequest()" [disabled]="submitting()">Finalize</button>
      <button type="button" (click)="saveRequest()" [disabled]="submitting()">Save</button>
      <!-- TODO(widget): p:dataTable bound to transferReceiveController.billItems not emitted: repeat_source_unproven -->
      <button type="button" (click)="makeNull()" [disabled]="submitting()">Issued List</button>
      <button type="button" routerLink="/pharmacy-transfer-issued-list">pharmacy-transfer-issued-list</button>
      <!-- TODO(p:ajax event=rowEdit listener=#&#123;transferReceiveController.onEdit&#125;) bound to transferReceiveController.billItems: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowEditCancel listener=#&#123;transferReceiveController.onEdit&#125;) bound to transferReceiveController.billItems: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=focus listener=#&#123;transferReceiveController.onFocus(ph)&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tab&#39;,view).clientId&#125;) bound to offset:6232: ajax_owner_not_emitted -->
    </form>
  `,
})
export class PharmacyTransferReceiveWithApprovalComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly facesMessages: FacesMessages,
    private readonly transferReceiveControllerApi: TransferReceiveControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/pharmacy_transfer_receive_with_approval.xhtml@7290)

  protected navigateBackToRecieveList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.transferReceiveControllerApi.navigateBackToRecieveList().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/pharmacy-transfer-issued-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateBackToRecieveList', error);
        this.submitting.set(false);
      },
    });
  }

  protected finalizeRequest(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.transferReceiveControllerApi.finalizeRequest().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('finalizeRequest', error);
        this.submitting.set(false);
      },
    });
  }

  protected saveRequest(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.transferReceiveControllerApi.saveRequest().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('saveRequest', error);
        this.submitting.set(false);
      },
    });
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: transferReceiveController.makeNull
    // business logic not yet extracted for makeNull — see eir::uir's module docs
    console.warn("makeNull: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
