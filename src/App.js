import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { AlertCircle, Info, Users, Calendar, TrendingUp, ChevronRight, ChevronDown, Sparkles, Mail, Lock, Eye, EyeOff, LogOut, BookOpen, Save, FileText, Award, Download, Printer, X, HelpCircle, User, Cpu, Database, BarChart3, Brain, Table2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LabelList, ScatterChart, Scatter, Legend, Line, LineChart } from 'recharts';

const LoginPage = ({ onLogin }) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Simulate API call delay
    setTimeout(() => {
      if (!email || !password) {
        setError('All fields are required');
        setLoading(false);
        return;
      }

      if (!validateEmail(email)) {
        setError('Please enter a valid email address');
        setLoading(false);
        return;
      }

      if (password.length < 6) {
        setError('Password must be at least 6 characters');
        setLoading(false);
        return;
      }

      if (isSignUp && password !== confirmPassword) {
        setError('Passwords do not match');
        setLoading(false);
        return;
      }

      // On success, call onLogin with user data
      onLogin({
        email: email,
        name: email.split('@')[0]
      });

      setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo/Title */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full mb-4 shadow-lg">
            <Users className="text-purple-600" size={32} />
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">Probigen</h1>
          <p className="text-blue-100">Genetic Risk Calculator</p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 backdrop-blur-lg">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            {isSignUp ? 'Create Account' : 'Welcome Back'}
          </h2>

          {error && (
            <div className="mb-4 p-4 bg-red-50 border border-red-300 rounded-lg flex items-start gap-3">
              <AlertCircle className="text-red-600 mt-0.5 flex-shrink-0" size={20} />
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email Field */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 text-gray-400" size={20} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all outline-none"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 text-gray-400" size={20} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-12 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Confirm Password Field (Sign Up Only) */}
            {isSignUp && (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 text-gray-400" size={20} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all outline-none"
                  />
                </div>
              </div>
            )}

            {/* Remember Me (Login Only) */}
            {!isSignUp && (
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="remember"
                  className="w-4 h-4 text-purple-600 rounded focus:ring-2 focus:ring-purple-200"
                />
                <label htmlFor="remember" className="ml-2 text-sm text-gray-600">
                  Remember me
                </label>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full mt-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading && (
                <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></div>
              )}
              {isSignUp ? 'Create Account' : 'Sign In'}
            </button>
          </form>

          {/* Toggle Sign Up / Login */}
          <div className="mt-6 text-center">
            <p className="text-gray-600 text-sm">
              {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
              <button
                onClick={() => {
                  setIsSignUp(!isSignUp);
                  setError('');
                  setEmail('');
                  setPassword('');
                  setConfirmPassword('');
                }}
                className="text-purple-600 font-semibold hover:text-purple-700 transition-colors"
              >
                {isSignUp ? 'Sign In' : 'Sign Up'}
              </button>
            </p>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-blue-100 text-sm mt-6">
          © 2026 Probigen. Your genetic health insight.
        </p>
      </div>
    </div>
  );
};

const GeneticRiskDashboard = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [activeTab, setActiveTab] = useState('calculator');
  const [caseFiles, setCaseFiles] = useState([]);

  const handleLogin = (userData) => {
    setCurrentUser(userData);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setActiveTab('calculator');
  };

  const handleSaveCaseFile = (caseData) => {
    const newCase = {
      id: caseFiles.length + 1,
      caseNumber: `CASE-${String(caseFiles.length + 1).padStart(4, '0')}`,
      date: new Date().toLocaleDateString(),
      submittedBy: currentUser?.name || 'Anonymous',
      ...caseData
    };
    setCaseFiles([...caseFiles, newCase]);
    alert(`Case file saved successfully! Case Number: ${newCase.caseNumber}`);
  };

  // Show login page if not logged in
  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Tabs */}
      <div className="bg-white shadow-md sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex gap-4">
              <button
                onClick={() => setActiveTab('calculator')}
                className={`flex items-center gap-2 px-6 py-4 font-semibold transition-all ${
                  activeTab === 'calculator'
                    ? 'text-purple-600 border-b-4 border-purple-600'
                    : 'text-gray-600 hover:text-purple-600'
                }`}
              >
                <TrendingUp size={20} />
                Risk Calculator
              </button>
              <button
                onClick={() => setActiveTab('education')}
                className={`flex items-center gap-2 px-6 py-4 font-semibold transition-all ${
                  activeTab === 'education'
                    ? 'text-purple-600 border-b-4 border-purple-600'
                    : 'text-gray-600 hover:text-purple-600'
                }`}
              >
                <BookOpen size={20} />
                Education
                {caseFiles.length > 0 && (
                  <span className="bg-purple-600 text-white text-xs px-2 py-1 rounded-full">
                    {caseFiles.length}
                  </span>
                )}
              </button>
              <button
                onClick={() => setActiveTab('research')}
                className={`flex items-center gap-2 px-6 py-4 font-semibold transition-all ${
                  activeTab === 'research'
                    ? 'text-purple-600 border-b-4 border-purple-600'
                    : 'text-gray-600 hover:text-purple-600'
                }`}
              >
                <Cpu size={20} />
                Research ML
                <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                  NEW
                </span>
              </button>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm text-gray-500">Logged in as</p>
                <p className="font-semibold text-gray-800 capitalize">{currentUser?.name}</p>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors font-medium"
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      {activeTab === 'calculator' ? (
        <DashboardContent user={currentUser} onSaveCaseFile={handleSaveCaseFile} />
      ) : activeTab === 'education' ? (
        <EducationDashboard caseFiles={caseFiles} user={currentUser} />
      ) : (
        <ResearchDashboard user={currentUser} />
      )}
    </div>
  );
};

// Helper function to generate PDF report content
const generatePDFReport = (data) => {
  const { familyData, conditions, familyPlanning, risk, multiRisk } = data;
  
  return `
GENETIC RISK ASSESSMENT REPORT
Generated: ${new Date().toLocaleString()}

=====================================
FAMILY HISTORY
=====================================

Grandparents:
- Maternal Grandmother: ${familyData.grandparents.maternal}
- Paternal Grandfather: ${familyData.grandparents.paternal}

Parents:
- Mother: ${familyData.parents.mother}
- Father: ${familyData.parents.father}

=====================================
RISK ASSESSMENT
=====================================

Risk Range: ${risk.minRisk}% - ${risk.maxRisk}%
Most Likely Risk: ${risk.mostLikely}%
Confidence Level: ${risk.confidence}
Uncertainty Level: ${risk.uncertaintyLevel.toFixed(1)}%

=====================================
CONDITIONS TRACKED
=====================================

${conditions.filter(c => c.active).map(c => 
  `- ${c.name} (${c.inheritanceType})`
).join('\n') || 'No active conditions'}

${multiRisk.individualRisks.length > 1 ? `
Compound Risk (at least one condition): ${multiRisk.compoundRisk}%
` : ''}

=====================================
FAMILY PLANNING
=====================================

Number of Children Planned: ${familyPlanning.numberOfChildren}
${familyPlanning.numberOfChildren >= 1 ? `First Child Year: ${familyPlanning.firstChild}` : ''}
${familyPlanning.numberOfChildren >= 2 ? `Second Child Year: ${familyPlanning.secondChild}` : ''}
${familyPlanning.numberOfChildren >= 3 ? `Third Child Year: ${familyPlanning.thirdChild}` : ''}

=====================================
DISCLAIMER
=====================================

This report is for educational purposes only and should not be used as medical advice. Please consult with a certified genetic counselor or healthcare provider for personalized medical guidance.

© 2026 Probigen - Genetic Risk Calculator
  `;
};

// Helper function to download report
const downloadReport = (content) => {
  const blob = new Blob([content], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `genetic-risk-report-${new Date().toISOString().split('T')[0]}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

const DashboardContent = ({ user, onSaveCaseFile }) => {
  const [familyData, setFamilyData] = useState({
    grandparents: { maternal: 'unknown', paternal: 'unknown' },
    parents: { mother: 'unknown', father: 'unknown' },
    user: 'unknown'
  });
  const [conditions, setConditions] = useState([
    { id: 1, name: 'Condition A', inheritanceType: 'autosomal-recessive', active: true },
    { id: 2, name: 'Condition B', inheritanceType: 'autosomal-dominant', active: false },
    { id: 3, name: 'Condition C', inheritanceType: 'x-linked', active: false }
  ]);
  const [familyPlanning, setFamilyPlanning] = useState({
    firstChild: 2026,
    secondChild: 2028,
    thirdChild: 2030,
    numberOfChildren: 1
  });
  const [showWhatIf, setShowWhatIf] = useState(false);
  const [whatIfScenario, setWhatIfScenario] = useState({
    motherStatus: 'unknown',
    fatherStatus: 'unknown'
  });
  const [showExplanation, setShowExplanation] = useState(false);
  const [agreedToDisclaimer, setAgreedToDisclaimer] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [calculationHistory, setCalculationHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  // Auto-determine parent status based on grandparent selections
  useEffect(() => {
    const determineParentStatus = (grandparentStatus) => {
      if (grandparentStatus === 'affected') {
        // If grandparent is affected, their child (parent) is at least a carrier
        return 'carrier';
      } else if (grandparentStatus === 'carrier') {
        // If grandparent is a carrier, child might be carrier or unaffected (we'll assume carrier for safety)
        return 'carrier';
      } else if (grandparentStatus === 'unaffected') {
        // If grandparent is confirmed unaffected, child is likely unaffected
        return 'unaffected';
      }
      return 'unknown'; // If grandparent status is unknown, keep parent unknown
    };

    const maternalGrandparentStatus = familyData.grandparents.maternal;
    const paternalGrandparentStatus = familyData.grandparents.paternal;

    // Only auto-update if the parent status is still 'unknown' (don't override user selections)
    setFamilyData(prev => {
      const newMotherStatus = prev.parents.mother === 'unknown' 
        ? determineParentStatus(maternalGrandparentStatus)
        : prev.parents.mother;
      
      const newFatherStatus = prev.parents.father === 'unknown'
        ? determineParentStatus(paternalGrandparentStatus)
        : prev.parents.father;

      // Only update if there's a change
      if (newMotherStatus !== prev.parents.mother || newFatherStatus !== prev.parents.father) {
        return {
          ...prev,
          parents: {
            mother: newMotherStatus,
            father: newFatherStatus
          }
        };
      }
      return prev;
    });
  }, [familyData.grandparents.maternal, familyData.grandparents.paternal]);

  const calculateRisk = useCallback(() => {
    // Base calculation for autosomal recessive
    let minRisk = 5;
    let maxRisk = 50;
    let mostLikely = 25;
    let confidence = 'Medium';

    // Adjust based on known family data
    const unknownCount = Object.values(familyData).filter(v => 
      typeof v === 'object' ? Object.values(v).filter(x => x === 'unknown').length : v === 'unknown'
    ).length;

    if (familyData.grandparents.maternal === 'affected') {
      minRisk = 15;
      maxRisk = 35;
      mostLikely = 25;
    }

    if (familyData.parents.mother === 'carrier') {
      minRisk = 20;
      maxRisk = 30;
      mostLikely = 25;
      confidence = 'High';
    }

    if (familyData.parents.mother === 'affected') {
      minRisk = 45;
      maxRisk = 55;
      mostLikely = 50;
      confidence = 'High';
    }

    const uncertaintyLevel = Math.min((unknownCount / 5) * 100, 100);

    return { minRisk, maxRisk, mostLikely, confidence, uncertaintyLevel };
  }, [familyData]);

  const calculateChildRisk = (childNumber) => {
    const unaffectedChance = 0.75;
    const affectedChance = 0.25;

    if (childNumber === 1) {
      return {
        unaffected: (unaffectedChance * 100).toFixed(1),
        affected: (affectedChance * 100).toFixed(1)
      };
    }

    if (childNumber === 2) {
      return {
        bothUnaffected: (unaffectedChance * unaffectedChance * 100).toFixed(1),
        oneAffected: (2 * unaffectedChance * affectedChance * 100).toFixed(1),
        bothAffected: (affectedChance * affectedChance * 100).toFixed(1)
      };
    }

    if (childNumber === 3) {
      return {
        allUnaffected: (Math.pow(unaffectedChance, 3) * 100).toFixed(1),
        oneAffected: (3 * Math.pow(unaffectedChance, 2) * affectedChance * 100).toFixed(1),
        twoAffected: (3 * unaffectedChance * Math.pow(affectedChance, 2) * 100).toFixed(1),
        allAffected: (Math.pow(affectedChance, 3) * 100).toFixed(1)
      };
    }
  };

  const calculateMultiConditionRisk = useCallback(() => {
    const activeConditions = conditions.filter(c => c.active);
    const risks = [];

    activeConditions.forEach(condition => {
      let risk = 25; // Default recessive
      if (condition.inheritanceType === 'autosomal-dominant') risk = 50;
      if (condition.inheritanceType === 'x-linked') risk = 12.5;
      
      risks.push({ name: condition.name, risk });
    });

    // Calculate compound risk (at least one condition)
    const compoundRisk = risks.length > 1 
      ? (100 - risks.reduce((acc, r) => acc * (100 - r.risk) / 100, 100)).toFixed(1)
      : risks[0]?.risk || 0;

    return { individualRisks: risks, compoundRisk };
  }, [conditions]);

  const risk = useMemo(() => calculateRisk(), [calculateRisk]);
  const multiRisk = useMemo(() => calculateMultiConditionRisk(), [calculateMultiConditionRisk]);

  // Pedigree Chart Component
  const PedigreeChart = () => {
    // Helper to get symbol color based on status
    const getStatusColor = (status) => {
      switch (status) {
        case 'affected':
          return { fill: '#ef4444', stroke: '#991b1b', label: 'Affected' };
        case 'carrier':
          return { fill: '#f59e0b', stroke: '#92400e', label: 'Carrier' };
        case 'unaffected':
          return { fill: '#ffffff', stroke: '#1f2937', label: 'Unaffected' };
        default:
          return { fill: '#d1d5db', stroke: '#4b5563', label: 'Unknown' };
      }
    };

    // Helper to render a person symbol
    const PersonSymbol = ({ status, label, gender = 'female', x, y }) => {
      const colors = getStatusColor(status);
      const size = 50;
      
      return (
        <g>
          {gender === 'male' ? (
            // Square for males
            <rect
              x={x - size / 2}
              y={y - size / 2}
              width={size}
              height={size}
              fill={colors.fill}
              stroke={colors.stroke}
              strokeWidth="3"
            />
          ) : (
            // Circle for females
            <circle
              cx={x}
              cy={y}
              r={size / 2}
              fill={colors.fill}
              stroke={colors.stroke}
              strokeWidth="3"
            />
          )}
          {/* Label */}
          <text
            x={x}
            y={y + size + 15}
            textAnchor="middle"
            fontSize="12"
            fontWeight="600"
            fill="#374151"
          >
            {label}
          </text>
          <text
            x={x}
            y={y + size + 30}
            textAnchor="middle"
            fontSize="10"
            fill="#6b7280"
          >
            {colors.label}
          </text>
        </g>
      );
    };

    // Calculate SVG dimensions
    const svgWidth = 800;
    const svgHeight = 500;
    const centerX = svgWidth / 2;

    return (
      <div className="bg-white rounded-lg p-6 shadow-md mb-6">
        <div className="flex items-center gap-2 mb-4">
          <User className="text-purple-600" />
          <h2 className="text-xl font-semibold">Family Pedigree Chart</h2>
        </div>

        <div className="overflow-x-auto">
          <svg width={svgWidth} height={svgHeight} className="mx-auto">
            {/* Connection Lines */}
            {/* Grandparents to Parents - Maternal side */}
            <line x1="200" y1="80" x2="200" y2="120" stroke="#6b7280" strokeWidth="2" />
            <line x1="200" y1="120" x2="300" y2="120" stroke="#6b7280" strokeWidth="2" />
            <line x1="300" y1="120" x2="300" y2="200" stroke="#6b7280" strokeWidth="2" />

            {/* Grandparents to Parents - Paternal side */}
            <line x1="600" y1="80" x2="600" y2="120" stroke="#6b7280" strokeWidth="2" />
            <line x1="500" y1="120" x2="600" y2="120" stroke="#6b7280" strokeWidth="2" />
            <line x1="500" y1="120" x2="500" y2="200" stroke="#6b7280" strokeWidth="2" />

            {/* Parents to User */}
            <line x1="300" y1="250" x2="350" y2="280" stroke="#6b7280" strokeWidth="2" />
            <line x1="500" y1="250" x2="450" y2="280" stroke="#6b7280" strokeWidth="2" />
            <line x1="350" y1="280" x2="450" y2="280" stroke="#6b7280" strokeWidth="2" />
            <line x1="centerX" y1="280" x2="centerX" y2="350" stroke="#6b7280" strokeWidth="2" />

            {/* Generation 1: Grandparents */}
            <PersonSymbol
              status={familyData.grandparents.maternal}
              label="Maternal"
              gender="female"
              x={200}
              y={80}
            />
            <PersonSymbol
              status={familyData.grandparents.paternal}
              label="Paternal"
              gender="male"
              x={600}
              y={80}
            />

            {/* Generation 2: Parents */}
            <PersonSymbol
              status={familyData.parents.mother}
              label="Mother"
              gender="female"
              x={300}
              y={225}
            />
            <PersonSymbol
              status={familyData.parents.father}
              label="Father"
              gender="male"
              x={500}
              y={225}
            />

            {/* Generation 3: User */}
            <PersonSymbol
              status={familyData.user}
              label="You"
              gender="female"
              x={centerX}
              y={380}
            />

            {/* Generation Labels */}
            <text x="50" y="85" fontSize="14" fontWeight="bold" fill="#6b7280">
              Grandparents
            </text>
            <text x="50" y="230" fontSize="14" fontWeight="bold" fill="#6b7280">
              Parents
            </text>
            <text x="50" y="385" fontSize="14" fontWeight="bold" fill="#6b7280">
              You
            </text>
          </svg>
        </div>

        {/* Legend */}
        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <h3 className="font-semibold text-sm mb-3">Legend</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 border-3 border-gray-800" style={{ borderWidth: '2px' }}></div>
              <span>Unaffected (Male)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full border-3 border-gray-800" style={{ borderWidth: '2px' }}></div>
              <span>Unaffected (Female)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-red-500 border-3 border-red-900" style={{ borderWidth: '2px' }}></div>
              <span>Affected</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-orange-500 border-3 border-orange-900" style={{ borderWidth: '2px' }}></div>
              <span>Carrier</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const GuidedBuilder = () => (
    <div className="bg-white rounded-lg p-6 shadow-md mb-6">
      <div className="flex items-center gap-2 mb-4">
        <Users className="text-blue-600" />
        <h2 className="text-xl font-semibold">Build Your Family Tree</h2>
      </div>

      <div className="space-y-6">
        {/* Step 1: Grandparents */}
        <div className="border-l-4 border-blue-500 pl-4">
          <h3 className="font-semibold mb-3">Step 1: Grandparents (if known)</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-2">Maternal Grandmother</label>
              <select 
                className="w-full p-2 border rounded"
                value={familyData.grandparents.maternal}
                onChange={(e) => setFamilyData({
                  ...familyData,
                  grandparents: { ...familyData.grandparents, maternal: e.target.value }
                })}
              >
                <option value="unknown">I don't know</option>
                <option value="unaffected">Unaffected</option>
                <option value="affected">Affected</option>
                <option value="carrier">Carrier (if known)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm mb-2">Paternal Grandfather</label>
              <select 
                className="w-full p-2 border rounded"
                value={familyData.grandparents.paternal}
                onChange={(e) => setFamilyData({
                  ...familyData,
                  grandparents: { ...familyData.grandparents, paternal: e.target.value }
                })}
              >
                <option value="unknown">I don't know</option>
                <option value="unaffected">Unaffected</option>
                <option value="affected">Affected</option>
                <option value="carrier">Carrier (if known)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Step 2: Parents */}
        <div className="border-l-4 border-green-500 pl-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">Step 2: Your Parents</h3>
            {(familyData.grandparents.maternal !== 'unknown' || familyData.grandparents.paternal !== 'unknown') && (
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full flex items-center gap-1">
                <Sparkles size={12} />
                Auto-determined from grandparents
              </span>
            )}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-2">Mother's Status</label>
              <select 
                className="w-full p-2 border rounded bg-white focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all"
                value={familyData.parents.mother}
                onChange={(e) => setFamilyData({
                  ...familyData,
                  parents: { ...familyData.parents, mother: e.target.value }
                })}
              >
                <option value="unknown">I don't know</option>
                <option value="unaffected">Unaffected</option>
                <option value="affected">Affected</option>
                <option value="carrier">Carrier (if known)</option>
              </select>
              {familyData.grandparents.maternal !== 'unknown' && (
                <p className="text-xs text-gray-500 mt-1 italic">
                  ℹ️ Based on maternal grandmother: {familyData.grandparents.maternal}
                </p>
              )}
            </div>
            <div>
              <label className="block text-sm mb-2">Father's Status</label>
              <select 
                className="w-full p-2 border rounded bg-white focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all"
                value={familyData.parents.father}
                onChange={(e) => setFamilyData({
                  ...familyData,
                  parents: { ...familyData.parents, father: e.target.value }
                })}
              >
                <option value="unknown">I don't know</option>
                <option value="unaffected">Unaffected</option>
                <option value="affected">Affected</option>
                <option value="carrier">Carrier (if known)</option>
              </select>
              {familyData.grandparents.paternal !== 'unknown' && (
                <p className="text-xs text-gray-500 mt-1 italic">
                  ℹ️ Based on paternal grandfather: {familyData.grandparents.paternal}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Add user status selector after parents
  const UserStatusSelector = () => (
    <div className="bg-white rounded-lg p-6 shadow-md mb-6">
      <div className="border-l-4 border-purple-500 pl-4">
        <h3 className="font-semibold mb-3">Step 3: Your Status</h3>
        <div className="max-w-xs">
          <label className="block text-sm mb-2">Your Genetic Status</label>
          <select 
            className="w-full p-2 border rounded bg-white focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
            value={familyData.user}
            onChange={(e) => setFamilyData({
              ...familyData,
              user: e.target.value
            })}
          >
            <option value="unknown">I don't know</option>
            <option value="unaffected">Unaffected</option>
            <option value="affected">Affected</option>
            <option value="carrier">Carrier (if known)</option>
          </select>
          <p className="text-xs text-gray-500 mt-2">
            💡 Select your current genetic status if known
          </p>
        </div>
      </div>
    </div>
  );

  const RiskDisplay = () => (
    <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6 shadow-md mb-6">
      <h2 className="text-xl font-semibold mb-4">Your Estimated Risk Range</h2>
      
      <div className="bg-white rounded-lg p-4 mb-4">
        <div className="text-center mb-4">
          <div className="text-4xl font-bold text-blue-600">{risk.minRisk}% - {risk.maxRisk}%</div>
          <div className="text-gray-600 mt-2">Most Likely: ~{risk.mostLikely}%</div>
          <div className="text-sm text-gray-500">Confidence: {risk.confidence}</div>
        </div>

        {/* Visual range bar */}
        <div className="relative h-8 bg-gray-200 rounded-full overflow-hidden">
          <div 
            className="absolute h-full bg-gradient-to-r from-green-400 via-yellow-400 to-red-400"
            style={{ left: `${risk.minRisk}%`, width: `${risk.maxRisk - risk.minRisk}%` }}
          />
          <div 
            className="absolute h-full w-1 bg-blue-600"
            style={{ left: `${risk.mostLikely}%` }}
          />
        </div>
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>0%</span>
          <span>50%</span>
          <span>100%</span>
        </div>
      </div>

      {/* Uncertainty Meter */}
      <div className="bg-white rounded-lg p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="font-semibold">Uncertainty Level</span>
          <span className="text-sm text-gray-600">{risk.uncertaintyLevel.toFixed(0)}%</span>
        </div>
        <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-orange-400 transition-all duration-500"
            style={{ width: `${risk.uncertaintyLevel}%` }}
          />
        </div>
        <p className="text-xs text-gray-500 mt-2">
          Higher uncertainty means we need more family information for accurate estimates
        </p>
      </div>

      {/* Explain My Risk */}
      <button
        onClick={() => setShowExplanation(!showExplanation)}
        className="w-full mt-4 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2"
      >
        <Info size={18} />
        {showExplanation ? 'Hide' : 'Explain My Risk in Plain English'}
      </button>

      {showExplanation && (
        <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-sm">
            {familyData.grandparents.maternal === 'affected' 
              ? "Because your maternal grandmother was affected, your mother may be a carrier. Since her exact status is unknown, your risk falls within a range."
              : "Based on the family information provided, we're estimating risk using standard inheritance patterns. More information about family members would improve accuracy."}
          </p>
        </div>
      )}
    </div>
  );

  const WhatIfSimulator = React.memo(() => {
    const calculateWhatIfRisk = useCallback(() => {
      if (whatIfScenario.motherStatus === 'carrier' && whatIfScenario.fatherStatus === 'carrier') {
        return { risk: 25, explanation: 'Both parents are carriers, so there\'s a 25% chance each child will be affected.' };
      } else if (whatIfScenario.motherStatus === 'affected' && whatIfScenario.fatherStatus === 'carrier') {
        return { risk: 50, explanation: 'One parent is affected and one is a carrier, resulting in a 50% chance.' };
      } else if (whatIfScenario.motherStatus === 'affected' || whatIfScenario.fatherStatus === 'affected') {
        return { risk: 50, explanation: 'One parent is affected, creating a moderate to high risk.' };
      } else if (whatIfScenario.motherStatus === 'carrier' || whatIfScenario.fatherStatus === 'carrier') {
        return { risk: 12.5, explanation: 'One parent is a carrier, creating a lower risk scenario.' };
      } else if (whatIfScenario.motherStatus === 'unaffected' && whatIfScenario.fatherStatus === 'unaffected') {
        return { risk: 5, explanation: 'Both parents appear unaffected, resulting in very low risk.' };
      }
      return { risk: 15, explanation: 'Based on unknown factors, estimated moderate-low risk.' };
    }, [whatIfScenario]);

    const whatIfResult = calculateWhatIfRisk();

    return (
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-6 shadow-lg mb-6 border border-purple-200">
        <button
          onClick={() => setShowWhatIf(!showWhatIf)}
          className="w-full flex items-center justify-between mb-4 hover:opacity-80 transition-opacity"
        >
          <div className="flex items-center gap-2">
            <Sparkles className="text-purple-600" size={24} />
            <h2 className="text-xl font-semibold text-gray-800">What-If Scenarios</h2>
          </div>
          {showWhatIf ? <ChevronDown className="text-purple-600" /> : <ChevronRight className="text-purple-600" />}
        </button>

        {showWhatIf && (
          <div className="space-y-4 animate-fade-in">
            <div className="p-5 bg-white rounded-lg shadow-md border-l-4 border-purple-500">
              <h3 className="font-semibold mb-4 text-purple-900 flex items-center gap-2">
                <Sparkles size={18} />
                Simulate Different Parent Scenarios
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="transform transition-all hover:scale-105">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Mother&apos;s Status</label>
                  <select 
                    className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
                    value={whatIfScenario.motherStatus}
                    onChange={(e) => setWhatIfScenario({...whatIfScenario, motherStatus: e.target.value})}
                  >
                    <option value="unknown">❓ Unknown</option>
                    <option value="carrier">🧬 Carrier</option>
                    <option value="affected">⚕️ Affected</option>
                    <option value="unaffected">✅ Unaffected</option>
                  </select>
                </div>
                <div className="transform transition-all hover:scale-105">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Father&apos;s Status</label>
                  <select 
                    className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
                    value={whatIfScenario.fatherStatus}
                    onChange={(e) => setWhatIfScenario({...whatIfScenario, fatherStatus: e.target.value})}
                  >
                    <option value="unknown">❓ Unknown</option>
                    <option value="carrier">🧬 Carrier</option>
                    <option value="affected">⚕️ Affected</option>
                    <option value="unaffected">✅ Unaffected</option>
                  </select>
                </div>
              </div>
              
              <div className="mt-5 p-5 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg border-2 border-purple-300 shadow-inner">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm font-semibold text-purple-900">Scenario Result:</p>
                  <div className="flex items-center gap-2">
                    <div className={`h-3 w-3 rounded-full animate-pulse ${
                      whatIfResult.risk > 40 ? 'bg-red-500' : 
                      whatIfResult.risk > 20 ? 'bg-yellow-500' : 
                      'bg-green-500'
                    }`}></div>
                  </div>
                </div>
                <p className="text-4xl font-bold mt-2 mb-3 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  {whatIfResult.risk}%
                </p>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden mb-3">
                  <div 
                    className={`h-full transition-all duration-700 ease-out ${
                      whatIfResult.risk > 40 ? 'bg-gradient-to-r from-red-400 to-red-600' : 
                      whatIfResult.risk > 20 ? 'bg-gradient-to-r from-yellow-400 to-orange-500' : 
                      'bg-gradient-to-r from-green-400 to-green-600'
                    }`}
                    style={{ width: `${whatIfResult.risk}%` }}
                  />
                </div>
                <p className="text-sm text-gray-700 italic">
                  {whatIfResult.explanation}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  });

  const FamilyPlanningTimeline = React.memo(() => (
    <div className="bg-white rounded-lg p-6 shadow-md mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="text-purple-600" />
          <h2 className="text-xl font-semibold">Family Planning Timeline</h2>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-semibold mb-2">How many children are you planning?</label>
          <input
            type="number"
            min="1"
            max="5"
            value={familyPlanning.numberOfChildren}
            onChange={(e) => setFamilyPlanning({...familyPlanning, numberOfChildren: parseInt(e.target.value)})}
            className="w-32 p-2 border rounded"
          />
        </div>

        {familyPlanning.numberOfChildren >= 1 && (
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2">First child planned for:</label>
            <input
              type="number"
              value={familyPlanning.firstChild}
              onChange={(e) => setFamilyPlanning({...familyPlanning, firstChild: parseInt(e.target.value)})}
              className="w-32 p-2 border rounded"
            />
          </div>
        )}

        {familyPlanning.numberOfChildren >= 2 && (
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2">Second child planned for:</label>
            <input
              type="number"
              value={familyPlanning.secondChild}
              onChange={(e) => setFamilyPlanning({...familyPlanning, secondChild: parseInt(e.target.value)})}
              className="w-32 p-2 border rounded"
            />
          </div>
        )}

        {familyPlanning.numberOfChildren >= 3 && (
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2">Third child planned for:</label>
            <input
              type="number"
              value={familyPlanning.thirdChild}
              onChange={(e) => setFamilyPlanning({...familyPlanning, thirdChild: parseInt(e.target.value)})}
              className="w-32 p-2 border rounded"
            />
          </div>
        )}

        <div className="mt-6 p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg">
          <h3 className="font-semibold mb-4">Risk Timeline Visualization</h3>
          
          {familyPlanning.numberOfChildren >= 1 && (
            <div className="mb-6 p-4 bg-white rounded-lg border-l-4 border-green-500">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">👶</span>
                <span className="font-semibold">Year {familyPlanning.firstChild}: First Child</span>
              </div>
              <div className="ml-8 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-green-600">✓</span>
                  <span>{calculateChildRisk(1).unaffected}% chance: Child is unaffected</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-orange-600">⚠️</span>
                  <span>{calculateChildRisk(1).affected}% chance: Child is affected</span>
                </div>
              </div>
            </div>
          )}

          {familyPlanning.numberOfChildren >= 2 && (
            <div className="mb-6 p-4 bg-white rounded-lg border-l-4 border-blue-500">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">👶👶</span>
                <span className="font-semibold">Year {familyPlanning.secondChild}: Second Child</span>
              </div>
              <div className="ml-8 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-green-600">✓</span>
                  <span>{calculateChildRisk(2).bothUnaffected}% - Both children unaffected</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-yellow-600">○</span>
                  <span>{calculateChildRisk(2).oneAffected}% - One affected, one not</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-red-600">⚠️</span>
                  <span>{calculateChildRisk(2).bothAffected}% - Both affected</span>
                </div>
              </div>
            </div>
          )}

          {familyPlanning.numberOfChildren >= 3 && (
            <div className="mb-6 p-4 bg-white rounded-lg border-l-4 border-purple-500">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">👶👶👶</span>
                <span className="font-semibold">Year {familyPlanning.thirdChild}: Third Child</span>
              </div>
              <div className="ml-8 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-green-600">✓</span>
                  <span>{calculateChildRisk(3).allUnaffected}% - All unaffected</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-yellow-600">○</span>
                  <span>{calculateChildRisk(3).oneAffected}% - One affected</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-orange-600">○○</span>
                  <span>{calculateChildRisk(3).twoAffected}% - Two affected</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-red-600">⚠️</span>
                  <span>{calculateChildRisk(3).allAffected}% - All affected</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
  ));

  const MultiConditionCalculator = React.memo(() => {
    return (
    <div className="bg-white rounded-lg p-6 shadow-md mb-6">
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp className="text-red-600" />
        <h2 className="text-xl font-semibold">Multi-Condition Risk Calculator</h2>
      </div>

      <div className="mb-4">
        <h3 className="font-semibold mb-3">Select Conditions to Track:</h3>
        <div className="space-y-2">
          {conditions.map(condition => (
            <div key={condition.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded">
              <input
                type="checkbox"
                checked={condition.active}
                onChange={(e) => {
                  const updated = conditions.map(c => 
                    c.id === condition.id ? {...c, active: e.target.checked} : c
                  );
                  setConditions(updated);
                }}
                className="w-4 h-4"
              />
              <div className="flex-1">
                <input
                  type="text"
                  value={condition.name}
                  onChange={(e) => {
                    const updated = conditions.map(c => 
                      c.id === condition.id ? {...c, name: e.target.value} : c
                    );
                    setConditions(updated);
                  }}
                  className="font-semibold bg-transparent border-b border-transparent hover:border-gray-300 focus:border-blue-500 outline-none"
                />
                <select
                  value={condition.inheritanceType}
                  onChange={(e) => {
                    const updated = conditions.map(c => 
                      c.id === condition.id ? {...c, inheritanceType: e.target.value} : c
                    );
                    setConditions(updated);
                  }}
                  className="text-sm text-gray-600 ml-2"
                >
                  <option value="autosomal-recessive">Autosomal Recessive</option>
                  <option value="autosomal-dominant">Autosomal Dominant</option>
                  <option value="x-linked">X-Linked</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      </div>

      {multiRisk.individualRisks.length > 0 && (
        <div className="p-4 bg-gradient-to-r from-red-50 to-orange-50 rounded-lg">
          <h3 className="font-semibold mb-3">Individual Condition Risks:</h3>
          {multiRisk.individualRisks.map((r, idx) => (
            <div key={idx} className="flex justify-between items-center mb-2 p-2 bg-white rounded">
              <span>{r.name}</span>
              <span className="font-bold text-blue-600">{r.risk}%</span>
            </div>
          ))}

          {multiRisk.individualRisks.length > 1 && (
            <div className="mt-4 p-3 bg-red-100 border border-red-300 rounded">
              <div className="flex justify-between items-center">
                <span className="font-semibold">Risk of AT LEAST ONE condition:</span>
                <span className="text-2xl font-bold text-red-600">{multiRisk.compoundRisk}%</span>
              </div>
              <p className="text-xs text-gray-600 mt-2">
                This represents the probability that a child would be affected by any of the tracked conditions
              </p>
            </div>
          )}
        </div>
      )}
    </div>
    );
  });

  const DisclaimerModal = () => {
    if (agreedToDisclaimer) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg p-6 max-w-md">
          <div className="flex items-center gap-2 mb-4 text-orange-600">
            <AlertCircle size={24} />
            <h2 className="text-xl font-bold">Important Notice</h2>
          </div>
          <div className="space-y-3 text-sm mb-6">
            <p className="font-semibold">This tool is for educational purposes only.</p>
            <p>✓ This is NOT a medical diagnosis</p>
            <p>✓ This is NOT a substitute for genetic counseling</p>
            <p>✓ No personal or real medical data is required</p>
            <p>✓ Results are estimates based on inheritance patterns</p>
            <p className="text-gray-600">Please consult with a certified genetic counselor or healthcare provider for personalized medical advice.</p>
          </div>
          <button
            onClick={() => setAgreedToDisclaimer(true)}
            className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 font-semibold"
          >
            I Understand - Continue
          </button>
        </div>
      </div>
    );
  };

  const HelpModal = () => {
    if (!showHelpModal) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg p-6 max-w-2xl max-h-[90vh] overflow-y-auto">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-purple-600">
              <HelpCircle size={24} />
              <h2 className="text-2xl font-bold">Quick Help Guide</h2>
            </div>
            <button
              onClick={() => setShowHelpModal(false)}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={24} />
            </button>
          </div>
          
          <div className="space-y-4 text-sm">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-bold text-blue-900 mb-2">📊 Understanding Risk Ranges</h3>
              <p className="text-gray-700">The risk range shows the minimum and maximum probability based on your family history. Higher uncertainty means we need more information for accurate estimates.</p>
            </div>

            <div className="bg-green-50 p-4 rounded-lg">
              <h3 className="font-bold text-green-900 mb-2">👨‍👩‍👧‍👦 Family Tree Builder</h3>
              <p className="text-gray-700">Start with grandparents if known. The system will automatically suggest parent status based on genetic inheritance patterns. You can override these suggestions.</p>
            </div>

            <div className="bg-purple-50 p-4 rounded-lg">
              <h3 className="font-bold text-purple-900 mb-2">✨ What-If Scenarios</h3>
              <p className="text-gray-700">Test different scenarios by changing parent status. This helps you understand how different genetic combinations affect risk.</p>
            </div>

            <div className="bg-orange-50 p-4 rounded-lg">
              <h3 className="font-bold text-orange-900 mb-2">🧬 Inheritance Types</h3>
              <ul className="text-gray-700 space-y-1 mt-2">
                <li><strong>Autosomal Recessive:</strong> Need two copies of gene (one from each parent) to be affected</li>
                <li><strong>Autosomal Dominant:</strong> Need only one copy of gene to be affected</li>
                <li><strong>X-Linked:</strong> Gene is on the X chromosome, affects males more often</li>
              </ul>
            </div>

            <div className="bg-pink-50 p-4 rounded-lg">
              <h3 className="font-bold text-pink-900 mb-2">💾 Saving Your Data</h3>
              <ul className="text-gray-700 space-y-1 mt-2">
                <li><strong>For Education:</strong> Click "Save as Case Study" to contribute to learning resources</li>
                <li><strong>For Personal Use:</strong> Click "Download My Report" to get a text file</li>
                <li><strong>Exit Without Saving:</strong> For privacy, if you don't want to contribute to education</li>
              </ul>
            </div>

            <div className="bg-yellow-50 p-4 rounded-lg">
              <h3 className="font-bold text-yellow-900 mb-2">⚠️ Important Reminders</h3>
              <ul className="text-gray-700 space-y-1 mt-2">
                <li>✓ This is NOT a medical diagnosis</li>
                <li>✓ Always consult a genetic counselor for real medical decisions</li>
                <li>✓ No personal/identifiable data is required or stored</li>
                <li>✓ All calculations are estimates based on standard inheritance patterns</li>
              </ul>
            </div>
          </div>

          <button
            onClick={() => setShowHelpModal(false)}
            className="w-full mt-6 bg-purple-600 text-white py-3 px-4 rounded-lg hover:bg-purple-700 font-semibold"
          >
            Got it!
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="p-4">
      <DisclaimerModal />
      <HelpModal />
      
      <div className="max-w-4xl mx-auto">
        {/* Header with Help Button */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg p-6 mb-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <h1 className="text-3xl font-bold mb-2">Genetic Risk Calculator</h1>
              <p className="text-blue-100">Understand your family's genetic risk - no medical data required</p>
            </div>
            <button
              onClick={() => setShowHelpModal(true)}
              className="flex items-center gap-2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white px-4 py-2 rounded-lg transition-all"
            >
              <HelpCircle size={20} />
              Help
            </button>
          </div>
        </div>

        <GuidedBuilder />
        <PedigreeChart />
        <RiskDisplay />
        <WhatIfSimulator />
        <FamilyPlanningTimeline />
        <MultiConditionCalculator />

        {/* Action Buttons */}
        <div className="mb-6 space-y-4">
          {/* Save and Download Options */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => {
                onSaveCaseFile({
                  familyData,
                  conditions,
                  familyPlanning,
                  risk,
                  multiRisk
                });
                // Also save to personal history
                const newCalc = {
                  id: calculationHistory.length + 1,
                  timestamp: new Date().toLocaleString(),
                  risk: risk,
                  familyData: familyData
                };
                setCalculationHistory([...calculationHistory, newCalc]);
              }}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 text-white px-8 py-4 rounded-lg shadow-lg font-semibold text-lg transition-all transform hover:scale-105"
            >
              <Save size={24} />
              Save as Case Study for Education
            </button>
            
            <button
              onClick={() => {
                const report = generatePDFReport({ familyData, conditions, familyPlanning, risk, multiRisk });
                downloadReport(report);
              }}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white px-8 py-4 rounded-lg shadow-lg font-semibold text-lg transition-all transform hover:scale-105"
            >
              <Download size={24} />
              Download My Report
            </button>
          </div>

          {/* Secondary Actions */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            {calculationHistory.length > 0 && (
              <button
                onClick={() => setShowHistory(!showHistory)}
                className="flex items-center justify-center gap-2 bg-purple-100 hover:bg-purple-200 text-purple-700 px-6 py-3 rounded-lg font-medium transition-all"
              >
                <FileText size={20} />
                My History ({calculationHistory.length})
              </button>
            )}
            
            <button
              onClick={() => window.print()}
              className="flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-medium transition-all"
            >
              <Printer size={20} />
              Print Results
            </button>
            
            <button
              onClick={() => {
                if (window.confirm('Are you sure you want to exit? Your data will not be saved for education purposes.')) {
                  window.location.reload();
                }
              }}
              className="flex items-center justify-center gap-2 bg-red-100 hover:bg-red-200 text-red-700 px-6 py-3 rounded-lg font-medium transition-all"
            >
              <X size={20} />
              Exit Without Saving
            </button>
          </div>

          {/* Info Banner */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200 rounded-lg p-4 text-center">
            <p className="text-sm text-gray-700">
              <span className="font-semibold">💡 For Students:</span> Click "Save as Case Study" to contribute to educational resources. 
              <span className="block mt-1"><span className="font-semibold">For Personal Use:</span> Download or print your report, then click "Exit Without Saving".</span>
            </p>
          </div>
        </div>

        {/* Calculation History Panel */}
        {showHistory && calculationHistory.length > 0 && (
          <div className="mb-6 bg-white rounded-lg shadow-md p-6 border-2 border-purple-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-purple-600 flex items-center gap-2">
                <FileText size={24} />
                My Calculation History
              </h3>
              <button
                onClick={() => setShowHistory(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {calculationHistory.map((calc) => (
                <div key={calc.id} className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-purple-700">Calculation #{calc.id}</span>
                    <span className="text-xs text-gray-500">{calc.timestamp}</span>
                  </div>
                  <div className="text-sm text-gray-700">
                    <p><strong>Risk Range:</strong> {calc.risk.minRisk}% - {calc.risk.maxRisk}%</p>
                    <p><strong>Most Likely:</strong> {calc.risk.mostLikely}%</p>
                    <p><strong>Confidence:</strong> {calc.risk.confidence}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-gray-700">
          <p className="font-semibold mb-2">🔒 Privacy & Security</p>
          <p>• No personal or real medical data required</p>
          <p>• All calculations happen in your browser</p>
          <p>• No data is stored or transmitted</p>
        </div>
      </div>
    </div>
  );
};

const EducationDashboard = ({ caseFiles, user }) => {
  const [selectedCase, setSelectedCase] = useState(null);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);

  const generateQuizQuestions = (caseData) => {
    if (!caseData) return [];

    return [
      {
        id: 1,
        question: `Based on the maternal grandmother's status (${caseData.familyData.grandparents.maternal}), what is the most likely status of the mother?`,
        options: ['Unaffected', 'Carrier', 'Affected', 'Unknown'],
        correct: caseData.familyData.grandparents.maternal === 'affected' ? 'Carrier' : 
                 caseData.familyData.grandparents.maternal === 'carrier' ? 'Carrier' : 'Unaffected'
      },
      {
        id: 2,
        question: `If both parents are carriers of an autosomal recessive condition, what is the probability that their child will be affected?`,
        options: ['0%', '25%', '50%', '75%'],
        correct: '25%'
      },
      {
        id: 3,
        question: `What is the estimated risk range shown in this case?`,
        options: [
          `${caseData.risk.minRisk}% - ${caseData.risk.maxRisk}%`,
          '10% - 20%',
          '30% - 40%',
          '60% - 80%'
        ],
        correct: `${caseData.risk.minRisk}% - ${caseData.risk.maxRisk}%`
      },
      {
        id: 4,
        question: `How many children are planned in this family scenario?`,
        options: ['1', '2', '3', '4+'],
        correct: String(caseData.familyPlanning.numberOfChildren)
      },
      {
        id: 5,
        question: `What is the confidence level of the risk assessment in this case?`,
        options: ['Low', 'Medium', 'High', 'Very High'],
        correct: caseData.risk.confidence
      }
    ];
  };

  const handleQuizSubmit = () => {
    const questions = generateQuizQuestions(selectedCase);
    let score = 0;
    questions.forEach(q => {
      if (quizAnswers[q.id] === q.correct) {
        score++;
      }
    });
    setQuizScore(score);
    setQuizSubmitted(true);
  };

  const resetQuiz = () => {
    setQuizAnswers({});
    setQuizSubmitted(false);
    setQuizScore(0);
    setShowQuiz(false);
  };

  return (
    <div className="p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg p-6 mb-6 shadow-lg">
          <div className="flex items-center gap-3">
            <BookOpen size={40} />
            <div>
              <h1 className="text-3xl font-bold mb-2">Education Dashboard</h1>
              <p className="text-purple-100">Case Studies & Learning Materials for Students</p>
            </div>
          </div>
        </div>

        {caseFiles.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <FileText size={64} className="mx-auto text-gray-300 mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No Case Studies Available</h3>
            <p className="text-gray-500">
              Case studies will appear here once users save their genetic risk calculations.
            </p>
            <p className="text-sm text-gray-400 mt-4">
              Go to the Risk Calculator tab to create and save case studies.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Case Files List */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-md p-4">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <FileText className="text-purple-600" />
                  Case Studies ({caseFiles.length})
                </h2>
                <div className="space-y-2 max-h-[600px] overflow-y-auto">
                  {caseFiles.map((caseFile) => (
                    <button
                      key={caseFile.id}
                      onClick={() => {
                        setSelectedCase(caseFile);
                        resetQuiz();
                      }}
                      className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                        selectedCase?.id === caseFile.id
                          ? 'border-purple-600 bg-purple-50'
                          : 'border-gray-200 hover:border-purple-300 bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-bold text-purple-600">{caseFile.caseNumber}</span>
                        <span className="text-xs text-gray-500">{caseFile.date}</span>
                      </div>
                      <p className="text-sm text-gray-600">Submitted by: {caseFile.submittedBy}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        Risk: {caseFile.risk.minRisk}% - {caseFile.risk.maxRisk}%
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Case Details & Quiz */}
            <div className="lg:col-span-2">
              {selectedCase ? (
                <div className="space-y-6">
                  {/* Case Details */}
                  <div className="bg-white rounded-lg shadow-md p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-2xl font-bold text-purple-600">{selectedCase.caseNumber}</h2>
                      <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-semibold">
                        Case Study
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="bg-gray-50 p-3 rounded">
                        <p className="text-sm text-gray-600">Date Submitted</p>
                        <p className="font-semibold">{selectedCase.date}</p>
                      </div>
                      <div className="bg-gray-50 p-3 rounded">
                        <p className="text-sm text-gray-600">Submitted By</p>
                        <p className="font-semibold capitalize">{selectedCase.submittedBy}</p>
                      </div>
                    </div>

                    {/* Family Data */}
                    <div className="mb-6">
                      <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                        <Users size={20} className="text-blue-600" />
                        Family History
                      </h3>
                      <div className="bg-blue-50 p-4 rounded-lg space-y-2">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm font-semibold text-gray-700">Maternal Grandmother:</p>
                            <p className="text-gray-600 capitalize">{selectedCase.familyData.grandparents.maternal}</p>
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-gray-700">Paternal Grandfather:</p>
                            <p className="text-gray-600 capitalize">{selectedCase.familyData.grandparents.paternal}</p>
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-gray-700">Mother:</p>
                            <p className="text-gray-600 capitalize">{selectedCase.familyData.parents.mother}</p>
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-gray-700">Father:</p>
                            <p className="text-gray-600 capitalize">{selectedCase.familyData.parents.father}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Risk Assessment */}
                    <div className="mb-6">
                      <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                        <TrendingUp size={20} className="text-red-600" />
                        Risk Assessment
                      </h3>
                      <div className="bg-gradient-to-r from-red-50 to-orange-50 p-4 rounded-lg">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-sm font-semibold">Risk Range:</span>
                          <span className="text-2xl font-bold text-red-600">
                            {selectedCase.risk.minRisk}% - {selectedCase.risk.maxRisk}%
                          </span>
                        </div>
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-sm font-semibold">Most Likely:</span>
                          <span className="text-xl font-bold text-orange-600">{selectedCase.risk.mostLikely}%</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-semibold">Confidence:</span>
                          <span className="font-semibold text-gray-700">{selectedCase.risk.confidence}</span>
                        </div>
                      </div>
                    </div>

                    {/* Family Planning */}
                    <div className="mb-6">
                      <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                        <Calendar size={20} className="text-green-600" />
                        Family Planning
                      </h3>
                      <div className="bg-green-50 p-4 rounded-lg">
                        <p className="text-sm text-gray-700">
                          <span className="font-semibold">Number of Children Planned:</span>{' '}
                          {selectedCase.familyPlanning.numberOfChildren}
                        </p>
                        {selectedCase.familyPlanning.numberOfChildren >= 1 && (
                          <p className="text-sm text-gray-700 mt-2">
                            <span className="font-semibold">First Child:</span> {selectedCase.familyPlanning.firstChild}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Quiz Section */}
                  {!showQuiz ? (
                    <button
                      onClick={() => setShowQuiz(true)}
                      className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-4 rounded-lg shadow-lg font-semibold text-lg flex items-center justify-center gap-2 transition-all"
                    >
                      <Award size={24} />
                      Start Quiz on This Case
                    </button>
                  ) : (
                    <div className="bg-white rounded-lg shadow-md p-6">
                      <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                        <Award className="text-yellow-500" />
                        Case Study Quiz
                      </h2>

                      {!quizSubmitted ? (
                        <div className="space-y-6">
                          {generateQuizQuestions(selectedCase).map((q, idx) => (
                            <div key={q.id} className="p-4 bg-gray-50 rounded-lg">
                              <p className="font-semibold mb-3">
                                {idx + 1}. {q.question}
                              </p>
                              <div className="space-y-2">
                                {q.options.map((option) => (
                                  <label
                                    key={option}
                                    className="flex items-center gap-3 p-3 bg-white rounded border-2 border-gray-200 hover:border-purple-300 cursor-pointer transition-all"
                                  >
                                    <input
                                      type="radio"
                                      name={`question-${q.id}`}
                                      value={option}
                                      checked={quizAnswers[q.id] === option}
                                      onChange={(e) =>
                                        setQuizAnswers({ ...quizAnswers, [q.id]: e.target.value })
                                      }
                                      className="w-4 h-4 text-purple-600"
                                    />
                                    <span>{option}</span>
                                  </label>
                                ))}
                              </div>
                            </div>
                          ))}

                          <div className="flex gap-4">
                            <button
                              onClick={handleQuizSubmit}
                              disabled={Object.keys(quizAnswers).length < 5}
                              className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                            >
                              Submit Quiz
                            </button>
                            <button
                              onClick={resetQuiz}
                              className="px-6 bg-gray-300 hover:bg-gray-400 text-gray-700 py-3 rounded-lg font-semibold transition-all"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="text-center py-8">
                          <div
                            className={`inline-flex items-center justify-center w-24 h-24 rounded-full mb-4 ${
                              quizScore >= 4
                                ? 'bg-green-100 text-green-600'
                                : quizScore >= 3
                                ? 'bg-yellow-100 text-yellow-600'
                                : 'bg-red-100 text-red-600'
                            }`}
                          >
                            <Award size={48} />
                          </div>
                          <h3 className="text-3xl font-bold mb-2">
                            Score: {quizScore} / 5
                          </h3>
                          <p className="text-xl text-gray-600 mb-6">
                            {quizScore >= 4
                              ? '🎉 Excellent! You have a great understanding!'
                              : quizScore >= 3
                              ? '👍 Good job! Keep learning!'
                              : '📚 Keep studying to improve!'}
                          </p>

                          <div className="mb-6 text-left bg-gray-50 p-4 rounded-lg">
                            <h4 className="font-semibold mb-3">Correct Answers:</h4>
                            {generateQuizQuestions(selectedCase).map((q, idx) => (
                              <div key={q.id} className="mb-3 pb-3 border-b border-gray-200 last:border-0">
                                <p className="text-sm font-semibold mb-1">
                                  {idx + 1}. {q.question}
                                </p>
                                <p className="text-sm">
                                  <span
                                    className={
                                      quizAnswers[q.id] === q.correct
                                        ? 'text-green-600 font-semibold'
                                        : 'text-red-600'
                                    }
                                  >
                                    Your answer: {quizAnswers[q.id] || 'Not answered'}
                                  </span>
                                </p>
                                <p className="text-sm text-gray-600">
                                  Correct answer: <span className="font-semibold">{q.correct}</span>
                                </p>
                              </div>
                            ))}
                          </div>

                          <button
                            onClick={resetQuiz}
                            className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg font-semibold transition-all"
                          >
                            Try Another Quiz
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ) : (
                <div className="bg-white rounded-lg shadow-md p-12 text-center">
                  <FileText size={64} className="mx-auto text-gray-300 mb-4" />
                  <h3 className="text-xl font-semibold text-gray-600 mb-2">Select a Case Study</h3>
                  <p className="text-gray-500">
                    Choose a case from the list to view details and take a quiz.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Feature Contribution Chart Component
const FeatureContributionChart = ({ mlInput, modelCoefficients }) => {
  // Calculate contribution for each feature
  const chartData = useMemo(() => {
    const features = ['Mother', 'Father', 'Inheritance_Type', 'MGM', 'MGF', 'PGM', 'PGF'];
    
    return features.map(feature => {
      const inputValue = mlInput[feature] || 0;
      const coefficient = modelCoefficients[feature] || 0;
      const contribution = inputValue * coefficient;
      
      // Get human-readable labels
      const labels = {
        'Mother': 'Mother',
        'Father': 'Father',
        'Inheritance_Type': 'Inheritance',
        'MGM': 'Maternal GM',
        'MGF': 'Maternal GF',
        'PGM': 'Paternal GM',
        'PGF': 'Paternal GF'
      };
      
      return {
        feature: labels[feature],
        contribution: contribution,
        displayValue: contribution.toFixed(4)
      };
    }).sort((a, b) => Math.abs(b.contribution) - Math.abs(a.contribution));
  }, [mlInput, modelCoefficients]);

  // Custom tooltip
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white border-2 border-purple-500 rounded-lg shadow-lg p-3">
          <p className="font-semibold text-gray-800">{payload[0].payload.feature}</p>
          <p className="text-purple-600 font-bold">
            Contribution: {payload[0].payload.displayValue}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Input × Coefficient = Risk Impact
          </p>
        </div>
      );
    }
    return null;
  };

  // Get bar color based on contribution
  const getBarColor = (contribution) => {
    const absVal = Math.abs(contribution);
    if (absVal >= 0.2) return '#7c3aed'; // Purple for high impact
    if (absVal >= 0.1) return '#a78bfa'; // Light purple for medium
    if (absVal >= 0.05) return '#c4b5fd'; // Lighter purple
    return '#e9d5ff'; // Very light purple for low
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-5">
      <div className="flex items-center gap-2 mb-4">
        <BarChart3 className="text-purple-600" size={20} />
        <h3 className="text-lg font-bold text-gray-800">Feature Contributions</h3>
      </div>
      
      <p className="text-xs text-gray-600 mb-3">
        Live update: Shows input × coefficient for each feature
      </p>

      <ResponsiveContainer width="100%" height={220}>
        <BarChart 
          data={chartData} 
          layout="vertical"
          margin={{ top: 5, right: 30, left: 80, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis 
            type="number" 
            domain={[0, 0.5]}
            tick={{ fontSize: 11 }}
            stroke="#6b7280"
          />
          <YAxis 
            type="category" 
            dataKey="feature" 
            tick={{ fontSize: 11, fontWeight: 600 }}
            width={75}
            stroke="#6b7280"
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="contribution" radius={[0, 4, 4, 0]}>
            {chartData.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={getBarColor(entry.contribution)} 
              />
            ))}
            <LabelList 
              dataKey="displayValue" 
              position="right" 
              style={{ fontSize: '10px', fontWeight: 'bold', fill: '#4b5563' }}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      <div className="mt-3 p-3 bg-purple-50 rounded-lg text-xs">
        <p className="font-semibold text-purple-900 mb-1">📊 Reading the Chart:</p>
        <ul className="space-y-1 text-purple-800">
          <li>• Longer bars = Higher impact on risk prediction</li>
          <li>• Updates automatically as you change inputs</li>
          <li>• Mother & Father typically show highest values</li>
        </ul>
      </div>
    </div>
  );
};

// Population Family Analysis Component
const PopulationFamilyAnalysis = ({ modelCoefficients }) => {
  // Generate 100 synthetic family cases with Mendelian inheritance
  const syntheticData = useMemo(() => {
    const cases = [];
    
    for (let i = 1; i <= 100; i++) {
      // Random gender
      const gender = Math.random() > 0.5 ? 'M' : 'F';
      
      // Random inheritance type (0-3)
      const inheritanceType = Math.floor(Math.random() * 4);
      const inheritanceLabels = ['AR', 'AD', 'XR', 'XD'];
      
      // Generate random family statuses
      const MGM = Math.floor(Math.random() * 3); // 0, 1, 2
      const MGF = Math.floor(Math.random() * 3);
      const PGM = Math.floor(Math.random() * 3);
      const PGF = Math.floor(Math.random() * 3);
      const Mother = Math.floor(Math.random() * 3);
      const Father = Math.floor(Math.random() * 3);
      
      // Calculate actual risk using Mendelian rules
      let actualRisk = 0;
      let carrierProbability = 0;
      
      if (inheritanceType === 0) { // AR
        if (Mother === 1 && Father === 1) {
          actualRisk = 0.25;
          carrierProbability = 0.5;
        } else if (Mother === 2 && Father === 2) {
          actualRisk = 1.0;
          carrierProbability = 0;
        } else if ((Mother === 2 && Father === 1) || (Mother === 1 && Father === 2)) {
          actualRisk = 0.5;
          carrierProbability = 0.5;
        } else if (Mother === 1 || Father === 1) {
          actualRisk = 0;
          carrierProbability = 0.5;
        }
      } else if (inheritanceType === 1) { // AD
        if (Mother >= 1 || Father >= 1) {
          actualRisk = 0.5;
          carrierProbability = 0.5;
        }
        if (Mother >= 1 && Father >= 1) {
          actualRisk = 0.75;
          carrierProbability = 0.25;
        }
      } else if (inheritanceType === 2) { // XR
        if (Mother === 2) {
          actualRisk = gender === 'M' ? 1.0 : 0;
          carrierProbability = gender === 'M' ? 0 : 1.0;
        } else if (Mother === 1) {
          actualRisk = gender === 'M' ? 0.5 : 0;
          carrierProbability = gender === 'M' ? 0.5 : 0.5;
        }
      } else { // XD
        if (Mother >= 1) {
          actualRisk = 0.5;
          carrierProbability = 0.5;
        }
        if (Father >= 1 && gender === 'F') {
          actualRisk = 1.0;
          carrierProbability = 0;
        }
      }
      
      // Predict risk using ML model
      let predictedRisk = modelCoefficients.intercept;
      predictedRisk += modelCoefficients.MGM * MGM;
      predictedRisk += modelCoefficients.MGF * MGF;
      predictedRisk += modelCoefficients.PGM * PGM;
      predictedRisk += modelCoefficients.PGF * PGF;
      predictedRisk += modelCoefficients.Mother * Mother;
      predictedRisk += modelCoefficients.Father * Father;
      predictedRisk += modelCoefficients.Inheritance_Type * inheritanceType;
      
      // Clip to [0, 1]
      predictedRisk = Math.max(0, Math.min(1, predictedRisk));
      
      // Calculate error
      const error = actualRisk - predictedRisk;
      
      cases.push({
        id: i,
        gender,
        inheritanceType: inheritanceLabels[inheritanceType],
        carrierProbability: carrierProbability.toFixed(3),
        actualRisk: actualRisk.toFixed(3),
        predictedRisk: predictedRisk.toFixed(3),
        error: error.toFixed(3),
        // For scatter plot
        actualRiskNum: parseFloat(actualRisk.toFixed(3)),
        predictedRiskNum: parseFloat(predictedRisk.toFixed(3))
      });
    }
    
    return cases;
  }, [modelCoefficients]);

  // Custom tooltip for scatter plot
  const CustomScatterTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white border-2 border-blue-400 rounded-lg shadow-lg p-3">
          <p className="font-bold text-gray-800">Case #{data.id}</p>
          <p className="text-sm text-gray-600">Type: {data.inheritanceType}</p>
          <p className="text-sm text-blue-600">Actual: {data.actualRisk}</p>
          <p className="text-sm text-purple-600">Predicted: {data.predictedRisk}</p>
          <p className="text-sm text-red-600">Error: {data.error}</p>
        </div>
      );
    }
    return null;
  };

  // Calculate metrics
  const metrics = useMemo(() => {
    const errors = syntheticData.map(d => parseFloat(d.error));
    const mae = errors.reduce((sum, e) => sum + Math.abs(e), 0) / errors.length;
    const mse = errors.reduce((sum, e) => sum + e * e, 0) / errors.length;
    const rmse = Math.sqrt(mse);
    
    return {
      mae: mae.toFixed(4),
      rmse: rmse.toFixed(4),
      totalCases: syntheticData.length
    };
  }, [syntheticData]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-3 rounded-xl">
              <Table2 className="text-white" size={28} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Population Family Analysis</h1>
              <p className="text-gray-600 text-sm">Research validation dataset (100 synthetic families)</p>
            </div>
          </div>

          {/* Metrics Bar */}
          <div className="mt-4 grid grid-cols-3 gap-4">
            <div className="bg-blue-50 rounded-lg p-3 text-center">
              <p className="text-sm text-blue-700 font-semibold">Total Cases</p>
              <p className="text-2xl font-bold text-blue-900">{metrics.totalCases}</p>
            </div>
            <div className="bg-purple-50 rounded-lg p-3 text-center">
              <p className="text-sm text-purple-700 font-semibold">MAE</p>
              <p className="text-2xl font-bold text-purple-900">{metrics.mae}</p>
            </div>
            <div className="bg-indigo-50 rounded-lg p-3 text-center">
              <p className="text-sm text-indigo-700 font-semibold">RMSE</p>
              <p className="text-2xl font-bold text-indigo-900">{metrics.rmse}</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Data Table */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Family Dataset</h2>
            
            <div className="overflow-x-auto overflow-y-auto max-h-[600px] border rounded-lg">
              <table className="w-full text-sm">
                <thead className="bg-gray-100 sticky top-0">
                  <tr>
                    <th className="px-3 py-2 text-left font-semibold text-gray-700">ID</th>
                    <th className="px-3 py-2 text-left font-semibold text-gray-700">Gender</th>
                    <th className="px-3 py-2 text-left font-semibold text-gray-700">Type</th>
                    <th className="px-3 py-2 text-right font-semibold text-gray-700">Carrier Prob</th>
                    <th className="px-3 py-2 text-right font-semibold text-gray-700">Actual Risk</th>
                    <th className="px-3 py-2 text-right font-semibold text-gray-700">Predicted</th>
                    <th className="px-3 py-2 text-right font-semibold text-gray-700">Error</th>
                  </tr>
                </thead>
                <tbody>
                  {syntheticData.map((row) => (
                    <tr key={row.id} className="border-b hover:bg-blue-50 transition-colors">
                      <td className="px-3 py-2 text-gray-600">{row.id}</td>
                      <td className="px-3 py-2">
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${
                          row.gender === 'M' ? 'bg-blue-100 text-blue-700' : 'bg-pink-100 text-pink-700'
                        }`}>
                          {row.gender}
                        </span>
                      </td>
                      <td className="px-3 py-2">
                        <span className="px-2 py-1 rounded text-xs font-semibold bg-purple-100 text-purple-700">
                          {row.inheritanceType}
                        </span>
                      </td>
                      <td className="px-3 py-2 text-right text-gray-700">{row.carrierProbability}</td>
                      <td className="px-3 py-2 text-right font-semibold text-blue-700">{row.actualRisk}</td>
                      <td className="px-3 py-2 text-right font-semibold text-purple-700">{row.predictedRisk}</td>
                      <td className={`px-3 py-2 text-right font-semibold ${
                        Math.abs(parseFloat(row.error)) < 0.1 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {row.error}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Scatter Plot */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-5 sticky top-6">
              <h3 className="text-lg font-bold text-gray-800 mb-3">
                Actual vs Predicted Risk
              </h3>
              <p className="text-xs text-gray-600 mb-4">100 Synthetic Families</p>

              <ResponsiveContainer width="100%" height={300}>
                <ScatterChart margin={{ top: 10, right: 10, bottom: 20, left: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis 
                    type="number" 
                    dataKey="actualRiskNum" 
                    name="Actual Risk"
                    domain={[0, 1]}
                    tick={{ fontSize: 11 }}
                    label={{ value: 'Actual Risk', position: 'bottom', fontSize: 11, fill: '#6b7280' }}
                  />
                  <YAxis 
                    type="number" 
                    dataKey="predictedRiskNum" 
                    name="Predicted Risk"
                    domain={[0, 1]}
                    tick={{ fontSize: 11 }}
                    label={{ value: 'Predicted', angle: -90, position: 'left', fontSize: 11, fill: '#6b7280' }}
                  />
                  <Tooltip content={<CustomScatterTooltip />} />
                  
                  {/* Reference line y=x */}
                  <Line 
                    type="linear" 
                    dataKey="actualRiskNum" 
                    stroke="#dc2626" 
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={false}
                    data={[
                      { actualRiskNum: 0, predictedRiskNum: 0 },
                      { actualRiskNum: 1, predictedRiskNum: 1 }
                    ]}
                  />
                  
                  <Scatter 
                    name="Cases" 
                    data={syntheticData} 
                    fill="#3b82f6"
                    fillOpacity={0.6}
                  />
                </ScatterChart>
              </ResponsiveContainer>

              {/* Explanation */}
              <div className="mt-4 p-3 bg-blue-50 rounded-lg text-xs text-gray-700">
                <p className="font-semibold mb-2">📊 Reading the Plot:</p>
                <ul className="space-y-1">
                  <li>• Each dot = one family case</li>
                  <li>• Red dashed line = perfect prediction (y=x)</li>
                  <li>• Closer to line = better model accuracy</li>
                  <li>• Scatter shows prediction variance</li>
                </ul>
              </div>

              {/* Model Performance */}
              <div className="mt-3 p-3 bg-gray-50 rounded-lg text-xs">
                <p className="font-semibold text-gray-800 mb-1">Model Performance:</p>
                <p className="text-gray-600">MAE: {metrics.mae} (avg error)</p>
                <p className="text-gray-600">RMSE: {metrics.rmse} (prediction spread)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Research Note */}
        <div className="mt-6 bg-yellow-50 border-2 border-yellow-300 rounded-xl p-5">
          <div className="flex items-start gap-3">
            <AlertCircle className="text-yellow-600 flex-shrink-0 mt-1" size={20} />
            <div>
              <p className="font-bold text-yellow-900 mb-2">⚠️ Research Dataset Notice</p>
              <p className="text-sm text-yellow-800">
                This dataset contains 100 synthetically generated family cases following Mendelian inheritance patterns. 
                Data is created for research validation and hackathon demonstration purposes only. 
                <strong> NOT for clinical or medical use.</strong> The ML model's predictions are compared against 
                rule-based Mendelian risk calculations to evaluate statistical consistency.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Research ML Dashboard Component
const ResearchDashboard = ({ user }) => {
  const [mlInput, setMlInput] = useState({
    MGM: 0,
    MGF: 0,
    PGM: 0,
    PGF: 0,
    Mother: 0,
    Father: 0,
    Inheritance_Type: 0
  });
  const [prediction, setPrediction] = useState(null);
  const [showAbout, setShowAbout] = useState(false);
  const [researchView, setResearchView] = useState('predictor'); // 'predictor' or 'population'

  // Model coefficients from trained ML model
  const modelCoefficients = {
    MGM: 0.0412,
    MGF: 0.0256,
    PGM: 0.0398,
    PGF: 0.0189,
    Mother: 0.2145,
    Father: 0.2087,
    Inheritance_Type: 0.0823,
    intercept: 0.0234
  };

  const statusOptions = [
    { value: -1, label: 'Unknown', color: 'gray' },
    { value: 0, label: 'Unaffected', color: 'green' },
    { value: 1, label: 'Carrier', color: 'yellow' },
    { value: 2, label: 'Affected', color: 'red' }
  ];

  const inheritanceOptions = [
    { value: 0, label: 'Autosomal Recessive (AR)', desc: '25% risk if both carriers' },
    { value: 1, label: 'Autosomal Dominant (AD)', desc: '50% risk if one affected' },
    { value: 2, label: 'X-linked Recessive (XR)', desc: 'Higher risk for males' },
    { value: 3, label: 'X-linked Dominant (XD)', desc: '50% risk from affected parent' }
  ];

  const predictRisk = () => {
    // Multiple Linear Regression prediction
    let risk = modelCoefficients.intercept;
    
    for (let feature in mlInput) {
      risk += modelCoefficients[feature] * mlInput[feature];
    }

    // Clip to valid range [0, 1]
    risk = Math.max(0, Math.min(1, risk));

    // Calculate confidence based on unknown values
    const unknownCount = Object.values(mlInput)
      .filter((v, i) => i < 6 && v === -1).length;
    const confidence = unknownCount === 0 ? 'High' : 
                      unknownCount <= 2 ? 'Medium' : 'Low';

    setPrediction({
      risk: risk,
      percentage: (risk * 100).toFixed(2),
      confidence: confidence,
      timestamp: new Date().toLocaleString()
    });
  };

  const resetForm = () => {
    setMlInput({
      MGM: 0,
      MGF: 0,
      PGM: 0,
      PGF: 0,
      Mother: 0,
      Father: 0,
      Inheritance_Type: 0
    });
    setPrediction(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-3 rounded-xl">
                  <Brain className="text-white" size={32} />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-800">ML Risk Prediction</h1>
                  <p className="text-gray-600">Machine Learning Research Module</p>
                </div>
              </div>
            </div>
            <button
              onClick={() => setShowAbout(!showAbout)}
              className="flex items-center gap-2 bg-indigo-100 hover:bg-indigo-200 text-indigo-700 px-4 py-2 rounded-lg transition-colors"
            >
              <Info size={20} />
              About
            </button>
          </div>

          {showAbout && (
            <div className="mt-6 p-6 bg-yellow-50 border-2 border-yellow-300 rounded-lg">
              <div className="flex items-start gap-3">
                <AlertCircle className="text-yellow-600 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-bold text-yellow-900 mb-2 text-lg">⚠️ RESEARCH & EDUCATION ONLY</h3>
                  <ul className="space-y-2 text-sm text-yellow-800">
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-600 font-bold">•</span>
                      <span>This ML model uses <strong>Multiple Linear Regression</strong> trained on 1,000 synthetic cases</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-600 font-bold">•</span>
                      <span><strong>NOT for medical diagnosis</strong> or clinical decision-making</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-600 font-bold">•</span>
                      <span>Model achieves <strong>92% R² score</strong> on test data (educational demonstration)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-600 font-bold">•</span>
                      <span>Consult certified genetic counselors for actual medical advice</span>
                    </li>
                  </ul>
                  <div className="mt-4 p-3 bg-white rounded border border-yellow-300">
                    <p className="text-xs text-gray-700 font-semibold mb-1">Model Accuracy:</p>
                    <div className="flex gap-4 text-xs text-gray-600">
                      <span>R² Score: 0.923</span>
                      <span>MAE: 0.031</span>
                      <span>Training Cases: 1,000</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sub-Navigation Tabs */}
        <div className="bg-white rounded-xl shadow-lg p-4 mb-6">
          <div className="flex gap-2">
            <button
              onClick={() => setResearchView('predictor')}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                researchView === 'predictor'
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <Cpu size={20} />
              ML Predictor
            </button>
            <button
              onClick={() => setResearchView('population')}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                researchView === 'population'
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <Table2 size={20} />
              Population Analysis
            </button>
          </div>
        </div>

        {researchView === 'predictor' ? (
          <div>
            <div className="grid lg:grid-cols-3 gap-6">
          {/* Input Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Grandparents */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <Database className="text-blue-600" size={24} />
                <h2 className="text-xl font-bold text-gray-800">Grandparents Generation</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Maternal Grandmother (MGM)
                  </label>
                  <select
                    value={mlInput.MGM}
                    onChange={(e) => setMlInput({ ...mlInput, MGM: parseInt(e.target.value) })}
                    className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                  >
                    {statusOptions.map(opt => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Maternal Grandfather (MGF)
                  </label>
                  <select
                    value={mlInput.MGF}
                    onChange={(e) => setMlInput({ ...mlInput, MGF: parseInt(e.target.value) })}
                    className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                  >
                    {statusOptions.map(opt => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Paternal Grandmother (PGM)
                  </label>
                  <select
                    value={mlInput.PGM}
                    onChange={(e) => setMlInput({ ...mlInput, PGM: parseInt(e.target.value) })}
                    className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                  >
                    {statusOptions.map(opt => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Paternal Grandfather (PGF)
                  </label>
                  <select
                    value={mlInput.PGF}
                    onChange={(e) => setMlInput({ ...mlInput, PGF: parseInt(e.target.value) })}
                    className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                  >
                    {statusOptions.map(opt => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Parents */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <Users className="text-green-600" size={24} />
                <h2 className="text-xl font-bold text-gray-800">Parents Generation</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Mother
                  </label>
                  <select
                    value={mlInput.Mother}
                    onChange={(e) => setMlInput({ ...mlInput, Mother: parseInt(e.target.value) })}
                    className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all"
                  >
                    {statusOptions.map(opt => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                  <p className="text-xs text-gray-500 mt-1 italic">⭐ Highest ML impact (coef: 0.21)</p>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Father
                  </label>
                  <select
                    value={mlInput.Father}
                    onChange={(e) => setMlInput({ ...mlInput, Father: parseInt(e.target.value) })}
                    className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all"
                  >
                    {statusOptions.map(opt => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                  <p className="text-xs text-gray-500 mt-1 italic">⭐ Highest ML impact (coef: 0.20)</p>
                </div>
              </div>
            </div>

            {/* Inheritance Type */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <BarChart3 className="text-purple-600" size={24} />
                <h2 className="text-xl font-bold text-gray-800">Inheritance Pattern</h2>
              </div>
              <div className="space-y-3">
                {inheritanceOptions.map((opt) => (
                  <label
                    key={opt.value}
                    className={`flex items-start gap-3 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      mlInput.Inheritance_Type === opt.value
                        ? 'border-purple-500 bg-purple-50'
                        : 'border-gray-300 hover:border-purple-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="inheritance"
                      value={opt.value}
                      checked={mlInput.Inheritance_Type === opt.value}
                      onChange={(e) => setMlInput({ ...mlInput, Inheritance_Type: parseInt(e.target.value) })}
                      className="mt-1"
                    />
                    <div>
                      <p className="font-semibold text-gray-800">{opt.label}</p>
                      <p className="text-sm text-gray-600">{opt.desc}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button
                onClick={predictRisk}
                className="flex-1 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white py-4 px-6 rounded-lg font-bold text-lg shadow-lg transition-all transform hover:scale-105 flex items-center justify-center gap-2"
              >
                <Brain size={24} />
                Predict Risk with ML
              </button>
              <button
                onClick={resetForm}
                className="bg-gray-200 hover:bg-gray-300 text-gray-700 py-4 px-6 rounded-lg font-semibold transition-colors flex items-center gap-2"
              >
                <X size={20} />
                Reset
              </button>
            </div>
          </div>

          {/* Results Panel */}
          <div className="lg:col-span-1 space-y-6">
            {/* Live Feature Contribution Chart - Always Visible */}
            <FeatureContributionChart 
              mlInput={mlInput} 
              modelCoefficients={modelCoefficients} 
            />

            {prediction ? (
              <div className="bg-white rounded-xl shadow-lg p-6 sticky top-6">
                <div className="flex items-center gap-2 mb-4">
                  <Cpu className="text-indigo-600" size={24} />
                  <h2 className="text-xl font-bold text-gray-800">ML Prediction</h2>
                </div>

                {/* Risk Score */}
                <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl p-6 mb-6 text-white text-center">
                  <p className="text-sm opacity-90 mb-2">Predicted Child Risk</p>
                  <p className="text-5xl font-bold mb-1">{prediction.percentage}%</p>
                  <p className="text-sm opacity-90">Risk Score: {prediction.risk.toFixed(4)}</p>
                </div>

                {/* Confidence */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-gray-700">Confidence Level</span>
                    <span className={`font-bold ${
                      prediction.confidence === 'High' ? 'text-green-600' :
                      prediction.confidence === 'Medium' ? 'text-yellow-600' : 'text-red-600'
                    }`}>{prediction.confidence}</span>
                  </div>
                  <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                    <div className={`h-full ${
                      prediction.confidence === 'High' ? 'bg-green-500 w-full' :
                      prediction.confidence === 'Medium' ? 'bg-yellow-500 w-2/3' : 'bg-red-500 w-1/3'
                    } transition-all duration-500`}></div>
                  </div>
                </div>

                {/* Feature Importance */}
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-700 mb-3">Feature Importance</h3>
                  <div className="space-y-2">
                    {[
                      { name: 'Mother', coef: 0.2145, color: 'green' },
                      { name: 'Father', coef: 0.2087, color: 'green' },
                      { name: 'Inheritance', coef: 0.0823, color: 'purple' },
                      { name: 'MGM', coef: 0.0412, color: 'blue' },
                      { name: 'PGM', coef: 0.0398, color: 'blue' }
                    ].map((feat) => (
                      <div key={feat.name}>
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span className="text-gray-600">{feat.name}</span>
                          <span className="font-semibold text-gray-800">{feat.coef.toFixed(4)}</span>
                        </div>
                        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className={`h-full bg-${feat.color}-500`}
                            style={{ width: `${(feat.coef / 0.25) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Timestamp */}
                <div className="text-xs text-gray-500 text-center pt-4 border-t">
                  Predicted at: {prediction.timestamp}
                </div>

                {/* Model Info */}
                <div className="mt-4 p-3 bg-gray-50 rounded-lg text-xs text-gray-600">
                  <p className="font-semibold mb-1">Model: Multiple Linear Regression</p>
                  <p>Training Data: 1,000 synthetic cases</p>
                  <p>R² Score: 0.923 | MAE: 0.031</p>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-lg p-6 text-center sticky top-6">
                <div className="opacity-40 mb-4">
                  <Brain size={64} className="mx-auto text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-700 mb-2">No Prediction Yet</h3>
                <p className="text-sm text-gray-500 mb-4">
                  Fill in the family data and click "Predict Risk with ML" to see results
                </p>
                <div className="text-xs text-gray-400">
                  <p>ML Model Ready</p>
                  <p className="mt-1">🧠 Multiple Linear Regression</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Documentation Section */}
        <div className="mt-6 bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">📊 About This ML Module</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-4 bg-blue-50 rounded-lg">
              <h3 className="font-bold text-blue-900 mb-2 flex items-center gap-2">
                <Database size={20} />
                Dataset
              </h3>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• 1,000 synthetic family cases</li>
                <li>• Mendelian inheritance rules</li>
                <li>• 4 inheritance patterns (AR, AD, XR, XD)</li>
                <li>• Realistic population frequencies</li>
              </ul>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg">
              <h3 className="font-bold text-purple-900 mb-2 flex items-center gap-2">
                <Brain size={20} />
                ML Algorithm
              </h3>
              <ul className="text-sm text-purple-800 space-y-1">
                <li>• Multiple Linear Regression</li>
                <li>• 80/20 train-test split</li>
                <li>• R² = 0.923 (92.3% variance)</li>
                <li>• MAE = 0.031 (3.1% error)</li>
              </ul>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <h3 className="font-bold text-green-900 mb-2 flex items-center gap-2">
                <BarChart3 size={20} />
                Key Insights
              </h3>
              <ul className="text-sm text-green-800 space-y-1">
                <li>• Parents have highest impact</li>
                <li>• Mother coef: +0.21</li>
                <li>• Father coef: +0.20</li>
                <li>• Transparent & explainable</li>
              </ul>
            </div>
          </div>
        </div>
          </div>
        ) : (
          <PopulationFamilyAnalysis modelCoefficients={modelCoefficients} />
        )}
      </div>
    </div>
  );
};

export default GeneticRiskDashboard;