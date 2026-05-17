import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { RouterLinkActive } from "@angular/router";


@Component({  selector: 'app-counter',
  templateUrl: './counter-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLinkActive],
})
export class CounterPageComponent {

  counter = 10;

  counterSignal = signal(10);

  increaseBy(value: number) {
    this.counter += value;
    this.counterSignal.update((current) => current + value);
  } 

   resetCounter() {
    this.counter = 0;
    this.counterSignal.set(0);
  } 


}