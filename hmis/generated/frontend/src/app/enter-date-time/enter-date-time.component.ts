import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-enter-date-time',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;cc.attrs.timeEnterListener&#125; process=year#&#123;cc.attrs.idValue&#125; month#&#123;cc.attrs.idValue&#125; day#&#123;cc.attrs.idValue&#125;                                 hour#&#123;cc.attrs.idValue&#125; minute#&#123;cc.attrs.idValue&#125; second#&#123;cc.attrs.idValue&#125; update=calendar#&#123;cc.attrs.idValue&#125;) bound to offset:988: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;cc.attrs.timeEnterListener&#125; process=year#&#123;cc.attrs.idValue&#125; month#&#123;cc.attrs.idValue&#125; day#&#123;cc.attrs.idValue&#125;                                 hour#&#123;cc.attrs.idValue&#125; minute#&#123;cc.attrs.idValue&#125; second#&#123;cc.attrs.idValue&#125; update=calendar#&#123;cc.attrs.idValue&#125;) bound to offset:1466: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;cc.attrs.timeEnterListener&#125; process=year#&#123;cc.attrs.idValue&#125; month#&#123;cc.attrs.idValue&#125; day#&#123;cc.attrs.idValue&#125;                                 hour#&#123;cc.attrs.idValue&#125; minute#&#123;cc.attrs.idValue&#125; second#&#123;cc.attrs.idValue&#125; update=calendar#&#123;cc.attrs.idValue&#125;) bound to offset:1945: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;cc.attrs.timeEnterListener&#125; process=year#&#123;cc.attrs.idValue&#125; month#&#123;cc.attrs.idValue&#125; day#&#123;cc.attrs.idValue&#125;                                 hour#&#123;cc.attrs.idValue&#125; minute#&#123;cc.attrs.idValue&#125; second#&#123;cc.attrs.idValue&#125; update=calendar#&#123;cc.attrs.idValue&#125;) bound to offset:2420: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;cc.attrs.timeEnterListener&#125; process=year#&#123;cc.attrs.idValue&#125; month#&#123;cc.attrs.idValue&#125; day#&#123;cc.attrs.idValue&#125;                                 hour#&#123;cc.attrs.idValue&#125; minute#&#123;cc.attrs.idValue&#125; second#&#123;cc.attrs.idValue&#125; update=calendar#&#123;cc.attrs.idValue&#125;) bound to offset:2897: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;cc.attrs.timeEnterListener&#125; process=year#&#123;cc.attrs.idValue&#125; month#&#123;cc.attrs.idValue&#125; day#&#123;cc.attrs.idValue&#125;                                 hour#&#123;cc.attrs.idValue&#125; minute#&#123;cc.attrs.idValue&#125; second#&#123;cc.attrs.idValue&#125; update=calendar#&#123;cc.attrs.idValue&#125;) bound to offset:3378: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=dateSelect listener=#&#123;cc.attrs.timeSelectListener&#125; process=&#64;this update=year#&#123;cc.attrs.idValue&#125;                             month#&#123;cc.attrs.idValue&#125; day#&#123;cc.attrs.idValue&#125;                             hour#&#123;cc.attrs.idValue&#125; minute#&#123;cc.attrs.idValue&#125;                             second#&#123;cc.attrs.idValue&#125;) bound to offset:4173: ajax_owner_not_emitted -->
    </form>
  `,
})
export class EnterDateTimeComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
