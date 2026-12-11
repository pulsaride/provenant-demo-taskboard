import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { DepartmentControllerDepartmentAuditEventsView } from '../api/models';

@Component({
  selector: 'app-department-audit-events',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillDepartmentAuditEvents()" data-legacy-body>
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
      <div class="ui-growl ui-widget" id="msg">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
            </div>
          </div>
        }
      </div>
      <button type="submit" class="ui-button-info mx-1" [disabled]="submitting()">Refresh Events</button>
      <!-- TODO(widget): output bound to departmentController.current.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to departmentController.current.code not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to departmentController.current.departmentType not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to departmentController.current.institution.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to departmentController.current.site.name not emitted: endpoint_not_available -->
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Date / Time</th>
            <th>Action</th>
            <th>User</th>
            <th>Changes</th>
            <th>Status</th>
            <th>IP Address</th>
          </tr>
        </thead>
        <tbody>
          @for (audit of pageOf(departmentController.departmentAuditEvents, tablePage1(), tableSize1()); track $index) {
            <tr>
              <td>
                  {{ audit.id }}
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:Date -->
              </td>
              <td>
                  <!-- TODO(ui_text): static_attribute_not_carried:style -->
                  {{ audit.eventTrigger }}
              </td>
              <td>
                  <!-- TODO(ui_text): text_expression_not_carried -->
              </td>
              <td>
                  <div class="audit-changes"> {{ audit.difference }} </div>
              </td>
              <td>
                  <!-- TODO(ui_text): static_attribute_not_carried:style -->
                  {{ audit.eventStatus }}
              </td>
              <td>
                  <span style="font-size: 0.85em;" class="text-muted">{{ audit.ipAddress }}</span>
              </td>
            </tr>
          }
          @if ((departmentController.departmentAuditEvents ?? []).length === 0) {
            <tr>
              <td colspan="7">No audit events found for this Department.</td>
            </tr>
          }
        </tbody>
      </table>
      <nav class="paginator">
        <span class="report">- of {{ (departmentController.departmentAuditEvents ?? []).length }} events</span>
        <button type="button" aria-label="first" (click)="goToPage(tablePage1, 0, pageCount(departmentController.departmentAuditEvents, tableSize1()))"></button>
        <button type="button" aria-label="previous" (click)="goToPage(tablePage1, tablePage1() - 1, pageCount(departmentController.departmentAuditEvents, tableSize1()))"></button>
        @for (n of pageNumbers(departmentController.departmentAuditEvents, tableSize1()); track n) {
          <span class="ui-paginator-page" role="button" tabindex="0" (click)="tablePage1.set(n - 1)" (keydown.enter)="tablePage1.set(n - 1)">{{ n }}</span>
        }
        <button type="button" aria-label="next" (click)="goToPage(tablePage1, tablePage1() + 1, pageCount(departmentController.departmentAuditEvents, tableSize1()))"></button>
        <button type="button" aria-label="last" (click)="goToPage(tablePage1, pageCount(departmentController.departmentAuditEvents, tableSize1()) - 1, pageCount(departmentController.departmentAuditEvents, tableSize1()))"></button>
        <select (change)="tableSize1.set(+$any($event.target).value); tablePage1.set(0)">
          <option value="10">10</option>
          <option value="20">20</option>
          <option value="50">50</option>
          <option value="100">100</option>
        </select>
      </nav>
      <button type="button" routerLink="/departments">departments</button>
    </form>
  `,
})
export class DepartmentAuditEventsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected departmentController: { departmentAuditEvents: DepartmentControllerDepartmentAuditEventsView[] } = { departmentAuditEvents: [] };

  protected readonly tablePage1 = signal(0);
  protected readonly tableSize1 = signal(20);

  protected pageOf<T>(rows: readonly T[] | null | undefined, page: number, size: number): T[] {
    const all = rows ?? [];
    return size > 0 ? all.slice(page * size, page * size + size) : [...all];
  }

  protected pageCount(rows: readonly unknown[] | null | undefined, size: number): number {
    return size > 0 ? Math.max(1, Math.ceil((rows ?? []).length / size)) : 1;
  }

  protected pageNumbers(rows: readonly unknown[] | null | undefined, size: number): number[] {
    return Array.from({ length: this.pageCount(rows, size) }, (_, i) => i + 1);
  }

  protected goToPage(target: { set(value: number): void }, page: number, count: number): void {
    target.set(Math.min(Math.max(page, 0), count - 1));
  }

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
    this.departmentControllerApi.getDepartmentAuditEvents().subscribe({
      next: (value) => { this.departmentController.departmentAuditEvents = value;  },
      error: (error: unknown) => { console.error('departmentController.departmentAuditEvents', error); },
    });
  }

  protected fillDepartmentAuditEvents(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.departmentControllerApi.fillDepartmentAuditEvents().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_auditTable();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('fillDepartmentAuditEvents', error);
        this.submitting.set(false);
      },
    });
  }

  private reload_auditTable(): void {
    this.departmentControllerApi.getDepartmentAuditEvents().subscribe({
      next: (value) => { this.departmentController.departmentAuditEvents = value;  },
      error: (error: unknown) => { console.error('departmentController.departmentAuditEvents', error); },
    });
  }
}
