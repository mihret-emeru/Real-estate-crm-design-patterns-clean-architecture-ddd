import { createNotification } from "@/utils/createNotification";

const notificationTypes = {
  receipt_submitted: {
    type: "payment_receipt_submitted",
    title: "Receipt Submitted",
  },

  payment_approved: {
    type: "payment_paid",
    title: "Payment Approved",
  },

  payment_rejected: {
    type: "payment_rejected",
    title: "Payment Rejected",
  },

  payment_requires_review: {
    type: "payment_review_required",
    title: "Payment Requires Review",
  },
};

export default async function createPaymentNotificationHandler(event) {
  const notification = notificationTypes[event.type];

  if (!notification || !event.clientId) {
    return;
  }

  await createNotification({
    recipient: event.clientId,
    type: notification.type,
    title: notification.title,
    message: event.message,
    link: `/client/payments/${event.paymentId}`,
    metadata: {
      paymentId: event.paymentId,
      propertyId: event.propertyId,
      installmentNumber: event.installmentNumber,
      status: event.status,
      verificationNotes: event.verificationNotes || "",
      eventType: event.type,
    },
    sendEmailNotification: Boolean(event.sendEmailNotification),
  });
}
