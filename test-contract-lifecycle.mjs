import { Contract } from "./src/modules/contract/domain/Contract.js";
import { MongoContractRepository } from "./src/modules/contract/infrastructure/MongoContractRepository.js";
import { SignContract } from "./src/modules/contract/application/SignContract.js";
import { CompleteContract } from "./src/modules/contract/application/CompleteContract.js";
import { CancelContract } from "./src/modules/contract/application/CancelContract.js";

const contracts = new Map();

const mockDatabase = async () => true;

const mockContractModel = {
  create: async (data) => {
    const saved = {
      ...data,
      _id: data.contractNumber,
    };

    contracts.set(saved._id, saved);

    return {
      toObject: () => ({ ...saved }),
    };
  },

  findById: async (id) => {
    const contract = contracts.get(id);
    return contract ? { ...contract } : null;
  },

  findByIdAndUpdate: async (id, data) => {
    const existing = contracts.get(id);

    if (!existing) return null;

    const updated = {
      ...existing,
      ...data,
      _id: id,
    };

    contracts.set(id, updated);

    return { ...updated };
  },

  findByIdAndDelete: async (id) => {
    const existing = contracts.get(id);

    if (!existing) return null;

    contracts.delete(id);

    return { ...existing };
  },
};

const repository = new MongoContractRepository({
  model: mockContractModel,
  connectDatabase: mockDatabase,
});

const baseData = {
  client: "CLIENT_ID_001",
  property: "PROPERTY_ID_001",
  manager: "MANAGER_ID_001",
  salePrice: 6400000,
  downPayment: 2400000,
  currency: "ETB",
};

// Test signing
await repository.save(
  new Contract({
    ...baseData,
    contractNumber: "CTR-SIGN-001",
  }),
);

const signContract = new SignContract(repository);

const signed = await signContract.execute({
  contractId: "CTR-SIGN-001",
  signature: "Client Signature",
});

console.log("Signing result:", signed.status);
console.log("Signature saved:", signed.clientSignature);

// Test completion
const completeContract = new CompleteContract(repository);

const completed = await completeContract.execute("CTR-SIGN-001");

console.log("Completion result:", completed.status);

// Test cancellation
await repository.save(
  new Contract({
    ...baseData,
    contractNumber: "CTR-CANCEL-001",
  }),
);

const cancelContract = new CancelContract(repository);

const cancelled = await cancelContract.execute("CTR-CANCEL-001");

console.log("Cancellation result:", cancelled.status);

// Test completed contract cannot be cancelled
try {
  await cancelContract.execute("CTR-SIGN-001");
} catch (error) {
  console.log("Completed contract protection:", error.message);
}

// Test repository deletion
await repository.save(
  new Contract({
    ...baseData,
    contractNumber: "CTR-DELETE-001",
  }),
);

const deleted = await repository.deleteById("CTR-DELETE-001");

console.log("Deleted contract:", deleted.contractNumber);
console.log("Contract still exists:", contracts.has("CTR-DELETE-001"));
