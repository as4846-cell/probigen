"""
Genetic Risk Prediction Model Trainer
======================================
Purpose: Train regression model to predict child inheritance risk.
For research and educational analysis only - NOT medical diagnosis.

This module trains a Multiple Linear Regression model on synthetic genetic data
to analyze statistical patterns in inheritance.
"""

import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, r2_score, mean_squared_error
import matplotlib.pyplot as plt
import seaborn as sns


class GeneticRiskPredictor:
    """
    Machine Learning model to predict child genetic risk from family data.
    """
    
    def __init__(self):
        """Initialize the predictor with a Linear Regression model."""
        self.model = LinearRegression()
        self.feature_names = None
        self.is_trained = False
        
    def load_data(self, filename='genetic_dataset.csv'):
        """
        Load the synthetic genetic dataset.
        
        Args:
            filename (str): Path to CSV file
            
        Returns:
            tuple: (X, y) features and target
        """
        print(f"Loading dataset from {filename}...")
        df = pd.read_csv(filename)
        
        print(f"✓ Loaded {len(df)} cases")
        print(f"\nDataset shape: {df.shape}")
        print(f"\nColumns: {list(df.columns)}")
        
        # Separate features (X) and target (y)
        feature_cols = ['MGM', 'MGF', 'PGM', 'PGF', 'Mother', 'Father', 'Inheritance_Type']
        X = df[feature_cols]
        y = df['Child_Risk']
        
        self.feature_names = feature_cols
        
        print(f"\nFeatures (X): {X.shape}")
        print(f"Target (y): {y.shape}")
        
        return X, y
    
    def split_data(self, X, y, test_size=0.2, random_state=42):
        """
        Split data into training and testing sets.
        
        Args:
            X: Feature matrix
            y: Target vector
            test_size (float): Proportion of data for testing (default 20%)
            random_state (int): Random seed for reproducibility
            
        Returns:
            tuple: (X_train, X_test, y_train, y_test)
        """
        print(f"\nSplitting data: {int((1-test_size)*100)}% train, {int(test_size*100)}% test...")
        
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=test_size, random_state=random_state
        )
        
        print(f"✓ Training set: {len(X_train)} cases")
        print(f"✓ Testing set: {len(X_test)} cases")
        
        return X_train, X_test, y_train, y_test
    
    def train(self, X_train, y_train):
        """
        Train the Multiple Linear Regression model.
        
        Args:
            X_train: Training features
            y_train: Training target
        """
        print("\nTraining Multiple Linear Regression model...")
        
        self.model.fit(X_train, y_train)
        self.is_trained = True
        
        print("✓ Model training complete!")
        
    def evaluate(self, X_test, y_test):
        """
        Evaluate model performance on test data.
        
        Args:
            X_test: Test features
            y_test: Test target
            
        Returns:
            dict: Evaluation metrics
        """
        if not self.is_trained:
            raise ValueError("Model must be trained before evaluation!")
        
        print("\n" + "="*60)
        print("MODEL EVALUATION")
        print("="*60)
        
        # Make predictions
        y_pred = self.model.predict(X_test)
        
        # Calculate metrics
        r2 = r2_score(y_test, y_pred)
        mae = mean_absolute_error(y_test, y_pred)
        mse = mean_squared_error(y_test, y_pred)
        rmse = np.sqrt(mse)
        
        # Print metrics
        print(f"\n📊 Performance Metrics:")
        print(f"  R² Score:              {r2:.4f}")
        print(f"  Mean Absolute Error:   {mae:.4f}")
        print(f"  Mean Squared Error:    {mse:.4f}")
        print(f"  Root Mean Squared Error: {rmse:.4f}")
        
        print(f"\n📈 Interpretation:")
        print(f"  R² = {r2:.4f} means the model explains {r2*100:.2f}% of variance")
        if r2 > 0.8:
            print(f"  ✓ Excellent model fit!")
        elif r2 > 0.6:
            print(f"  ✓ Good model fit")
        else:
            print(f"  ⚠ Model fit could be improved")
        
        print(f"\n  MAE = {mae:.4f} means predictions are off by ±{mae:.4f} on average")
        print(f"  This is {mae*100:.2f}% error on the 0-1 risk scale")
        
        metrics = {
            'r2': r2,
            'mae': mae,
            'mse': mse,
            'rmse': rmse,
            'predictions': y_pred,
            'actual': y_test
        }
        
        return metrics
    
    def interpret_coefficients(self):
        """
        Interpret feature importance from model coefficients.
        """
        if not self.is_trained:
            raise ValueError("Model must be trained first!")
        
        print("\n" + "="*60)
        print("FEATURE IMPORTANCE ANALYSIS")
        print("="*60)
        
        # Get coefficients
        coefficients = self.model.coef_
        intercept = self.model.intercept_
        
        print(f"\nModel Intercept: {intercept:.4f}")
        print("\nFeature Coefficients (impact on child risk):")
        print("-" * 60)
        
        # Create DataFrame for better visualization
        coef_df = pd.DataFrame({
            'Feature': self.feature_names,
            'Coefficient': coefficients,
            'Abs_Coefficient': np.abs(coefficients)
        })
        
        # Sort by absolute value
        coef_df = coef_df.sort_values('Abs_Coefficient', ascending=False)
        
        for idx, row in coef_df.iterrows():
            feature = row['Feature']
            coef = row['Coefficient']
            
            # Decode feature names
            if feature == 'Inheritance_Type':
                desc = "Inheritance Pattern"
            else:
                desc = feature
            
            print(f"  {desc:20s}: {coef:+.4f}", end="")
            
            if abs(coef) > 0.1:
                print("  ⭐ HIGH IMPACT")
            elif abs(coef) > 0.05:
                print("  ↗ Moderate impact")
            else:
                print("  → Low impact")
        
        print("\n📋 Interpretation Guide:")
        print("  Positive coefficient → Increases child risk")
        print("  Negative coefficient → Decreases child risk")
        print("  Larger absolute value → Stronger influence")
        
        print("\n💡 Key Insights:")
        top_feature = coef_df.iloc[0]
        print(f"  Most influential: {top_feature['Feature']} (coef={top_feature['Coefficient']:.4f})")
        
        return coef_df
    
    def visualize_results(self, metrics, save_plot=True):
        """
        Create visualization of model performance.
        
        Args:
            metrics (dict): Evaluation metrics from evaluate()
            save_plot (bool): Whether to save plot to file
        """
        print("\nGenerating visualizations...")
        
        fig, axes = plt.subplots(1, 2, figsize=(14, 5))
        
        # Plot 1: Actual vs Predicted
        axes[0].scatter(metrics['actual'], metrics['predictions'], alpha=0.5)
        axes[0].plot([0, 1], [0, 1], 'r--', lw=2, label='Perfect Prediction')
        axes[0].set_xlabel('Actual Child Risk')
        axes[0].set_ylabel('Predicted Child Risk')
        axes[0].set_title(f'Actual vs Predicted (R²={metrics["r2"]:.4f})')
        axes[0].legend()
        axes[0].grid(True, alpha=0.3)
        
        # Plot 2: Residuals
        residuals = metrics['actual'] - metrics['predictions']
        axes[1].scatter(metrics['predictions'], residuals, alpha=0.5)
        axes[1].axhline(y=0, color='r', linestyle='--', lw=2)
        axes[1].set_xlabel('Predicted Child Risk')
        axes[1].set_ylabel('Residuals (Actual - Predicted)')
        axes[1].set_title(f'Residual Plot (MAE={metrics["mae"]:.4f})')
        axes[1].grid(True, alpha=0.3)
        
        plt.tight_layout()
        
        if save_plot:
            plt.savefig('model_evaluation.png', dpi=300, bbox_inches='tight')
            print("✓ Visualization saved to 'model_evaluation.png'")
        
        plt.show()
    
    def predict_new_case(self, family_data):
        """
        Predict risk for a new family case.
        
        Args:
            family_data (dict): Family member statuses and inheritance type
            
        Returns:
            float: Predicted child risk
        """
        if not self.is_trained:
            raise ValueError("Model must be trained first!")
        
        # Convert to DataFrame with correct column order
        X_new = pd.DataFrame([family_data])[self.feature_names]
        
        prediction = self.model.predict(X_new)[0]
        
        # Clip to valid range [0, 1]
        prediction = np.clip(prediction, 0, 1)
        
        return prediction


def main():
    """
    Main function to train and evaluate the model.
    """
    print("="*60)
    print("Genetic Risk Prediction Model Trainer")
    print("="*60)
    print("Purpose: Research and Educational Analysis Only")
    print("NOT for medical diagnosis or clinical use")
    print("="*60)
    
    # Initialize predictor
    predictor = GeneticRiskPredictor()
    
    # Load data
    X, y = predictor.load_data('genetic_dataset.csv')
    
    # Split data
    X_train, X_test, y_train, y_test = predictor.split_data(X, y)
    
    # Train model
    predictor.train(X_train, y_train)
    
    # Evaluate model
    metrics = predictor.evaluate(X_test, y_test)
    
    # Interpret coefficients
    coef_df = predictor.interpret_coefficients()
    
    # Visualize results
    predictor.visualize_results(metrics, save_plot=True)
    
    # Example prediction
    print("\n" + "="*60)
    print("EXAMPLE PREDICTION")
    print("="*60)
    
    example_case = {
        'MGM': 1,      # Maternal grandmother: Carrier
        'MGF': 0,      # Maternal grandfather: Unaffected
        'PGM': 0,      # Paternal grandmother: Unaffected
        'PGF': 0,      # Paternal grandfather: Unaffected
        'Mother': 1,   # Mother: Carrier
        'Father': 1,   # Father: Carrier
        'Inheritance_Type': 0  # Autosomal Recessive
    }
    
    print("\nExample Family Case:")
    print(f"  Maternal Grandmother: Carrier")
    print(f"  Maternal Grandfather: Unaffected")
    print(f"  Paternal Grandmother: Unaffected")
    print(f"  Paternal Grandfather: Unaffected")
    print(f"  Mother: Carrier")
    print(f"  Father: Carrier")
    print(f"  Inheritance: Autosomal Recessive")
    
    predicted_risk = predictor.predict_new_case(example_case)
    print(f"\n✓ Predicted Child Risk: {predicted_risk:.4f} ({predicted_risk*100:.2f}%)")
    print(f"  (Theoretical Mendelian risk: 25% for two carriers in AR)")
    
    print("\n" + "="*60)
    print("MODEL TRAINING COMPLETE")
    print("="*60)
    print("\n⚠ DISCLAIMER:")
    print("This model is for RESEARCH and EDUCATION only.")
    print("Do NOT use for medical diagnosis or clinical decisions.")
    print("Consult certified genetic counselors for medical advice.")
    print("="*60)


if __name__ == "__main__":
    main()
