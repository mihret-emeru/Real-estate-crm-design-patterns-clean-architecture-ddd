# Property Management – Clean Architecture

## 1. Overview

The Property Management module of the Real Estate CRM applies Clean Architecture principles to separate business rules, application use cases, database operations, and API communication.

The purpose of this implementation is to improve maintainability, testability, and separation of concerns while preserving the existing Property Management functionality.

The module is implemented using JavaScript, Next.js, MongoDB, and Mongoose.

## 2. Project Structure

The Property Management module follows this structure:

```text
src/
├── modules/
│   └── property/
│       ├── domain/
│       │   └── Property.js
│       ├── application/
│       │   ├── CreateProperty.js
│       │   └── GetProperties.js
│       ├── infrastructure/
│       │   └── MongoPropertyRepository.js
│       └── presentation/
└── app/
    └── api/
        └── properties/
            └── route.js
```

## 3. Responsibilities of Each Layer

### 3.1 Domain Layer

Location: `src/modules/property/domain/`

The domain layer contains the core business rules of the Property Management module.

`Property.js` represents a property entity and validates essential information, including:

- Property title and description.
- Property type (apartment, villa, or commercial).
- Positive property price.
- Property city.
- Property creator.
- Valid property status.

It also provides default values for currency, payment type, status, and images.

The domain layer does not directly communicate with MongoDB or Next.js.

### 3.2 Application Layer

Location: `src/modules/property/application/`

The application layer contains use cases that coordinate the execution of business operations.

**CreateProperty.js**

Responsible for creating a property. It receives property data, creates a validated Property entity, and requests that the repository save it.

**GetProperties.js**

Responsible for retrieving properties using a repository. It supports filtering and pagination by passing the requested filter, page number, and page limit to the repository.

### 3.3 Infrastructure Layer

Location: `src/modules/property/infrastructure/`

The infrastructure layer handles communication with external technologies.

`MongoPropertyRepository.js` implements property persistence and retrieval using MongoDB and Mongoose.

Its responsibilities include:

- Establishing a database connection.
- Saving property records.
- Retrieving properties using filters.
- Populating assigned-agent information.
- Sorting properties by creation date.
- Supporting pagination and counting matching records.

### 3.4 Presentation Layer

The existing Next.js API route is responsible for receiving HTTP requests and returning HTTP responses.

Location: `src/app/api/properties/route.js`

It connects the API requests to the application use cases while maintaining the existing API response format.

The existing route also handles search parameters, status filters, pagination parameters, and property-related notifications.

The `presentation/` directory is reserved for future presentation components; the current API presentation remains in the existing Next.js route.

## 4. Property Creation Workflow

The property creation process follows these steps:

1. The Manager submits property information through the existing user interface.
2. The Next.js API route receives the request.
3. The API route creates a `MongoPropertyRepository` instance.
4. The `CreateProperty` use case receives the property data.
5. The `Property` entity validates the data.
6. The repository saves the validated property using MongoDB.
7. The API returns the created property to the client.

## 5. Property Retrieval Workflow

The property retrieval process follows these steps:

1. The user opens the Property Management page.
2. The API receives a GET request with optional search, status, and pagination parameters.
3. The API constructs the required filter.
4. The `GetProperties` use case receives the filter and pagination values.
5. The MongoDB repository retrieves matching properties.
6. The repository populates assigned-agent information, sorts the results, and calculates pagination details.
7. The API returns the properties and pagination information.

## 6. Architectural Diagram

```mermaid
flowchart TD
    A[Property Management UI] --> B[Next.js API Route]
    B --> C[Application Layer]
    C --> D[Domain Layer]
    C --> E[MongoPropertyRepository]
    E --> F[(MongoDB)]
    F --> E
    E --> C
    C --> B
    B --> A
```

## 7. Benefits of the Implementation

The implementation provides the following benefits:

- **Separation of concerns:** Business rules, application operations, database access, and API handling are organized separately.
- **Maintainability:** Changes to database operations can be concentrated in the infrastructure layer.
- **Testability:** Application use cases can be tested independently using mock repositories.
- **Reusability:** Property use cases can be reused by other application components.
- **Preservation of existing functionality:** The migration retains the existing property creation and retrieval API behavior, including search, filtering, pagination, and assigned-agent population.

## 8. Implementation Scope and Limitations

The current Clean Architecture migration covers two Property Management workflows:

1. Property creation.
2. Property retrieval.

Other existing property operations, such as updating and deleting properties, have not yet been migrated into separate application use cases.

The repository is currently used as a concrete infrastructure dependency. A separate repository interface or abstraction has not yet been introduced.

The implementation is therefore a partial migration toward Clean Architecture rather than a complete redesign of the entire Property Management module.

## 9. Testing

The following tests have been performed:

| Test                                               | Result |
| -------------------------------------------------- | ------ |
| Property entity validation                         | Passed |
| CreateProperty use case                            | Passed |
| MongoPropertyRepository save operation using mocks | Passed |
| Create property through the CRM interface          | Passed |
| Edit existing property                             | Passed |
| Delete existing property                           | Passed |
| Retrieve properties through the CRM interface      | Passed |
| Search properties                                  | Passed |
| Filter properties by status                        | Passed |
| Property pagination                                | Passed |

These tests demonstrate that the migrated creation and retrieval workflows operate while preserving the tested existing functionality.
