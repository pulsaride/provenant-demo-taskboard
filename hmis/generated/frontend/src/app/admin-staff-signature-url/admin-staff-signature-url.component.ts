import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { StaffControllerApi } from '../api/staff-controller.api';
import { WebUserControllerApi } from '../api/web-user-controller.api';

@Component({
  selector: 'app-admin-staff-signature-url',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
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
      <div class="ui-growl ui-widget">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
            </div>
          </div>
        }
      </div>
      <button type="button" (click)="backToManageSignatureType()" [disabled]="submitting()">Back </button>
      <span>{{ displayValues.nameWithTitle }}</span>
      <label>Current Signature URL</label>
      <span>{{ displayValues.signatureUrl }}</span>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="signatureUrl" formControlName="signatureUrl" class="w-100"></textarea>
      <button type="button" (click)="saveSignatureUrl()" [disabled]="submitting()">Upload URL Signature </button>
      <button type="button" (click)="removeSignatureUrl()" [disabled]="submitting()">Remove</button>
      <!-- TODO(widget): p:graphicImage bound to signatureUrl not emitted: widget_not_proven -->
    </form>
  `,
})
export class AdminStaffSignatureUrlComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { nameWithTitle: string; signatureUrl: string } = { nameWithTitle: '', signatureUrl: '' };
  protected readonly form = this.fb.nonNullable.group({
    signatureUrl: [''],
  });


  protected staffController: { signatureUrl: string | null } = { signatureUrl: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly facesMessages: FacesMessages,
    private readonly staffControllerApi: StaffControllerApi,
    private readonly webUserControllerApi: WebUserControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.staffControllerApi.getSignatureUrl().subscribe({
      next: (value) => { this.staffController.signatureUrl = value; if (value != null) { this.form.patchValue({ signatureUrl: value }); } },
      error: (error: unknown) => { console.error('staffController.signatureUrl', error); },
    });
  }

  protected backToManageSignatureType(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.webUserControllerApi.backToManageSignatureType().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/manage-user-signature');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('backToManageSignatureType', error);
        this.submitting.set(false);
      },
    });
  }

  protected saveSignatureUrl(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffControllerApi.saveSignatureUrl().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('saveSignatureUrl', error);
        this.submitting.set(false);
      },
    });
  }

  protected removeSignatureUrl(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffControllerApi.removeSignatureUrl().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('removeSignatureUrl', error);
        this.submitting.set(false);
      },
    });
  }
}
