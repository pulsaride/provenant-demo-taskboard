import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { MetadataSuperCategoryControllerApi } from '../api/metadata-super-category-controller.api';

@Component({
  selector: 'app-metadata-super-category',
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
      <!-- TODO(widget): p:command bound to delete not emitted: command_script_not_carried:onclick -->
      <!-- TODO(widget): p:selectOneListbox bound to current not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="catName" type="text" formControlName="catName" />
      <button type="button" (click)="addCatName()" [disabled]="submitting()">Add New Value</button>
      <!-- TODO(widget): ui:repeat bound to metadataSuperCategoryController.metadatingaCategories not emitted: endpoint_not_available -->
      <button type="button" (click)="saveSelected()" [disabled]="submitting()">Save </button>
      <!-- TODO(p:commandButton class= m-1 ui-button-success w-25 event=action process=btnAdd update=gpDetail lstSelect) bound to metadataSuperCategoryController.prepareAdd: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class= m-1 ui-button-danger w-25 event=action onclick=if (!confirm(&#39;Are you sure you want to delete this record?&#39;))                                         return false; process=btnDelete update=gpDetail lstSelect) bound to metadataSuperCategoryController.delete: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event= process=lstSelect update=gpDetail) bound to metadataSuperCategoryController.current: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=blur listener=#&#123;metadataSuperCategoryController.editMetadataCategory(mdc)&#125; process=&#64;this) bound to name: ajax_listener_unresolved -->
      <!-- TODO(p:commandButton class= m-1 ui-button-warning w-25 event=action process=btnSave gpDetail update=lstSelect) bound to metadataSuperCategoryController.saveSelected: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class MetadataSuperCategoryComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    name: [''],
    catName: [''],
  });


  protected metadataSuperCategoryController: { catName: string | null } = { catName: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly metadataSuperCategoryControllerApi: MetadataSuperCategoryControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.metadataSuperCategoryControllerApi.getCatName().subscribe({
      next: (value) => { this.metadataSuperCategoryController.catName = value; if (value != null) { this.form.patchValue({ catName: value }); } },
      error: (error: unknown) => { console.error('metadataSuperCategoryController.catName', error); },
    });
  }

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: metadataSuperCategoryController.prepareAdd
    // business logic not yet extracted for prepareAdd — see eir::uir's module docs
    console.warn("prepareAdd: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addCatName(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: metadataSuperCategoryController.addCatName
    // business logic not yet extracted for addCatName — see eir::uir's module docs
    console.warn("addCatName: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: metadataSuperCategoryController.saveSelected
    // business logic not yet extracted for saveSelected — see eir::uir's module docs
    console.warn("saveSelected: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
