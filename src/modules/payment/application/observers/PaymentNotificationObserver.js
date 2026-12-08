export default class PaymentNotificationObserver {
  constructor(notificationHandler) {
    this.notificationHandler = notificationHandler;
  }

  async update(event) {
    const messages = {
      receipt_submitted: `Your receipt for installment #${event.installmentNumber} has been submitted and is waiting for verification.`,

      payment_approved: `Your payment for installment #${event.installmentNumber} has been approved successfully.`,

      payment_rejected: `Your payment for installment #${event.installmentNumber} has been rejected. Please review the verification note and submit a new payment if required.`,

      payment_requires_review: `Your payment for installment #${event.installmentNumber} requires additional verification.`,
    };

    const message = event.message || messages[event.type];

    if (!message) {
      throw new Error(`Unsupported payment event: ${event.type}`);
    }

    await this.notificationHandler({
      ...event,
      message,
    });
  }
}
