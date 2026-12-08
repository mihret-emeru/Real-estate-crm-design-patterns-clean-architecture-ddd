import { Money } from "./Money.js";

const CONTRACT_STATUSES = [
  "pending_signature",
  "signed",
  "completed",
  "cancelled",
];

const PAYMENT_FREQUENCIES = ["monthly", "quarterly", "yearly", "one_time"];

export class Contract {
  constructor(data) {
    if (!data || typeof data !== "object") {
      throw new Error("Contract data is required.");
    }

    if (!data.contractNumber?.trim()) {
      throw new Error("Contract number is required.");
    }

    if (!data.property) {
      throw new Error("Property is required.");
    }

    if (!data.manager) {
      throw new Error("Contract manager is required.");
    }

    if (Boolean(data.client) === Boolean(data.lead)) {
      throw new Error(
        "A contract must have either a client or a lead, but not both.",
      );
    }

    const currency = data.currency || "ETB";

    const salePrice = new Money(data.salePrice, currency);
    const downPayment = new Money(data.downPayment || 0, currency);

    if (salePrice.amount <= 0) {
      throw new Error("Sale price must be greater than zero.");
    }

    const remainingBalance = salePrice.subtract(downPayment);

    const status = data.status || "pending_signature";

    if (!CONTRACT_STATUSES.includes(status)) {
      throw new Error("Invalid contract status.");
    }

    const paymentFrequency = data.paymentFrequency || "monthly";

    if (!PAYMENT_FREQUENCIES.includes(paymentFrequency)) {
      throw new Error("Invalid payment frequency.");
    }

    this.contractNumber = data.contractNumber.trim();
    this._id = data._id || null;

    this.client = data.client || null;
    this.lead = data.lead || null;
    this.property = data.property;
    this.manager = data.manager;

    this.salePrice = salePrice;
    this.downPayment = downPayment;
    this.remainingBalance = remainingBalance;

    this.currency = currency;

    this.installmentMonths = Number(data.installmentMonths || 0);

    this.paymentFrequency = paymentFrequency;
    this.status = status;
    this.contractType = data.contractType || "generated";
    this.document = data.document || null;

    this.clientSignature = data.clientSignature || null;
    this.clientSignedAt = data.clientSignedAt || null;

    this.paymentSchedule = Array.isArray(data.paymentSchedule)
      ? data.paymentSchedule
      : [];

    this.terms = data.terms || "";
    this.startDate = data.startDate || null;
    this.endDate = data.endDate || null;
  }

  sign(signature) {
    if (this.status !== "pending_signature") {
      throw new Error("Only contracts awaiting signature can be signed.");
    }

    if (this.contractType !== "generated") {
      throw new Error(
        "Only generated contracts can be signed through this process.",
      );
    }

    if (!signature || typeof signature !== "string") {
      throw new Error("A valid client signature is required.");
    }

    this.clientSignature = signature;
    this.clientSignedAt = new Date();
    this.status = "signed";
  }

  complete() {
    if (this.status !== "signed") {
      throw new Error("Only signed contracts can be completed.");
    }

    this.status = "completed";
  }

  cancel() {
    if (this.status === "completed") {
      throw new Error("Completed contracts cannot be cancelled.");
    }

    if (this.status === "cancelled") {
      throw new Error("Contract is already cancelled.");
    }

    this.status = "cancelled";
  }
}
