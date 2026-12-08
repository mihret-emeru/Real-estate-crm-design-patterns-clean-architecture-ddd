export default class ReceiptPaymentStrategy {
  process(payment, receipt) {
    payment.submitReceipt(receipt);

    return payment;
  }
}
