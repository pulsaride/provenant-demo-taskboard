import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';

@Component({
  selector: 'app-user-routes',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="addDepartmentForUser()" data-legacy-body>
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520') && gates.gate('g1526')) {
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <label>User</label>
        <label>:</label>
        <!-- TODO(widget): p:autoComplete bound to selectedUser not emitted: entity_converter_not_proven:source_shape -->
        <label>:</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="currentInstitution" type="text" formControlName="currentInstitution" />
        <!-- TODO(widget-attributes): attributes bound to currentInstitution not reproduced: class, inputStyleClass -->
        <label>:</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="currentDepartment" formControlName="currentDepartment">
          <option [ngValue]="null">Please select a Route</option>
          <!-- TODO(options): not emitted: item_attributes_unsupported -->
        </select>
        <!-- TODO(widget-attributes): attributes bound to currentDepartment not reproduced: class, filter, filterMatchMode -->
        <button type="submit" [disabled]="submitting()">Add</button>
      <!-- TODO(widget): p:dataTable bound to userDepartmentController.items not emitted: endpoint_not_available -->
      }
      <!-- TODO(f:ajax event=itemSelect process=user update=ins2) bound to webUserController.completeUser: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect process=&#64;this update=somDept) bound to currentInstitution: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:commandButton class=w-100 my-2 ui-button-warning event=action process=btnAddDepartments somDept update=tblUserDepartment msg somDept) bound to userDepartmentController.addDepartmentForUser: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action process=btnRemove :#&#123;p:resolveFirstComponentWithId(&#39;tblUserDepartment&#39;,view).clientId&#125; update=:#&#123;p:resolveFirstComponentWithId(&#39;tblUserDepartment&#39;,view).clientId&#125;) bound to userDepartmentController.delete: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class UserRoutesComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    currentInstitution: [''],
    currentDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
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
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-admin-users-user-routes-xhtml');
  }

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
