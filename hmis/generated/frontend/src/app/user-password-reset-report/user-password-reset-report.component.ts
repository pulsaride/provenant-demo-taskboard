import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { PasswordResetReportControllerApi } from '../api/password-reset-report-controller.api';
import { PasswordResetReportControllerRowsView } from '../api/models';

@Component({
  selector: 'app-user-password-reset-report',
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
      <label for="nameFilter" class="d-block mb-1">Name / Username</label>
      <input id="nameFilter" type="text" formControlName="nameFilter" class="w-100" placeholder="Search by name or username" />
      <label for="updatedByFilter" class="d-block mb-1">Updated By</label>
      <select id="updatedByFilter" formControlName="updatedByFilter">
        <option value="">All</option>
        <option value="Self">Self</option>
        <option value="Admin">Admin</option>
        <option value="Unknown">Unknown</option>
        <option value="Never updated">Never updated</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to updatedByFilter not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="includeRetired" type="checkbox" formControlName="includeRetired" title="Also list retired users" />
      <label for="includeRetired">Include Retired</label>
      <button type="button" (click)="fillReport()" [disabled]="submitting()">Process </button>
      <button type="button" (click)="resetFilters()" [disabled]="submitting()">Reset </button>
      <span>{{ displayValues.processedAt }}</span>
      <button type="button" (click)="fillReport()" [disabled]="submitting()"><!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --><div class="prr-count"><!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup --></div><div class="prr-label"><i class="fa fa-users me-1"></i>Total Users</div></button>
      <button type="button" (click)="fillReport()" [disabled]="submitting()"><!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --><div class="prr-count"><!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup --></div><div class="prr-label"><i class="fa fa-user-check me-1"></i>Self Reset</div></button>
      <button type="button" (click)="fillReport()" [disabled]="submitting()"><!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --><div class="prr-count"><!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup --></div><div class="prr-label"><i class="fa fa-user-shield me-1"></i>Admin Reset</div></button>
      <button type="button" (click)="fillReport()" [disabled]="submitting()"><!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --><div class="prr-count"><!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup --></div><div class="prr-label"><i class="fa fa-question-circle me-1"></i>Unknown</div></button>
      <button type="button" (click)="fillReport()" [disabled]="submitting()"><!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --><div class="prr-count"><!-- TODO(widget): element bound to  not emitted: not_modelled_in_markup --></div><div class="prr-label"><i class="fa fa-exclamation-triangle me-1"></i>Never Updated</div></button>
      <!-- TODO(widget): p:dataTable bound to passwordResetReportController.rows not emitted: table_attributes_unsupported (column:exportValue, column:sortBy, size, sortMode, stripedRows) -->
      <!-- TODO(widget): output bound to sessionController.loggedUser.institution.name not emitted: endpoint_not_available -->
      @for (pr of passwordResetReportController.rows; track $index) {
        <tr>
          <td class="center"><!-- TODO(ui_text): text_expression_not_carried --></td>
          <td>{{ pr.staffName }}</td>
          <td>{{ pr.username }}</td>
          <td><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></td>
          <td class="center nowrap">{{ pr.updatedBy }}</td>
          <td><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></td>
          <td><!-- TODO(ui_text): text_expression_not_carried --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></td>
          <td><!-- TODO(ui_text): text_expression_not_carried --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></td>
        </tr>
      }
      <span>{{ passwordResetReportController.processedBy }}</span>
      <span>{{ displayValues.processedAt }}</span>
    </form>
  `,
})
export class UserPasswordResetReportComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { processedAt: string } = { processedAt: '' };
  protected readonly form = this.fb.nonNullable.group({
    nameFilter: [''],
    updatedByFilter: [''],
    includeRetired: [false],
  });


  protected passwordResetReportController: { nameFilter: string | null; updatedByFilter: string | null; includeRetired: boolean | null; processedAt: string | null; selfCount: number | null; adminCount: number | null; unknownCount: number | null; neverCount: number | null; processedBy: string | null; rows: PasswordResetReportControllerRowsView[] } = { nameFilter: null, updatedByFilter: null, includeRetired: null, processedAt: null, selfCount: null, adminCount: null, unknownCount: null, neverCount: null, processedBy: null, rows: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly passwordResetReportControllerApi: PasswordResetReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.passwordResetReportControllerApi.getNameFilter().subscribe({
      next: (value) => { this.passwordResetReportController.nameFilter = value; if (value != null) { this.form.patchValue({ nameFilter: value }); } },
      error: (error: unknown) => { console.error('passwordResetReportController.nameFilter', error); },
    });
    this.passwordResetReportControllerApi.getUpdatedByFilter().subscribe({
      next: (value) => { this.passwordResetReportController.updatedByFilter = value; if (value != null) { this.form.patchValue({ updatedByFilter: value }); } },
      error: (error: unknown) => { console.error('passwordResetReportController.updatedByFilter', error); },
    });
    this.passwordResetReportControllerApi.getIncludeRetired().subscribe({
      next: (value) => { this.passwordResetReportController.includeRetired = value; /* TODO(read): scalar_control_not_proven: passwordResetReportController.includeRetired */ },
      error: (error: unknown) => { console.error('passwordResetReportController.includeRetired', error); },
    });
    this.passwordResetReportControllerApi.getProcessedAt().subscribe({
      next: (value) => { this.passwordResetReportController.processedAt = value;  },
      error: (error: unknown) => { console.error('passwordResetReportController.processedAt', error); },
    });
    this.passwordResetReportControllerApi.getSelfCount().subscribe({
      next: (value) => { this.passwordResetReportController.selfCount = value;  },
      error: (error: unknown) => { console.error('passwordResetReportController.selfCount', error); },
    });
    this.passwordResetReportControllerApi.getAdminCount().subscribe({
      next: (value) => { this.passwordResetReportController.adminCount = value;  },
      error: (error: unknown) => { console.error('passwordResetReportController.adminCount', error); },
    });
    this.passwordResetReportControllerApi.getUnknownCount().subscribe({
      next: (value) => { this.passwordResetReportController.unknownCount = value;  },
      error: (error: unknown) => { console.error('passwordResetReportController.unknownCount', error); },
    });
    this.passwordResetReportControllerApi.getNeverCount().subscribe({
      next: (value) => { this.passwordResetReportController.neverCount = value;  },
      error: (error: unknown) => { console.error('passwordResetReportController.neverCount', error); },
    });
    this.passwordResetReportControllerApi.getProcessedBy().subscribe({
      next: (value) => { this.passwordResetReportController.processedBy = value;  },
      error: (error: unknown) => { console.error('passwordResetReportController.processedBy', error); },
    });
    this.passwordResetReportControllerApi.getRows().subscribe({
      next: (value) => { this.passwordResetReportController.rows = value;  },
      error: (error: unknown) => { console.error('passwordResetReportController.rows', error); },
    });
  }

  protected fillReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: passwordResetReportController.fillReport
    // business logic not yet extracted for fillReport — see eir::uir's module docs
    console.warn("fillReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected resetFilters(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: passwordResetReportController.resetFilters
    // business logic not yet extracted for resetFilters — see eir::uir's module docs
    console.warn("resetFilters: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
