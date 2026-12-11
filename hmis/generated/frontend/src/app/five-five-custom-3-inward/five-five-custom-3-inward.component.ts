import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { BillSearchApi } from '../api/bill-search.api';
import { SessionControllerApi } from '../api/session-controller.api';

@Component({
  selector: 'app-five-five-custom-3-inward',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <span>{{ displayValues.billItemSize }}</span>
      <label>Billed By :</label>
      <label>Printed By : </label>
      <span>{{ displayValues.currentDate }}</span>
    </form>
  `,
})
export class FiveFiveCustom3InwardComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { billItemSize: number; currentDate: string } = { billItemSize: 0, currentDate: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected billSearch: { billItemSize: number | null } = { billItemSize: null };

  protected sessionController: { currentDate: string | null } = { currentDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly billSearchApi: BillSearchApi,
    private readonly sessionControllerApi: SessionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.billSearchApi.getBillItemSize().subscribe({
      next: (value) => { this.billSearch.billItemSize = value;  },
      error: (error: unknown) => { console.error('billSearch.billItemSize', error); },
    });
    this.sessionControllerApi.getCurrentDate().subscribe({
      next: (value) => { this.sessionController.currentDate = value;  },
      error: (error: unknown) => { console.error('sessionController.currentDate', error); },
    });
  }
}
