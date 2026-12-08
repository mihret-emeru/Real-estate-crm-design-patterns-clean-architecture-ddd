import { CreateContract } from "./src/modules/contract/application/CreateContract.js";
import { MongoContractRepository } from "./src/modules/contract/infrastructure/MongoContractRepository.js";

let savedContract = null;

const mockDatabase = async () => true;

const mockContractModel = {
  create: async (data) => {
    savedContract = data;

    return {
      toObject: () => ({
        ...data,
        _id: "MOCK_CONTRACT_001",
      }),
    };
  },
};

const repository = new MongoContractRepository({
  model: mockContractModel,
  connectDatabase: mockDatabase,
});

const createContract = new CreateContract(repository);

const result = await createContract.execute({
  contractNumber: "CTR-TEST-002",
  client: "CLIENT_ID_001",
  property: "PROPERTY_ID_001",
  manager: "MANAGER_ID_001",
  salePrice: 6400000,
  downPayment: 2400000,
  currency: "ETB",
  installmentMonths: 6,
  paymentFrequency: "monthly",
});

console.log("Contract created:", result.contractNumber);
console.log("Contract ID:", result._id);
console.log("Sale price:", result.salePrice);
console.log("Down payment:", result.downPayment);
console.log("Remaining balance:", result.remainingBalance);

// Test invalid contract
try {
  await createContract.execute({
    contractNumber: "CTR-INVALID",
    client: "CLIENT_ID_002",
    property: "PROPERTY_ID_002",
    manager: "MANAGER_ID_001",
    salePrice: 1000000,
    downPayment: 1500000,
  });
} catch (error) {
  console.log("Invalid contract rejected:", error.message);
}
