
flowchart LR
    Buyer([Buyer])
    Seller([Seller])
    Admin([Admin])

    subgraph System["SmartPhone-SLK System"]
        UC1([Register / Login])
        UC2([Browse Smartphones])
        UC3([Search and Filter])
        UC4([View Smartphone Details])
        UC5([Contact Seller])
        UC6([Get Price Estimation])
        UC7([View Price Fairness])
        UC8([Create Listing])
        UC9([Manage Own Listings])
        UC10([Manage User Accounts])
        UC11([Manage Listings])
        UC12([Review Reports])
    end

    Buyer --> UC1
    Buyer --> UC2
    Buyer --> UC3
    Buyer --> UC4
    Buyer --> UC5
    Buyer --> UC6
    Buyer --> UC7

    Seller --> UC1
    Seller --> UC8
    Seller --> UC9
    Seller --> UC6

    Admin --> UC10
    Admin --> UC11
    Admin --> UC12
