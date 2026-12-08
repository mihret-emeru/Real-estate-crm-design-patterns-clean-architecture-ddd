const PAYMENT_STATUSES = [
  "pending",
  "pending_verification",
  "paid",
  "rejected",
  "review_required",
  "overdue",
];

const PAYMENT_METHODS = ["receipt", "chapa"];

export default class Payment {
  constructor(data) {
    this.id = data.id || data._id?.toString() || null;
    this.contract = data.contract;
    this.client = data.client || null;
    this.lead = data.lead || null;
    this.property = data.property;

    this.installmentNumber = Number(data.installmentNumber);
    this.dueDate = new Date(data.dueDate);

    this.expectedAmount = Number(data.expectedAmount);
    this.paidAmount = Number(data.paidAmount || 0);

    this.paymentMethod = data.paymentMethod || "receipt";
    this.paymentStatus = data.paymentStatus || "pending";

    this.receipt = data.receipt || {};
    this.chapaReceiptUrl = data.chapaReceiptUrl || "";
    this.transactionReference = data.transactionReference || "";

    this.paymentDate = data.paymentDate || null;
    this.verificationNotes = data.verificationNotes || "";
    this.verifiedBy = data.verifiedBy || null;
    this.verifiedAt = data.verifiedAt || null;

    this.notes = data.notes || "";

    this.validate();
  }

  validate() {
    if (!this.contract || !this.property) {
      throw new Error("Payment must belong to a contract and property.");
    }

    if (Boolean(this.client) === Boolean(this.lead)) {
      throw new Error(
        "A payment must belong to either a client or a lead, not both.",
      );
    }

    if (
      !Number.isInteger(this.installmentNumber) ||
      this.installmentNumber < 1
    ) {
      throw new Error("Invalid installment number.");
    }

    if (!Number.isFinite(this.expectedAmount) || this.expectedAmount <= 0) {
      throw new Error("Expected payment amount must be greater than zero.");
    }

    if (!Number.isFinite(this.paidAmount) || this.paidAmount < 0) {
      throw new Error("Paid amount cannot be negative.");
    }

    if (Number.isNaN(this.dueDate.getTime())) {
      throw new Error("Invalid payment due date.");
    }

    if (!PAYMENT_STATUSES.includes(this.paymentStatus)) {
      throw new Error("Invalid payment status.");
    }

    if (!PAYMENT_METHODS.includes(this.paymentMethod)) {
      throw new Error("Invalid payment method.");
    }
  }

  submitReceipt(receipt) {
    if (this.paymentStatus === "paid") {
      throw new Error("This installment has already been paid.");
    }

    if (this.paymentStatus === "pending_verification") {
      throw new Error("This receipt is already awaiting verification.");
    }

    if (!receipt?.fileUrl || !receipt?.fileName) {
      throw new Error("A valid payment receipt is required.");
    }

    this.paymentMethod = "receipt";
    this.receipt = {
      ...receipt,
      uploadedAt: new Date(),
    };

    this.paymentStatus = "pending_verification";
    this.verifiedBy = null;
    this.verifiedAt = null;
    this.verificationNotes = "";
  }

  startChapaPayment(transactionReference) {
    if (
      ["paid", "pending_verification", "review_required"].includes(
        this.paymentStatus,
      )
    ) {
      throw new Error("This payment cannot be initialized through Chapa.");
    }

    if (!transactionReference) {
      throw new Error("Transaction reference is required.");
    }

    this.paymentMethod = "chapa";
    this.transactionReference = transactionReference;
    this.paymentStatus = "pending";
  }

  markAsPaid({
    paidAmount,
    paymentDate = new Date(),
    verifiedBy = null,
    verificationNotes = "",
  }) {
    const amount = Number(paidAmount) || this.expectedAmount;

    if (!Number.isFinite(amount) || amount < 0) {
      throw new Error("Invalid paid amount.");
    }

    this.paymentStatus = "paid";
    this.paidAmount = amount;
    this.paymentDate = paymentDate;
    this.verifiedBy = verifiedBy;
    this.verifiedAt = new Date();
    this.verificationNotes = verificationNotes;
  }

  reject(verifiedBy, verificationNotes = "") {
    this.paymentStatus = "rejected";
    this.paidAmount = 0;
    this.verifiedBy = verifiedBy;
    this.verifiedAt = new Date();
    this.verificationNotes = verificationNotes;
  }

  requireReview(verifiedBy, verificationNotes = "") {
    this.paymentStatus = "review_required";
    this.verifiedBy = verifiedBy;
    this.verifiedAt = new Date();
    this.verificationNotes = verificationNotes;
  }

  updateOverdueStatus(today = new Date()) {
    if (
      this.paymentStatus === "pending" &&
      new Date(this.dueDate).setHours(0, 0, 0, 0) <
        new Date(today).setHours(0, 0, 0, 0)
    ) {
      this.paymentStatus = "overdue";
    }
  }
}

export { PAYMENT_STATUSES, PAYMENT_METHODS };
