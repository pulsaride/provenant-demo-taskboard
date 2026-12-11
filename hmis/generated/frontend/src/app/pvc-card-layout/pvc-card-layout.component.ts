import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';

@Component({
  selector: 'app-pvc-card-layout',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
        <div class="ui-growl ui-widget" id="messages">
          @for (message of facesMessages.list(); track $index) {
            <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
              <div class="ui-growl-item">
                <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-growl' + '-detail'">{{ message.detail }}</span>}</div>
              </div>
            </div>
          }
        </div>
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">PVC Card Layout</span></div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <!-- TODO(widget): p:inputNumber bound to widthMm not emitted: widget_not_proven -->
            <!-- TODO(widget): p:inputNumber bound to heightMm not emitted: widget_not_proven -->
            <!-- TODO(widget): p:inputNumber bound to marginMm not emitted: widget_not_proven -->
            <!-- TODO(widget): p:inputNumber bound to pageWidthMm not emitted: widget_not_proven -->
            <!-- TODO(widget): p:inputNumber bound to pageHeightMm not emitted: widget_not_proven -->
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="rotationDeg" formControlName="rotationDeg">
              <option [ngValue]="0">0 (as drawn)</option>
              <option [ngValue]="90">90 clockwise</option>
              <option [ngValue]="180">180</option>
              <option [ngValue]="270">270 clockwise</option>
            </select>
            <!-- TODO(widget): p:inputNumber bound to cardLeftMm not emitted: widget_not_proven -->
            <!-- TODO(widget): p:inputNumber bound to cardTopMm not emitted: widget_not_proven -->
            <!-- TODO(ui_text): table_source_not_modelled -->
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="frontUrlInput" type="text" formControlName="frontUrlInput" />
            <button type="button" (click)="saveFrontBackgroundUrl()" [disabled]="submitting()">Save Background URL</button>
            <button type="button" class="ui-button-success" (click)="saveFrontLayout()" [disabled]="submitting()">Save Front Layout</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <!-- TODO(widget): p:inputNumber bound to widthMm not emitted: widget_not_proven -->
            <!-- TODO(widget): p:inputNumber bound to heightMm not emitted: widget_not_proven -->
            <!-- TODO(widget): p:inputNumber bound to marginMm not emitted: widget_not_proven -->
            <!-- TODO(widget): p:inputNumber bound to pageWidthMm not emitted: widget_not_proven -->
            <!-- TODO(widget): p:inputNumber bound to pageHeightMm not emitted: widget_not_proven -->
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="rotationDeg" formControlName="rotationDeg">
              <option [ngValue]="0">0 (as drawn)</option>
              <option [ngValue]="90">90 clockwise</option>
              <option [ngValue]="180">180</option>
              <option [ngValue]="270">270 clockwise</option>
            </select>
            <!-- TODO(widget): p:inputNumber bound to cardLeftMm not emitted: widget_not_proven -->
            <!-- TODO(widget): p:inputNumber bound to cardTopMm not emitted: widget_not_proven -->
            <!-- TODO(ui_text): table_source_not_modelled -->
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="backUrlInput" type="text" formControlName="backUrlInput" />
            <button type="button" (click)="saveBackBackgroundUrl()" [disabled]="submitting()">Save Background URL</button>
            <button type="button" class="ui-button-success" (click)="saveBackLayout()" [disabled]="submitting()">Save Back Layout</button>
            <!-- TODO(ui_text): component_library_not_modelled -->
          </div>
        </div>
      }
      <!-- TODO(p:ajax event=tabChange) bound to offset:831: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= update=&#64;form) bound to pvcCardLayoutController.front.widthMm: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= update=&#64;form) bound to pvcCardLayoutController.front.heightMm: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= update=&#64;form) bound to pvcCardLayoutController.front.marginMm: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= update=&#64;form) bound to pvcCardLayoutController.front.pageWidthMm: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= update=&#64;form) bound to pvcCardLayoutController.front.pageHeightMm: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= update=&#64;form) bound to rotationDeg: ajax_update_search_expression:&#64;form -->
      <!-- TODO(p:ajax event= update=&#64;form) bound to pvcCardLayoutController.front.cardLeftMm: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= update=&#64;form) bound to pvcCardLayoutController.front.cardTopMm: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= update=&#64;form) bound to offset:5426: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= update=&#64;form) bound to offset:5814: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= update=&#64;form) bound to offset:6181: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= update=&#64;form) bound to offset:6555: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= update=&#64;form) bound to offset:6930: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= update=&#64;form) bound to offset:7311: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= update=&#64;form) bound to offset:7659: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= update=&#64;form) bound to offset:8016: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= update=&#64;form) bound to frontUrlInput: ajax_update_search_expression:&#64;form -->
      <!-- TODO(p:commandButton event=action update=&#64;form) bound to pvcCardLayoutController.saveFrontBackgroundUrl: ajax_update_search_expression:&#64;form -->
      <!-- TODO(p:commandButton event=action update=&#64;form) bound to pvcCardLayoutController.saveFrontLayout: ajax_update_search_expression:&#64;form -->
      <!-- TODO(p:ajax event= update=&#64;form) bound to pvcCardLayoutController.back.widthMm: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= update=&#64;form) bound to pvcCardLayoutController.back.heightMm: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= update=&#64;form) bound to pvcCardLayoutController.back.marginMm: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= update=&#64;form) bound to pvcCardLayoutController.back.pageWidthMm: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= update=&#64;form) bound to pvcCardLayoutController.back.pageHeightMm: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= update=&#64;form) bound to rotationDeg: ajax_update_search_expression:&#64;form -->
      <!-- TODO(p:ajax event= update=&#64;form) bound to pvcCardLayoutController.back.cardLeftMm: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= update=&#64;form) bound to pvcCardLayoutController.back.cardTopMm: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= update=&#64;form) bound to offset:15117: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= update=&#64;form) bound to offset:15505: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= update=&#64;form) bound to offset:15872: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= update=&#64;form) bound to offset:16246: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= update=&#64;form) bound to offset:16621: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= update=&#64;form) bound to offset:17002: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= update=&#64;form) bound to offset:17350: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= update=&#64;form) bound to offset:17707: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= update=&#64;form) bound to backUrlInput: ajax_update_search_expression:&#64;form -->
      <!-- TODO(p:commandButton event=action update=&#64;form) bound to pvcCardLayoutController.saveBackBackgroundUrl: ajax_update_search_expression:&#64;form -->
      <!-- TODO(p:commandButton event=action update=&#64;form) bound to pvcCardLayoutController.saveBackLayout: ajax_update_search_expression:&#64;form -->
    </form>
  `,
})
export class PvcCardLayoutComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    rotationDeg: [0],
    frontUrlInput: [''],
    backUrlInput: [''],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-admin-institutions-pvc-card-layout-xhtml');
  }

  protected saveFrontBackgroundUrl(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: pvcCardLayoutController.saveFrontBackgroundUrl
    // business logic not yet extracted for saveFrontBackgroundUrl — see eir::uir's module docs
    console.warn("saveFrontBackgroundUrl: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveFrontLayout(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: pvcCardLayoutController.saveFrontLayout
    // business logic not yet extracted for saveFrontLayout — see eir::uir's module docs
    console.warn("saveFrontLayout: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveBackBackgroundUrl(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: pvcCardLayoutController.saveBackBackgroundUrl
    // business logic not yet extracted for saveBackBackgroundUrl — see eir::uir's module docs
    console.warn("saveBackBackgroundUrl: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveBackLayout(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: pvcCardLayoutController.saveBackLayout
    // business logic not yet extracted for saveBackLayout — see eir::uir's module docs
    console.warn("saveBackLayout: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
