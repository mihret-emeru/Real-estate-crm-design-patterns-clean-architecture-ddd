import { Contract } from "./src/modules/contract/domain/Contract.js";
import { Money } from "./src/modules/contract/domain/Money.js";

const contract = new Contract({
  contractNumber: "CTR-001",
  client: "CLIENT_ID_001",
  property: "PROPERTY_ID_001",
  manager: "MANAGER_ID_001",
  salePrice: 6400000,
  downPayment: 2400000,
  currency: "ETB",
  installmentMonths: 6,
  paymentFrequency: "monthly",
});

console.log("Contract:", contract.contractNumber);
console.log("Sale price:", contract.salePrice.amount);
console.log("Down payment:", contract.downPayment.amount);
console.log("Remaining balance:", contract.remainingBalance.amount);
console.log("Currency:", contract.currency);

console.log("Money value object:", contract.salePrice instanceof Money);

contract.sign("Client Signature");
console.log("Status after signing:", contract.status);

contract.complete();
console.log("Status after completion:", contract.status);

// Test uploaded contract
const uploadedContract = new Contract({
  contractNumber: "CTR-002",
  client: "CLIENT_ID_002",
  property: "PROPERTY_ID_002",
  manager: "MANAGER_ID_001",
  salePrice: 5000000,
  downPayment: 1000000,
  currency: "ETB",
  contractType: "uploaded",
  status: "signed",
});

console.log("Uploaded contract type:", uploadedContract.contractType);
console.log("Uploaded contract status:", uploadedContract.status);

// Test invalid down payment
try {
  new Contract({
    contractNumber: "CTR-003",
    client: "CLIENT_ID_003",
    property: "PROPERTY_ID_003",
    manager: "MANAGER_ID_001",
    salePrice: 1000000,
    downPayment: 1500000,
  });
} catch (error) {
  console.log("Invalid payment rejected:", error.message);
}
