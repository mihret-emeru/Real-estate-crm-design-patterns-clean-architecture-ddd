import { Contract } from "./src/modules/contract/domain/Contract.js";
import { MongoContractRepository } from "./src/modules/contract/infrastructure/MongoContractRepository.js";

let databaseConnected = false;
let savedData = null;

const mockDatabase = async () => {
  databaseConnected = true;
};

const mockContractModel = {
  create: async (data) => {
    savedData = data;

    return {
      toObject: () => ({
        ...data,
        _id: "MOCK_CONTRACT_ID",
      }),
    };
  },
};

const contract = new Contract({
  contractNumber: "CTR-TEST-001",
  client: "CLIENT_ID_001",
  property: "PROPERTY_ID_001",
  manager: "MANAGER_ID_001",
  salePrice: 6400000,
  downPayment: 2400000,
  currency: "ETB",
});

const repository = new MongoContractRepository({
  model: mockContractModel,
  connectDatabase: mockDatabase,
});

const result = await repository.save(contract);

console.log("Database connected:", databaseConnected);
console.log("Contract saved:", result.contractNumber);
console.log("Sale price stored:", savedData.salePrice);
console.log("Down payment stored:", savedData.downPayment);
console.log("Remaining balance stored:", savedData.remainingBalance);
console.log("Currency stored:", savedData.currency);
console.log("Returned ID:", result._id);
console.log(
  "Money converted to number:",
  typeof savedData.salePrice === "number",
);
