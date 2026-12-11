import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ConversationContext } from '../api/conversation';
import { PatientControllerApi } from '../api/patient-controller.api';
import { SessionControllerApi } from '../api/session-controller.api';

@Component({
  selector: 'app-themes-html5up-hyperspace-index',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" (ngSubmit)="navigateToLoginPage()" data-legacy-body>
      <!-- TODO(ui_text): head_not_carried:title -->
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): head_not_carried:link -->
      <!-- TODO(ui_text): html_element_not_carried:noscript -->
      <section id="sidebar">
        <div class="inner">
          <nav>
            <ul>
              <li><!-- TODO(ui_text): command_text_not_carried --></li>
              <li><!-- TODO(ui_text): command_text_not_carried --></li>
              <li><!-- TODO(ui_text): command_text_not_carried --></li>
              <li><!-- TODO(ui_text): command_text_not_carried --></li>
              <li><!-- TODO(ui_text): command_text_not_carried --></li>
              <li><!-- TODO(ui_text): command_text_not_carried --></li>
              <li><!-- TODO(ui_text): command_text_not_carried --></li>
            </ul>
          </nav>
        </div>
      </section>
      <div id="wrapper">
        <section id="home" class="wrapper style1 fullscreen fade-up">
          <div class="inner">
            <div class="container-fluid row w-100">
              <div class="col-8">
                <h1><!-- TODO(ui_text): text_expression_not_carried --></h1>
              </div>
              <div class="col-4">
      <!-- TODO(widget): ui:repeat bound to webLanguageController.items not emitted: endpoint_not_available -->
                <!-- TODO(ui_text): command_text_not_carried -->
              </div>
            </div>
            <!-- TODO(ui_text): image_not_carried:src_not_proven -->
            <p><!-- TODO(ui_text): text_expression_not_carried --></p>
          </div>
        </section>
        <section id="about" class="wrapper style2 spotlights">
          <section>
            <a class="image" href="#" (click)="$event.preventDefault()"><!-- TODO(ui_text): image_not_carried:src_not_proven --></a>
            <div class="content">
              <div class="inner">
                <h2><!-- TODO(ui_text): text_expression_not_carried --></h2>
                <p><!-- TODO(ui_text): output_label_text_not_carried --></p>
              </div>
            </div>
          </section>
          <section>
            <a class="image" href="#" (click)="$event.preventDefault()"><!-- TODO(ui_text): image_not_carried:src_not_proven --></a>
            <div class="content">
              <div class="inner">
                <h2><!-- TODO(ui_text): text_expression_not_carried --></h2>
                <p><!-- TODO(ui_text): text_expression_not_carried --></p>
              </div>
            </div>
          </section>
          <section>
            <a class="image" href="#" (click)="$event.preventDefault()"><!-- TODO(ui_text): image_not_carried:src_not_proven --></a>
            <div class="content">
              <div class="inner">
                <h2><!-- TODO(ui_text): text_expression_not_carried --></h2>
                <p><!-- TODO(ui_text): text_expression_not_carried --></p>
              </div>
            </div>
          </section>
        </section>
        <section id="services" class="wrapper style3 fade-up">
          <div class="inner">
            <h2><!-- TODO(ui_text): text_expression_not_carried --></h2>
            <p><!-- TODO(ui_text): text_expression_not_carried --></p>
            <div class="features">
              <section>
                <!-- TODO(ui_text): static_attribute_not_carried:class -->
                <h3><!-- TODO(ui_text): text_expression_not_carried --></h3>
                <p><!-- TODO(ui_text): text_expression_not_carried --></p>
              </section>
              <section>
                <!-- TODO(ui_text): static_attribute_not_carried:class -->
                <h3><!-- TODO(ui_text): text_expression_not_carried --></h3>
                <p><!-- TODO(ui_text): text_expression_not_carried --></p>
              </section>
              <section>
                <!-- TODO(ui_text): static_attribute_not_carried:class -->
                <h3><!-- TODO(ui_text): text_expression_not_carried --></h3>
                <p><!-- TODO(ui_text): text_expression_not_carried --></p>
              </section>
              <section>
                <!-- TODO(ui_text): static_attribute_not_carried:class -->
                <h3><!-- TODO(ui_text): text_expression_not_carried --></h3>
                <p><!-- TODO(ui_text): text_expression_not_carried --></p>
              </section>
              <section>
                <!-- TODO(ui_text): static_attribute_not_carried:class -->
                <h3><!-- TODO(ui_text): text_expression_not_carried --></h3>
                <p><!-- TODO(ui_text): text_expression_not_carried --></p>
              </section>
              <section>
                <!-- TODO(ui_text): static_attribute_not_carried:class -->
                <h3><!-- TODO(ui_text): text_expression_not_carried --></h3>
                <p><!-- TODO(ui_text): text_expression_not_carried --></p>
              </section>
              <section>
                <!-- TODO(ui_text): static_attribute_not_carried:class -->
                <h3><!-- TODO(ui_text): text_expression_not_carried --></h3>
                <p><!-- TODO(ui_text): text_expression_not_carried --></p>
              </section>
              <section>
                <!-- TODO(ui_text): static_attribute_not_carried:class -->
                <h3><!-- TODO(ui_text): text_expression_not_carried --></h3>
                <p><!-- TODO(ui_text): text_expression_not_carried --></p>
              </section>
            </div>
          </div>
        </section>
        <section id="consult" class="wrapper style1 fade-up">
          <div class="inner">
            <h2><!-- TODO(ui_text): text_expression_not_carried --></h2>
            <div class="table-wrapper">
              <table>
                <tr>
                  <td><!-- TODO(ui_text): label_for_not_carried:label_target_not_a_field --></td>
                  <td>
                    <!-- TODO(widget): p:autoComplete bound to current not emitted: widget_type_mismatch (inputStyle, placeholder) -->
                  </td>
                </tr>
                <tr>
                  <td><!-- TODO(ui_text): label_for_not_carried:label_target_not_a_field --></td>
                  <td></td>
                </tr>
                <tr>
                  <td></td>
                  <td>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="password" type="text" formControlName="password" />
                  </td>
                </tr>
                <tr>
                  <td></td>
                  <td>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="password" type="text" formControlName="password" />
                  </td>
                </tr>
              </table>
            </div>
            <ul class="actions">
              <li><!-- TODO(ui_text): command_text_not_carried --></li>
            </ul>
          </div>
        </section>
        <section id="reports" class="wrapper style2 spotlights">
          <div class="inner">
            <h2><!-- TODO(ui_text): text_expression_not_carried --></h2>
            <p><!-- TODO(ui_text): unescaped_output_not_carried --></p>
            <div class="table-wrapper">
              <table>
                <tr>
                  <td><!-- TODO(ui_text): output_label_text_not_carried --></td>
                  <td></td>
                </tr>
                <tr>
                  <td><!-- TODO(ui_text): output_label_text_not_carried --></td>
                  <td></td>
                </tr>
              </table>
            </div>
            <ul class="actions">
              <li><!-- TODO(ui_text): command_text_not_carried --></li>
            </ul>
          </div>
        </section>
        <section id="portal" class="wrapper style3 fade-up">
          <div class="inner">
            <h2><!-- TODO(ui_text): text_expression_not_carried --></h2>
            <p><!-- TODO(ui_text): unescaped_output_not_carried --></p>
            <div class="features">
              <section>
                <span class="icon solid major fa-code"></span>
                <h3><!-- TODO(ui_text): text_expression_not_carried --></h3>
                <p><!-- TODO(ui_text): unescaped_output_not_carried --></p>
              </section>
              <section>
                <button type="submit" [disabled]="submitting()"><span class="icon solid major fa-code"></span><h3><!-- TODO(ui_text): text_expression_not_carried --></h3></button>
                <p><!-- TODO(ui_text): unescaped_output_not_carried --></p>
              </section>
            </div>
            <ul class="actions">
              <li><!-- TODO(ui_text): anchor_not_carried:href_not_in_context --></li>
            </ul>
          </div>
        </section>
        <section id="contact" class="wrapper style1 fade-up">
          <div class="inner">
            <h2><!-- TODO(ui_text): text_expression_not_carried --></h2>
            <p><!-- TODO(ui_text): unescaped_output_not_carried --></p>
            <div class="split style1">
              <section><!-- TODO(ui_text): html_element_not_carried:form --></section>
              <section>
                <ul class="contact">
                  <li>
                    <h3><!-- TODO(ui_text): text_expression_not_carried --></h3>
                    <span><!-- TODO(ui_text): unescaped_output_not_carried --></span>
                  </li>
                  <li>
                    <h3><!-- TODO(ui_text): text_expression_not_carried --></h3>
                    <span><!-- TODO(ui_text): unescaped_output_not_carried --></span>
                  </li>
                  <li>
                    <h3><!-- TODO(ui_text): text_expression_not_carried --></h3>
                    <span><!-- TODO(ui_text): unescaped_output_not_carried --></span>
                  </li>
                  <li>
                    <h3><!-- TODO(ui_text): text_expression_not_carried --></h3>
                    <ul class="icons">
                      <li><a class="icon brands fa-twitter" href="#" (click)="$event.preventDefault()"><span class="label"><!-- TODO(ui_text): text_expression_not_carried --></span></a></li>
                      <li><a class="icon brands fa-facebook-f" href="#" (click)="$event.preventDefault()"><span class="label"><!-- TODO(ui_text): text_expression_not_carried --></span></a></li>
                      <li><a class="icon brands fa-github" href="#" (click)="$event.preventDefault()"><span class="label"><!-- TODO(ui_text): text_expression_not_carried --></span></a></li>
                      <li><a class="icon brands fa-instagram" href="#" (click)="$event.preventDefault()"><span class="label"><!-- TODO(ui_text): text_expression_not_carried --></span></a></li>
                      <li><a class="icon brands fa-linkedin-in" href="#" (click)="$event.preventDefault()"><span class="label"><!-- TODO(ui_text): text_expression_not_carried --></span></a></li>
                    </ul>
                  </li>
                </ul>
              </section>
            </div>
          </div>
        </section>
      </div>
      <footer id="footer" class="wrapper style1-alt">
        <div class="inner">
          <ul class="menu">
            <li>© Untitled. All rights reserved.</li>
            <li>Design: <a href="http://html5up.net">HTML5 UP</a></li>
          </ul>
        </div>
      </footer>
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <button type="button" routerLink="/webapp-home" [queryParams]="conversation.carried()">webapp-home</button>
    </form>
  `,
})
export class ThemesHtml5upHyperspaceIndexComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    password: [''],
  });


  protected patientController: { password: string | null } = { password: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly conversation: ConversationContext,
    private readonly patientControllerApi: PatientControllerApi,
    private readonly sessionControllerApi: SessionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.patientControllerApi.getPassword().subscribe({
      next: (value) => { this.patientController.password = value; if (value != null) { this.form.patchValue({ password: value }); } },
      error: (error: unknown) => { console.error('patientController.password', error); },
    });
  }

  protected navigateToLoginPage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.sessionControllerApi.navigateToLoginPage().subscribe({
      next: () => {
        void this.router.navigateByUrl('/index1');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToLoginPage', error);
        this.submitting.set(false);
      },
    });
  }
}
