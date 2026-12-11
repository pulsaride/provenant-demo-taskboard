import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-tem',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(ui_text): script_not_carried -->
      <!-- TODO(ui_text): anchor_not_carried:attribute_not_listed -->
      <br>
      <!-- TODO(ui_text): anchor_not_carried:attribute_not_listed -->
      <br>
      <table id="datatable">
        <tr>
          <th>Column 1</th>
          <th>Column &quot;cool&quot; 2</th>
          <th>Column 3</th>
          <th>Column 4</th>
        </tr>
        <tr>
          <td>100,111</td>
          <td>200</td>
          <td>300</td>
          <td>Ã¡Ã©Ã­Ã³Ãº</td>
        </tr>
        <tr>
          <td>400</td>
          <td>500</td>
          <td>600</td>
          <td>Ã&#160;Ã¨Ã¬Ã²Ã¹</td>
        </tr>
        <tr>
          <td>Text</td>
          <td>More text</td>
          <td>Text with new line</td>
          <td>Ã§ Ã± Ã„Ã‹Ã�Ã–Ãœ Ã¤Ã«Ã¯Ã¶Ã¼</td>
        </tr>
      </table>
    </form>
  `,
})
export class TemComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
