import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-admission-search',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(p:ajax event=query oncomplete=HmisAdmissionSearch.onQueryComplete(&#39;#&#123;cc.attrs.widgetVar&#125;&#39;, &#39;#&#123;cc.attrs.continueClientId&#125;&#39;)) bound to offset:3166: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=query oncomplete=HmisAdmissionSearch.onQueryComplete(&#39;#&#123;cc.attrs.widgetVar&#125;&#39;, &#39;#&#123;cc.attrs.continueClientId&#125;&#39;)) bound to offset:3166: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;cc.attrs.itemSelectListener&#125; oncomplete=HmisAdmissionSearch.onItemSelectComplete(&#39;#&#123;cc.attrs.continueClientId&#125;&#39;) process=#&#123;empty cc.attrs.itemSelectUpdate ? &#39;&#64;none&#39; : &#39;&#64;this&#39;&#125; update=#&#123;cc.attrs.itemSelectUpdate&#125;) bound to offset:3166: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;cc.attrs.itemSelectListener&#125; oncomplete=HmisAdmissionSearch.onItemSelectComplete(&#39;#&#123;cc.attrs.continueClientId&#125;&#39;) process=#&#123;empty cc.attrs.itemSelectUpdate ? &#39;&#64;none&#39; : &#39;&#64;this&#39;&#125; update=#&#123;cc.attrs.itemSelectUpdate&#125;) bound to offset:3166: ajax_script_not_carried:oncomplete -->
    </form>
  `,
})
export class AdmissionSearchComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
