import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DrawerEntryControllerApi } from '../api/drawer-entry-controller.api';
import { UserSettingsControllerApi } from '../api/user-settings-controller.api';

@Component({
  selector: 'app-all-users-drawer-history',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="findAllUsersDrawerDetails()" data-legacy-body>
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
      <button type="submit" [disabled]="submitting()">Process </button>
      <!-- TODO(widget): p:dataTable bound to drawerEntryController.userDrawerEntry not emitted: table_attributes_unsupported (column:rendered, columnGroup) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="allUsersDrawerHistoryCashVisible" type="checkbox" formControlName="allUsersDrawerHistoryCashVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="allUsersDrawerHistoryCardVisible" type="checkbox" formControlName="allUsersDrawerHistoryCardVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="allUsersDrawerHistoryChequeVisible" type="checkbox" formControlName="allUsersDrawerHistoryChequeVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="allUsersDrawerHistorySlipVisible" type="checkbox" formControlName="allUsersDrawerHistorySlipVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="allUsersDrawerHistoryIouVisible" type="checkbox" formControlName="allUsersDrawerHistoryIouVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="allUsersDrawerHistoryCreditVisible" type="checkbox" formControlName="allUsersDrawerHistoryCreditVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="allUsersDrawerHistoryEwalletVisible" type="checkbox" formControlName="allUsersDrawerHistoryEwalletVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="allUsersDrawerHistoryAgentVisible" type="checkbox" formControlName="allUsersDrawerHistoryAgentVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="allUsersDrawerHistoryStaffWelfareVisible" type="checkbox" formControlName="allUsersDrawerHistoryStaffWelfareVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="allUsersDrawerHistoryVoucherVisible" type="checkbox" formControlName="allUsersDrawerHistoryVoucherVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="allUsersDrawerHistoryPatientDepositVisible" type="checkbox" formControlName="allUsersDrawerHistoryPatientDepositVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="allUsersDrawerHistoryPatientPointsVisible" type="checkbox" formControlName="allUsersDrawerHistoryPatientPointsVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="allUsersDrawerHistoryOnlineSettlementVisible" type="checkbox" formControlName="allUsersDrawerHistoryOnlineSettlementVisible" />
      <!-- TODO(f:ajax event= process=&#64;this update=tbl) bound to allUsersDrawerHistoryCashVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= process=&#64;this update=tbl) bound to allUsersDrawerHistoryCardVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= process=&#64;this update=tbl) bound to allUsersDrawerHistoryChequeVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= process=&#64;this update=tbl) bound to allUsersDrawerHistorySlipVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= process=&#64;this update=tbl) bound to allUsersDrawerHistoryIouVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= process=&#64;this update=tbl) bound to allUsersDrawerHistoryCreditVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= process=&#64;this update=tbl) bound to allUsersDrawerHistoryEwalletVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= process=&#64;this update=tbl) bound to allUsersDrawerHistoryAgentVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= process=&#64;this update=tbl) bound to allUsersDrawerHistoryStaffWelfareVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= process=&#64;this update=tbl) bound to allUsersDrawerHistoryVoucherVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= process=&#64;this update=tbl) bound to allUsersDrawerHistoryPatientDepositVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= process=&#64;this update=tbl) bound to allUsersDrawerHistoryPatientPointsVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= process=&#64;this update=tbl) bound to allUsersDrawerHistoryOnlineSettlementVisible: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class AllUsersDrawerHistoryComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    allUsersDrawerHistoryCashVisible: [false],
    allUsersDrawerHistoryCardVisible: [false],
    allUsersDrawerHistoryChequeVisible: [false],
    allUsersDrawerHistorySlipVisible: [false],
    allUsersDrawerHistoryIouVisible: [false],
    allUsersDrawerHistoryCreditVisible: [false],
    allUsersDrawerHistoryEwalletVisible: [false],
    allUsersDrawerHistoryAgentVisible: [false],
    allUsersDrawerHistoryStaffWelfareVisible: [false],
    allUsersDrawerHistoryVoucherVisible: [false],
    allUsersDrawerHistoryPatientDepositVisible: [false],
    allUsersDrawerHistoryPatientPointsVisible: [false],
    allUsersDrawerHistoryOnlineSettlementVisible: [false],
  });


  protected drawerEntryController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  protected userSettingsController: { allUsersDrawerHistoryCashVisible: boolean | null; allUsersDrawerHistoryCardVisible: boolean | null; allUsersDrawerHistoryChequeVisible: boolean | null; allUsersDrawerHistorySlipVisible: boolean | null; allUsersDrawerHistoryIouVisible: boolean | null; allUsersDrawerHistoryCreditVisible: boolean | null; allUsersDrawerHistoryEwalletVisible: boolean | null; allUsersDrawerHistoryAgentVisible: boolean | null; allUsersDrawerHistoryStaffWelfareVisible: boolean | null; allUsersDrawerHistoryVoucherVisible: boolean | null; allUsersDrawerHistoryPatientDepositVisible: boolean | null; allUsersDrawerHistoryPatientPointsVisible: boolean | null; allUsersDrawerHistoryOnlineSettlementVisible: boolean | null } = { allUsersDrawerHistoryCashVisible: null, allUsersDrawerHistoryCardVisible: null, allUsersDrawerHistoryChequeVisible: null, allUsersDrawerHistorySlipVisible: null, allUsersDrawerHistoryIouVisible: null, allUsersDrawerHistoryCreditVisible: null, allUsersDrawerHistoryEwalletVisible: null, allUsersDrawerHistoryAgentVisible: null, allUsersDrawerHistoryStaffWelfareVisible: null, allUsersDrawerHistoryVoucherVisible: null, allUsersDrawerHistoryPatientDepositVisible: null, allUsersDrawerHistoryPatientPointsVisible: null, allUsersDrawerHistoryOnlineSettlementVisible: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly drawerEntryControllerApi: DrawerEntryControllerApi,
    private readonly userSettingsControllerApi: UserSettingsControllerApi,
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
    this.userSettingsControllerApi.getAllUsersDrawerHistoryCashVisible().subscribe({
      next: (value) => { this.userSettingsController.allUsersDrawerHistoryCashVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.allUsersDrawerHistoryCashVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.allUsersDrawerHistoryCashVisible', error); },
    });
    this.userSettingsControllerApi.getAllUsersDrawerHistoryCardVisible().subscribe({
      next: (value) => { this.userSettingsController.allUsersDrawerHistoryCardVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.allUsersDrawerHistoryCardVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.allUsersDrawerHistoryCardVisible', error); },
    });
    this.userSettingsControllerApi.getAllUsersDrawerHistoryChequeVisible().subscribe({
      next: (value) => { this.userSettingsController.allUsersDrawerHistoryChequeVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.allUsersDrawerHistoryChequeVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.allUsersDrawerHistoryChequeVisible', error); },
    });
    this.userSettingsControllerApi.getAllUsersDrawerHistorySlipVisible().subscribe({
      next: (value) => { this.userSettingsController.allUsersDrawerHistorySlipVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.allUsersDrawerHistorySlipVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.allUsersDrawerHistorySlipVisible', error); },
    });
    this.userSettingsControllerApi.getAllUsersDrawerHistoryIouVisible().subscribe({
      next: (value) => { this.userSettingsController.allUsersDrawerHistoryIouVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.allUsersDrawerHistoryIouVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.allUsersDrawerHistoryIouVisible', error); },
    });
    this.userSettingsControllerApi.getAllUsersDrawerHistoryCreditVisible().subscribe({
      next: (value) => { this.userSettingsController.allUsersDrawerHistoryCreditVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.allUsersDrawerHistoryCreditVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.allUsersDrawerHistoryCreditVisible', error); },
    });
    this.userSettingsControllerApi.getAllUsersDrawerHistoryEwalletVisible().subscribe({
      next: (value) => { this.userSettingsController.allUsersDrawerHistoryEwalletVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.allUsersDrawerHistoryEwalletVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.allUsersDrawerHistoryEwalletVisible', error); },
    });
    this.userSettingsControllerApi.getAllUsersDrawerHistoryAgentVisible().subscribe({
      next: (value) => { this.userSettingsController.allUsersDrawerHistoryAgentVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.allUsersDrawerHistoryAgentVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.allUsersDrawerHistoryAgentVisible', error); },
    });
    this.userSettingsControllerApi.getAllUsersDrawerHistoryStaffWelfareVisible().subscribe({
      next: (value) => { this.userSettingsController.allUsersDrawerHistoryStaffWelfareVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.allUsersDrawerHistoryStaffWelfareVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.allUsersDrawerHistoryStaffWelfareVisible', error); },
    });
    this.userSettingsControllerApi.getAllUsersDrawerHistoryVoucherVisible().subscribe({
      next: (value) => { this.userSettingsController.allUsersDrawerHistoryVoucherVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.allUsersDrawerHistoryVoucherVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.allUsersDrawerHistoryVoucherVisible', error); },
    });
    this.userSettingsControllerApi.getAllUsersDrawerHistoryPatientDepositVisible().subscribe({
      next: (value) => { this.userSettingsController.allUsersDrawerHistoryPatientDepositVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.allUsersDrawerHistoryPatientDepositVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.allUsersDrawerHistoryPatientDepositVisible', error); },
    });
    this.userSettingsControllerApi.getAllUsersDrawerHistoryPatientPointsVisible().subscribe({
      next: (value) => { this.userSettingsController.allUsersDrawerHistoryPatientPointsVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.allUsersDrawerHistoryPatientPointsVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.allUsersDrawerHistoryPatientPointsVisible', error); },
    });
    this.userSettingsControllerApi.getAllUsersDrawerHistoryOnlineSettlementVisible().subscribe({
      next: (value) => { this.userSettingsController.allUsersDrawerHistoryOnlineSettlementVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.allUsersDrawerHistoryOnlineSettlementVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.allUsersDrawerHistoryOnlineSettlementVisible', error); },
    });
  }

  protected findAllUsersDrawerDetails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: drawerEntryController.findAllUsersDrawerDetails
    // business logic not yet extracted for findAllUsersDrawerDetails — see eir::uir's module docs
    console.warn("findAllUsersDrawerDetails: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
