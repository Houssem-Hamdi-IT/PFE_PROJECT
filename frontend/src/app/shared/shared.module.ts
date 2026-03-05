import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from './components/button/button.component';
import { InputComponent } from './components/input/input.component';
import { CardComponent } from './components/card/card.component';
import { TruncatePipe } from './pipes/truncate.pipe';
import { SafeHtmlPipe } from './pipes/safe-html.pipe';



@NgModule({
  declarations: [
    ButtonComponent,
    InputComponent,
    CardComponent,
    TruncatePipe,
    SafeHtmlPipe
  ],
  imports: [
    CommonModule
  ]
})
export class SharedModule { }
