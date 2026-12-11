import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-capture-component',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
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
      <!-- TODO(widget): p:dataTable bound to captureComponentController.dataEntryItems not emitted: endpoint_not_available -->
      <!-- TODO(p:ajax event=blur listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=txtInputTextShortText) bound to shortTextValue: ajax_listener_unresolved -->
      <!-- TODO(p:ajax event=blur listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=txtInputTextLongText) bound to longTextValue: ajax_listener_unresolved -->
      <!-- TODO(p:ajax event=blur listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=txtInputNumberLong) bound to d.longValue: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=txtInputNumberDouble) bound to d.doubleValue: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=txtInputNumberInteger) bound to d.intValue: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rate listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=ratingInputNumberInteger) bound to d.intValue: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=cancel listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=ratingInputNumberInteger) bound to d.intValue: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=booleanValue) bound to booleanValue: ajax_listener_unresolved -->
      <!-- TODO(p:ajax event=blur listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=booleanCheckBoxValue) bound to booleanValue: ajax_listener_unresolved -->
      <!-- TODO(p:ajax event=blur listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=stringSelectRadio) bound to booleanValue: ajax_listener_unresolved -->
      <!-- TODO(p:ajax event=blur listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=selectOneValue) bound to itemValue: ajax_listener_unresolved -->
      <!-- TODO(p:ajax event=blur listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=selectOneListValue) bound to d.itemValue: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action update=output) bound to offset:8235: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;sig&#39;).clear()) bound to offset:8340: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;sig&#39;).clear()) bound to offset:8340: ajax_script_not_carried:onclick -->
      <!-- TODO(p:ajax event= listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=txtSlider) bound to doubleValue: ajax_listener_unresolved -->
      <!-- TODO(p:ajax event=blur listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=integerSpinnerValue) bound to d.intValue: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=txtTextEditorValue) bound to d.longTextValue: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=booleanTriStateCheckBox) bound to d.booleanValue: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=) bound to d.dateValue: ajax_owner_not_emitted -->
    </form>
  `,
})
export class CaptureComponentComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
