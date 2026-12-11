import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { UserIconControllerApi } from '../api/user-icon-controller.api';
import { UserIconControllerFillIconTreeSelectionsRequest, UserIconControllerSaveIconsFromTreeRequest, UserIconControllerSetDepartmentToLoggedUserRequest, UserIconControllerUserView } from '../api/models';

@Component({
  selector: 'app-user-icons-tree',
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520') && gates.gate('g1526')) {
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <label>User Name</label>
        <span>{{ displayValues.name }}</span>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="department" formControlName="department">
          <option [ngValue]="null">Select</option>
          @for (item of departmentsOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to department not reproduced: class, filter, placeholder -->
        <button type="button" (click)="setDepartmentToLoggedUser()" [disabled]="submitting()">setDepartmentToLoggedUser</button>
        <!-- TODO(ui_text): command_text_not_extracted -->
        <button type="button" (click)="fillIconTreeSelections()" [disabled]="submitting()">List Icons</button>
        <button type="button" (click)="saveIconsFromTree()" [disabled]="submitting()">Save Icons</button>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="iconSearchText" type="text" formControlName="iconSearchText" (keyup)="ajax_iconSearchText_keyup()" class="m-1" />
        <!-- TODO(widget-attributes): attributes bound to iconSearchText not reproduced: autocomplete -->
        <!-- TODO(widget): p:tree bound to rootIconTreeNode not emitted: widget_not_proven -->
      }
      <!-- TODO(p:commandButton class=ui-button-success event=action update=cmbDepartment) bound to userIconController.setDepartmentToLoggedUser: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;userIconController.filterIcons&#125; oncomplete=PF(&#39;iconTreeWidget&#39;).filter() process=&#64;this update=iconTree) bound to iconSearchText: ajax_script_not_carried:oncomplete -->
    </form>
  `,
})
export class UserIconsTreeComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly departmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string } = { name: '' };
  protected readonly form = this.fb.nonNullable.group({
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    iconSearchText: [''],
  });


  protected userIconController: { user: UserIconControllerUserView | null; departments: Record<string, string>[]; iconSearchText: string | null } = { user: null, departments: [], iconSearchText: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly userIconControllerApi: UserIconControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-admin-users-user-icons-tree-xhtml');
    this.userIconControllerApi.getUser().subscribe({
      next: (value) => { this.userIconController.user = value;  },
      error: (error: unknown) => { console.error('userIconController.user', error); },
    });
    this.userIconControllerApi.getDepartments().subscribe({
      next: (value) => { this.userIconController.departments = value;  },
      error: (error: unknown) => { console.error('userIconController.departments', error); },
    });
    this.userIconControllerApi.getIconSearchText().subscribe({
      next: (value) => { this.userIconController.iconSearchText = value; if (value != null) { this.form.patchValue({ iconSearchText: value }); } },
      error: (error: unknown) => { console.error('userIconController.iconSearchText', error); },
    });
    this.userIconControllerApi.getDepartments().subscribe({
      next: (value) => { this.departmentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('userIconController.departments items', error); },
    });
  }

  protected setDepartmentToLoggedUser(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: userIconController.setDepartmentToLoggedUser
    // business logic not yet extracted for setDepartmentToLoggedUser — see eir::uir's module docs
    console.warn("setDepartmentToLoggedUser: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillIconTreeSelections(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { department: this.form.getRawValue().department, iconSearchText: this.form.getRawValue().iconSearchText } as unknown as UserIconControllerFillIconTreeSelectionsRequest;
    this.userIconControllerApi.fillIconTreeSelections(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillIconTreeSelections', error);
        this.submitting.set(false);
      },
    });
  }

  protected saveIconsFromTree(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { department: this.form.getRawValue().department, iconSearchText: this.form.getRawValue().iconSearchText } as unknown as UserIconControllerSaveIconsFromTreeRequest;
    this.userIconControllerApi.saveIconsFromTree(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('saveIconsFromTree', error);
        this.submitting.set(false);
      },
    });
  }

  protected ajax_iconSearchText_keyup(): void {
    if (this.form.controls['iconSearchText'].invalid) {
      this.form.controls['iconSearchText'].markAsTouched();
      return;
    }
    const body: string = this.form.getRawValue().iconSearchText;
    this.userIconControllerApi.filterIcons(body).subscribe({
      next: () => {
        this.reload_iconTree();
      },
      error: (error: unknown) => {
        console.error('filterIcons', error);
      },
    });
  }

  private reload_iconTree(): void {
  }
}
