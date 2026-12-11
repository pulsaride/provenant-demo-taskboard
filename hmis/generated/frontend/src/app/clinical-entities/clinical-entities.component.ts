import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { ClinicalEntityControllerApi } from '../api/clinical-entity-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { ClinicalEntityControllerDeleteRequest, ClinicalEntityControllerPrepareAddRequest, ClinicalEntityControllerSaveSelectedRequest } from '../api/models';

@Component({
  selector: 'app-clinical-entities',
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
      <button type="button" (click)="prepareAdd()" [disabled]="submitting()">Add </button>
      <button type="button" (click)="delete()" [disabled]="submitting()">Delete </button>
      <!-- TODO(widget): p:selectOneListbox bound to current not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="code" type="text" formControlName="code" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="descreption" formControlName="descreption" class="w-100"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="symanticType" formControlName="symanticType">
        <option [ngValue]="null">Select</option>
        @for (item of symanticTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to symanticType not reproduced: filter, filterMatchMode -->
      <button type="button" (click)="saveSelected()" [disabled]="submitting()">Save </button>
      <!-- TODO(p:commandButton class=w-100 event=action update=btnAdd  btnDelete btnSave   lstSelect gpDetail detailFocus) bound to clinicalEntityController.prepareAdd: ajax_attribute_unsupported:class -->
      <!-- TODO(f:ajax event= process=lstSelect update=gpDetail) bound to clinicalEntityController.current: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=w-100 event=action process=gpDetail update=btnAdd  btnDelete btnSave   lstSelect gpDetail selectFocus) bound to clinicalEntityController.saveSelected: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class ClinicalEntitiesComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly symanticTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    name: [''],
    code: [''],
    descreption: [''],
    symanticType: [null, [Validators.required]], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected enumController: { symanticTypes: Record<string, string>[] } = { symanticTypes: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly clinicalEntityControllerApi: ClinicalEntityControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.enumControllerApi.getSymanticTypes().subscribe({
      next: (value) => { this.enumController.symanticTypes = value;  },
      error: (error: unknown) => { console.error('enumController.symanticTypes', error); },
    });
    this.enumControllerApi.getSymanticTypes().subscribe({
      next: (value) => { this.symanticTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.symanticTypes items', error); },
    });
  }

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentCode: this.form.getRawValue().code, currentDescreption: this.form.getRawValue().descreption, currentName: this.form.getRawValue().name, currentSymanticType: this.form.getRawValue().symanticType } as unknown as ClinicalEntityControllerPrepareAddRequest;
    this.clinicalEntityControllerApi.prepareAdd(body).subscribe({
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
    const body = { currentCode: this.form.getRawValue().code, currentDescreption: this.form.getRawValue().descreption, currentName: this.form.getRawValue().name, currentSymanticType: this.form.getRawValue().symanticType } as unknown as ClinicalEntityControllerDeleteRequest;
    this.clinicalEntityControllerApi.delete(body).subscribe({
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
    const body = { currentCode: this.form.getRawValue().code, currentDescreption: this.form.getRawValue().descreption, currentName: this.form.getRawValue().name, currentSymanticType: this.form.getRawValue().symanticType } as unknown as ClinicalEntityControllerSaveSelectedRequest;
    this.clinicalEntityControllerApi.saveSelected(body).subscribe({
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
