import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { PharmaceuticalItemTypeControllerApi } from '../api/pharmaceutical-item-type-controller.api';
import { PharmaceuticalItemTypeControllerDeleteRequest, PharmaceuticalItemTypeControllerPrepareAddRequest, PharmaceuticalItemTypeControllerSaveSelectedRequest } from '../api/models';

@Component({
  selector: 'app-atc-multiple',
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
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="current" formControlName="current">
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to current not reproduced: size -->
      <button type="button" class="buttons" (click)="prepareAdd()" [disabled]="submitting()">Add </button>
      <button type="button" (click)="delete()" [disabled]="submitting()">Delete </button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="saleMargin" type="text" formControlName="saleMargin" />
      <!-- TODO(widget-attributes): attributes bound to saleMargin not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="wholeSaleMargin" type="text" formControlName="wholeSaleMargin" />
      <!-- TODO(widget-attributes): attributes bound to wholeSaleMargin not reproduced: autocomplete -->
      <button type="button" class="buttons" (click)="saveSelected()" [disabled]="submitting()">Save </button>
      <!-- TODO(f:ajax event= process=lstSelect update=gpDetail) bound to current: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= process= update=btnAdd  btnDelete btnSave   lstSelect gpDetail detailFocus) bound to pharmaceuticalItemTypeController.prepareAdd: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= process=gpDetail update=btnAdd  btnDelete btnSave   lstSelect gpDetail selectFocus) bound to pharmaceuticalItemTypeController.saveSelected: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class AtcMultipleComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    current: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    name: [''],
    saleMargin: [0],
    wholeSaleMargin: [0],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly pharmaceuticalItemTypeControllerApi: PharmaceuticalItemTypeControllerApi,
  ) {}
  // TODO(nav): outcome "/pharmacy/pharmacy_admin" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/admin/atc_multiple.xhtml@865)

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentName: this.form.getRawValue().name } as unknown as PharmaceuticalItemTypeControllerPrepareAddRequest;
    this.pharmaceuticalItemTypeControllerApi.prepareAdd(body).subscribe({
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
    const body = { currentName: this.form.getRawValue().name } as unknown as PharmaceuticalItemTypeControllerDeleteRequest;
    this.pharmaceuticalItemTypeControllerApi.delete(body).subscribe({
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
    const body = { currentName: this.form.getRawValue().name } as unknown as PharmaceuticalItemTypeControllerSaveSelectedRequest;
    this.pharmaceuticalItemTypeControllerApi.saveSelected(body).subscribe({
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
