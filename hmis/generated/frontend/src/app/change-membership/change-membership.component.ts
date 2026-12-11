import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { PatientControllerApi } from '../api/patient-controller.api';

@Component({
  selector: 'app-change-membership',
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
        <div class="ui-panel" style="width: 100%">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Change Membership</span></div>
          <div class="ui-panel-content">
            <table style="width: 100%" class="alignTop">
              <tr>
                <td style="width: 10%">
                  <table class="ui-panelgrid">
                    <tbody>
                      <tr>
                        <td class="ui-panelgrid-cell">
                          <button type="button" (click)="listAllMembers()" [disabled]="submitting()">List All Members</button>
                        </td>
                      </tr>
                      <tr>
                        <td class="ui-panelgrid-cell">
                          <button type="button" (click)="listAllPatients()" [disabled]="submitting()">List All Persons</button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </td>
                <td style="width: 90%">
                  <table class="ui-panelgrid">
                    <tbody>
                      <tr>
                        <td class="ui-panelgrid-cell"><label>New Membership Scheme</label></td>
                        <td class="ui-panelgrid-cell">
                          <!-- TODO(ui_text): label_not_extracted -->
                          <select id="membershipScheme" formControlName="membershipScheme">
                            <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
                          </select>
                        </td>
                        <td class="ui-panelgrid-cell">
                          <button type="button" (click)="changeMembershipOfSelectedPersons()" [disabled]="submitting()">Update Membership for Selected</button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
      <!-- TODO(widget): p:dataTable bound to patientController.items not emitted: table_attributes_unsupported (column:selectionBox, column:sortBy, selection, selectionMode) -->
                </td>
              </tr>
            </table>
          </div>
        </div>
      }
    </form>
  `,
})
export class ChangeMembershipComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    membershipScheme: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly patientControllerApi: PatientControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-admin-pricing-membership-change-membership-xhtml');
  }

  protected listAllMembers(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientControllerApi.listAllMembers().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('listAllMembers', error);
        this.submitting.set(false);
      },
    });
  }

  protected listAllPatients(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientControllerApi.listAllPatients().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('listAllPatients', error);
        this.submitting.set(false);
      },
    });
  }

  protected changeMembershipOfSelectedPersons(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: patientController.changeMembershipOfSelectedPersons
    // business logic not yet extracted for changeMembershipOfSelectedPersons — see eir::uir's module docs
    console.warn("changeMembershipOfSelectedPersons: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
