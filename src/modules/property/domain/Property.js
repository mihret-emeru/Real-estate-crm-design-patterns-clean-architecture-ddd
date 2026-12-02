const PROPERTY_TYPES = ["apartment", "villa", "commercial"];

const PROPERTY_STATUSES = ["available", "reserved", "sold"];

export class Property {
  constructor(data) {
    if (!data || typeof data !== "object") {
      throw new Error("Property data is required.");
    }

    if (!data.title?.trim()) {
      throw new Error("Property title is required.");
    }

    if (!data.description?.trim()) {
      throw new Error("Property description is required.");
    }

    if (!PROPERTY_TYPES.includes(data.propertyType)) {
      throw new Error("Invalid property type.");
    }

    const price = Number(data.price);

    if (!Number.isFinite(price) || price <= 0) {
      throw new Error("Property price must be greater than zero.");
    }

    if (!data.location?.city?.trim()) {
      throw new Error("Property city is required.");
    }

    if (!data.createdBy) {
      throw new Error("Property creator is required.");
    }

    const status = data.status || "available";

    if (!PROPERTY_STATUSES.includes(status)) {
      throw new Error("Invalid property status.");
    }

    Object.assign(this, {
      ...data,
      title: data.title.trim(),
      description: data.description.trim(),
      price,
      status,
      currency: data.currency || "ETB",
      paymentType: data.paymentType || "full_payment",
      location: {
        ...data.location,
        city: data.location.city.trim(),
      },
      images: Array.isArray(data.images) ? data.images : [],
    });
  }
}
