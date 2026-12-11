import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { ReportTemplateControllerApi } from '../api/report-template-controller.api';

@Component({
  selector: 'app-data-admin-report',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" (ngSubmit)="processReport()" data-legacy-body>
      <!-- TODO(ui_text): template_not_carried:nested_template_not_carried -->
      <!-- TODO(ui_text): define_without_template -->
      <div class="ui-messages ui-widget" aria-live="polite" id="messages">
        @for (message of facesMessages.list(); track $index) {
          <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
            <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-messages-' + message.severity.toLowerCase() + '-detail'">{{ message.detail }}</span>}</li></ul>
          </div>
        }
      </div>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.reportTemplateType }}</span>
      <button type="submit" [disabled]="submitting()">Process</button>
      <label>Date</label>
      <!-- TODO(widget): p:calendar bound to date not emitted: widget_type_unproven -->
      <label>From</label>
      <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven -->
      <label>To</label>
      <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven -->
      <label>Credit Company</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="creditCompany" type="text" formControlName="creditCompany" />
      <!-- TODO(widget-attributes): attributes bound to creditCompany not reproduced: class -->
      <label>Credit Company</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="creditCompany" type="text" formControlName="creditCompany" />
      <!-- TODO(widget-attributes): attributes bound to creditCompany not reproduced: class -->
      <button type="button" routerLink="/dynamic-reports">dynamic-reports</button>
    </form>
  `,
})
export class DataAdminReportComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; reportTemplateType: unknown } = { name: '', reportTemplateType: null };
  protected readonly form = this.fb.nonNullable.group({
    creditCompany: [''],
  });


  protected reportTemplateController: { date: string | null; fromDate: string | null; toDate: string | null } = { date: null, fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly reportTemplateControllerApi: ReportTemplateControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.reportTemplateControllerApi.getDate().subscribe({
      next: (value) => { this.reportTemplateController.date = value; /* TODO(read): scalar_control_not_proven: reportTemplateController.date */ },
      error: (error: unknown) => { console.error('reportTemplateController.date', error); },
    });
    this.reportTemplateControllerApi.getFromDate().subscribe({
      next: (value) => { this.reportTemplateController.fromDate = value; /* TODO(read): scalar_control_not_proven: reportTemplateController.fromDate */ },
      error: (error: unknown) => { console.error('reportTemplateController.fromDate', error); },
    });
    this.reportTemplateControllerApi.getToDate().subscribe({
      next: (value) => { this.reportTemplateController.toDate = value; /* TODO(read): scalar_control_not_proven: reportTemplateController.toDate */ },
      error: (error: unknown) => { console.error('reportTemplateController.toDate', error); },
    });
  }

  protected processReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:date:widget_type_unproven: reportTemplateController.processReport
    // business logic not yet extracted for processReport — see eir::uir's module docs
    console.warn("processReport: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/dataAdmin/report.xhtml)
    this.submitting.set(false);
  }
}
