import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ConversationContext } from '../api/conversation';
import { SearchControllerApi } from '../api/search-controller.api';
import { SearchControllerOpdSaleSummaryDtosView } from '../api/models';

@Component({
  selector: 'app-itemized-sale-summary-print-1',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
        <!-- TODO(ui_text): layout_attributes_unsupported:header -->
        <!-- TODO(ui_text): html_element_not_carried:style -->
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <div class="paper">
          <div class="header">
            <div class="d-flex justify-content-center" style="font-weight: 700; font-size: 22px;"> <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available --> </div>
            <div class="d-flex justify-content-center" style="font-weight: 700; font-size: 18px;"> Itemized Sales Summary </div>
            <div class="d-flex justify-content-center mt-2" style="font-size: 12px;">
              <div class="d-flex gap-3">
                From:
                <span>{{ displayValues.fromDate }}</span>
              </div>
              <div class="d-flex gap-3">
                To:
                <span>{{ displayValues.toDate }}</span>
              </div>
            </div>
            <div class="d-flex justify-content-between mt-2 w-100" style="font-size: 12px;">
              <div class="d-flex gap-2"> Institution: <!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(widget): output bound to searchController.institution.name not emitted: endpoint_not_available --> <!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></div>
              <div class="d-flex gap-2"> Department: <!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(widget): output bound to searchController.department.name not emitted: endpoint_not_available --> <!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></div>
              <div class="d-flex gap-2"> Site: <!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(widget): output bound to searchController.site.name not emitted: endpoint_not_available --> <!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></div>
            </div>
            <div class="d-flex justify-content-between mt-1 w-100" style="font-size: 12px;">
              <div class="d-flex gap-2"> Category: <!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(widget): output bound to searchController.category.name not emitted: endpoint_not_available --> <!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></div>
              <div class="d-flex gap-2"> Item: <!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(widget): output bound to searchController.item.name not emitted: endpoint_not_available --> <!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></div>
              <div></div>
            </div>
          </div>
          <div>
            <table>
              <thead>
                <tr>
                  <th style="width: 8mm; font-weight: 700;">No</th>
                  <th style="width: 55mm; font-weight: 700;">Category</th>
                  <th style="width: 75mm; font-weight: 700;">Item / Service</th>
                  <th style="width: 18mm; font-weight: 700; text-align:right;">Count</th>
                  <th style="width: 25mm; font-weight: 700; text-align:right;">Hospital Fee</th>
                  <th style="width: 25mm; font-weight: 700; text-align:right;">Prof. Fee</th>
                  <th style="width: 25mm; font-weight: 700; text-align:right;">Gross</th>
                  <th style="width: 25mm; font-weight: 700; text-align:right;">Discount</th>
                  <th style="width: 25mm; font-weight: 700; text-align:right;">Net</th>
                </tr>
              </thead>
              <tbody>
                @for (row of searchController.opdSaleSummaryDtos; track $index) {
                  <tr>
                    <td><!-- TODO(ui_text): text_expression_not_carried --></td>
                    <td> {{ row.categoryName }} </td>
                    <td> {{ row.itemName }} </td>
                    <td style="text-align:right;"> {{ row.itemCount }} </td>
                    <td style="text-align:right;"><!-- TODO(ui_text): cell_value_type_not_proven:Double --></td>
                    <td style="text-align:right;"><!-- TODO(ui_text): cell_value_type_not_proven:Double --></td>
                    <td style="text-align:right;"><!-- TODO(ui_text): cell_value_type_not_proven:Double --></td>
                    <td style="text-align:right;"><!-- TODO(ui_text): cell_value_type_not_proven:Double --></td>
                    <td style="text-align:right;"><!-- TODO(ui_text): cell_value_type_not_proven:Double --></td>
                  </tr>
                }
              </tbody>
              <tfoot>
                <tr>
                  <td colspan="8" style="text-align:right; font-weight:700;">Total</td>
                  <td style="text-align:right; font-weight:700;">
                    <span>{{ displayValues.opdSaleSummaryTotal }}</span>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      }
      <button type="button" routerLink="/itemized-sale-summary-dto" [queryParams]="conversation.carried()">itemized-sale-summary-dto</button>
    </form>
  `,
})
export class ItemizedSaleSummaryPrint1Component implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string; opdSaleSummaryTotal: number } = { fromDate: '', toDate: '', opdSaleSummaryTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected searchController: { fromDate: string | null; toDate: string | null; opdSaleSummaryDtos: SearchControllerOpdSaleSummaryDtosView[] } = { fromDate: null, toDate: null, opdSaleSummaryDtos: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-opd-analytics-summary-reports-itemized-sale-summary-print-1-xhtml');
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value;  },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value;  },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
    this.searchControllerApi.getOpdSaleSummaryDtos().subscribe({
      next: (value) => { this.searchController.opdSaleSummaryDtos = value;  },
      error: (error: unknown) => { console.error('searchController.opdSaleSummaryDtos', error); },
    });
  }
}
