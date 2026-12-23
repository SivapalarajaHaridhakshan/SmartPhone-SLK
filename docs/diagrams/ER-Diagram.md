
erDiagram
    USERS ||--o{ LISTINGS : creates
    SMARTPHONES ||--o{ LISTINGS : describes
    LISTINGS ||--o{ LISTING_IMAGES : has
    USERS ||--o{ REPORTS : submits
    LISTINGS ||--o{ REPORTS : receives
    LISTINGS ||--o{ PRICE_PREDICTIONS : has

    USERS {
        int user_id PK
        string full_name
        string email
        string password_hash
        string phone
        string role
        datetime created_at
    }

    SMARTPHONES {
        int smartphone_id PK
        string brand
        string model
        int ram_gb
        int storage_gb
    }

    LISTINGS {
        int listing_id PK
        int seller_id FK
        int smartphone_id FK
        decimal asking_price
        string condition
        string description
        string location
        string status
        datetime created_at
    }

    LISTING_IMAGES {
        int image_id PK
        int listing_id FK
        string image_url
    }

    REPORTS {
        int report_id PK
        int user_id FK
        int listing_id FK
        string reason
        string status
    }

    PRICE_PREDICTIONS {
        int prediction_id PK
        int listing_id FK
        decimal estimated_price
        string model_version
        datetime predicted_at
    }
