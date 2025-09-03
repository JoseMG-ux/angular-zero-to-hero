import { Component, signal } from "@angular/core";

@Component({
  selector: 'app-counter-page',
  templateUrl: './counter-page.html',
  styleUrls: ['./counter-page.css'],
})
export class CounterPageComponent {
  counter = 0;
  counterSignal = signal(0);

  increaseBy(value: number): void {
    this.counter += value;
    this.counterSignal.update(() => this.counter);
  }

  decreaseBy(value: number): void {
    this.counter -= value;
    this.counterSignal.update(() => this.counter);
  }
  resetCounter(value: number): void {
    this.counter = value;
    this.counterSignal.set(value);
  }
}
