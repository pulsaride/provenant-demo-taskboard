import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { EnumControllerApi } from '../api/enum-controller.api';
import { PhDateControllerApi } from '../api/ph-date-controller.api';
import { PhDateControllerDeleteRequest, PhDateControllerPrepareAddRequest, PhDateControllerSaveSelectedRequest } from '../api/models';

@Component({
  selector: 'app-hr-ph-date',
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <button type="button" class="w-25 ui-button-success" (click)="prepareAdd()" [disabled]="submitting()">Add</button>
      <button type="button" class="ui-button-danger w-25 mx-1" (click)="delete()" [disabled]="submitting()">Delete</button>
      <!-- TODO(widget): p:selectOneListbox bound to current not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="w-100 mx-4" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <label for="phType">Select Day Type</label>
      <select id="phType" formControlName="phType">
        @for (item of dayTypesForPhOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to phType not reproduced: class -->
      <label for="phDate">Holiday</label>
      <input id="phDate" type="text" formControlName="phDate" />
      <!-- TODO(widget-attributes): attributes bound to phDate not reproduced: class, inputStyleClass, pattern -->
      <button type="button" class="w-25 ui-button-warning mt-4" (click)="saveSelected()" [disabled]="submitting()">Save</button>
      <!-- TODO(f:ajax event= process=&#64;this update=gpDetail btnDelete) bound to phDateController.current: ajax_owner_not_emitted -->
    </form>
  `,
})
export class HrPhDateComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly dayTypesForPhOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    name: [''],
    phType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    phDate: [null as string | null],
  });


  protected enumController: { dayTypesForPh: Record<string, string>[] } = { dayTypesForPh: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly phDateControllerApi: PhDateControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.enumControllerApi.getDayTypesForPh().subscribe({
      next: (value) => { this.enumController.dayTypesForPh = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.dayTypesForPh', error); },
    });
    this.enumControllerApi.getDayTypesForPh().subscribe({
      next: (value) => { this.dayTypesForPhOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.dayTypesForPh items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('phType', this.dayTypesForPhOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentName: this.form.getRawValue().name, currentPhDate: this.form.getRawValue().phDate, currentPhType: this.form.getRawValue().phType } as unknown as PhDateControllerPrepareAddRequest;
    this.phDateControllerApi.prepareAdd(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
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
    const body = { currentName: this.form.getRawValue().name, currentPhDate: this.form.getRawValue().phDate, currentPhType: this.form.getRawValue().phType } as unknown as PhDateControllerDeleteRequest;
    this.phDateControllerApi.delete(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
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
    const body = { currentName: this.form.getRawValue().name, currentPhDate: this.form.getRawValue().phDate, currentPhType: this.form.getRawValue().phType } as unknown as PhDateControllerSaveSelectedRequest;
    this.phDateControllerApi.saveSelected(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('saveSelected', error);
        this.submitting.set(false);
      },
    });
  }
}
