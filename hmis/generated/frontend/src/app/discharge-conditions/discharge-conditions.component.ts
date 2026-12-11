import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DischargeConditionControllerApi } from '../api/discharge-condition-controller.api';
import { DischargeConditionControllerDeleteRequest, DischargeConditionControllerDownloadAsExcelRequest, DischargeConditionControllerPrepareAddRequest, DischargeConditionControllerSaveSelectedRequest } from '../api/models';

@Component({
  selector: 'app-discharge-conditions',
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
      <button type="button" (click)="prepareAdd()" [disabled]="submitting()">Add</button>
      <button type="button" (click)="delete()" [disabled]="submitting()">Delete</button>
      <button type="button" (click)="downloadAsExcel()" [disabled]="submitting()">Download as Excel</button>
      <!-- TODO(widget): p:selectOneListbox bound to current not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="form-control" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="code" type="text" formControlName="code" class="form-control" />
      <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="descreption" formControlName="descreption" class="form-control"></textarea>
      <button type="button" (click)="saveSelected()" [disabled]="submitting()">Save</button>
      <!-- TODO(p:commandButton class=w-100 event=action update=gpDetail lstSelect detailFocus) bound to dischargeConditionController.prepareAdd: ajax_attribute_unsupported:class -->
      <!-- TODO(f:ajax event= process=lstSelect update=gpDetail) bound to dischargeConditionController.current: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=gpDetail update=lstSelect selectFocus) bound to dischargeConditionController.saveSelected: ajax_update_target_static:selectFocus -->
    </form>
  `,
})
export class DischargeConditionsComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    name: [''],
    code: [''],
    descreption: [''],
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly dischargeConditionControllerApi: DischargeConditionControllerApi,
  ) {}

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentCode: this.form.getRawValue().code, currentDescreption: this.form.getRawValue().descreption, currentName: this.form.getRawValue().name } as unknown as DischargeConditionControllerPrepareAddRequest;
    this.dischargeConditionControllerApi.prepareAdd(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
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
    const body = { currentCode: this.form.getRawValue().code, currentDescreption: this.form.getRawValue().descreption, currentName: this.form.getRawValue().name } as unknown as DischargeConditionControllerDeleteRequest;
    this.dischargeConditionControllerApi.delete(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('delete', error);
        this.submitting.set(false);
      },
    });
  }

  protected downloadAsExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentCode: this.form.getRawValue().code, currentDescreption: this.form.getRawValue().descreption, currentName: this.form.getRawValue().name } as unknown as DischargeConditionControllerDownloadAsExcelRequest;
    this.dischargeConditionControllerApi.downloadAsExcel(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('downloadAsExcel', error);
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
    const body = { currentCode: this.form.getRawValue().code, currentDescreption: this.form.getRawValue().descreption, currentName: this.form.getRawValue().name } as unknown as DischargeConditionControllerSaveSelectedRequest;
    this.dischargeConditionControllerApi.saveSelected(body).subscribe({
      next: () => {
        this.reload_lstSelect();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('saveSelected', error);
        this.submitting.set(false);
      },
    });
  }

  private reload_lstSelect(): void {
  }
}
