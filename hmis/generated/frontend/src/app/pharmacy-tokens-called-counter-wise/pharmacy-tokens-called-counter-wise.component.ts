import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { SessionControllerApi } from '../api/session-controller.api';
import { TokenControllerApi } from '../api/token-controller.api';
import { TokenControllerFillPharmacyTokensCalledCounterWiseRequest, TokenControllerLogoutFromTvScreenRequest } from '../api/models';

@Component({
  selector: 'app-pharmacy-tokens-called-counter-wise',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="logoutFromTvScreen()" data-legacy-body>
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <label>Select Counter</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="selectedCounter" formControlName="selectedCounter" (change)="ajax_selectedCounter_valueChange()">
        <option [ngValue]="null">Any</option>
        @for (item of loggableSubDepartmentsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to selectedCounter not reproduced: class -->
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to sessionController.institution.address not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to sessionController.institution.email not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to sessionController.institution.phone not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to sessionController.institution.web not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to tokenController.currentTokensCounterWise not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <button type="submit" [disabled]="submitting()">logoutFromTvScreen</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
    </form>
  `,
})
export class PharmacyTokensCalledCounterWiseComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly loggableSubDepartmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    selectedCounter: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected sessionController: { loggableSubDepartments: Record<string, string>[] } = { loggableSubDepartments: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly sessionControllerApi: SessionControllerApi,
    private readonly tokenControllerApi: TokenControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.sessionControllerApi.getLoggableSubDepartments().subscribe({
      next: (value) => { this.sessionController.loggableSubDepartments = value;  },
      error: (error: unknown) => { console.error('sessionController.loggableSubDepartments', error); },
    });
    this.sessionControllerApi.getLoggableSubDepartments().subscribe({
      next: (value) => { this.loggableSubDepartmentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('sessionController.loggableSubDepartments items', error); },
    });
  }

  protected logoutFromTvScreen(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { selectedCounter: this.form.getRawValue().selectedCounter } as unknown as TokenControllerLogoutFromTvScreenRequest;
    this.tokenControllerApi.logoutFromTvScreen(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('logoutFromTvScreen', error);
        this.submitting.set(false);
      },
    });
  }

  protected ajax_selectedCounter_valueChange(): void {
    if (this.form.controls['selectedCounter'].invalid) {
      this.form.controls['selectedCounter'].markAsTouched();
      return;
    }
    const body = { selectedCounter: this.form.getRawValue().selectedCounter } as unknown as TokenControllerFillPharmacyTokensCalledCounterWiseRequest;
    this.tokenControllerApi.fillPharmacyTokensCalledCounterWise(body).subscribe({
      next: () => {
      },
      error: (error: unknown) => {
        console.error('fillPharmacyTokensCalledCounterWise', error);
      },
    });
  }
}
