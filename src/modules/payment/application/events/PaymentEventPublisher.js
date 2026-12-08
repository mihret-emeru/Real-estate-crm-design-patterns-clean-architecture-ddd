export default class PaymentEventPublisher {
  constructor() {
    this.observers = [];
  }

  subscribe(observer) {
    if (!observer || typeof observer.update !== "function") {
      throw new Error("Observer must implement an update() method.");
    }

    this.observers.push(observer);
  }

  unsubscribe(observer) {
    this.observers = this.observers.filter((item) => item !== observer);
  }

  async publish(event) {
    await Promise.all(this.observers.map((observer) => observer.update(event)));
  }
}
