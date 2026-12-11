import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TemplateComponentControllerApi } from '../api/template-component-controller.api';
import { UploadControllerApi } from '../api/upload-controller.api';
import { WebContentControllerApi } from '../api/web-content-controller.api';
import { WebLanguageControllerApi } from '../api/web-language-controller.api';
import { WebTemplateControllerApi } from '../api/web-template-controller.api';

@Component({
  selector: 'app-webapp-webcontent-index',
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
      <button type="button" (click)="toAddNewShortWebContent()" [disabled]="submitting()">Add New Short Contents</button>
      <button type="button" (click)="toAddNewLongWebContent()" [disabled]="submitting()">Add New Long Contents</button>
      <button type="button" (click)="toAddNewWebContent()" [disabled]="submitting()">Add New List Contents</button>
      <button type="button" (click)="toListWebContent()" [disabled]="submitting()">List Web Contents</button>
      <button type="button" (click)="toAddNewUpload()" [disabled]="submitting()">Add Web Image</button>
      <button type="button" (click)="toListUploads()" [disabled]="submitting()">List Images</button>
      <button type="button" (click)="toAddNewWebLanguage()" [disabled]="submitting()">Add Language</button>
      <button type="button" (click)="toListWebLanguage()" [disabled]="submitting()">List Languages</button>
      <button type="button" (click)="navigateToAddNewTemplate()" [disabled]="submitting()">Add New Template</button>
      <button type="button" (click)="navigateToListWebTemplates()" [disabled]="submitting()">List Templates</button>
      <button type="button" (click)="navigateToAddNewTemplateComponent()" [disabled]="submitting()">Add New Template Componant</button>
      <button type="button" (click)="navigateToListTemplateComponent()" [disabled]="submitting()">List Templates Componants</button>
    </form>
  `,
})
export class WebappWebcontentIndexComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly templateComponentControllerApi: TemplateComponentControllerApi,
    private readonly uploadControllerApi: UploadControllerApi,
    private readonly webContentControllerApi: WebContentControllerApi,
    private readonly webLanguageControllerApi: WebLanguageControllerApi,
    private readonly webTemplateControllerApi: WebTemplateControllerApi,
  ) {}

  protected toAddNewShortWebContent(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/webcontent/index.xhtml)
    this.webContentControllerApi.toAddNewShortWebContent().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toAddNewShortWebContent', error);
        this.submitting.set(false);
      },
    });
  }

  protected toAddNewLongWebContent(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/webcontent/index.xhtml)
    this.webContentControllerApi.toAddNewLongWebContent().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toAddNewLongWebContent', error);
        this.submitting.set(false);
      },
    });
  }

  protected toAddNewWebContent(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.webContentControllerApi.toAddNewWebContent().subscribe({
      next: () => {
        void this.router.navigateByUrl('/web-content');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toAddNewWebContent', error);
        this.submitting.set(false);
      },
    });
  }

  protected toListWebContent(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.webContentControllerApi.toListWebContent().subscribe({
      next: () => {
        void this.router.navigateByUrl('/web-contents');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toListWebContent', error);
        this.submitting.set(false);
      },
    });
  }

  protected toAddNewUpload(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.uploadControllerApi.toAddNewUpload().subscribe({
      next: () => {
        void this.router.navigateByUrl('/webcontent-upload');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toAddNewUpload', error);
        this.submitting.set(false);
      },
    });
  }

  protected toListUploads(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.uploadControllerApi.toListUploads().subscribe({
      next: () => {
        void this.router.navigateByUrl('/webcontent-uploads');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toListUploads', error);
        this.submitting.set(false);
      },
    });
  }

  protected toAddNewWebLanguage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.webLanguageControllerApi.toAddNewWebLanguage().subscribe({
      next: () => {
        void this.router.navigateByUrl('/web-language');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toAddNewWebLanguage', error);
        this.submitting.set(false);
      },
    });
  }

  protected toListWebLanguage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.webLanguageControllerApi.toListWebLanguage().subscribe({
      next: () => {
        void this.router.navigateByUrl('/web-languages');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toListWebLanguage', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAddNewTemplate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.webTemplateControllerApi.navigateToAddNewTemplate().subscribe({
      next: () => {
        void this.router.navigateByUrl('/webcontent-template');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAddNewTemplate', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListWebTemplates(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.webTemplateControllerApi.navigateToListWebTemplates().subscribe({
      next: () => {
        void this.router.navigateByUrl('/templates');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListWebTemplates', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAddNewTemplateComponent(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.templateComponentControllerApi.navigateToAddNewTemplateComponent().subscribe({
      next: () => {
        void this.router.navigateByUrl('/template-component');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAddNewTemplateComponent', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListTemplateComponent(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.templateComponentControllerApi.navigateToListTemplateComponent().subscribe({
      next: () => {
        void this.router.navigateByUrl('/template-components');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListTemplateComponent', error);
        this.submitting.set(false);
      },
    });
  }
}
