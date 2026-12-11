import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-temp',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <div class="container-fluid">
        <h1>Arogya Healthcare Service (Pvt) Ltd</h1>
        <h2>No.92, Main Street, Tangalle</h2>
        <h3>Phone: 047 22 40 488,071 22 24 488-0712224488</h3>
        <h4>Email : arogyachp&#64;gmail.com</h4>
        <br>
        <hr>
        <h1>Deposit Receipt</h1>
        <br>
        Name : &#123;name&#125;
        <br>
        BHT : (bht&#125;
        <br>
        Admission Type : &#123;admission_type&#125;
        <br>
        Date of Admissions: &#123;date_of_admission)
        <br>
        Age : &#123;patient_age&#125;
        <br>
        Sex : &#123;patient_sex&#125;
        <br>
        NIC / Passport: &#123;patient_nic&#125;
        <br>
        Phone : &#123;patient_phone&#125;
        <br>
        Address : &#123;patient_address&#125;
        <br>
        Paying Amount : &#123;net_total&#125; &#123;net_total_in_words&#125;
        <br>
        Bill No : &#123;ind_id&#125;
        <br>
        Payment Method : &#123;payment_method&#125;
        <br>
        Cashier : &#123;cashier_user_name&#125;
        <br>
        Date : &#123;bill_date&#125;
        <br>
        Time* : &#123;bill_type&#125;
        <br>
      </div>
    </form>
  `,
})
export class TempComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
