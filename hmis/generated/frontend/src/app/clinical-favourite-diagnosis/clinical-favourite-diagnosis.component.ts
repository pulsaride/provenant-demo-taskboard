import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { ItemControllerApi } from '../api/item-controller.api';

@Component({
  selector: 'app-clinical-favourite-diagnosis',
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
      <div class="ui-growl ui-widget" id="favGrowl">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
            </div>
          </div>
        }
      </div>
      <!-- TODO(widget): p:autoComplete bound to item not emitted: entity_converter_not_proven:source_shape -->
      <button type="button" class="ui-button-success" (click)="prepareAddingFavouriteDiagnosis()" [disabled]="submitting()">Add New </button>
      <button type="button" class="ui-button-info" (click)="fillFavouriteDisgnosis()" [disabled]="submitting()">Fill <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --></button>
      <!-- TODO(widget): f:setPropertyActionListener bound to item not emitted: widget_not_proven -->
      <dialog id="dlg_dlgDiagnosis">
        <header>Add Favourite Diagnosis</header>
        <table class="w-100 p-3">
          <!-- TODO(ui_text): layout_id_not_carried -->
          <tbody>
            <tr>
              <td class="p-2"><label class="font-weight-bold">Selected Diagnosis:</label></td>
              <td class="p-2"><!-- TODO(ui_text): static_attribute_not_carried:class --><!-- TODO(widget): output bound to favouriteController.item.name not emitted: endpoint_not_available --></td>
            </tr>
            <tr>
              <td class="p-2"><!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown --><label class="font-weight-bold">Select Medicine:</label></td>
              <td class="p-2">
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="item" type="text" autocomplete="off" [value]="label_item()" (input)="suggest_item($any($event.target).value)" (blur)="blur_item()" />
      <ul role="listbox" [hidden]="suggestions_item().length === 0">@for (suggestion of suggestions_item(); track suggestion['value']) {<li role="option" (mousedown)="pick_item(suggestion)">{{ suggestion['label'] }}</li>}</ul>
                <!-- TODO(widget-attributes): attributes bound to item not reproduced: autocomplete_columns_not_carried, inputStyleClass -->
                <!-- TODO(ui_text): output_label_text_not_carried -->
              </td>
            </tr>
            <tr>
              <td class="p-2"><span class="d-block mt-3"></span></td>
              <td class="p-2"><span class="d-block mt-3"></span></td>
            </tr>
            <tr>
              <td class="p-2"><!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown --><label class="font-weight-bold">From Age (Days):</label></td>
              <td class="p-2">
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="fromDays" type="text" formControlName="fromDays" class="w-100 mb-1" placeholder="Enter age in days" />
                <!-- TODO(ui_text): panel_group_attribute:id -->
                <i class="fas fa-info-circle"></i>
                Approximately:
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              </td>
            </tr>
            <tr>
              <td class="p-2"><!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown --><label class="font-weight-bold">To Age (Days):</label></td>
              <td class="p-2">
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="toDays" type="text" formControlName="toDays" class="w-100 mb-1" placeholder="Enter age in days" />
                <!-- TODO(ui_text): panel_group_attribute:id -->
                <i class="fas fa-info-circle"></i>
                Approximately:
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              </td>
            </tr>
          </tbody>
        </table>
        <button type="button" (click)="saveFavDiagnosis()" [disabled]="submitting()">Save Favourite Diagnosis</button>
        <button type="button" (click)="hide_dlgDiagnosis()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:responsive -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(widget): p:dataTable bound to favouriteController.items not emitted: endpoint_not_available -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;favouriteController.onItemSelected&#125; process=&#64;this update=diagnosisTab) bound to favouriteController.item: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=if (args &amp;&amp; args.prepared) PF(&#39;dlgDiagnosis&#39;).show() process=&#64;this acDiagnosis update=dlgFavouriteDiagnosis favGrowl) bound to favouriteController.prepareAddingFavouriteDiagnosis: ajax_process_target_unresolved:acDiagnosis -->
      <!-- TODO(p:commandButton event=action oncomplete=if (args &amp;&amp; args.prepared) PF(&#39;dlgDiagnosis&#39;).show() process=&#64;this acDiagnosis update=dlgFavouriteDiagnosis favGrowl) bound to favouriteController.prepareAddingFavouriteDiagnosis: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton event=action update=favouriteDiagnosisTable) bound to favouriteController.fillFavouriteDisgnosis: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect process=&#64;this update=diagnosisTab) bound to item: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:ajax event=keyup update=fromAgeDisplay) bound to fromDays: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=blur update=fromAgeDisplay) bound to fromDays: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=keyup update=toAgeDisplay) bound to toDays: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=blur update=toAgeDisplay) bound to toDays: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton event=action oncomplete=if (args &amp;&amp; args.saved) PF(&#39;dlgDiagnosis&#39;).hide() update=favouriteDiagnosisTable favGrowl) bound to favouriteController.saveFavDiagnosis: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton event=action oncomplete=if (args &amp;&amp; args.saved) PF(&#39;dlgDiagnosis&#39;).hide() update=favouriteDiagnosisTable favGrowl) bound to favouriteController.saveFavDiagnosis: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;dlgDiagnosis&#39;).hide()) bound to offset:11640: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;dlgDiagnosis&#39;).show() update=:#&#123;p:resolveFirstComponentWithId(&#39;dlgFavouriteDiagnosis&#39;,view).clientId&#125;) bound to favouriteController.prepareEditFavouriteDiagnosis: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;dlgFavouriteDiagnosis&#39; -->
      <!-- TODO(p:commandButton event=action onclick=return confirm(&#39;Are you sure you want to delete this favourite diagnosis?&#39;) update=favouriteDiagnosisTable) bound to favouriteController.removeFavouriteDiagnosis: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ClinicalFavouriteDiagnosisComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    item: [''],
    fromDays: [0],
    toDays: [0],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly itemControllerApi: ItemControllerApi,
  ) {}

  protected prepareAddingFavouriteDiagnosis(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_target_unresolved:acDiagnosis: favouriteController.prepareAddingFavouriteDiagnosis
    // business logic not yet extracted for prepareAddingFavouriteDiagnosis — see eir::uir's module docs
    console.warn("prepareAddingFavouriteDiagnosis: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillFavouriteDisgnosis(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: favouriteController.fillFavouriteDisgnosis
    // business logic not yet extracted for fillFavouriteDisgnosis — see eir::uir's module docs
    console.warn("fillFavouriteDisgnosis: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveFavDiagnosis(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: favouriteController.saveFavDiagnosis
    // business logic not yet extracted for saveFavDiagnosis — see eir::uir's module docs
    console.warn("saveFavDiagnosis: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_dlgDiagnosis(): void {
    (document.getElementById('dlg_dlgDiagnosis') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlgDiagnosis(): void {
    (document.getElementById('dlg_dlgDiagnosis') as HTMLDialogElement | null)?.close();
  }

  protected readonly suggestions_item = signal<readonly Record<string, string>[]>([]);
  protected readonly label_item = signal<string>('');

  protected suggest_item(text: string): void {
    this.label_item.set(text);
    this.form.get('item')?.setValue('');
    if (text.length < 1) {
      this.suggestions_item.set([]);
      return;
    }
    this.itemControllerApi.getCompleteMedicineByTypePriority({ query: text }).subscribe({
      next: (list) => this.suggestions_item.set(list ?? []),
      error: (error: unknown) => console.error('completeMedicineByTypePriority', error),
    });
  }

  protected pick_item(suggestion: Record<string, string>): void {
    this.label_item.set(suggestion['label']);
    this.form.get('item')?.setValue(suggestion['value']);
    this.suggestions_item.set([]);
  }

  protected blur_item(): void {
    this.suggestions_item.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('item')?.value === '') {
      this.label_item.set('');
    }
  }
}
