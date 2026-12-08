import { Contract } from "../domain/Contract.js";

export class CreateContract {
  constructor(contractRepository) {
    if (!contractRepository) {
      throw new Error("Contract repository is required.");
    }

    this.contractRepository = contractRepository;
  }

  async execute(contractData) {
    const contract = new Contract(contractData);

    return await this.contractRepository.save(contract);
  }
}
