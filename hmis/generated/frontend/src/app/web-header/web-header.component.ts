import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { SessionControllerApi } from '../api/session-controller.api';
import { SessionControllerLoginActionWithoutDepartmentRequest } from '../api/models';

@Component({
  selector: 'app-web-header',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
      <!-- TODO(ui_text): html_element_not_carried:link -->
      <!-- TODO(ui_text): script_not_carried -->
      <!-- TODO(ui_text): script_not_carried -->
      <!-- TODO(ui_text): script_not_carried -->
      <!-- TODO(ui_text): script_not_carried -->
      <!-- TODO(ui_text): script_not_carried -->
      <!-- TODO(ui_text): script_not_carried -->
      <!-- TODO(ui_text): script_not_carried -->
      <div id="sidebar">
        <div class="inner">
          <nav>
            <ul>
              <li><!-- TODO(ui_text): anchor_not_carried:href_not_in_context --></li>
              <li><!-- TODO(ui_text): anchor_not_carried:href_not_in_context --></li>
              <li><!-- TODO(ui_text): anchor_not_carried:href_not_in_context --></li>
              <li><!-- TODO(ui_text): anchor_not_carried:href_not_in_context --></li>
              <li><!-- TODO(ui_text): anchor_not_carried:href_not_in_context --></li>
              <li><!-- TODO(ui_text): anchor_not_carried:href_not_in_context --></li>
            </ul>
          </nav>
        </div>
      </div>
      <div id="wrapper">
        <div id="intro" class="wrapper style1 fullscreen fade-up">
          <!-- TODO(ui_text): text_expression_not_carried -->
          Just another fine responsive site template designed by HTML5 UP and released for free under the Creative Commons.
          <!-- TODO(ui_text): command_text_not_carried -->
          <!-- TODO(ui_text): label_not_extracted -->
          <select id="language" formControlName="language">
            @for (item of itemsOptions(); track $index) {
              <option [ngValue]="item.value">{{ item.label }}</option>
            }
          </select>
          <button type="button" (click)="toLoginFromWeb()" [disabled]="submitting()"><!-- TODO(ui_text): output_label_text_not_carried --></button>
        </div>
        <div id="one" class="wrapper style2 spotlights">
          <img src="legacy/images/html5up-hyperspace/pic01.jpg">
          <div class="content">
            <div class="inner"><!-- TODO(ui_text): text_expression_not_carried --><!-- TODO(ui_text): text_expression_not_carried --><!-- TODO(ui_text): command_text_not_carried --></div>
          </div>
          <img src="legacy/images/html5up-hyperspace/pic02.jpg">
          <div class="content">
            <div class="inner"> Feugiat consequat Phasellus convallis elit id ullamcorper pulvinar. Duis aliquam turpis mauris, eu ultricies erat malesuada quis. Aliquam dapibus. <!-- TODO(ui_text): command_text_not_carried --></div>
          </div>
          <img src="legacy/images/html5up-hyperspace/pic02.jpg">
          <div class="content">
            <div class="inner"> Ultricies aliquam Phasellus convallis elit id ullamcorper pulvinar. Duis aliquam turpis mauris, eu ultricies erat malesuada quis. Aliquam dapibus. <!-- TODO(ui_text): command_text_not_carried --></div>
          </div>
        </div>
        <div id="one" class="wrapper style3 fade-up">
          <div class="inner">
            <h2><!-- TODO(ui_text): text_expression_not_carried --></h2>
            <p>Phasellus convallis elit id ullamcorper pulvinar. Duis aliquam turpis mauris, eu ultricies erat malesuada quis. Aliquam dapibus, lacus eget hendrerit bibendum, urna est aliquam sem, sit amet imperdiet est velit quis lorem.</p>
            <div class="features">
              <section>
                <span class="icon solid major fa-code"></span>
                <h3>Lorem ipsum amet</h3>
                <p>Phasellus convallis elit id ullam corper amet et pulvinar. Duis aliquam turpis mauris, sed ultricies erat dapibus.</p>
              </section>
              <section>
                <span class="icon solid major fa-lock"></span>
                <h3>Aliquam sed nullam</h3>
                <p>Phasellus convallis elit id ullam corper amet et pulvinar. Duis aliquam turpis mauris, sed ultricies erat dapibus.</p>
              </section>
              <section>
                <span class="icon solid major fa-cog"></span>
                <h3>Sed erat ullam corper</h3>
                <p>Phasellus convallis elit id ullam corper amet et pulvinar. Duis aliquam turpis mauris, sed ultricies erat dapibus.</p>
              </section>
              <section>
                <span class="icon solid major fa-desktop"></span>
                <h3>Veroeros quis lorem</h3>
                <p>Phasellus convallis elit id ullam corper amet et pulvinar. Duis aliquam turpis mauris, sed ultricies erat dapibus.</p>
              </section>
              <section>
                <span class="icon solid major fa-link"></span>
                <h3>Urna quis bibendum</h3>
                <p>Phasellus convallis elit id ullam corper amet et pulvinar. Duis aliquam turpis mauris, sed ultricies erat dapibus.</p>
              </section>
              <section>
                <span class="icon major fa-gem"></span>
                <h3>Aliquam urna dapibus</h3>
                <p>Phasellus convallis elit id ullam corper amet et pulvinar. Duis aliquam turpis mauris, sed ultricies erat dapibus.</p>
              </section>
            </div>
            <ul class="actions">
              <li><!-- TODO(ui_text): command_text_not_carried --></li>
            </ul>
          </div>
        </div>
        <div id="two" class="wrapper style4 fade-up">
          <div class="inner">
            <h1><!-- TODO(ui_text): text_expression_not_carried --></h1>
          </div>
        </div>
        <div id="three" class="wrapper style5 fade-up">
          <div class="inner">
            <h1><!-- TODO(ui_text): text_expression_not_carried --></h1>
          </div>
        </div>
        <div id="four" class="wrapper style1 fade-up">
          <div class="container">
            <div class="row justify-content-center">
              <div class="col-md-8 col-lg-6 col-sm-10 col-xs-12 mt-5">
                <div class="card">
                  <div class="card-header d-flex align-items-center">
                    <div class="flex-grow-1">
                      <h4>Please Login</h4>
                    </div>
                  </div>
                  <div class="card-body">
                    <div class="row">
                      <div class="col-md-3 d-flex align-items-center"><img src="legacy/image/lock.png" alt="Logo" class="img-fluid mx-auto my-2"></div>
                      <div class="col-md-9">
                        <div class="row w-100">
                          <div class="col">
                            <div class="form-group">
                              <!-- TODO(ui_text): static_attribute_not_carried:not_listed -->
                              Username:
                              <!-- TODO(ui_text): label_not_extracted -->
                              <input id="userName" type="text" formControlName="userName" class="form-control" />
                              <!-- TODO(widget-attributes): attributes bound to userName not reproduced: autocomplete -->
                              @if (submitAttempted() && form.controls.userName.hasError('required')) {
                                <small>Username is required</small>
                              }
                            </div>
                          </div>
                        </div>
                        <div class="row w-100">
                          <div class="col">
                            <div class="form-group"><!-- TODO(ui_text): static_attribute_not_carried:not_listed -->Password: </div>
                          </div>
                        </div>
                        <div class="row w-100 mt-3">
                          <div class="col d-flex justify-content-end">
                            <button type="button" (click)="loginActionWithoutDepartment()" [disabled]="submitting()">Login</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div id="five" class="wrapper style1 fade-up">
          <div class="inner">
            <h2>Get in touch</h2>
            <p>Phasellus convallis elit id ullamcorper pulvinar. Duis aliquam turpis mauris, eu ultricies erat malesuada quis. Aliquam dapibus, lacus eget hendrerit bibendum, urna est aliquam sem, sit amet imperdiet est velit quis lorem.</p>
            <div class="split style1">
              <section><!-- TODO(ui_text): html_element_not_carried:form --><label>Name</label><label>Email</label><label>Message</label></section>
              <section>
                <ul class="contact">
                  <li>
                    <h3>Address</h3>
                    <span>
                      12345 Somewhere Road #654
                      <br>
                      Nashville, TN 00000-0000
                      <br>
                      USA
                    </span>
                  </li>
                  <li>
                    <h3>Email</h3>
                    <a href="#" (click)="$event.preventDefault()">user&#64;untitled.tld</a>
                  </li>
                  <li>
                    <h3>Phone</h3>
                    <span>(000) 000-0000</span>
                  </li>
                  <li>
                    <h3>Social</h3>
                    <ul class="icons">
                      <li><a class="icon brands fa-twitter" href="#" (click)="$event.preventDefault()"><span class="label">Twitter</span></a></li>
                      <li><a class="icon brands fa-facebook-f" href="#" (click)="$event.preventDefault()"><span class="label">Facebook</span></a></li>
                      <li><a class="icon brands fa-github" href="#" (click)="$event.preventDefault()"><span class="label">GitHub</span></a></li>
                      <li><a class="icon brands fa-instagram" href="#" (click)="$event.preventDefault()"><span class="label">Instagram</span></a></li>
                      <li><a class="icon brands fa-linkedin-in" href="#" (click)="$event.preventDefault()"><span class="label">LinkedIn</span></a></li>
                    </ul>
                  </li>
                </ul>
              </section>
            </div>
          </div>
        </div>
        <footer id="footer" class="wrapper style1-alt">
          <div class="inner">
            <ul class="menu">
              <li>© Untitled. All rights reserved.</li>
              <li>Design: <a href="http://html5up.net">HTML5 UP</a></li>
            </ul>
          </div>
        </footer>
      </div>
      <!-- TODO(f:ajax event=change process=cmbLang update=&#64;all) bound to language: ajax_update_search_expression:&#64;all -->
    </form>
  `,
})
export class WebHeaderComponent implements OnInit {
  protected readonly submitting = signal(false);
  protected readonly submitAttempted = signal(false);

  // TODO(options): populate from the legacy items property (declared List<WebLanguage>); not extracted yet
  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    language: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    userName: ['', [Validators.required]],
  });


  protected sessionController: { userName: string | null } = { userName: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly sessionControllerApi: SessionControllerApi,
  ) {}
  // TODO(nav): outcome "#one" unresolved: target_view_not_captured (source: src/main/webapp/resources/ezcomp/web_header.xhtml@2871)
  // TODO(nav): outcome "generic.html" unresolved: faces_mapping_not_suffix_only (source: src/main/webapp/resources/ezcomp/web_header.xhtml@4276)
  // TODO(nav): outcome "generic.html" unresolved: faces_mapping_not_suffix_only (source: src/main/webapp/resources/ezcomp/web_header.xhtml@4898)
  // TODO(nav): outcome "generic.html" unresolved: faces_mapping_not_suffix_only (source: src/main/webapp/resources/ezcomp/web_header.xhtml@5519)
  // TODO(nav): outcome "generic.html" unresolved: faces_mapping_not_suffix_only (source: src/main/webapp/resources/ezcomp/web_header.xhtml@8503)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.sessionControllerApi.getUserName().subscribe({
      next: (value) => { this.sessionController.userName = value; if (value != null) { this.form.patchValue({ userName: value }); } },
      error: (error: unknown) => { console.error('sessionController.userName', error); },
    });
  }

  protected toLoginFromWeb(): void {
    this.submitAttempted.set(true);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/resources/ezcomp/web_header.xhtml)
    this.sessionControllerApi.toLoginFromWeb().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toLoginFromWeb', error);
        this.submitting.set(false);
      },
    });
  }

  protected loginActionWithoutDepartment(): void {
    this.submitAttempted.set(true);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: sessionController.loginActionWithoutDepartment
    // business logic not yet extracted for loginActionWithoutDepartment — see eir::uir's module docs
    console.warn("loginActionWithoutDepartment: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/resources/ezcomp/web_header.xhtml)
    this.submitting.set(false);
  }
}
