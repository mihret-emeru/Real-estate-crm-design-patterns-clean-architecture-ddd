import PaymentModel from "@/models/Payment.js";
import PaymentMapper from "./PaymentMapper.js";

export default class MongoPaymentRepository {
  constructor(model = PaymentModel) {
    this.model = model;
  }

  async findById(id) {
    const document = await this.model.findById(id);

    return PaymentMapper.toDomain(document);
  }

  async findByContractId(contractId) {
    const documents = await this.model.find({
      contract: contractId,
    });

    return documents.map((document) => PaymentMapper.toDomain(document));
  }

  async save(payment) {
    const data = PaymentMapper.toPersistence(payment);

    let document;

    if (payment.id) {
      document = await this.model.findByIdAndUpdate(payment.id, data, {
        new: true,
        runValidators: true,
      });
    } else {
      document = await this.model.create(data);
    }

    return PaymentMapper.toDomain(document);
  }

  async deleteById(id) {
    return this.model.findByIdAndDelete(id);
  }
}
