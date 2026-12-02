import { Property } from "../domain/Property.js";

export class CreateProperty {
  constructor(propertyRepository) {
    if (!propertyRepository) {
      throw new Error("Property repository is required.");
    }

    this.propertyRepository = propertyRepository;
  }

  async execute(propertyData) {
    const property = new Property(propertyData);

    return await this.propertyRepository.save(property);
  }
}
