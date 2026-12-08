import Payment from "../domain/Payment.js";

const getId = (value) => {
  if (!value) return null;
  return value._id ? value._id.toString() : value.toString();
};

export default class PaymentMapper {
  static toDomain(document) {
    if (!document) return null;

    const data =
      typeof document.toObject === "function" ? document.toObject() : document;

    return new Payment({
      ...data,
      id: getId(data._id || data.id),
      contract: getId(data.contract),
      client: getId(data.client),
      lead: getId(data.lead),
      property: getId(data.property),
      verifiedBy: getId(data.verifiedBy),
    });
  }

  static toPersistence(payment) {
    return {
      contract: getId(payment.contract),
      client: getId(payment.client),
      lead: getId(payment.lead),
      property: getId(payment.property),
      installmentNumber: payment.installmentNumber,
      dueDate: payment.dueDate,
      expectedAmount: payment.expectedAmount,
      paidAmount: payment.paidAmount,
      paymentMethod: payment.paymentMethod,
      paymentStatus: payment.paymentStatus,
      receipt: payment.receipt,
      chapaReceiptUrl: payment.chapaReceiptUrl,
      transactionReference: payment.transactionReference,
      paymentDate: payment.paymentDate,
      verificationNotes: payment.verificationNotes,
      verifiedBy: getId(payment.verifiedBy),
      verifiedAt: payment.verifiedAt,
      notes: payment.notes,
    };
  }
}
