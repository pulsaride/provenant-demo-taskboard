import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ApiKeyControllerApi } from '../api/api-key-controller.api';
import { ApiKeyControllerCurrentView, ApiKeyControllerItemsView } from '../api/models';

@Component({
  selector: 'app-user-api-key',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="saveSelected()" data-legacy-body>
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
        <div class="ui-growl ui-widget">
          @for (message of facesMessages.list(); track $index) {
            <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
              <div class="ui-growl-item">
                <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
              </div>
            </div>
          }
        </div>
        <!-- TODO(ui_text): layout_attributes_unsupported:layout -->
        <!-- TODO(ui_text): layout_attributes_unsupported:facet -->
        <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
        <label>Key Name</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="keyType" formControlName="keyType">
          @for (item of apiKeyTypesOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to keyType not reproduced: class, validation_message:requiredMessage -->
        <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
        <label>Key Value</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="keyValue" type="text" formControlName="keyValue" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to keyValue not reproduced: validation_message:requiredMessage -->
        <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
        <label>Date of Expiary</label>
        <!-- TODO(widget): p:calendar bound to dateOfExpiary not emitted: widget_type_unproven (inputStyleClass) -->
        <button type="submit" [disabled]="submitting()">Add Key</button>
        <div>
          <label>My Active API Keys</label>
        </div>
        <table>
          <thead>
            <tr>
              <th>Key Name</th>
              <th>Key Value</th>
              <th>Expiary (dd-MM-yyyy)</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            @for (i of apiKeyController.items; track $index) {
              <tr>
                <td>
      <!-- TODO(widget): element bound to apiKeyController.items not emitted: not_modelled_in_repeat -->
                </td>
                <td>
      <!-- TODO(widget): element bound to apiKeyController.items not emitted: not_modelled_in_repeat -->
                </td>
                <td>
      <!-- TODO(widget): element bound to apiKeyController.items not emitted: not_modelled_in_repeat -->
                </td>
                <td>
      <!-- TODO(widget): p:command bound to delete not emitted: row_command_not_carried:property_action_listener -->
                    <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener -->
                </td>
              </tr>
            }
          </tbody>
        </table>
      }
    </form>
  `,
})
export class UserApiKeyComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly apiKeyTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    keyType: [null, [Validators.required]], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    keyValue: ['', [Validators.required]],
  });


  protected apiKeyController: { current: ApiKeyControllerCurrentView | null; apiKeyTypes: Record<string, string>[]; items: ApiKeyControllerItemsView[] } = { current: null, apiKeyTypes: [], items: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly apiKeyControllerApi: ApiKeyControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-user-api-key-xhtml');
    this.apiKeyControllerApi.getCurrent().subscribe({
      next: (value) => { this.apiKeyController.current = value; if (value) { this.form.patchValue(value as unknown as typeof this.form.value); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('apiKeyController.current', error); },
    });
    this.apiKeyControllerApi.getApiKeyTypes().subscribe({
      next: (value) => { this.apiKeyController.apiKeyTypes = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('apiKeyController.apiKeyTypes', error); },
    });
    this.apiKeyControllerApi.getItems().subscribe({
      next: (value) => { this.apiKeyController.items = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('apiKeyController.items', error); },
    });
    this.apiKeyControllerApi.getApiKeyTypes().subscribe({
      next: (value) => { this.apiKeyTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('apiKeyController.apiKeyTypes items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('keyType', this.apiKeyTypesOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected saveSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:current.dateOfExpiary:widget_type_unproven: apiKeyController.saveSelected
    // business logic not yet extracted for saveSelected — see eir::uir's module docs
    console.warn("saveSelected: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
