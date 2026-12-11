import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { DrawerEntryControllerApi } from '../api/drawer-entry-controller.api';
import { SessionControllerApi } from '../api/session-controller.api';

@Component({
  selector: 'app-drawer-history',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="prosessingCashierDrawerEntry()" data-legacy-body>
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
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <!-- TODO(widget): p:autoComplete bound to webUser not emitted: entity_converter_not_proven:force_selection_absent -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to drawerEntryController.userDrawerEntry not emitted: table_attributes_unsupported (column:exportValue) -->
    </form>
  `,
})
export class DrawerHistoryComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected drawerEntryController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  protected sessionController: { currentDate: string | null } = { currentDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly drawerEntryControllerApi: DrawerEntryControllerApi,
    private readonly sessionControllerApi: SessionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.drawerEntryControllerApi.getFromDate().subscribe({
      next: (value) => { this.drawerEntryController.fromDate = value; /* TODO(read): scalar_control_not_proven: drawerEntryController.fromDate */ },
      error: (error: unknown) => { console.error('drawerEntryController.fromDate', error); },
    });
    this.drawerEntryControllerApi.getToDate().subscribe({
      next: (value) => { this.drawerEntryController.toDate = value; /* TODO(read): scalar_control_not_proven: drawerEntryController.toDate */ },
      error: (error: unknown) => { console.error('drawerEntryController.toDate', error); },
    });
    this.sessionControllerApi.getCurrentDate().subscribe({
      next: (value) => { this.sessionController.currentDate = value;  },
      error: (error: unknown) => { console.error('sessionController.currentDate', error); },
    });
  }

  protected prosessingCashierDrawerEntry(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: drawerEntryController.prosessingCashierDrawerEntry
    // business logic not yet extracted for prosessingCashierDrawerEntry — see eir::uir's module docs
    console.warn("prosessingCashierDrawerEntry: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
