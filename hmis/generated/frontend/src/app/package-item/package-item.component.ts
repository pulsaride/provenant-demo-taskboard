import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { PackageItemControllerApi } from '../api/package-item-controller.api';
import { PackageItemControllerItemsView } from '../api/models';

@Component({
  selector: 'app-package-item',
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
      <!-- TODO(widget): p:selectOneListbox bound to currentPackege not emitted: widget_not_proven -->
      <button type="button" (click)="prepareToAddNew()" [disabled]="submitting()">Add New </button>
      <button type="button" (click)="clearValus()" [disabled]="submitting()">Edit Item </button>
      <button type="button" (click)="removeFromPackage()" [disabled]="submitting()">Remove </button>
      <!-- TODO(widget): p:dataTable bound to packageItemController.items not emitted: table_attributes_unsupported (ajax, selection, selectionMode) -->
      <!-- TODO(widget): p:dialog bound to  not emitted: dialog_attributes_unsupported:rendered -->
      <!-- TODO(f:ajax event= process=lstSelect update=gpDetail packageItem dig) bound to packageItemController.currentPackege: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-success event=action oncomplete=PF(&#39;dlg1&#39;).show() process=btnToAddNew update=:#&#123;p:resolveFirstComponentWithId(&#39;digEdit&#39;,view).clientId&#125;) bound to packageItemController.prepareToAddNew: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-success event=action oncomplete=PF(&#39;dlg1&#39;).show() process=btnToAddNew update=:#&#123;p:resolveFirstComponentWithId(&#39;digEdit&#39;,view).clientId&#125;) bound to packageItemController.prepareToAddNew: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton class=ui-button-info event=action oncomplete=PF(&#39;dlg1&#39;).show() process=btnEdit update=:#&#123;p:resolveFirstComponentWithId(&#39;digEdit&#39;,view).clientId&#125;) bound to packageItemController.clearValus: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-info event=action oncomplete=PF(&#39;dlg1&#39;).show() process=btnEdit update=:#&#123;p:resolveFirstComponentWithId(&#39;digEdit&#39;,view).clientId&#125;) bound to packageItemController.clearValus: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:ajax event=rowSelect process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;digEdit&#39;,view).clientId&#125;) bound to packageItemController.items: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change process=&#64;this update=departmentPanel) bound to institution: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class PackageItemComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected packageItemController: { items: PackageItemControllerItemsView[] } = { items: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly packageItemControllerApi: PackageItemControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.packageItemControllerApi.getItems().subscribe({
      next: (value) => { this.packageItemController.items = value;  },
      error: (error: unknown) => { console.error('packageItemController.items', error); },
    });
  }

  protected prepareToAddNew(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.packageItemControllerApi.prepareToAddNew().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('prepareToAddNew', error);
        this.submitting.set(false);
      },
    });
  }

  protected clearValus(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.packageItemControllerApi.clearValus().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('clearValus', error);
        this.submitting.set(false);
      },
    });
  }

  protected removeFromPackage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.packageItemControllerApi.removeFromPackage().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('removeFromPackage', error);
        this.submitting.set(false);
      },
    });
  }
}
