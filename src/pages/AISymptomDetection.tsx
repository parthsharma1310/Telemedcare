import React, { useState } from 'react';
import { Brain, AlertCircle, CheckCircle, Clock, Thermometer, Activity, Heart, Stethoscope } from 'lucide-react';

const AISymptomDetection = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [symptoms, setSymptoms] = useState([]);
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [severity, setSeverity] = useState('');
  const [duration, setDuration] = useState('');
  const [analysis, setAnalysis] = useState(null);

  const symptomCategories = {
    'General': [
      'Fever', 'Fatigue', 'Headache', 'Dizziness', 'Nausea', 'Vomiting', 'Loss of appetite', 'Weight loss'
    ],
    'Respiratory': [
      'Cough', 'Shortness of breath', 'Chest pain', 'Sore throat', 'Runny nose', 'Congestion'
    ],
    'Gastrointestinal': [
      'Stomach pain', 'Diarrhea', 'Constipation', 'Bloating', 'Heartburn', 'Abdominal cramps'
    ],
    'Musculoskeletal': [
      'Joint pain', 'Muscle aches', 'Back pain', 'Neck pain', 'Stiffness', 'Swelling'
    ],
    'Neurological': [
      'Memory issues', 'Confusion', 'Numbness', 'Tingling', 'Vision changes', 'Hearing changes'
    ],
    'Skin': [
      'Rash', 'Itching', 'Dry skin', 'Swelling', 'Unusual moles', 'Skin discoloration'
    ]
  };

  const severityLevels = [
    { value: 'mild', label: 'Mild', description: 'Noticeable but not interfering with daily activities', color: 'green' },
    { value: 'moderate', label: 'Moderate', description: 'Somewhat interfering with daily activities', color: 'yellow' },
    { value: 'severe', label: 'Severe', description: 'Significantly interfering with daily activities', color: 'orange' },
    { value: 'critical', label: 'Critical', description: 'Unable to perform daily activities', color: 'red' }
  ];

  const durationOptions = [
    { value: 'hours', label: 'Few hours' },
    { value: '1-2days', label: '1-2 days' },
    { value: '3-7days', label: '3-7 days' },
    { value: '1-2weeks', label: '1-2 weeks' },
    { value: '2weeks+', label: 'More than 2 weeks' }
  ];

  const toggleSymptom = (symptom) => {
    if (selectedSymptoms.includes(symptom)) {
      setSelectedSymptoms(selectedSymptoms.filter(s => s !== symptom));
    } else {
      setSelectedSymptoms([...selectedSymptoms, symptom]);
    }
  };

  const analyzeSymptoms = () => {
    // Simulate AI analysis
    setTimeout(() => {
      const mockAnalysis = {
        primaryConditions: [
          { name: 'Common Cold', probability: 75, urgency: 'low' },
          { name: 'Viral Upper Respiratory Infection', probability: 65, urgency: 'low' },
          { name: 'Seasonal Allergies', probability: 45, urgency: 'low' }
        ],
        recommendations: [
          'Rest and stay hydrated',
          'Consider over-the-counter pain relievers',
          'Monitor symptoms for worsening',
          'Consult a healthcare provider if symptoms persist beyond 7 days'
        ],
        urgency: severity === 'critical' ? 'high' : severity === 'severe' ? 'medium' : 'low',
        needsImmediateAttention: severity === 'critical',
        confidenceScore: 78
      };
      setAnalysis(mockAnalysis);
      setCurrentStep(4);
    }, 2000);
  };

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'high': return 'text-red-600 bg-red-50 border-red-200';
      case 'medium': return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'low': return 'text-green-600 bg-green-50 border-green-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Brain className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">AI Symptom Detection</h1>
          <p className="text-xl text-gray-600">Get preliminary health insights using advanced AI analysis</p>
        </div>

        {/* Progress Steps */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center space-x-4">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  currentStep >= step 
                    ? 'bg-gradient-to-r from-green-500 to-blue-500 text-white' 
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  {currentStep > step ? <CheckCircle className="h-5 w-5" /> : step}
                </div>
                {step < 4 && (
                  <div className={`w-16 h-1 mx-2 ${
                    currentStep > step ? 'bg-gradient-to-r from-green-500 to-blue-500' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Step 1: Symptom Selection */}
          {currentStep === 1 && (
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">Select Your Symptoms</h2>
              <p className="text-gray-600 mb-8">Choose all symptoms you're currently experiencing:</p>
              
              <div className="space-y-8">
                {Object.entries(symptomCategories).map(([category, symptomList]) => (
                  <div key={category}>
                    <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                      {category === 'General' && <Thermometer className="h-5 w-5 mr-2 text-green-500" />}
                      {category === 'Respiratory' && <Activity className="h-5 w-5 mr-2 text-blue-500" />}
                      {category === 'Gastrointestinal' && <Heart className="h-5 w-5 mr-2 text-red-500" />}
                      {category === 'Musculoskeletal' && <Stethoscope className="h-5 w-5 mr-2 text-purple-500" />}
                      {category === 'Neurological' && <Brain className="h-5 w-5 mr-2 text-indigo-500" />}
                      {category === 'Skin' && <AlertCircle className="h-5 w-5 mr-2 text-orange-500" />}
                      {category}
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {symptomList.map((symptom) => (
                        <button
                          key={symptom}
                          onClick={() => toggleSymptom(symptom)}
                          className={`p-3 text-sm rounded-xl border transition-all ${
                            selectedSymptoms.includes(symptom)
                              ? 'bg-gradient-to-r from-green-500 to-blue-500 text-white border-transparent shadow-md'
                              : 'border-gray-300 text-gray-700 hover:border-green-300 hover:bg-green-50'
                          }`}
                        >
                          {symptom}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-4 bg-blue-50 rounded-xl">
                <p className="text-sm text-blue-700">
                  <strong>Selected symptoms:</strong> {selectedSymptoms.length > 0 ? selectedSymptoms.join(', ') : 'None selected'}
                </p>
              </div>

              <button
                onClick={() => setCurrentStep(2)}
                disabled={selectedSymptoms.length === 0}
                className="mt-8 w-full py-4 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-xl font-semibold hover:from-green-600 hover:to-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Continue to Severity Assessment
              </button>
            </div>
          )}

          {/* Step 2: Severity Assessment */}
          {currentStep === 2 && (
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">Symptom Severity</h2>
              <p className="text-gray-600 mb-8">How severe are your symptoms overall?</p>
              
              <div className="space-y-4 mb-8">
                {severityLevels.map((level) => (
                  <button
                    key={level.value}
                    onClick={() => setSeverity(level.value)}
                    className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                      severity === level.value
                        ? `border-${level.color}-500 bg-${level.color}-50`
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className={`font-semibold ${severity === level.value ? `text-${level.color}-700` : 'text-gray-900'}`}>
                          {level.label}
                        </h3>
                        <p className={`text-sm ${severity === level.value ? `text-${level.color}-600` : 'text-gray-600'}`}>
                          {level.description}
                        </p>
                      </div>
                      <div className={`w-6 h-6 rounded-full border-2 ${
                        severity === level.value 
                          ? `border-${level.color}-500 bg-${level.color}-500` 
                          : 'border-gray-300'
                      }`}>
                        {severity === level.value && <CheckCircle className="w-6 h-6 text-white" />}
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={() => setCurrentStep(1)}
                  className="flex-1 py-4 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  Previous
                </button>
                <button
                  onClick={() => setCurrentStep(3)}
                  disabled={!severity}
                  className="flex-1 py-4 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-xl font-semibold hover:from-green-600 hover:to-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Continue to Duration
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Duration */}
          {currentStep === 3 && (
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">Symptom Duration</h2>
              <p className="text-gray-600 mb-8">How long have you been experiencing these symptoms?</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {durationOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setDuration(option.value)}
                    className={`p-4 rounded-xl border-2 text-center transition-all ${
                      duration === option.value
                        ? 'border-green-500 bg-green-50 text-green-700'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-700'
                    }`}
                  >
                    <Clock className={`h-6 w-6 mx-auto mb-2 ${
                      duration === option.value ? 'text-green-500' : 'text-gray-400'
                    }`} />
                    <p className="font-medium">{option.label}</p>
                  </button>
                ))}
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={() => setCurrentStep(2)}
                  className="flex-1 py-4 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  Previous
                </button>
                <button
                  onClick={analyzeSymptoms}
                  disabled={!duration}
                  className="flex-1 py-4 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-xl font-semibold hover:from-green-600 hover:to-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Analyze Symptoms
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Analysis Results */}
          {currentStep === 4 && !analysis && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-spin">
                <Brain className="h-8 w-8 text-white" />
              </div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">Analyzing Your Symptoms</h2>
              <p className="text-gray-600">Our AI is processing your information...</p>
            </div>
          )}

          {currentStep === 4 && analysis && (
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">AI Analysis Results</h2>
              
              {analysis.needsImmediateAttention && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
                  <div className="flex items-center">
                    <AlertCircle className="h-6 w-6 text-red-500 mr-3" />
                    <div>
                      <h3 className="font-semibold text-red-800">Immediate Medical Attention Recommended</h3>
                      <p className="text-red-700">Based on your symptoms, please consider seeking immediate medical care.</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-6">
                {/* Possible Conditions */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Possible Conditions</h3>
                  <div className="space-y-3">
                    {analysis.primaryConditions.map((condition, index) => (
                      <div key={index} className="p-4 border border-gray-200 rounded-xl">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-gray-900">{condition.name}</h4>
                          <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getUrgencyColor(condition.urgency)}`}>
                            {condition.urgency} priority
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="flex-1 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full"
                              style={{ width: `${condition.probability}%` }}
                            ></div>
                          </div>
                          <span className="text-sm text-gray-600">{condition.probability}% match</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recommendations */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Recommendations</h3>
                  <div className="space-y-2">
                    {analysis.recommendations.map((rec, index) => (
                      <div key={index} className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg">
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                        <p className="text-green-800">{rec}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Confidence Score */}
                <div className="p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Analysis Confidence</span>
                    <span className="text-sm font-bold text-gray-900">{analysis.confidenceScore}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full"
                      style={{ width: `${analysis.confidenceScore}%` }}
                    ></div>
                  </div>
                </div>

                <div className="border-t pt-6">
                  <div className="flex space-x-4">
                    <button
                      onClick={() => {
                        setCurrentStep(1);
                        setSelectedSymptoms([]);
                        setSeverity('');
                        setDuration('');
                        setAnalysis(null);
                      }}
                      className="flex-1 py-4 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
                    >
                      Start New Analysis
                    </button>
                    <button className="flex-1 py-4 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-xl font-semibold hover:from-green-600 hover:to-blue-600 transition-colors">
                      Book Consultation
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Disclaimer */}
        <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
          <div className="flex items-start space-x-3">
            <AlertCircle className="h-5 w-5 text-yellow-500 mt-0.5" />
            <div className="text-sm text-yellow-800">
              <strong>Medical Disclaimer:</strong> This AI analysis is for informational purposes only and should not replace professional medical advice. 
              Always consult with a qualified healthcare provider for accurate diagnosis and treatment recommendations.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AISymptomDetection;