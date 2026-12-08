export class Money {
  constructor(amount, currency = "ETB") {
    const numericAmount = Number(amount);

    if (!Number.isFinite(numericAmount) || numericAmount < 0) {
      throw new Error("Money amount must be a valid non-negative number.");
    }

    if (!currency || typeof currency !== "string") {
      throw new Error("Currency is required.");
    }

    this.amount = numericAmount;
    this.currency = currency.trim().toUpperCase();

    Object.freeze(this);
  }

  add(other) {
    this.validateCurrency(other);

    return new Money(this.amount + other.amount, this.currency);
  }

  subtract(other) {
    this.validateCurrency(other);

    if (other.amount > this.amount) {
      throw new Error("Insufficient money for subtraction.");
    }

    return new Money(this.amount - other.amount, this.currency);
  }

  equals(other) {
    return (
      other instanceof Money &&
      this.amount === other.amount &&
      this.currency === other.currency
    );
  }

  validateCurrency(other) {
    if (!(other instanceof Money)) {
      throw new Error("Operation requires another Money value.");
    }

    if (this.currency !== other.currency) {
      throw new Error("Cannot operate on different currencies.");
    }
  }
}
