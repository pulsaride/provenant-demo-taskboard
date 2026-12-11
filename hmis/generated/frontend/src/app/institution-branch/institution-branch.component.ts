import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { InstitutionBranchControllerApi } from '../api/institution-branch-controller.api';

@Component({
  selector: 'app-institution-branch',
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
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-growl' + '-detail'">{{ message.detail }}</span>}</div>
            </div>
          </div>
        }
      </div>
      <button type="button" class="ui-button-success" (click)="prepareAdd()" [disabled]="submitting()">Add New</button>
      <!-- TODO(widget): p:command bound to delete not emitted: command_script_not_carried:onclick -->
      <!-- TODO(widget): p:selectOneListbox bound to selectedBranchId not emitted: widget_not_proven -->
      <label for="name" class="d-block font-weight-bold mb-1">Branch Name</label>
      <input id="name" type="text" formControlName="name" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <label for="institutionCode" class="d-block font-weight-bold mb-1">Branch Code</label>
      <input id="institutionCode" type="text" formControlName="institutionCode" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to institutionCode not reproduced: autocomplete -->
      <!-- TODO(widget): p:selectOneMenu bound to institution not emitted: converter_custom (child:f:converter) -->
      <button type="button" class="ui-button-warning" (click)="saveSelected()" [disabled]="submitting()">Save</button>
      <!-- TODO(p:commandButton event=action process=btnAdd update=lstSelect gpDetail) bound to institutionBranchController.prepareAdd: ajax_process_target_unresolved:btnAdd -->
      <!-- TODO(p:commandButton event=action onclick=if (!confirm(&#39;Are you sure you want to delete this record?&#39;)) return false; process=btnDelete update=lstSelect gpDetail msg) bound to institutionBranchController.delete: ajax_process_target_unresolved:btnDelete -->
      <!-- TODO(p:ajax event=change listener=#&#123;institutionBranchController.onBranchSelect()&#125; process=lstSelect update=gpDetail) bound to institutionBranchController.selectedBranchId: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=btnSave gpDetail update=lstSelect gpDetail msg) bound to institutionBranchController.saveSelected: ajax_process_target_unresolved:btnSave -->
    </form>
  `,
})
export class InstitutionBranchComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    name: [''],
    institutionCode: [''],
  });


  protected institutionBranchController: { selectedBranchId: number | null } = { selectedBranchId: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly institutionBranchControllerApi: InstitutionBranchControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.institutionBranchControllerApi.getSelectedBranchId().subscribe({
      next: (value) => { this.institutionBranchController.selectedBranchId = value;  },
      error: (error: unknown) => { console.error('institutionBranchController.selectedBranchId', error); },
    });
  }

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_target_unresolved:btnAdd: institutionBranchController.prepareAdd
    // business logic not yet extracted for prepareAdd — see eir::uir's module docs
    console.warn("prepareAdd: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: institutionBranchController.saveSelected
    // business logic not yet extracted for saveSelected — see eir::uir's module docs
    console.warn("saveSelected: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
