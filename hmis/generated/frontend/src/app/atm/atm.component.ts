import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { EnumControllerApi } from '../api/enum-controller.api';

@Component({
  selector: 'app-atm',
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
      <button type="button" (click)="prepareAdd()" [disabled]="submitting()">Add</button>
      <button type="button" (click)="edit()" [disabled]="submitting()">Edit</button>
      <!-- TODO(widget): p:command bound to delete not emitted: command_script_not_carried:onclick -->
      <button type="button" (click)="navigateToAtmList()" [disabled]="submitting()">All ATMs List</button>
      <!-- TODO(widget): p:autoComplete bound to selectedAtmDto not emitted: entity_converter_not_proven:source_shape (converter) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="form-control" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete, validation_message:requiredMessage -->
      <!-- TODO(widget): p:autoComplete bound to vtm not emitted: entity_converter_not_proven:force_selection_absent -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="departmentType" formControlName="departmentType">
        <option [ngValue]="null">Select</option>
        @for (item of departmentTypeOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to departmentType not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="descreption" formControlName="descreption" class="form-control"></textarea>
      <button type="button" (click)="saveSelected()" [disabled]="submitting()">Save</button>
      <button type="button" (click)="cancel()" [disabled]="submitting()">Cancel</button>
      <!-- TODO(p:commandButton class= m-1 ui-button-success w-25 event=action process=btnAdd update=lstSelect gpDetail btnEdit btnDelete) bound to atmController.prepareAdd: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class= m-1 ui-button-info w-25 event=action process=btnEdit update=lstSelect gpDetail btnAdd btnDelete) bound to atmController.edit: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class= m-1 ui-button-danger w-25 event=action onclick=if (!confirm(&#39;Are you sure you want to delete this record?&#39;))                                                          return false; process=btnDelete update=lstSelect gpDetail msg) bound to atmController.delete: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=itemSelect process=&#64;this update=gpDetail btnEdit btnDelete) bound to atmController.selectedAtmDto: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class= m-1 ui-button-warning w-25 event=action process=gpDetail btnSave update=lstSelect gpDetail msg btnEdit btnDelete btnAdd) bound to atmController.saveSelected: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class= m-1 ui-button-secondary w-25 event=action process=btnCancel update=lstSelect gpDetail btnEdit btnDelete btnAdd) bound to atmController.cancel: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class AtmComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly departmentTypeOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    departmentType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    descreption: [''],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.enumControllerApi.getDepartmentType$2().subscribe({
      next: (value) => { this.departmentTypeOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.departmentType~2 items', error); },
    });
  }

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: atmController.prepareAdd
    // business logic not yet extracted for prepareAdd — see eir::uir's module docs
    console.warn("prepareAdd: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected edit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: atmController.edit
    // business logic not yet extracted for edit — see eir::uir's module docs
    console.warn("edit: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToAtmList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): control_condition_not_proven: disabled_with_required: atmController.navigateToAtmList
    // business logic not yet extracted for navigateToAtmList — see eir::uir's module docs
    console.warn("navigateToAtmList: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /atm-list; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/pharmacy/admin/atm.xhtml)
    this.submitting.set(false);
  }

  protected saveSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: atmController.saveSelected
    // business logic not yet extracted for saveSelected — see eir::uir's module docs
    console.warn("saveSelected: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected cancel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: atmController.cancel
    // business logic not yet extracted for cancel — see eir::uir's module docs
    console.warn("cancel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
