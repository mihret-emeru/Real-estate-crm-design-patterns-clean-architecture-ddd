import { ContractMapper } from "./ContractMapper.js";

export class MongoContractRepository {
  constructor({ model = null, connectDatabase = null } = {}) {
    this.model = model;
    this.connectDatabase = connectDatabase;
  }

  async getDependencies() {
    let model = this.model;
    let connectDatabase = this.connectDatabase;

    if (!model || !connectDatabase) {
      const [modelModule, databaseModule] = await Promise.all([
        import("../../../models/Contract.js"),
        import("../../../lib/mongodb.js"),
      ]);

      model = model || modelModule.default;
      connectDatabase = connectDatabase || databaseModule.default;
    }

    await connectDatabase();

    return { model, connectDatabase };
  }

  async save(contract) {
    const { model } = await this.getDependencies();

    const contractData = ContractMapper.toPersistence(contract);

    const savedContract = await model.create(contractData);

    return savedContract.toObject();
  }

  async findById(id) {
    const { model } = await this.getDependencies();

    const document = await model.findById(id);

    if (!document) {
      return null;
    }

    return ContractMapper.toDomain(document);
  }

  async update(contract) {
    const { model } = await this.getDependencies();

    if (!contract._id) {
      throw new Error("Contract ID is required for updating.");
    }

    const contractData = ContractMapper.toPersistence(contract);

    const updatedContract = await model.findByIdAndUpdate(
      contract._id,
      contractData,
      {
        new: true,
        runValidators: true,
      },
    );

    if (!updatedContract) {
      throw new Error("Contract not found.");
    }

    return ContractMapper.toDomain(updatedContract);
  }

  async deleteById(id) {
    if (!id) {
      throw new Error("Contract ID is required.");
    }

    const { model } = await this.getDependencies();

    const deletedContract = await model.findByIdAndDelete(id);

    if (!deletedContract) {
      return null;
    }

    return typeof deletedContract.toObject === "function"
      ? deletedContract.toObject()
      : deletedContract;
  }
}
