import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-complete-store-item',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(f:ajax event=itemSelect listener=#&#123;storeGrnController.createSerialNumber()&#125; process=&#64;this update=txtInventoryCode) bound to itemController.completeStoreItem: ajax_owner_not_emitted -->
    </form>
  `,
})
export class CompleteStoreItemComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
