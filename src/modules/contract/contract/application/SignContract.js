export class SignContract {
  constructor(contractRepository) {
    if (!contractRepository) {
      throw new Error("Contract repository is required.");
    }

    this.contractRepository = contractRepository;
  }

  async execute({ contractId, signature }) {
    if (!contractId) {
      throw new Error("Contract ID is required.");
    }

    const contract = await this.contractRepository.findById(contractId);

    if (!contract) {
      throw new Error("Contract not found.");
    }

    contract.sign(signature);

    return await this.contractRepository.update(contract);
  }
}
