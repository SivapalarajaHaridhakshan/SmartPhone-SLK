# SmartPhone-SLK – Backend and Machine Learning Integration Plan

## 1. Introduction

SmartPhone-SLK uses Machine Learning to estimate the resale prices of used smartphones in Sri Lanka.

The backend is developed using Node.js and Express.js, while the machine learning service uses Python and Scikit-learn.

## 2. Technology Stack

- Backend: Node.js
- Framework: Express.js
- Machine Learning: Python
- ML Library: Scikit-learn
- Data Processing: Pandas and NumPy
- Communication: REST API
- Database: PostgreSQL

## 3. System Architecture

The system uses two main services:

1. Node.js and Express.js backend.
2. Python Machine Learning service.

The React frontend communicates with the Node.js backend. The Node.js backend communicates with the Python ML service when a price prediction is requested.

## 4. Price Prediction Process

1. User selects a smartphone.
2. User provides smartphone specifications.
3. User provides condition information.
4. React sends the request to Express.js.
5. Express.js validates the request.
6. Express.js sends the input data to the Python ML service.
7. Python loads the trained Scikit-learn model.
8. The model predicts an estimated resale price.
9. Python returns the prediction to Express.js.
10. Express.js returns the result to React.
11. The prediction can be stored in PostgreSQL.

## 5. Machine Learning Input Features

Potential input features include:

- Brand
- Model
- RAM
- Storage capacity
- Device condition
- Device age
- Battery health, when available
- Asking price, for comparison only, not as a prediction input

The final features will depend on the available dataset and data quality.

## 6. Machine Learning Output

The ML service returns:

- Estimated resale price in LKR.
- Model version.
- Prediction status.

The estimated price is an indication, not a guaranteed selling price.

## 7. Model Development

The machine learning workflow includes:

1. Dataset collection.
2. Data cleaning.
3. Exploratory data analysis.
4. Feature selection.
5. Data preprocessing.
6. Training and testing.
7. Model evaluation.
8. Model saving.
9. Backend integration.

## 8. Model Evaluation

The model will be evaluated using appropriate regression metrics:

- Mean Absolute Error (MAE).
- Root Mean Squared Error (RMSE).
- R-squared (R²).

Performance will be reported using actual test results.

## 9. Price Fairness Checker

The system can compare a seller's asking price with the estimated resale price.

Possible results:

- Below estimated range.
- Within estimated range.
- Above estimated range.

The comparison should consider prediction uncertainty and should not be presented as a guaranteed market valuation.

## 10. Error Handling

The system should handle:

- Missing input information.
- Invalid smartphone specifications.
- ML service unavailable.
- Prediction errors.
- Invalid model output.

## 11. Future Enhancements

- Smart smartphone recommendations.
- Historical resale price analysis.
- Improved prediction models.
- Suspicious listing detection.
- More accurate condition-based estimation.

## 12. Conclusion

The integration of Node.js, Python and Scikit-learn allows SmartPhone-SLK to combine marketplace functionality with machine learning-based resale price estimation.