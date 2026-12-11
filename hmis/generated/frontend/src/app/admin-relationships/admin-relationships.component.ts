import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { RelationControllerApi } from '../api/relation-controller.api';
import { RelationControllerDeleteRequest, RelationControllerFillItemsRequest, RelationControllerPrepareAddRequest, RelationControllerSaveSelectedRequest } from '../api/models';

@Component({
  selector: 'app-admin-relationships',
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520') && gates.gate('g1529')) {
        <div class="ui-growl ui-widget">
          @for (message of facesMessages.list(); track $index) {
            <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
              <div class="ui-growl-item">
                <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
              </div>
            </div>
          }
        </div>
        <!-- TODO(ui_text): layout_attributes_unsupported:class -->
        <div class="d-flex gap-2 mb-2">
          <button type="button" (click)="prepareAdd()" [disabled]="submitting()">Add </button>
          <button type="button" (click)="delete()" [disabled]="submitting()">Delete </button>
          <button type="button" (click)="fillItems()" [disabled]="submitting()">Reload </button>
        </div>
        <div class="row">
          <div class="col-5">
            <!-- TODO(widget): p:selectOneListbox bound to current not emitted: widget_not_proven -->
          </div>
          <div class="col-7">
            <div class="ui-panel">
              <div class="ui-panel-titlebar">
                <span class="ui-panel-title">
                  Details of the Relationship
                  <button type="button" (click)="saveSelected()" [disabled]="submitting()">Save </button>
                </span>
              </div>
              <div class="ui-panel-content">
                <!-- TODO(ui_text): layout_attributes_unsupported:class -->
                <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
                <label class="w-100">Name</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="name" type="text" formControlName="name" class="mb-1 w-100" />
                <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
                <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
                <label>Code</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="code" type="text" formControlName="code" class="mb-1 w-100" />
                <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete -->
              </div>
            </div>
            <div class="ui-messages ui-widget" aria-live="polite" id="msg">
              @for (message of facesMessages.list(); track $index) {
                <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
                  <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span></li></ul>
                </div>
              }
            </div>
          </div>
        </div>
      }
      <!-- TODO(p:commandButton class=ui-button-Warning  event=action process=btnAdd update=lstSelect gpDetailText detailFocus) bound to relationController.prepareAdd: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=click process=&#64;this update=gpDetailText detailFocus) bound to relationController.prepareAdd: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=ui-button-info event=action) bound to relationController.fillItems: ajax_attribute_unsupported:class -->
      <!-- TODO(f:ajax event=click process=&#64;this update=btnAdd  btnDelete btnSave lstSelect :#&#123;p:resolveFirstComponentWithId(&#39;gpDetailText&#39;,view).clientId&#125; detailFocus) bound to relationController.fillItems: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;gpDetailText&#39; -->
      <!-- TODO(p:ajax event= process=lstSelect update=gpDetailText) bound to relationController.current: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-success event=action process=btnSave gpDetailText  update=lstSelect selectFocus msg) bound to relationController.saveSelected: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class AdminRelationshipsComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    code: [''],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly relationControllerApi: RelationControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-membership-admin-relationships-xhtml');
  }

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentCode: this.form.getRawValue().code, currentName: this.form.getRawValue().name } as unknown as RelationControllerPrepareAddRequest;
    this.relationControllerApi.prepareAdd(body).subscribe({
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
    const body = { currentCode: this.form.getRawValue().code, currentName: this.form.getRawValue().name } as unknown as RelationControllerDeleteRequest;
    this.relationControllerApi.delete(body).subscribe({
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

  protected fillItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentCode: this.form.getRawValue().code, currentName: this.form.getRawValue().name } as unknown as RelationControllerFillItemsRequest;
    this.relationControllerApi.fillItems(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('fillItems', error);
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
    const body = { currentCode: this.form.getRawValue().code, currentName: this.form.getRawValue().name } as unknown as RelationControllerSaveSelectedRequest;
    this.relationControllerApi.saveSelected(body).subscribe({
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
