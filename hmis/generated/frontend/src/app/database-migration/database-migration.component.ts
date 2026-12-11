import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DatabaseMigrationControllerApi } from '../api/database-migration-controller.api';
import { DatabaseMigrationControllerAvailableMigrationsView, DatabaseMigrationControllerExecutedMigrationsView, DatabaseMigrationControllerFailedMigrationsView, DatabaseMigrationControllerPendingMigrationsView } from '../api/models';

@Component({
  selector: 'app-database-migration',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="refreshMigrationLists()" data-legacy-body>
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
      <!-- TODO(widget): p:command bound to reExecuteAllMigrations not emitted: command_script_not_carried:onclick -->
      <button type="submit" [disabled]="submitting()">Refresh</button>
      <span>{{ databaseMigrationController.lastExecutedVersion }}</span>
      <span>{{ databaseMigrationController.applicationVersion }}</span>
      <span>{{ databaseMigrationController.pendingMigrationsCount }}</span>
      <span>{{ databaseMigrationController.currentMigrationVersion }}</span>
      <span>{{ databaseMigrationController.completedSteps }}</span>
      <span>{{ databaseMigrationController.totalSteps }}</span>
      <span>{{ databaseMigrationController.currentStep }}</span>
      <span>{{ databaseMigrationController.pendingMigrationsCount }}</span>
      <table>
        <thead>
          <tr>
            <th>Version</th>
            <th>Description</th>
            <th>Estimated Duration</th>
            <th>Downtime Required</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          @for (migration of databaseMigrationController.pendingMigrations; track $index) {
            <tr>
              <td>
                  {{ migration.version }}
              </td>
              <td>
                  {{ migration.description }}
              </td>
              <td>
                  {{ migration.estimatedDurationMinutes }}
              </td>
              <td>
              </td>
              <td>
      <!-- TODO(widget): p:command bound to executeSingleMigration not emitted: command_script_not_carried:onclick -->
              </td>
            </tr>
          }
        </tbody>
      </table>
      <!-- TODO(widget): p:command bound to executeAllPendingMigrations not emitted: command_script_not_carried:onclick -->
      <table>
        <thead>
          <tr>
            <th>Version</th>
            <th>Description</th>
            <th>Failed At</th>
            <th>Error</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          @for (failedMigration of databaseMigrationController.failedMigrations; track $index) {
            <tr>
              <td>
                  {{ failedMigration.version }}
              </td>
              <td>
                  {{ failedMigration.description }}
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:Date -->
              </td>
              <td>
                  {{ failedMigration.errorMessage }}
              </td>
              <td>
      <!-- TODO(widget): p:command bound to reExecuteMigration not emitted: command_script_not_carried:onclick -->
              </td>
            </tr>
          }
        </tbody>
      </table>
      <!-- TODO(widget): p:command bound to executeAllFailedMigrations not emitted: command_script_not_carried:onclick -->
      <!-- TODO(widget): p:dataTable bound to databaseMigrationController.availableMigrations not emitted: table_attributes_unsupported (column:sortBy) -->
      <!-- TODO(widget): p:dataTable bound to databaseMigrationController.executedMigrations not emitted: table_attributes_unsupported (column:sortBy) -->
      <span>{{ databaseMigrationController.migrationLog }}</span>
      <dialog id="dlg_migrationDetailsDialog">
        <header>Migration Details</header>
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): output bound to databaseMigrationController.selectedMigration.version not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to databaseMigrationController.selectedMigration.description not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to databaseMigrationController.selectedMigration.author not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to databaseMigrationController.selectedMigration.estimatedDurationMinutes not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to databaseMigrationController.selectedMigration.affectedTablesDisplay not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to databaseMigrationController.selectedMigration.affectedModulesDisplay not emitted: endpoint_not_available -->
        <!-- TODO(widget): ui:repeat bound to databaseMigrationController.selectedMigration.preRequisites not emitted: repeat_source_unproven -->
      <!-- TODO(widget): ui:repeat bound to databaseMigrationController.selectedMigration.migrationSteps not emitted: endpoint_not_available -->
        <button type="button" (click)="hide_migrationDetailsDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(p:commandButton class=ui-button-danger me-2 event=action onclick=return confirm(&#39;⚠️ WARNING: This will re-execute ALL migrations regardless of their current status. This is a powerful operation that should only be used in development or when you are absolutely sure. Continue?&#39;); update=migrationForm) bound to databaseMigrationController.reExecuteAllMigrations: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-secondary me-2 event=action update=migrationForm) bound to databaseMigrationController.refreshMigrationLists: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-success ui-button-sm event=action onclick=return confirm(&#39;Are you sure you want to execute migration #&#123;migration.version&#125;? This action cannot be undone easily.&#39;); update=migrationForm) bound to databaseMigrationController.executeSingleMigration: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-warning event=action onclick=return confirm(&#39;Are you sure you want to execute all pending migrations? This action cannot be undone easily.&#39;); update=migrationForm) bound to databaseMigrationController.executeAllPendingMigrations: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger ui-button-sm event=action onclick=return confirm(&#39;Are you sure you want to re-execute migration #&#123;failedMigration.version&#125;? Make sure the underlying issues are fixed.&#39;); update=migrationForm) bound to databaseMigrationController.reExecuteMigration: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action onclick=return confirm(&#39;Are you sure you want to re-execute all failed migrations? Make sure the underlying issues are fixed.&#39;); update=migrationForm) bound to databaseMigrationController.executeAllFailedMigrations: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-success ui-button-sm event=action onclick=return confirm(&#39;Are you sure you want to execute migration #&#123;migration.version&#125;?&#39;); update=migrationForm) bound to databaseMigrationController.executeSingleMigration: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-info ui-button-sm event=action onclick=return confirm(&#39;Are you sure you want to re-execute migration #&#123;migration.version&#125;? This will re-run an already executed migration.&#39;); update=migrationForm) bound to databaseMigrationController.reExecuteMigration: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-secondary ui-button-sm event=action oncomplete=PF(&#39;migrationDetailsDialog&#39;).show() update=:migrationDetailsDialog) bound to databaseMigrationController.setSelectedMigration: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=#&#123;execution.status.name() eq &#39;FAILED&#39; ? &#39;ui-button-danger&#39; : &#39;ui-button-info&#39;&#125; ui-button-sm event=action onclick=return confirm(&#39;Are you sure you want to re-execute migration #&#123;execution.version&#125;? #&#123;execution.status.name() eq &#39;FAILED&#39; ? &#39;Make sure the issues are fixed.&#39; : &#39;This will re-run a successful migration.&#39;&#125;&#39;); update=migrationForm) bound to databaseMigrationController.reExecuteMigration: ajax_attribute_el:class -->
      <!-- TODO(p:commandButton class=ui-button-warning ui-button-sm event=action onclick=return confirm(&#39;Are you sure you want to rollback this migration?&#39;); update=migrationForm) bound to databaseMigrationController.rollbackMigration: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class DatabaseMigrationComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected databaseMigrationController: { lastExecutedVersion: string | null; applicationVersion: string | null; pendingMigrationsCount: number | null; currentMigrationVersion: string | null; completedSteps: number | null; totalSteps: number | null; currentStep: string | null; migrationLog: string | null; pendingMigrations: DatabaseMigrationControllerPendingMigrationsView[]; failedMigrations: DatabaseMigrationControllerFailedMigrationsView[]; availableMigrations: DatabaseMigrationControllerAvailableMigrationsView[]; executedMigrations: DatabaseMigrationControllerExecutedMigrationsView[] } = { lastExecutedVersion: null, applicationVersion: null, pendingMigrationsCount: null, currentMigrationVersion: null, completedSteps: null, totalSteps: null, currentStep: null, migrationLog: null, pendingMigrations: [], failedMigrations: [], availableMigrations: [], executedMigrations: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly databaseMigrationControllerApi: DatabaseMigrationControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.databaseMigrationControllerApi.getLastExecutedVersion().subscribe({
      next: (value) => { this.databaseMigrationController.lastExecutedVersion = value;  },
      error: (error: unknown) => { console.error('databaseMigrationController.lastExecutedVersion', error); },
    });
    this.databaseMigrationControllerApi.getApplicationVersion().subscribe({
      next: (value) => { this.databaseMigrationController.applicationVersion = value;  },
      error: (error: unknown) => { console.error('databaseMigrationController.applicationVersion', error); },
    });
    this.databaseMigrationControllerApi.getPendingMigrationsCount().subscribe({
      next: (value) => { this.databaseMigrationController.pendingMigrationsCount = value;  },
      error: (error: unknown) => { console.error('databaseMigrationController.pendingMigrationsCount', error); },
    });
    this.databaseMigrationControllerApi.getCurrentMigrationVersion().subscribe({
      next: (value) => { this.databaseMigrationController.currentMigrationVersion = value;  },
      error: (error: unknown) => { console.error('databaseMigrationController.currentMigrationVersion', error); },
    });
    this.databaseMigrationControllerApi.getCompletedSteps().subscribe({
      next: (value) => { this.databaseMigrationController.completedSteps = value;  },
      error: (error: unknown) => { console.error('databaseMigrationController.completedSteps', error); },
    });
    this.databaseMigrationControllerApi.getTotalSteps().subscribe({
      next: (value) => { this.databaseMigrationController.totalSteps = value;  },
      error: (error: unknown) => { console.error('databaseMigrationController.totalSteps', error); },
    });
    this.databaseMigrationControllerApi.getCurrentStep().subscribe({
      next: (value) => { this.databaseMigrationController.currentStep = value;  },
      error: (error: unknown) => { console.error('databaseMigrationController.currentStep', error); },
    });
    this.databaseMigrationControllerApi.getMigrationLog().subscribe({
      next: (value) => { this.databaseMigrationController.migrationLog = value;  },
      error: (error: unknown) => { console.error('databaseMigrationController.migrationLog', error); },
    });
    this.databaseMigrationControllerApi.getPendingMigrations().subscribe({
      next: (value) => { this.databaseMigrationController.pendingMigrations = value;  },
      error: (error: unknown) => { console.error('databaseMigrationController.pendingMigrations', error); },
    });
    this.databaseMigrationControllerApi.getFailedMigrations().subscribe({
      next: (value) => { this.databaseMigrationController.failedMigrations = value;  },
      error: (error: unknown) => { console.error('databaseMigrationController.failedMigrations', error); },
    });
    this.databaseMigrationControllerApi.getAvailableMigrations().subscribe({
      next: (value) => { this.databaseMigrationController.availableMigrations = value;  },
      error: (error: unknown) => { console.error('databaseMigrationController.availableMigrations', error); },
    });
    this.databaseMigrationControllerApi.getExecutedMigrations().subscribe({
      next: (value) => { this.databaseMigrationController.executedMigrations = value;  },
      error: (error: unknown) => { console.error('databaseMigrationController.executedMigrations', error); },
    });
  }

  protected refreshMigrationLists(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.databaseMigrationControllerApi.refreshMigrationLists().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('refreshMigrationLists', error);
        this.submitting.set(false);
      },
    });
  }

  protected show_migrationDetailsDialog(): void {
    (document.getElementById('dlg_migrationDetailsDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_migrationDetailsDialog(): void {
    (document.getElementById('dlg_migrationDetailsDialog') as HTMLDialogElement | null)?.close();
  }
}
