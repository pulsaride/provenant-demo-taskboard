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
import { LoanControllerApi } from '../api/loan-controller.api';
import { LoanControllerDeleteRequest, LoanControllerPrepareAddRequest, LoanControllerSaveSelectedRequest } from '../api/models';

@Component({
  selector: 'app-hr-staff-loan-1',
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Manage Area</span></div>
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
                                        <!-- TODO(widget): p:selectOneListbox bound to current not emitted: widget_not_proven -->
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
                                    <tr>
                                      <td>Interest Rate</td>
                                      <td>
                                        <!-- TODO(ui_text): label_not_extracted -->
                                        <input id="interestRate" type="text" formControlName="interestRate" />
                                        <!-- TODO(widget-attributes): attributes bound to interestRate not reproduced: autocomplete -->
                                      </td>
                                    </tr>
                                    <tr>
                                      <td>Fixed Deduction</td>
                                      <td>
                                        <!-- TODO(ui_text): label_not_extracted -->
                                        <input id="fixedDeduction" type="text" formControlName="fixedDeduction" />
                                        <!-- TODO(widget-attributes): attributes bound to fixedDeduction not reproduced: autocomplete -->
                                      </td>
                                    </tr>
                                    <tr>
                                      <td>Loan Value</td>
                                      <td>
                                        <!-- TODO(ui_text): label_not_extracted -->
                                        <input id="loanValue" type="text" formControlName="loanValue" />
                                        <!-- TODO(widget-attributes): attributes bound to loanValue not reproduced: autocomplete -->
                                      </td>
                                    </tr>
                                    <tr>
                                      <td><label>Calculation Type </label></td>
                                      <td>
                                        <!-- TODO(ui_text): label_not_extracted -->
                                        <select id="interestCalculationType" formControlName="interestCalculationType">
                                          <option [ngValue]="null">Please Select Calculation Type</option>
                                          @for (item of interestCalculationTypesOptions(); track $index) {
                                            <option [ngValue]="item.value">{{ item.label }}</option>
                                          }
                                        </select>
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
      <!-- TODO(f:ajax event= process=lstSelect update=gpDetail) bound to loanController.current: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event= process= update=btnAdd  btnDelete btnSave   lstSelect gpDetail detailFocus) bound to loanController.prepareAdd: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= process=gpDetail update=btnAdd  btnDelete btnSave   lstSelect gpDetail selectFocus) bound to loanController.saveSelected: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class HrStaffLoan1Component implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly interestCalculationTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    name: [''],
    interestRate: [0],
    fixedDeduction: [0],
    loanValue: [0],
    interestCalculationType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected loanController: { interestCalculationTypes: Record<string, string>[] } = { interestCalculationTypes: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly loanControllerApi: LoanControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-hr-hr-staff-loan-1-xhtml');
    this.loanControllerApi.getInterestCalculationTypes().subscribe({
      next: (value) => { this.loanController.interestCalculationTypes = value;  },
      error: (error: unknown) => { console.error('loanController.interestCalculationTypes', error); },
    });
    this.loanControllerApi.getInterestCalculationTypes().subscribe({
      next: (value) => { this.interestCalculationTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('loanController.interestCalculationTypes items', error); },
    });
  }

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentFixedDeduction: this.form.getRawValue().fixedDeduction, currentInterestCalculationType: this.form.getRawValue().interestCalculationType, currentInterestRate: this.form.getRawValue().interestRate, currentLoanValue: this.form.getRawValue().loanValue, currentName: this.form.getRawValue().name } as unknown as LoanControllerPrepareAddRequest;
    this.loanControllerApi.prepareAdd(body).subscribe({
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
    const body = { currentFixedDeduction: this.form.getRawValue().fixedDeduction, currentInterestCalculationType: this.form.getRawValue().interestCalculationType, currentInterestRate: this.form.getRawValue().interestRate, currentLoanValue: this.form.getRawValue().loanValue, currentName: this.form.getRawValue().name } as unknown as LoanControllerDeleteRequest;
    this.loanControllerApi.delete(body).subscribe({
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
    const body = { currentFixedDeduction: this.form.getRawValue().fixedDeduction, currentInterestCalculationType: this.form.getRawValue().interestCalculationType, currentInterestRate: this.form.getRawValue().interestRate, currentLoanValue: this.form.getRawValue().loanValue, currentName: this.form.getRawValue().name } as unknown as LoanControllerSaveSelectedRequest;
    this.loanControllerApi.saveSelected(body).subscribe({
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
