import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { SampleControllerApi } from '../api/sample-controller.api';
import { SampleControllerDeleteRequest, SampleControllerPrepareAddRequest, SampleControllerSaveSelectedRequest } from '../api/models';

@Component({
  selector: 'app-manage-specimens',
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
      <button type="button" (click)="prepareAdd()" [disabled]="submitting()">Add New </button>
      <button type="button" (click)="delete()" [disabled]="submitting()">Delete </button>
      <!-- TODO(widget): p:selectOneListbox bound to current not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="description" type="text" formControlName="description" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to description not reproduced: autocomplete -->
      <button type="button" (click)="saveSelected()" [disabled]="submitting()">Save </button>
      <!-- TODO(p:ajax event= process=lstSelect update=gpDetail) bound to sampleController.current: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ManageSpecimensComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    name: [''],
    description: [''],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly sampleControllerApi: SampleControllerApi,
  ) {}

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentDescription: this.form.getRawValue().description, currentName: this.form.getRawValue().name } as unknown as SampleControllerPrepareAddRequest;
    this.sampleControllerApi.prepareAdd(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('prepareAdd', error);
        this.submitting.set(false);
      },
    });
  }

  protected delete(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentDescription: this.form.getRawValue().description, currentName: this.form.getRawValue().name } as unknown as SampleControllerDeleteRequest;
    this.sampleControllerApi.delete(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('delete', error);
        this.submitting.set(false);
      },
    });
  }

  protected saveSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentDescription: this.form.getRawValue().description, currentName: this.form.getRawValue().name } as unknown as SampleControllerSaveSelectedRequest;
    this.sampleControllerApi.saveSelected(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('saveSelected', error);
        this.submitting.set(false);
      },
    });
  }
}
