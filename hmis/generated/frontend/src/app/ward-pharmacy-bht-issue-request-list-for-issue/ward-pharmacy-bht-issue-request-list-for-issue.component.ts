import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { AdmissionControllerApi } from '../api/admission-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';

@Component({
  selector: 'app-ward-pharmacy-bht-issue-request-list-for-issue',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard</button>
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, showButtonBar, showTime, timeInput) -->
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, showButtonBar, showTime, timeInput) -->
      <button type="button" (click)="createInwardBHTForIssueTableAll()" [disabled]="submitting()">Search All</button>
      <button type="button" (click)="createInwardBHTForNotIssueTable()" [disabled]="submitting()">Search Not Issued</button>
      <button type="button" (click)="createInwardBHTForIssueOnlyTable()" [disabled]="submitting()">Search Issued Only</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="billNo" type="text" formControlName="billNo" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="bhtNo" type="text" formControlName="bhtNo" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to bhtNo not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="number" type="text" formControlName="number" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to number not reproduced: autocomplete -->
      <!-- TODO(widget): p:dataTable bound to searchController.bhtIssueRequestRows not emitted: endpoint_not_available -->
      <dialog id="dlg_issueMedicinesProcessingDialog">
        <header>Please Wait</header>
        <div class="d-flex align-items-center gap-2 py-2"><i class="fa fa-spinner fa-spin fa-2x"></i>&ngsp;<span>Loading medicines for this request, please wait...</span></div>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:draggable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <button type="button" routerLink="/ward-pharmacy-reprint-bht-issue-bill-reprint">ward-pharmacy-reprint-bht-issue-bill-reprint</button>
      <button type="button" routerLink="/ward-pharmacy-reprint-bht-issue-request">ward-pharmacy-reprint-bht-issue-request</button>
    </form>
  `,
})
export class WardPharmacyBhtIssueRequestListForIssueComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    billNo: [''],
    bhtNo: [''],
    number: [''],
  });


  protected searchController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly admissionControllerApi: AdmissionControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-ward-ward-pharmacy-bht-issue-request-list-for-issue-xhtml');
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; /* TODO(read): scalar_control_not_proven: searchController.fromDate */ },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; /* TODO(read): scalar_control_not_proven: searchController.toDate */ },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
  }

  protected navigateToAdmissionProfilePage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/ward/ward_pharmacy_bht_issue_request_list_for_issue.xhtml)
    this.admissionControllerApi.navigateToAdmissionProfilePage().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAdmissionProfilePage', error);
        this.submitting.set(false);
      },
    });
  }

  protected createInwardBHTForIssueTableAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: searchController.createInwardBHTForIssueTableAll
    // business logic not yet extracted for createInwardBHTForIssueTableAll — see eir::uir's module docs
    console.warn("createInwardBHTForIssueTableAll: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createInwardBHTForNotIssueTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: searchController.createInwardBHTForNotIssueTable
    // business logic not yet extracted for createInwardBHTForNotIssueTable — see eir::uir's module docs
    console.warn("createInwardBHTForNotIssueTable: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createInwardBHTForIssueOnlyTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: searchController.createInwardBHTForIssueOnlyTable
    // business logic not yet extracted for createInwardBHTForIssueOnlyTable — see eir::uir's module docs
    console.warn("createInwardBHTForIssueOnlyTable: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_issueMedicinesProcessingDialog(): void {
    (document.getElementById('dlg_issueMedicinesProcessingDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_issueMedicinesProcessingDialog(): void {
    (document.getElementById('dlg_issueMedicinesProcessingDialog') as HTMLDialogElement | null)?.close();
  }
}
