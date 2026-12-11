import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { EnumControllerApi } from '../api/enum-controller.api';
import { SpecialityControllerApi } from '../api/speciality-controller.api';
import { SpecialityControllerDownloadAsExcelRequest, SpecialityControllerPrepareAddRequest, SpecialityControllerSaveSelectedRequest } from '../api/models';

@Component({
  selector: 'app-admin-speciality',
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
      <div class="ui-growl ui-widget" id="msg">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
            </div>
          </div>
        }
      </div>
      <button type="button" (click)="prepareAdd()" [disabled]="submitting()">Add </button>
      <!-- TODO(widget): p:command bound to delete not emitted: command_script_not_carried:onclick -->
      <button type="button" (click)="downloadAsExcel()" [disabled]="submitting()">Download</button>
      <!-- TODO(widget): p:selectOneListbox bound to current not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="id" type="text" formControlName="id" class="w-100" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="description" formControlName="description" class="w-100" class="w-100"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="defaultProfessionalFeeCategory" formControlName="defaultProfessionalFeeCategory">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of professionalFeeCategoriesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to defaultProfessionalFeeCategory not reproduced: class -->
      <button type="button" (click)="saveSelected()" [disabled]="submitting()">Save </button>
      <!-- TODO(p:commandButton class=ui-button-success w-25 event=action process=btnAdd update=gpDetail lstSelect) bound to specialityController.prepareAdd: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=m-1 ui-button-danger w-25 event=action onclick=if (!confirm(&#39;Are you sure you want to delete this record?&#39;))                                                          return false; process=btnDelete update=lstSelect gpDetail) bound to specialityController.delete: ajax_attribute_unsupported:class -->
      <!-- TODO(f:ajax event= process=lstSelect update=gpDetail) bound to specialityController.current: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class= m-1 ui-button-warning w-25 event=action process=btnSave gpDetail update=lstSelect) bound to specialityController.saveSelected: ajax_attribute_unsupported:class -->
      <!-- TODO(f:ajax event= process=gpDetail update=btnAdd  btnDelete btnSave   lstSelect gpDetail selectFocus) bound to specialityController.saveSelected: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class AdminSpecialityComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly professionalFeeCategoriesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    id: [0],
    name: [''],
    description: [''],
    defaultProfessionalFeeCategory: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected enumController: { professionalFeeCategories: Record<string, string>[] } = { professionalFeeCategories: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly specialityControllerApi: SpecialityControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.enumControllerApi.getProfessionalFeeCategories().subscribe({
      next: (value) => { this.enumController.professionalFeeCategories = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.professionalFeeCategories', error); },
    });
    this.enumControllerApi.getProfessionalFeeCategories().subscribe({
      next: (value) => { this.professionalFeeCategoriesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.professionalFeeCategories items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('defaultProfessionalFeeCategory', this.professionalFeeCategoriesOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentDefaultProfessionalFeeCategory: this.form.getRawValue().defaultProfessionalFeeCategory, currentDescription: this.form.getRawValue().description, currentId: this.form.getRawValue().id, currentName: this.form.getRawValue().name } as unknown as SpecialityControllerPrepareAddRequest;
    this.specialityControllerApi.prepareAdd(body).subscribe({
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

  protected downloadAsExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentDefaultProfessionalFeeCategory: this.form.getRawValue().defaultProfessionalFeeCategory, currentDescription: this.form.getRawValue().description, currentId: this.form.getRawValue().id, currentName: this.form.getRawValue().name } as unknown as SpecialityControllerDownloadAsExcelRequest;
    this.specialityControllerApi.downloadAsExcel(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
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
    const body = { currentDefaultProfessionalFeeCategory: this.form.getRawValue().defaultProfessionalFeeCategory, currentDescription: this.form.getRawValue().description, currentId: this.form.getRawValue().id, currentName: this.form.getRawValue().name } as unknown as SpecialityControllerSaveSelectedRequest;
    this.specialityControllerApi.saveSelected(body).subscribe({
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
