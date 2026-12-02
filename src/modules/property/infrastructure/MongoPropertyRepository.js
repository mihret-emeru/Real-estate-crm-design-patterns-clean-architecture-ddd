export class MongoPropertyRepository {
  constructor({ model = null, connectDatabase = null } = {}) {
    this.model = model;
    this.connectDatabase = connectDatabase;
  }

  async save(property) {
    let model = this.model;
    let connectDatabase = this.connectDatabase;

    // Load the real database dependencies only when needed.
    if (!model || !connectDatabase) {
      const [modelModule, databaseModule] = await Promise.all([
        import("../../../models/Property.js"),
        import("../../../lib/mongodb.js"),
      ]);

      model = model || modelModule.default;
      connectDatabase = connectDatabase || databaseModule.default;
    }

    await connectDatabase();

    const savedProperty = await model.create({
      ...property,
    });

    return savedProperty.toObject();
  }

  async findPaginated(filter = {}, { page = 1, limit = 10 } = {}) {
    let model = this.model;
    let connectDatabase = this.connectDatabase;

    if (!model || !connectDatabase) {
      const [modelModule, databaseModule] = await Promise.all([
        import("../../../models/Property.js"),
        import("../../../lib/mongodb.js"),
      ]);

      model = model || modelModule.default;
      connectDatabase = connectDatabase || databaseModule.default;
    }

    await connectDatabase();

    const skip = (page - 1) * limit;

    const [properties, total] = await Promise.all([
      model
        .find(filter)
        .populate("assignedAgent", "name email phone")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),

      model.countDocuments(filter),
    ]);

    return {
      properties,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }
}
