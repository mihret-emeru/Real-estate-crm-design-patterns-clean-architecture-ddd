import { Contract } from "./src/modules/contract/domain/Contract.js";
import { MongoContractRepository } from "./src/modules/contract/infrastructure/MongoContractRepository.js";

let storedContract = null;
let databaseConnected = false;

const mockDatabase = async () => {
  databaseConnected = true;
};

const mockContractModel = {
  create: async (data) => {
    storedContract = {
      ...data,
      _id: "MOCK_CONTRACT_001",
    };

    return {
      toObject: () => ({ ...storedContract }),
    };
  },

  findById: async (id) => {
    if (id !== storedContract?._id) return null;
    return { ...storedContract };
  },

  findByIdAndUpdate: async (id, data, options) => {
    if (id !== storedContract?._id) return null;

    storedContract = {
      ...storedContract,
      ...data,
    };

    return { ...storedContract };
  },
};

const repository = new MongoContractRepository({
  model: mockContractModel,
  connectDatabase: mockDatabase,
});

const contract = new Contract({
  contractNumber: "CTR-TEST-003",
  client: "CLIENT_ID_001",
  property: "PROPERTY_ID_001",
  manager: "MANAGER_ID_001",
  salePrice: 6400000,
  downPayment: 2400000,
  currency: "ETB",
});

const saved = await repository.save(contract);
console.log("Saved contract:", saved.contractNumber);

// Retrieve
const retrieved = await repository.findById("MOCK_CONTRACT_001");

console.log("Retrieved contract:", retrieved.contractNumber);
console.log("Retrieved ID:", retrieved._id);
console.log("Retrieved as Contract:", retrieved instanceof Contract);

// Update
retrieved.terms = "Updated contract terms";

const updated = await repository.update(retrieved);

console.log("Updated terms:", updated.terms);
console.log("Updated contract ID:", updated._id);
console.log("Database connected:", databaseConnected);
