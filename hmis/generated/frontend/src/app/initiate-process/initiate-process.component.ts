import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-initiate-process',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="startProcessInstance()">
      <table class="ui-panelgrid">
        <tbody>
          <tr>
            <td class="ui-panelgrid-cell"><label>Select Process</label></td>
            <td class="ui-panelgrid-cell">
              <!-- TODO(ui_text): label_not_extracted -->
              <select id="processDefinition" formControlName="processDefinition">
                <option [ngValue]="null">Select</option>
                @for (item of processDefinitionsOptions(); track $index) {
                  <option [ngValue]="item.value">{{ item.label }}</option>
                }
              </select>
              <!-- TODO(widget-attributes): attributes bound to processDefinition not reproduced: class, filter, filterMatchMode -->
            </td>
            <td class="ui-panelgrid-cell">
              <button type="submit" [disabled]="submitting()">Start </button>
            </td>
          </tr>
        </tbody>
      </table>
    </form>
  `,
})
export class InitiateProcessComponent {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<ProcessDefinition>); not extracted yet
  protected readonly processDefinitionsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    processDefinition: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  constructor(private readonly fb: FormBuilder) {}

  protected startProcessInstance(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:as_string_shape: processController.startProcessInstance
    // business logic not yet extracted for startProcessInstance — see eir::uir's module docs
    console.warn("startProcessInstance: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/resources/ezcomp/process/initiate_process.xhtml)
    this.submitting.set(false);
  }
}
