import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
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
import { TheatreControllerApi } from '../api/theatre-controller.api';
import { TheatreControllerDeleteRequest, TheatreControllerPrepareAddRequest, TheatreControllerSaveSelectedRequest } from '../api/models';

@Component({
  selector: 'app-theatre',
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
        <div class="ui-growl ui-widget">
          @for (message of facesMessages.list(); track $index) {
            <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
              <div class="ui-growl-item">
                <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
              </div>
            </div>
          }
        </div>
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Manage Theatre</span></div>
          <div class="ui-panel-content">
            <table>
              <!-- TODO(ui_text): layout_id_not_carried -->
              <tbody>
                <tr>
                  <td>
                    <table>
                      <!-- TODO(ui_text): layout_id_not_carried -->
                      <tbody>
                        <tr>
                          <td>
                            <div class="ui-panel">
                              <div class="ui-panel-content">
                                <table>
                                  <!-- TODO(ui_text): layout_id_not_carried -->
                                  <tbody>
                                    <tr>
                                      <td>
                                        <!-- TODO(ui_text): label_not_extracted -->
                                        <select id="current" formControlName="current">
                                          @for (item of itemsOptions(); track $index) {
                                            <option [ngValue]="item.value">{{ item.label }}</option>
                                          }
                                        </select>
                                        <!-- TODO(widget-attributes): attributes bound to current not reproduced: size -->
                                      </td>
                                    </tr>
                                  </tbody>
                                </table>
                                <!-- TODO(ui_text): layout_incomplete_row -->
                                <button type="button" class="buttons" (click)="prepareAdd()" [disabled]="submitting()">Add </button>
                                <button type="button" (click)="delete()" [disabled]="submitting()">Delete </button>
                              </div>
                            </div>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </td>
                  <td>
                    <div class="ui-panel">
                      <div class="ui-panel-content">
                        <table>
                          <!-- TODO(ui_text): layout_id_not_carried -->
                          <tbody>
                            <tr>
                              <td>
                                <table>
                                  <!-- TODO(ui_text): layout_id_not_carried -->
                                  <tbody>
                                    <tr>
                                      <td>Name</td>
                                      <td>
                                        <!-- TODO(ui_text): label_not_extracted -->
                                        <input id="name" type="text" formControlName="name" />
                                        <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
                                      </td>
                                    </tr>
                                  </tbody>
                                </table>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <!-- TODO(ui_text): layout_incomplete_row -->
                                <button type="button" class="buttons" (click)="saveSelected()" [disabled]="submitting()">Save </button>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      }
      <!-- TODO(f:ajax event= process=lstSelect update=gpDetail) bound to current: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= process= update=btnAdd  btnDelete btnSave   lstSelect gpDetail detailFocus) bound to theatreController.prepareAdd: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= process=gpDetail update=btnAdd  btnDelete btnSave   lstSelect gpDetail selectFocus) bound to theatreController.saveSelected: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class TheatreComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    current: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    name: [''],
  });


  protected theatreController: { items: Record<string, string>[] } = { items: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly theatreControllerApi: TheatreControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-theatre-xhtml');
    this.theatreControllerApi.getItems().subscribe({
      next: (value) => { this.theatreController.items = value;  },
      error: (error: unknown) => { console.error('theatreController.items', error); },
    });
    this.theatreControllerApi.getItems().subscribe({
      next: (value) => { this.itemsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('theatreController.items items', error); },
    });
  }

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { current: this.form.getRawValue().current, currentName: this.form.getRawValue().name } as unknown as TheatreControllerPrepareAddRequest;
    this.theatreControllerApi.prepareAdd(body).subscribe({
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
    const body = { current: this.form.getRawValue().current, currentName: this.form.getRawValue().name } as unknown as TheatreControllerDeleteRequest;
    this.theatreControllerApi.delete(body).subscribe({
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

  protected saveSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { current: this.form.getRawValue().current, currentName: this.form.getRawValue().name } as unknown as TheatreControllerSaveSelectedRequest;
    this.theatreControllerApi.saveSelected(body).subscribe({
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
