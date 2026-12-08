export default class ChapaPaymentStrategy {
  process(payment, transactionReference) {
    payment.startChapaPayment(transactionReference);

    return payment;
  }
}
