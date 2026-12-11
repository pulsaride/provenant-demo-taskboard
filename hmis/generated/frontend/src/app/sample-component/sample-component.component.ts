import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ItemControllerApi } from '../api/item-controller.api';
import { ItemControllerInvestigationSampleComponentsView, ItemControllerSampleComponentView } from '../api/models';

@Component({
  selector: 'app-sample-component',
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
      <!-- TODO(widget): p:autoComplete bound to current not emitted: entity_converter_not_proven:force_selection_absent (maxResults) -->
      <button type="button" (click)="fillInvestigationSampleComponents()" [disabled]="submitting()">List Sample Components</button>
      <button type="button" (click)="toCreateSampleComponent()" [disabled]="submitting()">Add New Componant</button>
      <dialog id="dlg_dlg">
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title"><!-- TODO(ui_text): layout_id_not_carried --></span></div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): command_attribute_not_carried:oncomplete -->
            <button type="button" (click)="createOrUpdateSampleComponent()" [disabled]="submitting()">Save</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <span>{{ displayValues.name }}</span>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="name" type="text" formControlName="name" />
          </div>
        </div>
        <button type="button" (click)="hide_dlg()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <button type="button" (click)="removeSampleComponent()" [disabled]="submitting()">Remove</button>
      <!-- TODO(widget): p:dataTable bound to itemController.investigationSampleComponents not emitted: table_attributes_unsupported (ajax, column:sortBy, selection, selectionMode) -->
      <button type="button" (click)="addSampleComponentsForAllInvestigationsWithoutSampleComponents()" [disabled]="submitting()">Add Sample Components for All Investigations</button>
      <!-- TODO(p:commandButton class=ui-button-warning m-2 event=action oncomplete=PF(&#39;dlg&#39;).show() process=&#64;this acIx update=dlg) bound to itemController.toCreateSampleComponent: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;dlg&#39;).hide(); process=&#64;this test update=tbl) bound to itemController.createOrUpdateSampleComponent: ajax_process_search_expression:&#64;this test -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;dlg&#39;).show() process=&#64;this update=dlg) bound to offset:3959: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowSelect process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;actions&#39;,view).clientId&#125;) bound to itemController.investigationSampleComponents: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowUnselect process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;actions&#39;,view).clientId&#125;) bound to itemController.investigationSampleComponents: ajax_owner_not_emitted -->
    </form>
  `,
})
export class SampleComponentComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string } = { name: '' };
  protected readonly form = this.fb.nonNullable.group({
    name: [''],
  });


  protected itemController: { sampleComponent: ItemControllerSampleComponentView | null; investigationSampleComponents: ItemControllerInvestigationSampleComponentsView[] } = { sampleComponent: null, investigationSampleComponents: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly itemControllerApi: ItemControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.itemControllerApi.getSampleComponent().subscribe({
      next: (value) => { this.itemController.sampleComponent = value;  },
      error: (error: unknown) => { console.error('itemController.sampleComponent', error); },
    });
    this.itemControllerApi.getInvestigationSampleComponents().subscribe({
      next: (value) => { this.itemController.investigationSampleComponents = value;  },
      error: (error: unknown) => { console.error('itemController.investigationSampleComponents', error); },
    });
  }

  protected fillInvestigationSampleComponents(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: itemController.fillInvestigationSampleComponents
    // business logic not yet extracted for fillInvestigationSampleComponents — see eir::uir's module docs
    console.warn("fillInvestigationSampleComponents: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected toCreateSampleComponent(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: itemController.toCreateSampleComponent
    // business logic not yet extracted for toCreateSampleComponent — see eir::uir's module docs
    console.warn("toCreateSampleComponent: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createOrUpdateSampleComponent(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_search_expression:@this test: itemController.createOrUpdateSampleComponent
    // business logic not yet extracted for createOrUpdateSampleComponent — see eir::uir's module docs
    console.warn("createOrUpdateSampleComponent: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected removeSampleComponent(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemControllerApi.removeSampleComponent().subscribe({
      next: () => {
        this.show_dlg();
        this.reload_dlg();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('removeSampleComponent', error);
        this.submitting.set(false);
      },
    });
  }

  protected addSampleComponentsForAllInvestigationsWithoutSampleComponents(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: itemController.addSampleComponentsForAllInvestigationsWithoutSampleComponents
    // business logic not yet extracted for addSampleComponentsForAllInvestigationsWithoutSampleComponents — see eir::uir's module docs
    console.warn("addSampleComponentsForAllInvestigationsWithoutSampleComponents: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  private reload_dlg(): void {
    this.itemControllerApi.getSampleComponent().subscribe({
      next: (value) => { this.itemController.sampleComponent = value;  },
      error: (error: unknown) => { console.error('itemController.sampleComponent', error); },
    });
  }

  protected show_dlg(): void {
    (document.getElementById('dlg_dlg') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlg(): void {
    (document.getElementById('dlg_dlg') as HTMLDialogElement | null)?.close();
  }
}
