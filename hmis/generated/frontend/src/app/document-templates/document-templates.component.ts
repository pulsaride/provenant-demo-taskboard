import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DocumentTemplateControllerApi } from '../api/document-template-controller.api';
import { DocumentTemplateControllerItemsView } from '../api/models';

@Component({
  selector: 'app-document-templates',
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
      <!-- TODO(widget): p:dataTable bound to documentTemplateController.items not emitted: table_attributes_unsupported (column:sortBy, striped) -->
      <!-- TODO(p:commandButton event=action onclick=window.open(&#39;https://github.com/hmislk/hmis/wiki/Document-Templates&#39;, &#39;_blank&#39;); return false;) bound to offset:1252: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=window.open(&#39;https://github.com/hmislk/hmis/wiki/Document-Templates&#39;, &#39;_blank&#39;); return false;) bound to offset:1252: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class DocumentTemplatesComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
  });


  protected documentTemplateController: { items: DocumentTemplateControllerItemsView[] } = { items: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly documentTemplateControllerApi: DocumentTemplateControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.documentTemplateControllerApi.getItems().subscribe({
      next: (value) => { this.documentTemplateController.items = value;  },
      error: (error: unknown) => { console.error('documentTemplateController.items', error); },
    });
  }
}
