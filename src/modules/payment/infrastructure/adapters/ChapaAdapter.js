export default class ChapaAdapter {
  constructor(secretKey = process.env.CHAPA_SECRET_KEY) {
    this.secretKey = secretKey;
    this.baseUrl = "https://api.chapa.co/v1";
  }

  async initializePayment(payload) {
    if (!this.secretKey) {
      throw new Error("CHAPA_SECRET_KEY is not configured.");
    }

    const response = await fetch(`${this.baseUrl}/transaction/initialize`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${this.secretKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      cache: "no-store",
    });

    const responseText = await response.text();

    let result;

    try {
      result = JSON.parse(responseText);
    } catch {
      const error = new Error(
        `Chapa returned a non-JSON response (HTTP ${response.status}): ${responseText.slice(0, 300)}`,
      );

      error.statusCode = 502;
      throw error;
    }

    if (!response.ok || result.status !== "success") {
      let message = "Chapa rejected the payment initialization.";

      if (typeof result.message === "string") {
        message = result.message;
      } else if (result.message && typeof result.message === "object") {
        message = Object.entries(result.message)
          .map(([field, errors]) =>
            Array.isArray(errors)
              ? `${field}: ${errors.join(", ")}`
              : `${field}: ${String(errors)}`,
          )
          .join(" | ");
      }

      const error = new Error(message);
      error.statusCode = 400;
      error.responseData = result;
      throw error;
    }

    if (!result.data?.checkout_url) {
      const error = new Error(
        "Chapa initialized the transaction but did not return a checkout URL.",
      );
      error.statusCode = 500;
      error.responseData = result;
      throw error;
    }

    return {
      checkoutUrl: result.data.checkout_url,
      transactionReference: payload.tx_ref,
      rawResponse: result,
    };
  }

  async verifyPayment(transactionReference) {
    if (!this.secretKey) {
      throw new Error("CHAPA_SECRET_KEY is not configured.");
    }

    const response = await fetch(
      `${this.baseUrl}/transaction/verify/${encodeURIComponent(
        transactionReference,
      )}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${this.secretKey}`,
        },
        cache: "no-store",
      },
    );

    const result = await response.json();

    if (!response.ok || result.status !== "success") {
      throw new Error(result.message || "Chapa payment verification failed.");
    }

    return result.data;
  }
}
