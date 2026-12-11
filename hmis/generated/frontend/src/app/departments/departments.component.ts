import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { DepartmentControllerApi } from '../api/department-controller.api';

@Component({
  selector: 'app-departments',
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
      <div class="ui-growl ui-widget" id="growl">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-growl' + '-detail'">{{ message.detail }}</span>}</div>
            </div>
          </div>
        }
      </div>
      <button type="button" (click)="setFilterToActive()" [disabled]="submitting()">Active</button>
      <button type="button" (click)="setFilterToInactive()" [disabled]="submitting()">Inactive</button>
      <button type="button" (click)="setFilterToAll()" [disabled]="submitting()">All</button>
      <span>{{ displayValues.filterStatusDisplay }}</span>
      <!-- TODO(widget): p:dataTable bound to departmentController.items not emitted: table_attributes_unsupported (column:headerText, column:sortBy) -->
      <dialog id="provenant_confirm" #confirmDialog>
        <header>{{ confirmHeader }}</header>
        <p>{{ confirmMessage }}</p>
        <button type="button" (click)="answerConfirm(confirmDialog, true)">Yes</button>
        <button type="button" (click)="answerConfirm(confirmDialog, false)">No</button>
      </dialog>
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:hideEffect -->
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:showEffect -->
    </form>
  `,
})
export class DepartmentsComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { filterStatusDisplay: string } = { filterStatusDisplay: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected departmentController: { filterStatusDisplay: string | null } = { filterStatusDisplay: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly departmentControllerApi: DepartmentControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.departmentControllerApi.getFilterStatusDisplay().subscribe({
      next: (value) => { this.departmentController.filterStatusDisplay = value;  },
      error: (error: unknown) => { console.error('departmentController.filterStatusDisplay', error); },
    });
  }

  protected setFilterToActive(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.departmentControllerApi.setFilterToActive().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_departmentForm();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('setFilterToActive', error);
        this.submitting.set(false);
      },
    });
  }

  protected setFilterToInactive(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.departmentControllerApi.setFilterToInactive().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_departmentForm();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('setFilterToInactive', error);
        this.submitting.set(false);
      },
    });
  }

  protected setFilterToAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.departmentControllerApi.setFilterToAll().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_departmentForm();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('setFilterToAll', error);
        this.submitting.set(false);
      },
    });
  }

  private reload_departmentForm(): void {
    this.departmentControllerApi.getFilterStatusDisplay().subscribe({
      next: (value) => { this.departmentController.filterStatusDisplay = value;  },
      error: (error: unknown) => { console.error('departmentController.filterStatusDisplay', error); },
    });
  }

  protected confirmHeader = '';
  protected confirmMessage = '';
  private confirmed = '';

  /** Opens the confirmation of a command; Yes runs the command, No closes. */
  protected ask(dialog: HTMLDialogElement, header: string, message: string, command: string): void {
    this.confirmHeader = header;
    this.confirmMessage = message;
    this.confirmed = command;
    dialog.showModal();
  }

  protected answerConfirm(dialog: HTMLDialogElement, yes: boolean): void {
    dialog.close();
    const command = this.confirmed;
    this.confirmed = '';
    if (!yes) {
      return;
    }
    switch (command) {
      default:
        break;
    }
  }
}
