import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-depts',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" (ngSubmit)="addDepartmentForUser()" data-legacy-body>
      <!-- TODO(ui_text): layout_attributes_unsupported:header -->
      <table>
        <tbody>
          <tr>
            <td><label>User</label></td>
            <td>
              <!-- TODO(widget): p:autoComplete bound to selectedUser not emitted: entity_converter_not_proven:source_shape -->
            </td>
          </tr>
        </tbody>
      </table>
      <table class="alignTop">
        <tbody>
          <tr>
            <td>
              <table>
                <tbody>
                  <tr>
                    <td>Institution</td>
                    <td>
                      <!-- TODO(ui_text): label_not_extracted -->
                      <select id="currentInstitution" formControlName="currentInstitution">
                        <option [ngValue]="null">Please select an institutie</option>
                        @for (item of itemsOptions(); track $index) {
                          <option [ngValue]="item.value">{{ item.label }}</option>
                        }
                      </select>
                    </td>
                  </tr>
                  <tr>
                    <td>Department</td>
                    <td>
                      <!-- TODO(ui_text): label_not_extracted -->
                      <select id="currentDepartment" formControlName="currentDepartment">
                        <option [ngValue]="null">Please select a Department</option>
                        @for (item of currentInsDepartmentsOptions(); track $index) {
                          <option [ngValue]="item.value">{{ item.label }}</option>
                        }
                      </select>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <button type="submit" [disabled]="submitting()">Add</button>
                    </td>
                    <td></td>
                  </tr>
                </tbody>
              </table>
            </td>
            <td>
              <!-- TODO(ui_text): layout_incomplete_row -->
              <div class="ui-panel">
                <div class="ui-panel-titlebar"><span class="ui-panel-title">Departments allowed for this user</span></div>
                <div class="ui-panel-content">
      <!-- TODO(widget): p:dataTable bound to userDepartmentController.items not emitted: endpoint_not_available -->
                </div>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
      <button type="button" routerLink="/webapp-dev-index">webapp-dev-index</button>
      <!-- TODO(f:ajax event=itemSelect process=user update=ins) bound to webUserController.completeUser: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change process=ins2 update=dept2) bound to currentInstitution: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class DeptsComponent {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Department>); not extracted yet
  protected readonly currentInsDepartmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    currentInstitution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    currentDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  constructor(private readonly fb: FormBuilder) {}

  protected addDepartmentForUser(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: userDepartmentController.addDepartmentForUser
    // business logic not yet extracted for addDepartmentForUser — see eir::uir's module docs
    console.warn("addDepartmentForUser: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
