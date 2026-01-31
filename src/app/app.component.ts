import { Component } from '@angular/core';
import { InputOtpModule } from 'primeng/inputotp';
import { FormControl, FormBuilder, FormGroup} from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [InputOtpModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Pranav';
  name:string='';
  empty:string='';
  name1:string='';
  otp!: FormGroup;
  getInp(event:Event){
    this.empty = (event.target as HTMLInputElement).value;
  }
  getsUser(){
    this.name = this.empty;
  }
  setsUser(){
    this.name1 = "Pranav Deshpande"
  }
  constructor(private formBuilder: FormBuilder){}
  ngOnInit(): void{
    this.otp = this.formBuilder.group({
      otpInput: new FormControl('')
    })
  }
  ngAfterViewInit(): void{
    this.setOtpContraints()
  }
  /**Function to set attributes to OTP component */
  private setOtpContraints(): void{
    const component = document.querySelector('.p-inputotp');
    if(!component) return;
    const inputs = component.querySelectorAll<HTMLInputElement>('.p-inputotp-input');

    inputs.forEach((input, index) => {
      input.setAttribute('maxLength', '1');
      input.setAttribute('pattern', '[0-9]');
      input.setAttribute('inputMode', 'numeric');

    input.addEventListener('beforeinput', (event: InputEvent) => {
      if (event.data && !/^\d$/.test(event.data)) {
        event.preventDefault();
      }
    });

      input.addEventListener('keydown', (event: KeyboardEvent) => {
        if (event.key !== 'Backspace') return;

        event.preventDefault();

        // Clear current input
        input.value = '';

        // Move focus to previous input
        if (index > 0) {
          const prevInput = inputs[index - 1];
          prevInput.focus();
        }

        // Trigger input event so PrimeNG updates its model
        input.dispatchEvent(new Event('input', { bubbles: true }));
      });
    })
  }
}
