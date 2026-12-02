export class GetProperties {
  constructor(propertyRepository) {
    if (!propertyRepository) {
      throw new Error("Property repository is required.");
    }

    this.propertyRepository = propertyRepository;
  }

  async execute({ filter = {}, page = 1, limit = 10 } = {}) {
    return await this.propertyRepository.findPaginated(filter, {
      page,
      limit,
    });
  }
}
