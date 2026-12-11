import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ReportTemplateControllerApi } from '../api/report-template-controller.api';
import { ReportTemplateControllerItemsView } from '../api/models';

@Component({
  selector: 'app-dynamic-reports',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" data-legacy-body>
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g59') && gates.gate('g1')) {
        <app-ezcomp-login></app-ezcomp-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g61')) {
        <app-menu></app-menu>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g60')) {
        <app-admin-change-password></app-admin-change-password>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1521')) {
        <app-my-authenticator></app-my-authenticator>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1518')) {
        <app-select-department></app-select-department>
      }
      @if (gates.gate('g66') && gates.gate('g1515')) {
        <app-first-login></app-first-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520')) {
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Dynamic Reports</span></div>
          <div class="ui-panel-content">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Code</th>
                  <th>Description</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                @for (t of pageOf(reportTemplateController.items, tablePage1(), tableSize1()); track $index) {
                  <tr>
                    <td>
                        {{ t.name }}
                    </td>
                    <td>
                        {{ t.code }}
                    </td>
                    <td>
                        {{ t.description }}
                    </td>
                    <td>
      <!-- TODO(widget): p:command bound to navigateToGenerateReport not emitted: row_command_not_carried:property_action_listener -->
                        <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener -->
                    </td>
                  </tr>
                }
              </tbody>
            </table>
            <nav class="paginator">
              <button type="button" aria-label="first" (click)="goToPage(tablePage1, 0, pageCount(reportTemplateController.items, tableSize1()))"></button>
              <button type="button" aria-label="previous" (click)="goToPage(tablePage1, tablePage1() - 1, pageCount(reportTemplateController.items, tableSize1()))"></button>
              @for (n of pageNumbers(reportTemplateController.items, tableSize1()); track n) {
                <span class="ui-paginator-page" role="button" tabindex="0" (click)="tablePage1.set(n - 1)" (keydown.enter)="tablePage1.set(n - 1)">{{ n }}</span>
              }
              <button type="button" aria-label="next" (click)="goToPage(tablePage1, tablePage1() + 1, pageCount(reportTemplateController.items, tableSize1()))"></button>
              <button type="button" aria-label="last" (click)="goToPage(tablePage1, pageCount(reportTemplateController.items, tableSize1()) - 1, pageCount(reportTemplateController.items, tableSize1()))"></button>
              <select (change)="tableSize1.set(+$any($event.target).value); tablePage1.set(0)">
                <option value="5">5</option>
                <option value="10">10</option>
                <option value="15">15</option>
                <option value="20">20</option>
                <option value="50">50</option>
                <option value="100">100</option>
                <option value="250">250</option>
                <option value="500">500</option>
                <option value="1000">1000</option>
              </select>
            </nav>
          </div>
        </div>
      }
    </form>
  `,
})
export class DynamicReportsComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
  });


  protected reportTemplateController: { items: ReportTemplateControllerItemsView[] } = { items: [] };

  protected readonly tablePage1 = signal(0);
  protected readonly tableSize1 = signal(10);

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
    protected readonly gates: GateOutcomes,
    private readonly reportTemplateControllerApi: ReportTemplateControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-reports-dynamic-reports-dynamic-reports-xhtml');
    this.reportTemplateControllerApi.getItems().subscribe({
      next: (value) => { this.reportTemplateController.items = value;  },
      error: (error: unknown) => { console.error('reportTemplateController.items', error); },
    });
  }
}
