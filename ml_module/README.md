# Genetic Risk Prediction ML Module

## ⚠️ DISCLAIMER
**This module is for RESEARCH and EDUCATION purposes ONLY.**  
**NOT for medical diagnosis or clinical use.**  
**Consult certified genetic counselors for medical advice.**

---

## Overview

This machine learning module generates synthetic family genetic data and trains a regression model to predict child inheritance risk scores. It demonstrates statistical patterns in Mendelian inheritance for educational purposes.

## Features

✅ **Synthetic Data Generation**
- 1,000 family cases with realistic Mendelian patterns
- Four inheritance types: AR, AD, XR, XD
- Rule-based risk calculation (not random)

✅ **Multiple Linear Regression Model**
- 80/20 train-test split
- Transparent and explainable predictions
- Feature importance analysis

✅ **Comprehensive Evaluation**
- R² Score (variance explained)
- Mean Absolute Error (prediction accuracy)
- Coefficient interpretation
- Visualization plots

---

## Installation

### 1. Install Python Dependencies

```bash
cd ml_module
pip install -r requirements.txt
```

### 2. Verify Installation

```bash
python --version  # Should be Python 3.8+
pip list | grep scikit-learn
```

---

## Usage

### Step 1: Generate Synthetic Dataset

```bash
python generate_dataset.py
```

**Output:**
- `genetic_dataset.csv` - 1,000 synthetic family cases
- Summary statistics and distributions

**Dataset Columns:**
- `MGM` - Maternal Grandmother (0=Unaffected, 1=Carrier, 2=Affected, -1=Unknown)
- `MGF` - Maternal Grandfather
- `PGM` - Paternal Grandmother
- `PGF` - Paternal Grandfather
- `Mother` - Mother's status
- `Father` - Father's status
- `Inheritance_Type` - (0=AR, 1=AD, 2=XR, 3=XD)
- `Child_Risk` - Target variable (0.0 to 1.0)

### Step 2: Train and Evaluate Model

```bash
python train_model.py
```

**Output:**
- Model evaluation metrics (R², MAE)
- Feature importance coefficients
- Visualization plots (`model_evaluation.png`)
- Example prediction demonstration

---

## Code Structure

### `generate_dataset.py`

**Purpose:** Generate synthetic genetic data with Mendelian inheritance rules

**Key Components:**
- `GeneticDataGenerator` class
- `_assign_grandparent_status()` - Realistic population frequencies
- `_determine_parent_status()` - Mendelian parent derivation
- `_calculate_child_risk_ar/ad/xlinked()` - Rule-based risk calculation

**Inheritance Rules Implemented:**

**Autosomal Recessive (AR):**
- Both carriers → 25% affected
- One carrier + unaffected → 0% affected (50% carrier)
- Both affected → 100% affected

**Autosomal Dominant (AD):**
- One affected → 50% affected
- Both affected → 75% affected

**X-linked (XR/XD):**
- Carrier mother → 25-50% risk (sex-dependent)
- Affected mother → higher risk for sons

### `train_model.py`

**Purpose:** Train Multiple Linear Regression model and evaluate performance

**Key Components:**
- `GeneticRiskPredictor` class
- `load_data()` - Load CSV dataset
- `split_data()` - 80/20 train-test split
- `train()` - Fit linear regression
- `evaluate()` - Calculate R², MAE, MSE, RMSE
- `interpret_coefficients()` - Feature importance analysis
- `visualize_results()` - Generate plots

**Evaluation Metrics:**

| Metric | Description | Good Value |
|--------|-------------|------------|
| R² Score | Variance explained | > 0.7 |
| MAE | Average prediction error | < 0.1 |
| RMSE | Root mean squared error | < 0.15 |

---

## Expected Results

### Dataset Statistics
- **Total Cases:** 1,000
- **Child Risk Mean:** ~0.15-0.25 (15-25%)
- **Inheritance Distribution:** ~250 cases per type

### Model Performance
- **R² Score:** 0.85-0.95 (excellent fit)
- **MAE:** 0.01-0.05 (1-5% error)

### Feature Importance
Most influential features (typical):
1. **Mother** - Highest coefficient (~0.15-0.25)
2. **Father** - Second highest (~0.15-0.25)
3. **Inheritance_Type** - Moderate (~0.05-0.15)
4. **Grandparents** - Lower impact (~0.02-0.08)

**Why Parents Matter Most:**
Direct parental genetics have the strongest Mendelian influence on child risk. Grandparents affect risk indirectly through parents.

---

## Example Output

```
===================================================
MODEL EVALUATION
===================================================

📊 Performance Metrics:
  R² Score:              0.9234
  Mean Absolute Error:   0.0312
  Root Mean Squared Error: 0.0456

📈 Interpretation:
  R² = 0.9234 means model explains 92.34% of variance
  ✓ Excellent model fit!
  
  MAE = 0.0312 means predictions off by ±0.0312
  This is 3.12% error on 0-1 risk scale

===================================================
FEATURE IMPORTANCE ANALYSIS
===================================================

Feature Coefficients (impact on child risk):
  Mother              : +0.2145  ⭐ HIGH IMPACT
  Father              : +0.2087  ⭐ HIGH IMPACT
  Inheritance_Type    : +0.0823  ↗ Moderate impact
  MGM                 : +0.0412  → Low impact
  PGM                 : +0.0398  → Low impact
  MGF                 : +0.0256  → Low impact
  PGF                 : +0.0189  → Low impact

💡 Key Insights:
  Most influential: Mother (coef=0.2145)
```

---

## Integration with Web App

### Option 1: Python Backend API

Create a Flask/FastAPI endpoint:

```python
from train_model import GeneticRiskPredictor
import joblib

# Load trained model
predictor = joblib.load('trained_model.pkl')

@app.post('/api/predict-risk')
def predict_risk(family_data):
    prediction = predictor.predict_new_case(family_data)
    return {'risk': float(prediction)}
```

### Option 2: Export Model Coefficients

Use the trained coefficients in JavaScript:

```javascript
// From Python model coefficients
const coefficients = {
  MGM: 0.0412,
  MGF: 0.0256,
  PGM: 0.0398,
  PGF: 0.0189,
  Mother: 0.2145,
  Father: 0.2087,
  Inheritance_Type: 0.0823,
  intercept: 0.0234
};

function predictRisk(familyData) {
  let risk = coefficients.intercept;
  for (let feature in familyData) {
    risk += coefficients[feature] * familyData[feature];
  }
  return Math.max(0, Math.min(1, risk)); // Clip to [0,1]
}
```

---

## Limitations & Considerations

### Research Scope
- ✅ Statistical pattern analysis
- ✅ Educational demonstration
- ✅ Synthetic data validation
- ❌ NOT medical diagnosis
- ❌ NOT clinical decision support

### Model Constraints
- Assumes single-gene disorders
- Simplified inheritance patterns
- Does not account for:
  - Penetrance variations
  - Environmental factors
  - Polygenic inheritance
  - Epigenetic effects

### Data Quality
- Synthetic data only
- Real genetic data would have:
  - More noise and uncertainty
  - Complex family histories
  - Missing information

---

## Citation & Academic Use

If using this module for academic research:

```
Probigen ML Module (2026)
Synthetic Genetic Risk Prediction using Multiple Linear Regression
Educational Research Tool - Not for Clinical Use
```

---

## Troubleshooting

### Issue: CSV not found
**Solution:** Run `generate_dataset.py` first before `train_model.py`

### Issue: Import errors
**Solution:** Install dependencies: `pip install -r requirements.txt`

### Issue: Low R² score
**Solution:** Regenerate dataset with different seed or check data quality

### Issue: Matplotlib not displaying plots
**Solution:** Use `plt.savefig()` or run in Jupyter notebook

---

## Future Enhancements

Possible improvements (not implemented):
- Cross-validation for robust evaluation
- Feature engineering (interaction terms)
- Polynomial regression for non-linear patterns
- Confidence intervals for predictions
- Multi-output models (risk + carrier probability)

---

## Support

For questions or issues:
1. Check this README
2. Review code comments
3. Verify dataset integrity
4. Ensure dependencies are installed

---

**Remember:** This is an educational tool demonstrating ML applied to genetics. Always consult certified genetic counselors for actual medical advice.
