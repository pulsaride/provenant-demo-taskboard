import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { ServiceControllerApi } from '../api/service-controller.api';

@Component({
  selector: 'app-opd-service-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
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
      <div class="ui-growl ui-widget">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
            </div>
          </div>
        }
      </div>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="selectText" type="text" formControlName="selectText" placeholder="Type here to Search" />
      <!-- TODO(widget-attributes): attributes bound to selectText not reproduced: autocomplete -->
      <!-- TODO(widget): p:dataTable bound to serviceController.serviceFee not emitted: table_attributes_unsupported (columnGroup, subTable) -->
      <!-- TODO(f:ajax event=keyup process=txtSearch update=tblBills) bound to selectText: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class OpdServiceListComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
    selectText: [''],
  });


  protected serviceController: { selectText: string | null } = { selectText: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly serviceControllerApi: ServiceControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.serviceControllerApi.getSelectText().subscribe({
      next: (value) => { this.serviceController.selectText = value; if (value != null) { this.form.patchValue({ selectText: value }); } },
      error: (error: unknown) => { console.error('serviceController.selectText', error); },
    });
  }
}
