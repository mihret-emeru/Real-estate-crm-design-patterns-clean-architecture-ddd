import { Contract } from "./src/modules/contract/domain/Contract.js";
import { ContractMapper } from "./src/modules/contract/infrastructure/ContractMapper.js";

const databaseContract = {
  contractNumber: "CTR-MAP-001",
  client: "CLIENT_ID_001",
  lead: null,
  property: "PROPERTY_ID_001",
  manager: "MANAGER_ID_001",
  salePrice: 6400000,
  downPayment: 2400000,
  remainingBalance: 4000000,
  currency: "ETB",
  installmentMonths: 6,
  paymentFrequency: "monthly",
  status: "pending_signature",
  contractType: "generated",
  paymentSchedule: [],
  terms: "Standard contract terms",
};

const domainContract = ContractMapper.toDomain(databaseContract);

console.log("Converted to Contract:", domainContract instanceof Contract);
console.log("Sale price:", domainContract.salePrice.amount);
console.log("Remaining balance:", domainContract.remainingBalance.amount);

const persistenceData = ContractMapper.toPersistence(domainContract);

console.log(
  "Converted to persistence:",
  typeof persistenceData.salePrice === "number",
);
console.log("Contract number:", persistenceData.contractNumber);
console.log("Sale price stored:", persistenceData.salePrice);
console.log("Down payment stored:", persistenceData.downPayment);
console.log("Remaining balance stored:", persistenceData.remainingBalance);
console.log("Currency:", persistenceData.currency);
