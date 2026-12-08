export class CompleteContract {
  constructor(contractRepository) {
    if (!contractRepository) {
      throw new Error("Contract repository is required.");
    }

    this.contractRepository = contractRepository;
  }

  async execute(contractId) {
    if (!contractId) {
      throw new Error("Contract ID is required.");
    }

    const contract = await this.contractRepository.findById(contractId);

    if (!contract) {
      throw new Error("Contract not found.");
    }

    contract.complete();

    return await this.contractRepository.update(contract);
  }
}
