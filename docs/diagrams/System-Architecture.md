
flowchart TB
    Users["Buyers / Sellers / Admins"]

    subgraph Frontend["Frontend Layer"]
        React["React Application"]
    end

    subgraph Backend["Backend Layer"]
        API["Node.js + Express.js REST API"]
        Auth["Authentication & Authorization"]
        Logic["Business Logic"]
    end

    subgraph Data["Database Layer"]
        DB[("PostgreSQL Database")]
    end

    subgraph ML["Machine Learning Layer"]
        MLAPI["Python ML Service"]
        Model["Scikit-learn Price Prediction Model"]
    end

    Users --> React
    React -->|"HTTP Requests"| API
    API --> Auth
    API --> Logic
    Logic --> DB
    Logic -->|"Prediction Request"| MLAPI
    MLAPI --> Model
    Model -->|"Estimated Price"| MLAPI
    MLAPI --> API
    API -->|"API Response"| React
