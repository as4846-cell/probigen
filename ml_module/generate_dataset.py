"""
Synthetic Genetic Dataset Generator
====================================
Purpose: Generate realistic family inheritance data for research and education.
NOT for medical diagnosis or clinical use.

This module creates synthetic family cases with Mendelian inheritance patterns
to train and test machine learning models for educational purposes.
"""

import pandas as pd
import numpy as np
import random

# Set random seed for reproducibility
np.random.seed(42)
random.seed(42)


class GeneticDataGenerator:
    """
    Generates synthetic family genetic data following Mendelian inheritance rules.
    """
    
    def __init__(self, n_samples=1000):
        """
        Initialize the data generator.
        
        Args:
            n_samples (int): Number of synthetic family cases to generate
        """
        self.n_samples = n_samples
        self.status_map = {
            'Unaffected': 0,
            'Carrier': 1,
            'Affected': 2,
            'Unknown': -1
        }
        self.inheritance_map = {
            'AR': 0,  # Autosomal Recessive
            'AD': 1,  # Autosomal Dominant
            'XR': 2,  # X-linked Recessive
            'XD': 3   # X-linked Dominant
        }
        
    def _assign_grandparent_status(self):
        """
        Randomly assign grandparent genetic status with realistic probabilities.
        
        Returns:
            int: Encoded status (0=Unaffected, 1=Carrier, 2=Affected, -1=Unknown)
        """
        # Realistic population frequencies
        # Most people are unaffected, some carriers, few affected, some unknown
        probabilities = [0.60, 0.25, 0.05, 0.10]  # S, C, A, U
        return np.random.choice([0, 1, 2, -1], p=probabilities)
    
    def _determine_parent_status(self, grandparent_maternal, grandparent_paternal, inheritance_type):
        """
        Determine parent status based on grandparent genetics using Mendelian rules.
        
        Args:
            grandparent_maternal (int): Maternal grandparent status
            grandparent_paternal (int): Paternal grandparent status
            inheritance_type (str): Type of inheritance pattern
            
        Returns:
            int: Parent status
        """
        # If either grandparent is unknown, parent might be unknown
        if grandparent_maternal == -1 or grandparent_paternal == -1:
            if random.random() < 0.4:  # 40% chance parent is also unknown
                return -1
        
        # If grandparent is affected, their child is likely at least a carrier
        if grandparent_maternal == 2 or grandparent_paternal == 2:
            if inheritance_type == 'AR':
                # Autosomal Recessive: Affected parent passes one recessive allele
                return 1  # Carrier
            elif inheritance_type == 'AD':
                # Autosomal Dominant: 50% chance child is affected
                return np.random.choice([1, 2], p=[0.5, 0.5])
        
        # If grandparent is carrier
        if grandparent_maternal == 1 or grandparent_paternal == 1:
            if inheritance_type == 'AR':
                # Carrier grandparent: child might be carrier or unaffected
                return np.random.choice([0, 1], p=[0.5, 0.5])
            elif inheritance_type == 'AD':
                # Dominant: carrier is affected
                return 2
        
        # If grandparents are unaffected
        if grandparent_maternal == 0 and grandparent_paternal == 0:
            # Mostly unaffected, small chance of carrier
            return np.random.choice([0, 1], p=[0.8, 0.2])
        
        # Default: unaffected
        return 0
    
    def _calculate_child_risk_ar(self, mother_status, father_status):
        """
        Calculate child risk for Autosomal Recessive inheritance.
        
        Rules:
        - Both parents carriers: 25% affected, 50% carrier, 25% unaffected
        - One carrier, one unaffected: 50% carrier, 50% unaffected
        - Both affected: 100% affected
        - One affected, one carrier: 50% affected, 50% carrier
        
        Args:
            mother_status (int): Mother's genetic status
            father_status (int): Father's genetic status
            
        Returns:
            float: Risk score (0.0 to 1.0)
        """
        # Handle unknown cases
        if mother_status == -1 or father_status == -1:
            return 0.15  # Moderate uncertainty risk
        
        # Both carriers
        if mother_status == 1 and father_status == 1:
            return 0.25  # 25% chance affected
        
        # Both affected
        if mother_status == 2 and father_status == 2:
            return 1.0  # 100% affected
        
        # One affected, one carrier
        if (mother_status == 2 and father_status == 1) or (mother_status == 1 and father_status == 2):
            return 0.50  # 50% affected
        
        # One affected, one unaffected (child is carrier)
        if (mother_status == 2 and father_status == 0) or (mother_status == 0 and father_status == 2):
            return 0.0  # Child will be carrier but not affected
        
        # One carrier, one unaffected
        if (mother_status == 1 and father_status == 0) or (mother_status == 0 and father_status == 1):
            return 0.0  # 50% carrier, but not affected
        
        # Both unaffected
        return 0.0
    
    def _calculate_child_risk_ad(self, mother_status, father_status):
        """
        Calculate child risk for Autosomal Dominant inheritance.
        
        Rules:
        - One affected parent: 50% affected
        - Both affected: 75% affected (at least one dominant allele)
        - Neither affected: 0% affected
        
        Args:
            mother_status (int): Mother's genetic status
            father_status (int): Father's genetic status
            
        Returns:
            float: Risk score (0.0 to 1.0)
        """
        if mother_status == -1 or father_status == -1:
            return 0.25  # Moderate uncertainty
        
        # Count affected/carrier parents (both are affected in dominant)
        affected_count = 0
        if mother_status >= 1:  # Carrier or Affected
            affected_count += 1
        if father_status >= 1:
            affected_count += 1
        
        if affected_count == 2:
            return 0.75  # 75% chance (only double recessive is unaffected)
        elif affected_count == 1:
            return 0.50  # 50% chance
        else:
            return 0.0  # Both unaffected
    
    def _calculate_child_risk_xlinked(self, mother_status, father_status, dominant=False):
        """
        Calculate child risk for X-linked inheritance.
        
        For X-linked recessive:
        - Carrier mother + unaffected father: 50% of sons affected, daughters carriers
        - Affected mother + unaffected father: All sons affected, all daughters carriers
        
        Args:
            mother_status (int): Mother's genetic status
            father_status (int): Father's genetic status
            dominant (bool): True for X-linked dominant
            
        Returns:
            float: Risk score (0.0 to 1.0) - average across male/female children
        """
        if mother_status == -1 or father_status == -1:
            return 0.20
        
        if dominant:  # X-linked Dominant
            if mother_status >= 1:  # Mother affected/carrier
                return 0.50  # 50% of all children affected
            elif father_status >= 1:  # Father affected
                return 0.50  # All daughters affected, no sons
            return 0.0
        
        else:  # X-linked Recessive
            if mother_status == 2:  # Mother affected (rare)
                return 0.50  # All sons affected (100%), all daughters carriers (0%)
            elif mother_status == 1:  # Mother carrier
                if father_status == 2:  # Father affected
                    return 0.50  # 50% daughters affected, 50% sons affected
                else:
                    return 0.25  # 50% of sons affected, daughters are carriers
            return 0.0
    
    def _calculate_child_risk(self, mother, father, inheritance_type):
        """
        Calculate child risk based on parent status and inheritance type.
        
        Args:
            mother (int): Mother's status
            father (int): Father's status
            inheritance_type (str): Inheritance pattern
            
        Returns:
            float: Child risk score (0.0 to 1.0)
        """
        if inheritance_type == 'AR':
            return self._calculate_child_risk_ar(mother, father)
        elif inheritance_type == 'AD':
            return self._calculate_child_risk_ad(mother, father)
        elif inheritance_type == 'XR':
            return self._calculate_child_risk_xlinked(mother, father, dominant=False)
        elif inheritance_type == 'XD':
            return self._calculate_child_risk_xlinked(mother, father, dominant=True)
        return 0.0
    
    def generate_dataset(self):
        """
        Generate complete synthetic dataset with realistic inheritance patterns.
        
        Returns:
            pandas.DataFrame: Dataset with all family members and child risk
        """
        data = []
        
        for i in range(self.n_samples):
            # Step 1: Randomly select inheritance type
            inheritance_type = random.choice(['AR', 'AD', 'XR', 'XD'])
            
            # Step 2: Assign grandparent statuses randomly
            mgm = self._assign_grandparent_status()  # Maternal Grandmother
            mgf = self._assign_grandparent_status()  # Maternal Grandfather
            pgm = self._assign_grandparent_status()  # Paternal Grandmother
            pgf = self._assign_grandparent_status()  # Paternal Grandfather
            
            # Step 3: Determine parent statuses based on grandparents
            mother = self._determine_parent_status(mgm, mgf, inheritance_type)
            father = self._determine_parent_status(pgm, pgf, inheritance_type)
            
            # Step 4: Calculate child risk using Mendelian rules
            child_risk = self._calculate_child_risk(mother, father, inheritance_type)
            
            # Step 5: Encode inheritance type
            inheritance_encoded = self.inheritance_map[inheritance_type]
            
            # Step 6: Add case to dataset
            data.append({
                'MGM': mgm,
                'MGF': mgf,
                'PGM': pgm,
                'PGF': pgf,
                'Mother': mother,
                'Father': father,
                'Inheritance_Type': inheritance_encoded,
                'Child_Risk': child_risk
            })
        
        return pd.DataFrame(data)
    
    def save_dataset(self, df, filename='genetic_dataset.csv'):
        """
        Save dataset to CSV file.
        
        Args:
            df (pandas.DataFrame): Dataset to save
            filename (str): Output filename
        """
        df.to_csv(filename, index=False)
        print(f"✓ Dataset saved to {filename}")
        print(f"✓ Total cases: {len(df)}")
        print(f"\nDataset Summary:")
        print(df.describe())
        print(f"\nInheritance Type Distribution:")
        print(df['Inheritance_Type'].value_counts().sort_index())
        print(f"\nChild Risk Distribution:")
        print(f"  Mean: {df['Child_Risk'].mean():.4f}")
        print(f"  Std:  {df['Child_Risk'].std():.4f}")
        print(f"  Min:  {df['Child_Risk'].min():.4f}")
        print(f"  Max:  {df['Child_Risk'].max():.4f}")


def main():
    """
    Main function to generate and save the dataset.
    """
    print("=" * 60)
    print("Synthetic Genetic Dataset Generator")
    print("=" * 60)
    print("Purpose: Research and Educational Analysis Only")
    print("NOT for medical diagnosis or clinical use")
    print("=" * 60)
    print()
    
    # Initialize generator
    generator = GeneticDataGenerator(n_samples=1000)
    
    # Generate dataset
    print("Generating 1,000 synthetic family cases...")
    df = generator.generate_dataset()
    
    # Display sample data
    print("\nFirst 10 cases:")
    print(df.head(10))
    
    # Save to CSV
    print("\nSaving dataset...")
    generator.save_dataset(df, 'genetic_dataset.csv')
    
    print("\n✓ Dataset generation complete!")
    print("\nEncoding Reference:")
    print("  Status: 0=Unaffected, 1=Carrier, 2=Affected, -1=Unknown")
    print("  Inheritance: 0=AR, 1=AD, 2=XR, 3=XD")


if __name__ == "__main__":
    main()
