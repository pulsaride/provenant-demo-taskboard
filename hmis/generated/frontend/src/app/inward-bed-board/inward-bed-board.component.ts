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
import { BedBoardControllerApi } from '../api/bed-board-controller.api';
import { BedBoardControllerCurrentDepartmentView, BedBoardControllerCurrentSiteView } from '../api/models';

@Component({
  selector: 'app-inward-bed-board',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
        <!-- TODO(ui_text): stylesheet_not_carried -->
        <div id="bedBoardPanel" class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Bed Board</span></div>
          <div class="ui-panel-content">
            <div class="row mb-2 align-items-center">
              <div class="col-md-8">
                <div class="bed-board-breadcrumb">
                  <i class="fas fa-hospital mr-1"></i>
                  <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                  {{ bedBoardController.currentSite?.name }}
      <!-- TODO(widget): ui:repeat bound to bedBoardController.breadcrumb not emitted: endpoint_not_available -->
                  <!-- TODO(ui_text): conditional_rendering:endpoint_not_available -->
                </div>
              </div>
              <div class="col-md-4 text-right">
                <button type="button" (click)="goUp()" [disabled]="submitting()">Up</button>
                <button type="button" (click)="refresh()" [disabled]="submitting()">Refresh</button>
              </div>
            </div>
            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
            <span>{{ displayValues.currentSvgParentViewSanitized }}</span>
      <!-- TODO(widget): ui:repeat bound to bedBoardController.childDepartments not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to bedBoardController.bedBoardRooms not emitted: endpoint_not_available -->
            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): ui:repeat bound to bedBoardController.childDepartments not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to bedBoardController.bedBoardRooms not emitted: endpoint_not_available -->
            <div class="mt-3"><span class="legend-badge bed-status-available">Available</span>&ngsp;<span class="legend-badge bed-status-occupied">Occupied</span>&ngsp;<span class="legend-badge bed-status-housekeeping">Housekeeping</span>&ngsp;<span class="legend-badge bed-status-contaminated">Contaminated</span>&ngsp;<span class="legend-badge bed-status-isolated">Isolated</span>&ngsp;<span class="legend-badge bed-status-outoforder">Out of Order</span></div>
          </div>
        </div>
      }
      <!-- TODO(p:commandButton class=ui-button-secondary mr-1 event=action process=&#64;this update=bedBoardForm) bound to bedBoardController.goUp: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-info event=action process=&#64;this update=bedBoardForm) bound to bedBoardController.refresh: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandLink event=action process=&#64;this update=bedBoardForm) bound to bedBoardController.drillInto: ajax_owner_not_emitted -->
      <!-- TODO(p:commandLink event=action process=&#64;this update=bedBoardForm) bound to bedBoardController.drillInto: ajax_owner_not_emitted -->
    </form>
  `,
})
export class InwardBedBoardComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { currentSvgParentViewSanitized: string } = { currentSvgParentViewSanitized: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected bedBoardController: { currentSite: BedBoardControllerCurrentSiteView | null; currentDepartment: BedBoardControllerCurrentDepartmentView | null; currentSvgParentViewSanitized: string | null } = { currentSite: null, currentDepartment: null, currentSvgParentViewSanitized: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly bedBoardControllerApi: BedBoardControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method openBed(path): argument binding unproven, no call emitted (source: src/main/webapp/inward/inward_bed_board.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-bed-board-xhtml');
    this.bedBoardControllerApi.getCurrentSite().subscribe({
      next: (value) => { this.bedBoardController.currentSite = value;  },
      error: (error: unknown) => { console.error('bedBoardController.currentSite', error); },
    });
    this.bedBoardControllerApi.getCurrentDepartment().subscribe({
      next: (value) => { this.bedBoardController.currentDepartment = value;  },
      error: (error: unknown) => { console.error('bedBoardController.currentDepartment', error); },
    });
    this.bedBoardControllerApi.getCurrentSvgParentViewSanitized().subscribe({
      next: (value) => { this.bedBoardController.currentSvgParentViewSanitized = value;  },
      error: (error: unknown) => { console.error('bedBoardController.currentSvgParentViewSanitized', error); },
    });
  }

  protected goUp(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.bedBoardControllerApi.goUp().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('goUp', error);
        this.submitting.set(false);
      },
    });
  }

  protected refresh(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.bedBoardControllerApi.refresh().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('refresh', error);
        this.submitting.set(false);
      },
    });
  }
}
