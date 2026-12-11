import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DrawerEntryControllerApi } from '../api/drawer-entry-controller.api';
import { WebUserControllerApi } from '../api/web-user-controller.api';

@Component({
  selector: 'app-drawer-adjustments',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="findAllUsersDrawerAdjustments()" data-legacy-body>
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
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="webUser" type="text" autocomplete="off" [value]="label_webUser()" (input)="suggest_webUser($any($event.target).value)" (blur)="blur_webUser()" />
      <ul role="listbox" [hidden]="suggestions_webUser().length === 0">@for (suggestion of suggestions_webUser(); track suggestion['value']) {<li role="option" (mousedown)="pick_webUser(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to webUser not reproduced: class, inputStyleClass -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to drawerEntryController.userDrawerEntry not emitted: table_attributes_unsupported (column:class) -->
    </form>
  `,
})
export class DrawerAdjustmentsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    webUser: [''],
  });


  protected drawerEntryController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly drawerEntryControllerApi: DrawerEntryControllerApi,
    private readonly webUserControllerApi: WebUserControllerApi,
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
  }

  protected findAllUsersDrawerAdjustments(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: drawerEntryController.findAllUsersDrawerAdjustments
    // business logic not yet extracted for findAllUsersDrawerAdjustments — see eir::uir's module docs
    console.warn("findAllUsersDrawerAdjustments: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected readonly suggestions_webUser = signal<readonly Record<string, string>[]>([]);
  protected readonly label_webUser = signal<string>('');

  protected suggest_webUser(text: string): void {
    this.label_webUser.set(text);
    this.form.get('webUser')?.setValue('');
    if (text.length < 1) {
      this.suggestions_webUser.set([]);
      return;
    }
    this.webUserControllerApi.getCompleteUser({ query: text }).subscribe({
      next: (list) => this.suggestions_webUser.set(list ?? []),
      error: (error: unknown) => console.error('completeUser', error),
    });
  }

  protected pick_webUser(suggestion: Record<string, string>): void {
    this.label_webUser.set(suggestion['label']);
    this.form.get('webUser')?.setValue(suggestion['value']);
    this.suggestions_webUser.set([]);
  }

  protected blur_webUser(): void {
    this.suggestions_webUser.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('webUser')?.value === '') {
      this.label_webUser.set('');
    }
  }
}
