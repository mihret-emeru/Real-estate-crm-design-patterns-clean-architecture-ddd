import { Contract } from "../domain/Contract.js";

export class ContractMapper {
  static toDomain(data) {
    if (!data) {
      return null;
    }

    const plainData =
      typeof data.toObject === "function" ? data.toObject() : { ...data };

    return new Contract({
      ...plainData,
      client: plainData.client?._id || plainData.client,
      lead: plainData.lead?._id || plainData.lead,
      property: plainData.property?._id || plainData.property,
      manager: plainData.manager?._id || plainData.manager,
      salePrice: plainData.salePrice,
      downPayment: plainData.downPayment,
      currency: plainData.currency || "ETB",
      document: plainData.document || null,
    });
  }

  static toPersistence(contract) {
    return {
      contractNumber: contract.contractNumber,
      client: contract.client,
      lead: contract.lead,
      property: contract.property,
      manager: contract.manager,

      salePrice: contract.salePrice.amount,
      downPayment: contract.downPayment.amount,
      remainingBalance: contract.remainingBalance.amount,

      installmentMonths: contract.installmentMonths,
      paymentFrequency: contract.paymentFrequency,
      status: contract.status,
      contractType: contract.contractType,

      clientSignature: contract.clientSignature,
      clientSignedAt: contract.clientSignedAt,

      document: contract.document,

      paymentSchedule: contract.paymentSchedule,
      terms: contract.terms,
      startDate: contract.startDate,
      endDate: contract.endDate,
    };
  }
}
