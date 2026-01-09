const mongoose = require('mongoose');

const CaseFileSchema = new mongoose.Schema({
  caseNumber: {
    type: String,
    required: true,
    unique: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  submittedBy: {
    type: String,
    required: true
  },
  familyData: {
    grandparents: {
      maternal: {
        type: String,
        enum: ['unknown', 'unaffected', 'affected', 'carrier'],
        default: 'unknown'
      },
      paternal: {
        type: String,
        enum: ['unknown', 'unaffected', 'affected', 'carrier'],
        default: 'unknown'
      }
    },
    parents: {
      mother: {
        type: String,
        enum: ['unknown', 'unaffected', 'affected', 'carrier'],
        default: 'unknown'
      },
      father: {
        type: String,
        enum: ['unknown', 'unaffected', 'affected', 'carrier'],
        default: 'unknown'
      }
    },
    user: {
      type: String,
      enum: ['unknown', 'unaffected', 'affected', 'carrier'],
      default: 'unknown'
    }
  },
  conditions: [{
    id: Number,
    name: String,
    inheritanceType: {
      type: String,
      enum: ['autosomal-recessive', 'autosomal-dominant', 'x-linked']
    },
    active: Boolean
  }],
  familyPlanning: {
    firstChild: Number,
    secondChild: Number,
    thirdChild: Number,
    numberOfChildren: Number
  },
  risk: {
    minRisk: Number,
    maxRisk: Number,
    mostLikely: Number,
    confidence: String,
    uncertaintyLevel: Number
  },
  multiRisk: {
    individualRisks: [{
      name: String,
      risk: Number
    }],
    compoundRisk: String
  },
  isEducational: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Auto-increment case number
CaseFileSchema.pre('save', async function(next) {
  if (this.isNew) {
    const count = await mongoose.model('CaseFile').countDocuments();
    this.caseNumber = `CASE-${String(count + 1).padStart(4, '0')}`;
  }
  next();
});

module.exports = mongoose.model('CaseFile', CaseFileSchema);
