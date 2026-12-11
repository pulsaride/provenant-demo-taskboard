import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DataAdministrationControllerApi } from '../api/data-administration-controller.api';
import { DataAdministrationControllerRunSqlToCreateFieldsRequest } from '../api/models';

@Component({
  selector: 'app-midding-data-fields',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <button type="button" (click)="loadDdlFromWiki()" [disabled]="submitting()">Load Latest DDL from Wiki</button>
      <span>{{ displayValues.wikiFetchedDdlInfo }}</span>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="runOnMainDatabase" type="checkbox" formControlName="runOnMainDatabase" />
      <!-- TODO(widget-attributes): attributes bound to runOnMainDatabase not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="runOnAuditDatabase" type="checkbox" formControlName="runOnAuditDatabase" />
      <!-- TODO(widget-attributes): attributes bound to runOnAuditDatabase not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="allCreateStetements" formControlName="allCreateStetements" class="w-100" rows="6" title="Leave empty to use the wiki-loaded DDL. Pasting the full ~650 KB script here will exceed the server&#39;s POST size limit."></textarea>
      <!-- TODO(widget-attributes): attributes bound to allCreateStetements not reproduced: autoResize -->
      <button type="button" (click)="createTablesAndFieldsForAllCreateStatements()" [disabled]="submitting()">Update Database</button>
      <span>{{ dataAdministrationController.executionFeedback }}</span>
      <span>{{ dataAdministrationController.mainDatabaseExecutionFeedback }}</span>
      <span>{{ dataAdministrationController.auditDatabaseExecutionFeedback }}</span>
      <button type="button" (click)="checkMissingFields()" [disabled]="submitting()">Check Missing Fields</button>
      <button type="button" (click)="checkMissingFieldsForced()" [disabled]="submitting()">Force Check (Bypass Wiki)</button>
      <button type="button" (click)="fixMissingFields()" [disabled]="submitting()">Fix Missing Fields</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="runOnMainDatabase" type="checkbox" formControlName="runOnMainDatabase" />
      <!-- TODO(widget-attributes): attributes bound to runOnMainDatabase not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="runOnAuditDatabase" type="checkbox" formControlName="runOnAuditDatabase" />
      <!-- TODO(widget-attributes): attributes bound to runOnAuditDatabase not reproduced: class -->
      <button type="button" (click)="loadDdlFromWiki()" [disabled]="submitting()">Load Latest DDL from Wiki</button>
      <span>{{ displayValues.wikiFetchedDdlInfo }}</span>
      <button type="button" (click)="markSchemaAsCurrent()" [disabled]="submitting()">Mark Schema as Current</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="errors" formControlName="errors" class="w-100" readonly rows="4"></textarea>
      @if ((dataAdministrationController.runOnMainDatabase === true) && (!(dataAdministrationController.mainDatabaseErrors == null || dataAdministrationController.mainDatabaseErrors === ''))) {
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="mainDatabaseErrors" formControlName="mainDatabaseErrors" class="w-100" readonly rows="3"></textarea>
      }
      @if ((dataAdministrationController.runOnAuditDatabase === true) && (!(dataAdministrationController.auditDatabaseErrors == null || dataAdministrationController.auditDatabaseErrors === ''))) {
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="auditDatabaseErrors" formControlName="auditDatabaseErrors" class="w-100" readonly rows="3"></textarea>
      }
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="selectedWikiTableName" formControlName="selectedWikiTableName">
        <option value="">Select a table...</option>
        <!-- TODO(options): not emitted: item_mapping_absent -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to selectedWikiTableName not reproduced: class -->
      <button type="button" (click)="loadCreateStatementForSelectedTable()" [disabled]="submitting()">Use Selected Table&#39;s DDL</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="createdSql" formControlName="createdSql" class="w-100" rows="6"></textarea>
      <!-- TODO(widget-attributes): attributes bound to createdSql not reproduced: autoResize -->
      <button type="button" (click)="generateAlterStatementFromCreateTableStatement()" [disabled]="submitting()">Generate Alter Statements</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="suggestedSql" formControlName="suggestedSql" class="w-100" rows="6"></textarea>
      <!-- TODO(widget-attributes): attributes bound to suggestedSql not reproduced: autoResize -->
      <button type="button" (click)="runSqlToCreateFields()" [disabled]="submitting()">RUN SQL</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="executionFeedback" formControlName="executionFeedback" class="w-100" readonly rows="6"></textarea>
      <!-- TODO(widget-attributes): attributes bound to executionFeedback not reproduced: autoResize -->
      <span>{{ dataAdministrationController.mainDatabaseExecutionFeedback }}</span>
      <span>{{ dataAdministrationController.auditDatabaseExecutionFeedback }}</span>
      <button type="button" (click)="fixMissingAutoIncrement()" [disabled]="submitting()">Fix AUTO_INCREMENT</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="runOnMainDatabase" type="checkbox" formControlName="runOnMainDatabase" />
      <!-- TODO(widget-attributes): attributes bound to runOnMainDatabase not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="runOnAuditDatabase" type="checkbox" formControlName="runOnAuditDatabase" />
      <!-- TODO(widget-attributes): attributes bound to runOnAuditDatabase not reproduced: class -->
      @if ((dataAdministrationController.runOnMainDatabase === true) && (!(dataAdministrationController.mainDatabaseExecutionFeedback == null || dataAdministrationController.mainDatabaseExecutionFeedback === ''))) {
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="mainDatabaseExecutionFeedback" formControlName="mainDatabaseExecutionFeedback" class="w-100" readonly rows="4"></textarea>
        <!-- TODO(widget-attributes): attributes bound to mainDatabaseExecutionFeedback not reproduced: autoResize -->
      }
      @if ((dataAdministrationController.runOnAuditDatabase === true) && (!(dataAdministrationController.auditDatabaseExecutionFeedback == null || dataAdministrationController.auditDatabaseExecutionFeedback === ''))) {
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="auditDatabaseExecutionFeedback" formControlName="auditDatabaseExecutionFeedback" class="w-100" readonly rows="4"></textarea>
        <!-- TODO(widget-attributes): attributes bound to auditDatabaseExecutionFeedback not reproduced: autoResize -->
      }
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="runOnMainDatabase" type="checkbox" formControlName="runOnMainDatabase" />
      <!-- TODO(widget-attributes): attributes bound to runOnMainDatabase not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="runOnAuditDatabase" type="checkbox" formControlName="runOnAuditDatabase" />
      <!-- TODO(widget-attributes): attributes bound to runOnAuditDatabase not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="suggestedSql" formControlName="suggestedSql" class="w-100" rows="6"></textarea>
      <!-- TODO(widget-attributes): attributes bound to suggestedSql not reproduced: autoResize -->
      <button type="button" (click)="runSqlToCreateFields()" [disabled]="submitting()">RUN SQL</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="executionFeedback" formControlName="executionFeedback" class="w-100" readonly rows="6"></textarea>
      <!-- TODO(widget-attributes): attributes bound to executionFeedback not reproduced: autoResize -->
      <span>{{ dataAdministrationController.mainDatabaseExecutionFeedback }}</span>
      <span>{{ dataAdministrationController.auditDatabaseExecutionFeedback }}</span>
      <label>Instructions</label>
      <label>Database Selection</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="runOnMainDatabase" type="checkbox" formControlName="runOnMainDatabase" />
      <!-- TODO(widget-attributes): attributes bound to runOnMainDatabase not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="runOnAuditDatabase" type="checkbox" formControlName="runOnAuditDatabase" />
      <!-- TODO(widget-attributes): attributes bound to runOnAuditDatabase not reproduced: class -->
      <label>Actions</label>
      <button type="button" (click)="loadDdlFromWikiAndUpdateBothDatabases()" [disabled]="submitting()">Load Latest DDL from Wiki and Update Both Databases</button>
      <button type="button" (click)="fixMissingAutoIncrement()" [disabled]="submitting()">Fix AUTO_INCREMENT</button>
      <button type="button" (click)="markMigrationComplete()" [disabled]="submitting()">Mark Migration as Complete</button>
      <button type="button" (click)="markMigrationNotNecessary()" [disabled]="submitting()">Mark as Not Necessary</button>
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:889: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=&#64;this wikiTableSelect update=createdSqlArea :growl) bound to dataAdministrationController.loadCreateStatementForSelectedTable: ajax_process_search_expression:&#64;this wikiTableSelect -->
    </form>
  `,
})
export class MiddingDataFieldsComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { wikiFetchedDdlInfo: string } = { wikiFetchedDdlInfo: '' };
  protected readonly form = this.fb.nonNullable.group({
    runOnMainDatabase: [false],
    runOnAuditDatabase: [false],
    allCreateStetements: [''],
    errors: [''],
    mainDatabaseErrors: [''],
    auditDatabaseErrors: [''],
    selectedWikiTableName: [''],
    createdSql: [''],
    suggestedSql: [''],
    executionFeedback: [''],
    mainDatabaseExecutionFeedback: [''],
    auditDatabaseExecutionFeedback: [''],
  });


  protected dataAdministrationController: { wikiFetchedDdlInfo: string | null; runOnMainDatabase: boolean | null; runOnAuditDatabase: boolean | null; allCreateStetements: string | null; executionFeedback: string | null; mainDatabaseExecutionFeedback: string | null; auditDatabaseExecutionFeedback: string | null; errors: string | null; mainDatabaseErrors: string | null; auditDatabaseErrors: string | null; selectedWikiTableName: string | null; createdSql: string | null; suggestedSql: string | null } = { wikiFetchedDdlInfo: null, runOnMainDatabase: null, runOnAuditDatabase: null, allCreateStetements: null, executionFeedback: null, mainDatabaseExecutionFeedback: null, auditDatabaseExecutionFeedback: null, errors: null, mainDatabaseErrors: null, auditDatabaseErrors: null, selectedWikiTableName: null, createdSql: null, suggestedSql: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly dataAdministrationControllerApi: DataAdministrationControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.dataAdministrationControllerApi.getWikiFetchedDdlInfo().subscribe({
      next: (value) => { this.dataAdministrationController.wikiFetchedDdlInfo = value;  },
      error: (error: unknown) => { console.error('dataAdministrationController.wikiFetchedDdlInfo', error); },
    });
    this.dataAdministrationControllerApi.getRunOnMainDatabase().subscribe({
      next: (value) => { this.dataAdministrationController.runOnMainDatabase = value; /* TODO(read): scalar_control_not_proven: dataAdministrationController.runOnMainDatabase */ },
      error: (error: unknown) => { console.error('dataAdministrationController.runOnMainDatabase', error); },
    });
    this.dataAdministrationControllerApi.getRunOnAuditDatabase().subscribe({
      next: (value) => { this.dataAdministrationController.runOnAuditDatabase = value; /* TODO(read): scalar_control_not_proven: dataAdministrationController.runOnAuditDatabase */ },
      error: (error: unknown) => { console.error('dataAdministrationController.runOnAuditDatabase', error); },
    });
    this.dataAdministrationControllerApi.getAllCreateStetements().subscribe({
      next: (value) => { this.dataAdministrationController.allCreateStetements = value; if (value != null) { this.form.patchValue({ allCreateStetements: value }); } },
      error: (error: unknown) => { console.error('dataAdministrationController.allCreateStetements', error); },
    });
    this.dataAdministrationControllerApi.getExecutionFeedback().subscribe({
      next: (value) => { this.dataAdministrationController.executionFeedback = value;  },
      error: (error: unknown) => { console.error('dataAdministrationController.executionFeedback', error); },
    });
    this.dataAdministrationControllerApi.getMainDatabaseExecutionFeedback().subscribe({
      next: (value) => { this.dataAdministrationController.mainDatabaseExecutionFeedback = value;  },
      error: (error: unknown) => { console.error('dataAdministrationController.mainDatabaseExecutionFeedback', error); },
    });
    this.dataAdministrationControllerApi.getAuditDatabaseExecutionFeedback().subscribe({
      next: (value) => { this.dataAdministrationController.auditDatabaseExecutionFeedback = value;  },
      error: (error: unknown) => { console.error('dataAdministrationController.auditDatabaseExecutionFeedback', error); },
    });
    this.dataAdministrationControllerApi.getErrors().subscribe({
      next: (value) => { this.dataAdministrationController.errors = value;  },
      error: (error: unknown) => { console.error('dataAdministrationController.errors', error); },
    });
    this.dataAdministrationControllerApi.getMainDatabaseErrors().subscribe({
      next: (value) => { this.dataAdministrationController.mainDatabaseErrors = value;  },
      error: (error: unknown) => { console.error('dataAdministrationController.mainDatabaseErrors', error); },
    });
    this.dataAdministrationControllerApi.getAuditDatabaseErrors().subscribe({
      next: (value) => { this.dataAdministrationController.auditDatabaseErrors = value;  },
      error: (error: unknown) => { console.error('dataAdministrationController.auditDatabaseErrors', error); },
    });
    this.dataAdministrationControllerApi.getSelectedWikiTableName().subscribe({
      next: (value) => { this.dataAdministrationController.selectedWikiTableName = value; if (value != null) { this.form.patchValue({ selectedWikiTableName: value }); } },
      error: (error: unknown) => { console.error('dataAdministrationController.selectedWikiTableName', error); },
    });
    this.dataAdministrationControllerApi.getCreatedSql().subscribe({
      next: (value) => { this.dataAdministrationController.createdSql = value; if (value != null) { this.form.patchValue({ createdSql: value }); } },
      error: (error: unknown) => { console.error('dataAdministrationController.createdSql', error); },
    });
    this.dataAdministrationControllerApi.getSuggestedSql().subscribe({
      next: (value) => { this.dataAdministrationController.suggestedSql = value; if (value != null) { this.form.patchValue({ suggestedSql: value }); } },
      error: (error: unknown) => { console.error('dataAdministrationController.suggestedSql', error); },
    });
  }

  protected loadDdlFromWiki(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: dataAdministrationController.loadDdlFromWiki
    // business logic not yet extracted for loadDdlFromWiki — see eir::uir's module docs
    console.warn("loadDdlFromWiki: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createTablesAndFieldsForAllCreateStatements(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: dataAdministrationController.createTablesAndFieldsForAllCreateStatements
    // business logic not yet extracted for createTablesAndFieldsForAllCreateStatements — see eir::uir's module docs
    console.warn("createTablesAndFieldsForAllCreateStatements: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected checkMissingFields(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: dataAdministrationController.checkMissingFields
    // business logic not yet extracted for checkMissingFields — see eir::uir's module docs
    console.warn("checkMissingFields: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected checkMissingFieldsForced(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: dataAdministrationController.checkMissingFieldsForced
    // business logic not yet extracted for checkMissingFieldsForced — see eir::uir's module docs
    console.warn("checkMissingFieldsForced: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fixMissingFields(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: dataAdministrationController.fixMissingFields
    // business logic not yet extracted for fixMissingFields — see eir::uir's module docs
    console.warn("fixMissingFields: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected markSchemaAsCurrent(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: dataAdministrationController.markSchemaAsCurrent
    // business logic not yet extracted for markSchemaAsCurrent — see eir::uir's module docs
    console.warn("markSchemaAsCurrent: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected loadCreateStatementForSelectedTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_search_expression:@this wikiTableSelect: dataAdministrationController.loadCreateStatementForSelectedTable
    // business logic not yet extracted for loadCreateStatementForSelectedTable — see eir::uir's module docs
    console.warn("loadCreateStatementForSelectedTable: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected generateAlterStatementFromCreateTableStatement(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: dataAdministrationController.generateAlterStatementFromCreateTableStatement
    // business logic not yet extracted for generateAlterStatementFromCreateTableStatement — see eir::uir's module docs
    console.warn("generateAlterStatementFromCreateTableStatement: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected runSqlToCreateFields(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { errors: this.form.getRawValue().errors, suggestedSql: this.form.getRawValue().suggestedSql } as unknown as DataAdministrationControllerRunSqlToCreateFieldsRequest;
    this.dataAdministrationControllerApi.runSqlToCreateFields(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('runSqlToCreateFields', error);
        this.submitting.set(false);
      },
    });
  }

  protected fixMissingAutoIncrement(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: dataAdministrationController.fixMissingAutoIncrement
    // business logic not yet extracted for fixMissingAutoIncrement — see eir::uir's module docs
    console.warn("fixMissingAutoIncrement: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected loadDdlFromWikiAndUpdateBothDatabases(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: dataAdministrationController.loadDdlFromWikiAndUpdateBothDatabases
    // business logic not yet extracted for loadDdlFromWikiAndUpdateBothDatabases — see eir::uir's module docs
    console.warn("loadDdlFromWikiAndUpdateBothDatabases: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected markMigrationComplete(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: dataAdministrationController.markMigrationComplete
    // business logic not yet extracted for markMigrationComplete — see eir::uir's module docs
    console.warn("markMigrationComplete: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected markMigrationNotNecessary(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: dataAdministrationController.markMigrationNotNecessary
    // business logic not yet extracted for markMigrationNotNecessary — see eir::uir's module docs
    console.warn("markMigrationNotNecessary: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
