import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { InvestigationControllerApi } from '../api/investigation-controller.api';
import { InvestigationControllerIxWithoutSamplesView } from '../api/models';

@Component({
  selector: 'app-report-samples',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="prepareSelectedReportSamples()" data-legacy-body>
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
      <button type="submit" class="noPrintButton" [disabled]="submitting()">Generate Sample Reports</button>
      <!-- TODO(widget): p:dataTable bound to investigationController.allIxs not emitted: table_attributes_unsupported (column:selectionMode, column:sortBy, selection) -->
      <!-- TODO(widget): ui:repeat bound to investigationController.selectedPatientReports not emitted: endpoint_not_available -->
      <div>
        List of Investigations without Samples
      </div>
      <table>
        <tbody>
          @for (ixw of investigationController.ixWithoutSamples; track $index) {
            <tr>
              <td>
                  {{ ixw.name }}
              </td>
            </tr>
          }
        </tbody>
      </table>
    </form>
  `,
})
export class ReportSamplesComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected investigationController: { ixWithoutSamples: InvestigationControllerIxWithoutSamplesView[] } = { ixWithoutSamples: [] };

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
    this.investigationControllerApi.getIxWithoutSamples().subscribe({
      next: (value) => { this.investigationController.ixWithoutSamples = value;  },
      error: (error: unknown) => { console.error('investigationController.ixWithoutSamples', error); },
    });
  }

  protected prepareSelectedReportSamples(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationControllerApi.prepareSelectedReportSamples().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('prepareSelectedReportSamples', error);
        this.submitting.set(false);
      },
    });
  }
}
