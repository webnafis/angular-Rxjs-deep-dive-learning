import {
  Component,
  computed,
  DestroyRef,
  effect,
  inject,
  signal,
} from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { interval, map, Observable } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
})
export class AppComponent {
  clickCount = signal(0);
  private destroyRef = inject(DestroyRef);
  // interval = signal(0);
  // doubleInterval = computed(() => this.interval() * 2);
  clickCount$ = toObservable(this.clickCount);
  interval$ = interval(1000);
  // intervalSignal = toSignal(this.interval$);
  intervalSignal = toSignal(this.interval$, { initialValue: 0 });
  // automatically unsubscribe the observables converted to signal using to signal if you dont set the manual cleanup to true

  customInterval$ = new Observable((subscriber) => {
    // subscriber.error();
    let timeExecuted = 0;
    const interval = setInterval(() => {
      if (timeExecuted > 3) {
        clearInterval(interval);
        subscriber.complete();
        return;
      }
      console.log('Emitting new value....');
      subscriber.next({ message: 'New value from nsa' });
      timeExecuted++;
    }, 1000);
  });
  constructor() {
    // effect(() => {
    //   console.log(`Clicked button ${this.clickCount()} times.`);
    // });
    // toObservable(this.clickCount)
  }

  ngOnInit(): void {
    // // have to do cleanup here if use
    // setInterval(() => {
    //   this.interval.update((prev) => prev + 1);
    // }, 1000);
    // const subsciption = interval(1000)
    //   .pipe(
    //     // map((val) => val * 2),
    //     map((val) => val * 2)
    //   )
    //   .subscribe({
    //     next: (val) => console.log(val),
    //   });
    // this.destroyRef.onDestroy(() => {
    //   subsciption.unsubscribe();
    // });

    const subsciption = this.clickCount$.subscribe({
      next: (val) => console.log(`Clicked button ${this.clickCount()} times.`),
    });
    this.destroyRef.onDestroy(() => {
      subsciption.unsubscribe();
    });

    const subsciption1 = this.customInterval$.subscribe({
      next: (val) => console.log(val),
      complete: () => console.log('completed!'), // Auto-closes subscription
      error: (err) => console.log(err),
    });
    // this.destroyRef.onDestroy(() => {
    //   subsciption1.unsubscribe(); // Safe but unnecessary if already completed
    // });
  }
  onClick() {
    this.clickCount.update((prevCount) => prevCount + 1);
  }
}
