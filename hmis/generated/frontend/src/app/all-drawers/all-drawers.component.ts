import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { UserSettingsControllerApi } from '../api/user-settings-controller.api';

@Component({
  selector: 'app-all-drawers',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="listAllDrawers()" data-legacy-body>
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
      <!-- TODO(widget): p:autoComplete bound to webUser not emitted: entity_converter_not_proven:source_shape -->
      <button type="submit" class="ui-button-warning mx-1" [disabled]="submitting()">Process </button>
      <!-- TODO(widget): p:dataTable bound to searchController.drawerList not emitted: table_attributes_unsupported (column:rendered, column:sortBy) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="allDrawersCashVisible" type="checkbox" formControlName="allDrawersCashVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="allDrawersCardVisible" type="checkbox" formControlName="allDrawersCardVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="allDrawersChequeVisible" type="checkbox" formControlName="allDrawersChequeVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="allDrawersSlipVisible" type="checkbox" formControlName="allDrawersSlipVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="allDrawersIouVisible" type="checkbox" formControlName="allDrawersIouVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="allDrawersCreditVisible" type="checkbox" formControlName="allDrawersCreditVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="allDrawersEwalletVisible" type="checkbox" formControlName="allDrawersEwalletVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="allDrawersAgentVisible" type="checkbox" formControlName="allDrawersAgentVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="allDrawersStaffWelfareVisible" type="checkbox" formControlName="allDrawersStaffWelfareVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="allDrawersVoucherVisible" type="checkbox" formControlName="allDrawersVoucherVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="allDrawersPatientDepositVisible" type="checkbox" formControlName="allDrawersPatientDepositVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="allDrawersPatientPointsVisible" type="checkbox" formControlName="allDrawersPatientPointsVisible" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="allDrawersOnlineSettlementVisible" type="checkbox" formControlName="allDrawersOnlineSettlementVisible" />
      <!-- TODO(f:ajax event= process=&#64;this update=tbldrawers) bound to allDrawersCashVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= process=&#64;this update=tbldrawers) bound to allDrawersCardVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= process=&#64;this update=tbldrawers) bound to allDrawersChequeVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= process=&#64;this update=tbldrawers) bound to allDrawersSlipVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= process=&#64;this update=tbldrawers) bound to allDrawersIouVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= process=&#64;this update=tbldrawers) bound to allDrawersCreditVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= process=&#64;this update=tbldrawers) bound to allDrawersEwalletVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= process=&#64;this update=tbldrawers) bound to allDrawersAgentVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= process=&#64;this update=tbldrawers) bound to allDrawersStaffWelfareVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= process=&#64;this update=tbldrawers) bound to allDrawersVoucherVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= process=&#64;this update=tbldrawers) bound to allDrawersPatientDepositVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= process=&#64;this update=tbldrawers) bound to allDrawersPatientPointsVisible: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event= process=&#64;this update=tbldrawers) bound to allDrawersOnlineSettlementVisible: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class AllDrawersComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    allDrawersCashVisible: [false],
    allDrawersCardVisible: [false],
    allDrawersChequeVisible: [false],
    allDrawersSlipVisible: [false],
    allDrawersIouVisible: [false],
    allDrawersCreditVisible: [false],
    allDrawersEwalletVisible: [false],
    allDrawersAgentVisible: [false],
    allDrawersStaffWelfareVisible: [false],
    allDrawersVoucherVisible: [false],
    allDrawersPatientDepositVisible: [false],
    allDrawersPatientPointsVisible: [false],
    allDrawersOnlineSettlementVisible: [false],
  });


  protected userSettingsController: { allDrawersCashVisible: boolean | null; allDrawersCardVisible: boolean | null; allDrawersChequeVisible: boolean | null; allDrawersSlipVisible: boolean | null; allDrawersIouVisible: boolean | null; allDrawersCreditVisible: boolean | null; allDrawersEwalletVisible: boolean | null; allDrawersAgentVisible: boolean | null; allDrawersStaffWelfareVisible: boolean | null; allDrawersVoucherVisible: boolean | null; allDrawersPatientDepositVisible: boolean | null; allDrawersPatientPointsVisible: boolean | null; allDrawersOnlineSettlementVisible: boolean | null } = { allDrawersCashVisible: null, allDrawersCardVisible: null, allDrawersChequeVisible: null, allDrawersSlipVisible: null, allDrawersIouVisible: null, allDrawersCreditVisible: null, allDrawersEwalletVisible: null, allDrawersAgentVisible: null, allDrawersStaffWelfareVisible: null, allDrawersVoucherVisible: null, allDrawersPatientDepositVisible: null, allDrawersPatientPointsVisible: null, allDrawersOnlineSettlementVisible: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly userSettingsControllerApi: UserSettingsControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.userSettingsControllerApi.getAllDrawersCashVisible().subscribe({
      next: (value) => { this.userSettingsController.allDrawersCashVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.allDrawersCashVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.allDrawersCashVisible', error); },
    });
    this.userSettingsControllerApi.getAllDrawersCardVisible().subscribe({
      next: (value) => { this.userSettingsController.allDrawersCardVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.allDrawersCardVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.allDrawersCardVisible', error); },
    });
    this.userSettingsControllerApi.getAllDrawersChequeVisible().subscribe({
      next: (value) => { this.userSettingsController.allDrawersChequeVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.allDrawersChequeVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.allDrawersChequeVisible', error); },
    });
    this.userSettingsControllerApi.getAllDrawersSlipVisible().subscribe({
      next: (value) => { this.userSettingsController.allDrawersSlipVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.allDrawersSlipVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.allDrawersSlipVisible', error); },
    });
    this.userSettingsControllerApi.getAllDrawersIouVisible().subscribe({
      next: (value) => { this.userSettingsController.allDrawersIouVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.allDrawersIouVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.allDrawersIouVisible', error); },
    });
    this.userSettingsControllerApi.getAllDrawersCreditVisible().subscribe({
      next: (value) => { this.userSettingsController.allDrawersCreditVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.allDrawersCreditVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.allDrawersCreditVisible', error); },
    });
    this.userSettingsControllerApi.getAllDrawersEwalletVisible().subscribe({
      next: (value) => { this.userSettingsController.allDrawersEwalletVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.allDrawersEwalletVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.allDrawersEwalletVisible', error); },
    });
    this.userSettingsControllerApi.getAllDrawersAgentVisible().subscribe({
      next: (value) => { this.userSettingsController.allDrawersAgentVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.allDrawersAgentVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.allDrawersAgentVisible', error); },
    });
    this.userSettingsControllerApi.getAllDrawersStaffWelfareVisible().subscribe({
      next: (value) => { this.userSettingsController.allDrawersStaffWelfareVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.allDrawersStaffWelfareVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.allDrawersStaffWelfareVisible', error); },
    });
    this.userSettingsControllerApi.getAllDrawersVoucherVisible().subscribe({
      next: (value) => { this.userSettingsController.allDrawersVoucherVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.allDrawersVoucherVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.allDrawersVoucherVisible', error); },
    });
    this.userSettingsControllerApi.getAllDrawersPatientDepositVisible().subscribe({
      next: (value) => { this.userSettingsController.allDrawersPatientDepositVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.allDrawersPatientDepositVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.allDrawersPatientDepositVisible', error); },
    });
    this.userSettingsControllerApi.getAllDrawersPatientPointsVisible().subscribe({
      next: (value) => { this.userSettingsController.allDrawersPatientPointsVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.allDrawersPatientPointsVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.allDrawersPatientPointsVisible', error); },
    });
    this.userSettingsControllerApi.getAllDrawersOnlineSettlementVisible().subscribe({
      next: (value) => { this.userSettingsController.allDrawersOnlineSettlementVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.allDrawersOnlineSettlementVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.allDrawersOnlineSettlementVisible', error); },
    });
  }

  protected listAllDrawers(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: searchController.listAllDrawers
    // business logic not yet extracted for listAllDrawers — see eir::uir's module docs
    console.warn("listAllDrawers: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
