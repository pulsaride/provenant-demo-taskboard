import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { ConversationContext } from '../api/conversation';
import { SalaryCycleControllerApi } from '../api/salary-cycle-controller.api';
import { SalaryCycleControllerDeleteRequest, SalaryCycleControllerListAllSalaryCyclesRequest, SalaryCycleControllerPrepareAddRequest, SalaryCycleControllerSaveSelectedRequest } from '../api/models';

@Component({
  selector: 'app-hr-salary-cycle',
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
      <button type="button" class="ui-button-warning" (click)="listAllSalaryCycles()" [disabled]="submitting()">Fill</button>
      <button type="button" class="ui-button-success" (click)="prepareAdd()" [disabled]="submitting()">Add</button>
      <button type="button" class="ui-button-danger" (click)="delete()" [disabled]="submitting()">Delete</button>
      <!-- TODO(widget): p:selectOneListbox bound to current not emitted: widget_not_proven -->
      <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="salaryFromDate" type="text" formControlName="salaryFromDate" />
      <!-- TODO(widget-attributes): attributes bound to salaryFromDate not reproduced: inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="salaryToDate" type="text" formControlName="salaryToDate" />
      <!-- TODO(widget-attributes): attributes bound to salaryToDate not reproduced: inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="salaryAdvanceFromDate" type="text" formControlName="salaryAdvanceFromDate" />
      <!-- TODO(widget-attributes): attributes bound to salaryAdvanceFromDate not reproduced: inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="salaryAdvanceToDate" type="text" formControlName="salaryAdvanceToDate" />
      <!-- TODO(widget-attributes): attributes bound to salaryAdvanceToDate not reproduced: inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="workedFromDate" type="text" formControlName="workedFromDate" />
      <!-- TODO(widget-attributes): attributes bound to workedFromDate not reproduced: inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="workedToDate" type="text" formControlName="workedToDate" />
      <!-- TODO(widget-attributes): attributes bound to workedToDate not reproduced: inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="dayOffPhFromDate" type="text" formControlName="dayOffPhFromDate" />
      <!-- TODO(widget-attributes): attributes bound to dayOffPhFromDate not reproduced: inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="dayOffPhToDate" type="text" formControlName="dayOffPhToDate" />
      <!-- TODO(widget-attributes): attributes bound to dayOffPhToDate not reproduced: inputStyleClass, pattern -->
      <button type="button" class="ui-button-warning" (click)="saveSelected()" [disabled]="submitting()">Save</button>
      <!-- TODO(f:ajax event= process=lstSelect update=gpDetail tbl) bound to salaryCycleController.current: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=&#64;form update=&#64;form) bound to salaryCycleController.saveSelected: ajax_update_search_expression:&#64;form -->
    </form>
  `,
})
export class HrSalaryCycleComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    salaryFromDate: [null as string | null],
    salaryToDate: [null as string | null],
    salaryAdvanceFromDate: [null as string | null],
    salaryAdvanceToDate: [null as string | null],
    workedFromDate: [null as string | null],
    workedToDate: [null as string | null],
    dayOffPhFromDate: [null as string | null],
    dayOffPhToDate: [null as string | null],
  });


  protected salaryCycleController: { salaryCycles: Record<string, string>[] } = { salaryCycles: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly conversation: ConversationContext,
    private readonly salaryCycleControllerApi: SalaryCycleControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.salaryCycleControllerApi.getSalaryCycles().subscribe({
      next: (value) => { this.salaryCycleController.salaryCycles = value;  },
      error: (error: unknown) => { console.error('salaryCycleController.salaryCycles', error); },
    });
  }

  protected listAllSalaryCycles(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentDayOffPhFromDate: this.form.getRawValue().dayOffPhFromDate, currentDayOffPhToDate: this.form.getRawValue().dayOffPhToDate, currentSalaryAdvanceFromDate: this.form.getRawValue().salaryAdvanceFromDate, currentSalaryAdvanceToDate: this.form.getRawValue().salaryAdvanceToDate, currentSalaryFromDate: this.form.getRawValue().salaryFromDate, currentSalaryToDate: this.form.getRawValue().salaryToDate, currentWorkedFromDate: this.form.getRawValue().workedFromDate, currentWorkedToDate: this.form.getRawValue().workedToDate } as unknown as SalaryCycleControllerListAllSalaryCyclesRequest;
    this.salaryCycleControllerApi.listAllSalaryCycles(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('listAllSalaryCycles', error);
        this.submitting.set(false);
      },
    });
  }

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentDayOffPhFromDate: this.form.getRawValue().dayOffPhFromDate, currentDayOffPhToDate: this.form.getRawValue().dayOffPhToDate, currentSalaryAdvanceFromDate: this.form.getRawValue().salaryAdvanceFromDate, currentSalaryAdvanceToDate: this.form.getRawValue().salaryAdvanceToDate, currentSalaryFromDate: this.form.getRawValue().salaryFromDate, currentSalaryToDate: this.form.getRawValue().salaryToDate, currentWorkedFromDate: this.form.getRawValue().workedFromDate, currentWorkedToDate: this.form.getRawValue().workedToDate } as unknown as SalaryCycleControllerPrepareAddRequest;
    this.salaryCycleControllerApi.prepareAdd(body).subscribe({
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
    const body = { currentDayOffPhFromDate: this.form.getRawValue().dayOffPhFromDate, currentDayOffPhToDate: this.form.getRawValue().dayOffPhToDate, currentSalaryAdvanceFromDate: this.form.getRawValue().salaryAdvanceFromDate, currentSalaryAdvanceToDate: this.form.getRawValue().salaryAdvanceToDate, currentSalaryFromDate: this.form.getRawValue().salaryFromDate, currentSalaryToDate: this.form.getRawValue().salaryToDate, currentWorkedFromDate: this.form.getRawValue().workedFromDate, currentWorkedToDate: this.form.getRawValue().workedToDate } as unknown as SalaryCycleControllerDeleteRequest;
    this.salaryCycleControllerApi.delete(body).subscribe({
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
    const body = { currentDayOffPhFromDate: this.form.getRawValue().dayOffPhFromDate, currentDayOffPhToDate: this.form.getRawValue().dayOffPhToDate, currentSalaryAdvanceFromDate: this.form.getRawValue().salaryAdvanceFromDate, currentSalaryAdvanceToDate: this.form.getRawValue().salaryAdvanceToDate, currentSalaryFromDate: this.form.getRawValue().salaryFromDate, currentSalaryToDate: this.form.getRawValue().salaryToDate, currentWorkedFromDate: this.form.getRawValue().workedFromDate, currentWorkedToDate: this.form.getRawValue().workedToDate } as unknown as SalaryCycleControllerSaveSelectedRequest;
    this.salaryCycleControllerApi.saveSelected(body).subscribe({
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
