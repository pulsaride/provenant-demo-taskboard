import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-contact-us',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(ui_text): head_not_carried:title -->
      <!-- TODO(ui_text): head_not_carried:stylesheet -->
      <div id="background">
        <div id="page">
          <div id="header">
            <span id="connect"><a href="https://www.facebook.com/suwanihealth" class="facebook"></a><a href="#" (click)="$event.preventDefault()"></a><a href="#" (click)="$event.preventDefault()"></a></span>
            <span id="infos"><!-- TODO(ui_text): command_text_not_carried -->|<!-- TODO(ui_text): command_text_not_carried --></span>
            <!-- TODO(ui_text): anchor_not_carried:attribute_not_listed -->
            <ul id="navigation">
              <li><!-- TODO(ui_text): command_text_not_carried --></li>
              <li><!-- TODO(ui_text): command_text_not_carried --></li>
              <li><!-- TODO(ui_text): command_text_not_carried --></li>
              <li><!-- TODO(ui_text): command_text_not_carried --></li>
              <li class="selected"><!-- TODO(ui_text): command_text_not_carried --></li>
            </ul>
          </div>
          <div id="contents">
            <div id="main">
              <table>
                <tr style="vertical-align: top;">
                  <td>
                    <table>
                      <tr>
                        <td colspan="2">
                          <address><span>Suwani Healthcare Pvt Ltd.</span></address>
                          <!-- TODO(ui_text): html_element_not_carried:contact -->
                          <span>Udugama Road, Bataduwa, Galle</span>
                        </td>
                      </tr>
                      <tr>
                        <td><!-- TODO(ui_text): html_element_not_carried:contact --> Email  </td>
                        <td><!-- TODO(ui_text): html_element_not_carried:contact --> atckumara&#64;gmail.com  </td>
                      </tr>
                      <tr>
                        <td><!-- TODO(ui_text): html_element_not_carried:contact --> Phone  </td>
                        <td><!-- TODO(ui_text): html_element_not_carried:contact --> 091 2227707  </td>
                      </tr>
                      <tr>
                        <td><!-- TODO(ui_text): html_element_not_carried:contact --> Mobile  </td>
                        <td><!-- TODO(ui_text): html_element_not_carried:contact --> 077 3177199  </td>
                      </tr>
                      <tr>
                        <td><!-- TODO(ui_text): html_element_not_carried:contact --> Fax  </td>
                        <td><!-- TODO(ui_text): html_element_not_carried:contact --> 091 2226653  </td>
                      </tr>
                      <tr>
                        <td><!-- TODO(ui_text): html_element_not_carried:contact --> Akuressa Branch  </td>
                        <td><!-- TODO(ui_text): html_element_not_carried:contact --> 041 2284566  </td>
                      </tr>
                    </table>
                  </td>
                  <td></td>
                  <td>
                    <div>
                      <address><span> Contact us Form </span></address>
                      <table style="vertical-align: top;">
                        <tr style="vertical-align: top; text-align: left;">
                          <td>
                            <p>Your Name</p>
                          </td>
                          <td>
                            <p></p>
                          </td>
                        </tr>
                        <tr style="vertical-align: middle; text-align: left;">
                          <td>
                            <p>Your Email</p>
                          </td>
                          <td>
                            <p></p>
                          </td>
                        </tr>
                        <tr style="vertical-align: middle; text-align: left;">
                          <td>
                            <p>Your Phone</p>
                          </td>
                          <td>
                            <p></p>
                          </td>
                        </tr>
                        <tr style="vertical-align: middle; text-align: left;">
                          <td>
                            <p>Subject</p>
                          </td>
                          <td>
                            <p></p>
                          </td>
                        </tr>
                        <tr style="vertical-align: middle; text-align: left;">
                          <td>
                            <p>Message</p>
                          </td>
                          <td>
                            <p></p>
                          </td>
                        </tr>
                        <tr>
                          <td colspan="2" style="vertical-align: middle; text-align: center!important;"><!-- TODO(ui_text): command_text_not_carried --></td>
                        </tr>
                      </table>
                    </div>
                  </td>
                </tr>
              </table>
            </div>
            <div id="featured">
              <ul>
                <li></li>
                <li></li>
                <li></li>
                <li class="last"></li>
              </ul>
            </div>
            <div id="footer">
              <div id="description">
                <div><span><a href="http://www.lakmedi.com">Copyright © 2012 Lakmedipro Pvt Ltd. All rights reserved</a></span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <button type="button" routerLink="/channelling">channelling</button>
      <button type="button" routerLink="/contact-us">contact-us</button>
      <button type="button" routerLink="/main-webapp-index">main-webapp-index</button>
      <button type="button" routerLink="/webapp-home">webapp-home</button>
      <button type="button" routerLink="/webapp-reports">webapp-reports</button>
    </form>
  `,
})
export class ContactUsComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
  // TODO(nav): outcome "about" unresolved: target_view_not_captured (source: src/main/webapp/contact-us.xhtml@1436)
}
