import numpy as np
import pandas as pd
from sklearn.preprocessing import MinMaxScaler
from sklearn.ensemble import RandomForestRegressor
from xgboost import XGBRegressor
from statsmodels.tsa.arima.model import ARIMA
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import LSTM, Dense, Dropout
from tensorflow.keras.optimizers import Adam
import warnings
warnings.filterwarnings('ignore')


class DemandPredictor:
    """Machine Learning models for electricity demand prediction"""
    
    def __init__(self):
        self.scaler = MinMaxScaler(feature_range=(0, 1))
        self.lstm_model = None
        self.xgboost_model = None
        self.random_forest_model = None
        
    def prepare_data(self, df, lookback=30):
        """
        Prepare data for LSTM model
        
        Args:
            df: DataFrame with consumption values
            lookback: number of days to look back
            
        Returns:
            X, y prepared for LSTM
        """
        data = df['consumption_mwh'].values.reshape(-1, 1)
        scaled_data = self.scaler.fit_transform(data)
        
        X, y = [], []
        for i in range(lookback, len(scaled_data)):
            X.append(scaled_data[i-lookback:i, 0])
            y.append(scaled_data[i, 0])
        
        return np.array(X), np.array(y)
    
    def build_lstm_model(self, lookback=30, units=50):
        """Build LSTM neural network for time series prediction"""
        model = Sequential([
            LSTM(units=units, return_sequences=True, input_shape=(lookback, 1)),
            Dropout(0.2),
            LSTM(units=units, return_sequences=True),
            Dropout(0.2),
            LSTM(units=units),
            Dropout(0.2),
            Dense(1)
        ])
        model.compile(optimizer=Adam(learning_rate=0.001), loss='mse')
        return model
    
    def train_lstm(self, df, epochs=50, batch_size=32, lookback=30):
        """
        Train LSTM model on historical data
        
        Args:
            df: DataFrame with historical consumption
            epochs: training epochs
            batch_size: batch size
            lookback: lookback period
            
        Returns:
            Trained model
        """
        X, y = self.prepare_data(df, lookback)
        X = X.reshape(X.shape[0], X.shape[1], 1)
        
        self.lstm_model = self.build_lstm_model(lookback)
        self.lstm_model.fit(X, y, epochs=epochs, batch_size=batch_size, 
                            verbose=0, validation_split=0.2)
        
        return self.lstm_model
    
    def predict_lstm(self, df, days_ahead=30, lookback=30):
        """
        Predict future demand using LSTM
        
        Args:
            df: Historical data
            days_ahead: Number of days to predict
            lookback: Lookback period
            
        Returns:
            Array of predictions
        """
        X, _ = self.prepare_data(df, lookback)
        X = X.reshape(X.shape[0], X.shape[1], 1)
        
        predictions = []
        last_sequence = X[-1]
        
        for _ in range(days_ahead):
            next_pred = self.lstm_model.predict(last_sequence.reshape(1, lookback, 1), 
                                                 verbose=0)
            predictions.append(next_pred[0, 0])
            last_sequence = np.append(last_sequence[1:], next_pred)
        
        predictions = self.scaler.inverse_transform(np.array(predictions).reshape(-1, 1))
        return predictions.flatten()
    
    def train_xgboost(self, X_train, y_train):
        """
        Train XGBoost model
        
        Args:
            X_train: Feature matrix
            y_train: Target vector
            
        Returns:
            Trained XGBoost model
        """
        self.xgboost_model = XGBRegressor(
            n_estimators=200,
            max_depth=7,
            learning_rate=0.1,
            random_state=42,
            objective='reg:squarederror'
        )
        self.xgboost_model.fit(X_train, y_train)
        return self.xgboost_model
    
    def train_random_forest(self, X_train, y_train):
        """
        Train Random Forest model
        
        Args:
            X_train: Feature matrix
            y_train: Target vector
            
        Returns:
            Trained Random Forest model
        """
        self.random_forest_model = RandomForestRegressor(
            n_estimators=200,
            max_depth=15,
            random_state=42,
            n_jobs=-1
        )
        self.random_forest_model.fit(X_train, y_train)
        return self.random_forest_model
    
    def predict_arima(self, df, order=(5, 1, 2), steps=30):
        """
        ARIMA prediction for time series
        
        Args:
            df: Historical data
            order: ARIMA order (p, d, q)
            steps: Steps ahead to predict
            
        Returns:
            Predictions
        """
        try:
            model = ARIMA(df['consumption_mwh'], order=order)
            results = model.fit()
            forecast = results.get_forecast(steps=steps)
            return forecast.predicted_mean.values
        except:
            return np.array([df['consumption_mwh'].mean()] * steps)
    
    def ensemble_predict(self, lstm_pred, xgb_pred, rf_pred, weights=None):
        """
        Ensemble prediction combining multiple models
        
        Args:
            lstm_pred: LSTM predictions
            xgb_pred: XGBoost predictions
            rf_pred: Random Forest predictions
            weights: Weights for each model
            
        Returns:
            Ensemble prediction
        """
        if weights is None:
            weights = [0.4, 0.35, 0.25]  # LSTM, XGBoost, Random Forest
        
        ensemble = (weights[0] * lstm_pred + 
                    weights[1] * xgb_pred + 
                    weights[2] * rf_pred)
        
        return ensemble
