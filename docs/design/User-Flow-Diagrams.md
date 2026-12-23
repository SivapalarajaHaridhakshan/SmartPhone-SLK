# SmartPhone-SLK – User Flow Diagrams

## 1. Buyer Flow

```mermaid
flowchart TD
    A([Start]) --> B[Open Website]
    B --> C[Browse Smartphones]
    C --> D[Search and Filter]
    D --> E[View Smartphone Details]
    E --> F[Check Asking Price]
    F --> G[View Price Estimate]
    G --> H[View Price Fairness]
    H --> I[Contact Seller]
    I --> J[Phone or WhatsApp]
    J --> K([End])
```

## 2. Seller Flow

```mermaid
flowchart TD
    A([Start]) --> B[Open Website]
    B --> C[Register or Login]
    C --> D[Seller Dashboard]
    D --> E[Create New Listing]
    E --> F[Enter Smartphone Details]
    F --> G[Upload Images]
    G --> H[Enter Asking Price]
    H --> I[Submit Listing]
    I --> J[Manage Own Listings]
    J --> K[Edit or Delete Listing]
    K --> L([End])
```

## 3. Admin Flow

```mermaid
flowchart TD
    A([Start]) --> B[Admin Login]
    B --> C[Admin Dashboard]
    C --> D[Manage Users]
    C --> E[Manage Listings]
    C --> F[Review Reports]
    D --> G[Take Admin Action]
    E --> G
    F --> G
    G --> H([End])
```

## 4. Important Flow Rules
- Buyers can browse without logging in.
- Sellers must log in before creating listings.
- Sellers can edit or delete only their own listings.
- Admins have separate management permissions.
- Buyers contact sellers using phone or WhatsApp.
- Price estimation is an intelligent feature and depends on the ML service.