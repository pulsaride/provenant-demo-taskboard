import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';

@Component({
  selector: 'app-dataentry-1',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g59') && gates.gate('g1')) {
        <app-ezcomp-login></app-ezcomp-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g61')) {
        <app-menu></app-menu>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g60')) {
        <app-admin-change-password></app-admin-change-password>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1521')) {
        <app-my-authenticator></app-my-authenticator>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1518')) {
        <app-select-department></app-select-department>
      }
      @if (gates.gate('g66') && gates.gate('g1515')) {
        <app-first-login></app-first-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520')) {
        <!-- TODO(ui_text): command_text_not_carried -->
      <!-- TODO(widget): ui:repeat bound to captureComponentController.formComponents not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): text_expression_not_carried -->
        Replacements for Placeholders are as follows
      <!-- TODO(widget): ui:repeat bound to captureComponentController.dataEntryItems not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to captureComponentController.dataEntryItems not emitted: endpoint_not_available -->
      }
      <!-- TODO(p:ajax event=blur listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=txtInputTextShortText) bound to shortTextValue: ajax_process_target_unresolved:txtInputTextShortText -->
      <!-- TODO(p:ajax event=blur listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=txtInputTextLongText) bound to longTextValue: ajax_process_target_unresolved:txtInputTextLongText -->
      <!-- TODO(p:ajax event=blur listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=txtInputNumberLong) bound to d.longValue: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=txtInputNumberDouble) bound to d.doubleValue: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=txtInputNumberInteger) bound to d.intValue: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rate listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=ratingInputNumberInteger) bound to d.intValue: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=cancel listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=ratingInputNumberInteger) bound to d.intValue: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=booleanValue) bound to booleanValue: ajax_process_target_unresolved:booleanValue -->
      <!-- TODO(p:ajax event=blur listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=booleanCheckBoxValue) bound to booleanValue: ajax_process_target_unresolved:booleanCheckBoxValue -->
      <!-- TODO(p:ajax event=blur listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=stringSelectRadio) bound to booleanValue: ajax_process_target_unresolved:stringSelectRadio -->
      <!-- TODO(p:ajax event=blur listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=selectOneValue) bound to itemValue: ajax_process_target_unresolved:selectOneValue -->
      <!-- TODO(p:ajax event=blur listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=selectOneListValue) bound to d.itemValue: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action update=output) bound to offset:7969: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;sig&#39;).clear()) bound to offset:8062: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;sig&#39;).clear()) bound to offset:8062: ajax_script_not_carried:onclick -->
      <!-- TODO(p:ajax event= listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=txtSlider) bound to doubleValue: ajax_process_target_unresolved:txtSlider -->
      <!-- TODO(p:ajax event=blur listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=integerSpinnerValue) bound to d.intValue: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=txtTextEditorValue) bound to d.longTextValue: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=booleanTriStateCheckBox) bound to d.booleanValue: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=) bound to d.dateValue: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=txtInputTextShortText) bound to shortTextValue: ajax_process_target_unresolved:txtInputTextShortText -->
      <!-- TODO(p:ajax event=blur listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=txtInputTextLongText) bound to longTextValue: ajax_process_target_unresolved:txtInputTextLongText -->
      <!-- TODO(p:ajax event=blur listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=txtInputNumberLong) bound to d.longValue: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=txtInputNumberDouble) bound to d.doubleValue: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=txtInputNumberInteger) bound to d.intValue: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rate listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=ratingInputNumberInteger) bound to d.intValue: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=cancel listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=ratingInputNumberInteger) bound to d.intValue: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=booleanValue) bound to booleanValue: ajax_process_target_unresolved:booleanValue -->
      <!-- TODO(p:ajax event=blur listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=booleanCheckBoxValue) bound to booleanValue: ajax_process_target_unresolved:booleanCheckBoxValue -->
      <!-- TODO(p:ajax event=blur listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=stringSelectRadio) bound to booleanValue: ajax_process_target_unresolved:stringSelectRadio -->
      <!-- TODO(p:ajax event=blur listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=selectOneValue) bound to itemValue: ajax_process_target_unresolved:selectOneValue -->
      <!-- TODO(p:ajax event=blur listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=selectOneListValue) bound to d.itemValue: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action update=output) bound to offset:17595: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;sig&#39;).clear()) bound to offset:17692: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;sig&#39;).clear()) bound to offset:17692: ajax_script_not_carried:onclick -->
      <!-- TODO(p:ajax event= listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=txtSlider) bound to doubleValue: ajax_process_target_unresolved:txtSlider -->
      <!-- TODO(p:ajax event=blur listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=integerSpinnerValue) bound to d.intValue: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=txtTextEditorValue) bound to d.longTextValue: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;captureComponentController.saveByAjax(d)&#125; process=booleanTriStateCheckBox) bound to d.booleanValue: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=) bound to d.dateValue: ajax_owner_not_emitted -->
    </form>
  `,
})
export class Dataentry1Component {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-emr-dataentry-dataentry-1-xhtml');
  }
}
