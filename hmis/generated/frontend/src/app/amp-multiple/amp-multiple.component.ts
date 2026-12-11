import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { PharmacyControllerApi } from '../api/pharmacy-controller.api';

@Component({
  selector: 'app-amp-multiple',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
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
      <button type="button" class="ui-button-info" (click)="selectAllAmpDtos()" [disabled]="submitting()">Select All AMPs <!-- TODO(ui_text): tooltip_target_unresolved --></button>
      <button type="button" class="ui-button-secondary ml-2" (click)="deselectAllAmpDtos()" [disabled]="submitting()">Deselect All <!-- TODO(ui_text): tooltip_target_unresolved --></button>
      <button type="button" class="ui-button-success w-100" (click)="ask(confirmDialog, 'Confirmation', 'Mark selected AMPs as Discount Allowed?', 'bulkUpdateDiscountAllowedDto')" [disabled]="submitting()">Mark as Discount Allowed </button>
      <button type="button" class="ui-button-danger w-100" (click)="ask(confirmDialog, 'Confirmation', 'Mark selected AMPs as Discount Not Allowed?', 'bulkUpdateDiscountNotAllowedDto')" [disabled]="submitting()">Mark as Discount Not Allowed </button>
      <button type="button" class="ui-button-success w-100" (click)="ask(confirmDialog, 'Confirmation', 'Mark selected AMPs as Fractions Allowed?', 'bulkUpdateFractionsAllowedDto')" [disabled]="submitting()">Mark as Fractions Allowed </button>
      <button type="button" class="ui-button-danger w-100" (click)="ask(confirmDialog, 'Confirmation', 'Mark selected AMPs as Fractions Not Allowed?', 'bulkUpdateFractionsNotAllowedDto')" [disabled]="submitting()">Mark as Fractions Not Allowed </button>
      <button type="button" class="ui-button-success w-100" (click)="ask(confirmDialog, 'Confirmation', 'Mark selected AMPs as Consumption Allowed?', 'bulkUpdateConsumptionAllowedDto')" [disabled]="submitting()">Mark as Consumption Allowed </button>
      <button type="button" class="ui-button-danger w-100" (click)="ask(confirmDialog, 'Confirmation', 'Mark selected AMPs as Consumption Not Allowed?', 'bulkUpdateConsumptionNotAllowedDto')" [disabled]="submitting()">Mark as Consumption Not Allowed </button>
      <button type="button" class="ui-button-success w-100" (click)="ask(confirmDialog, 'Confirmation', 'Mark selected AMPs as Refunds Allowed?', 'bulkUpdateRefundsAllowedDto')" [disabled]="submitting()">Mark as Refunds Allowed </button>
      <button type="button" class="ui-button-danger w-100" (click)="ask(confirmDialog, 'Confirmation', 'Mark selected AMPs as Refunds Not Allowed?', 'bulkUpdateRefundsNotAllowedDto')" [disabled]="submitting()">Mark as Refunds Not Allowed </button>
      <!-- TODO(widget): p:dataTable bound to pharmacyController.ampDtos not emitted: table_attributes_unsupported (column:facet:filter, column:headerText, column:selectionBox, column:selectionMode, column:sortBy, filteredValue, selection) -->
      <dialog id="provenant_confirm" #confirmDialog>
        <header>{{ confirmHeader }}</header>
        <p>{{ confirmMessage }}</p>
        <button type="button" (click)="answerConfirm(confirmDialog, true)">Yes</button>
        <button type="button" (click)="answerConfirm(confirmDialog, false)">No</button>
      </dialog>
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:hideEffect -->
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:showEffect -->
    </form>
  `,
})
export class AmpMultipleComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly pharmacyControllerApi: PharmacyControllerApi,
  ) {}

  protected selectAllAmpDtos(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.selectAllAmpDtos().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_ampTable();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('selectAllAmpDtos', error);
        this.submitting.set(false);
      },
    });
  }

  protected deselectAllAmpDtos(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.deselectAllAmpDtos().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_ampTable();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('deselectAllAmpDtos', error);
        this.submitting.set(false);
      },
    });
  }

  protected bulkUpdateDiscountAllowedDto(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.bulkUpdateDiscountAllowedDto().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_ampTable();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('bulkUpdateDiscountAllowedDto', error);
        this.submitting.set(false);
      },
    });
  }

  protected bulkUpdateDiscountNotAllowedDto(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.bulkUpdateDiscountNotAllowedDto().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_ampTable();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('bulkUpdateDiscountNotAllowedDto', error);
        this.submitting.set(false);
      },
    });
  }

  protected bulkUpdateFractionsAllowedDto(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.bulkUpdateFractionsAllowedDto().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_ampTable();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('bulkUpdateFractionsAllowedDto', error);
        this.submitting.set(false);
      },
    });
  }

  protected bulkUpdateFractionsNotAllowedDto(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.bulkUpdateFractionsNotAllowedDto().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_ampTable();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('bulkUpdateFractionsNotAllowedDto', error);
        this.submitting.set(false);
      },
    });
  }

  protected bulkUpdateConsumptionAllowedDto(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.bulkUpdateConsumptionAllowedDto().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_ampTable();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('bulkUpdateConsumptionAllowedDto', error);
        this.submitting.set(false);
      },
    });
  }

  protected bulkUpdateConsumptionNotAllowedDto(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.bulkUpdateConsumptionNotAllowedDto().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_ampTable();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('bulkUpdateConsumptionNotAllowedDto', error);
        this.submitting.set(false);
      },
    });
  }

  protected bulkUpdateRefundsAllowedDto(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.bulkUpdateRefundsAllowedDto().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_ampTable();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('bulkUpdateRefundsAllowedDto', error);
        this.submitting.set(false);
      },
    });
  }

  protected bulkUpdateRefundsNotAllowedDto(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.bulkUpdateRefundsNotAllowedDto().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_ampTable();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('bulkUpdateRefundsNotAllowedDto', error);
        this.submitting.set(false);
      },
    });
  }

  private reload_ampTable(): void {
  }

  protected confirmHeader = '';
  protected confirmMessage = '';
  private confirmed = '';

  /** Opens the confirmation of a command; Yes runs the command, No closes. */
  protected ask(dialog: HTMLDialogElement, header: string, message: string, command: string): void {
    this.confirmHeader = header;
    this.confirmMessage = message;
    this.confirmed = command;
    dialog.showModal();
  }

  protected answerConfirm(dialog: HTMLDialogElement, yes: boolean): void {
    dialog.close();
    const command = this.confirmed;
    this.confirmed = '';
    if (!yes) {
      return;
    }
    switch (command) {
      case 'bulkUpdateDiscountAllowedDto':
        this.bulkUpdateDiscountAllowedDto();
        break;
      case 'bulkUpdateDiscountNotAllowedDto':
        this.bulkUpdateDiscountNotAllowedDto();
        break;
      case 'bulkUpdateFractionsAllowedDto':
        this.bulkUpdateFractionsAllowedDto();
        break;
      case 'bulkUpdateFractionsNotAllowedDto':
        this.bulkUpdateFractionsNotAllowedDto();
        break;
      case 'bulkUpdateConsumptionAllowedDto':
        this.bulkUpdateConsumptionAllowedDto();
        break;
      case 'bulkUpdateConsumptionNotAllowedDto':
        this.bulkUpdateConsumptionNotAllowedDto();
        break;
      case 'bulkUpdateRefundsAllowedDto':
        this.bulkUpdateRefundsAllowedDto();
        break;
      case 'bulkUpdateRefundsNotAllowedDto':
        this.bulkUpdateRefundsNotAllowedDto();
        break;
      default:
        break;
    }
  }
}
