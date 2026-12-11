import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { InvestigationControllerApi } from '../api/investigation-controller.api';
import { InvestigationControllerInvestigationDtosView } from '../api/models';

@Component({
  selector: 'app-lab-investigation-list-for-developers',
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
      <div class="ui-growl ui-widget">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
            </div>
          </div>
        }
      </div>
      <button type="button" class="ui-button-danger me-2" (click)="deleteSelectedItems()" [disabled]="submitting()">Delete Selected</button>
      <button type="button" class="ui-button-warning me-2" (click)="unDeleteSelectedItems()" [disabled]="submitting()">Un-Delete Selected</button>
      <button type="button" class="ui-button-success me-2" (click)="markSelectedActive()" [disabled]="submitting()">Active Selected</button>
      <button type="button" class="ui-button-secondary me-2" (click)="markSelectedInactive()" [disabled]="submitting()">Inactive Selected</button>
      <button type="button" class="ui-button-info me-2" (click)="convertSelectedInvestigationsToServices()" [disabled]="submitting()">Convert Selected to Services</button>
      <!-- TODO(widget): p:dataTable bound to investigationController.investigationDtos not emitted: table_attributes_unsupported (column:selectionBox, column:sortBy, filterBy, selection, selectionMode) -->
    </form>
  `,
})
export class LabInvestigationListForDevelopersComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected investigationController: { investigationDtos: InvestigationControllerInvestigationDtosView[] } = { investigationDtos: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly investigationControllerApi: InvestigationControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.investigationControllerApi.getInvestigationDtos().subscribe({
      next: (value) => { this.investigationController.investigationDtos = value;  },
      error: (error: unknown) => { console.error('investigationController.investigationDtos', error); },
    });
  }

  protected deleteSelectedItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationControllerApi.deleteSelectedItems().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('deleteSelectedItems', error);
        this.submitting.set(false);
      },
    });
  }

  protected unDeleteSelectedItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationControllerApi.unDeleteSelectedItems().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('unDeleteSelectedItems', error);
        this.submitting.set(false);
      },
    });
  }

  protected markSelectedActive(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationControllerApi.markSelectedActive().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('markSelectedActive', error);
        this.submitting.set(false);
      },
    });
  }

  protected markSelectedInactive(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationControllerApi.markSelectedInactive().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('markSelectedInactive', error);
        this.submitting.set(false);
      },
    });
  }

  protected convertSelectedInvestigationsToServices(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationControllerApi.convertSelectedInvestigationsToServices().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('convertSelectedInvestigationsToServices', error);
        this.submitting.set(false);
      },
    });
  }
}
