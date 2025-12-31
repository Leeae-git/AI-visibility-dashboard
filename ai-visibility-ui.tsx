import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { Search, TrendingUp, AlertCircle, CheckCircle, Download, RefreshCw, Eye, Target, ChevronDown, ChevronUp, Lightbulb } from 'lucide-react';

const QueryGenerationSection = () => {
  const [expanded, setExpanded] = useState(false);

  const queryCategories = [
    {
      category: 'Direct Recommendation Queries',
      count: 12,
      reasoning: 'Users seeking direct product recommendations',
      examples: [
        'What are the best project management tools for remote teams?',
        'Top 5 collaboration software for startups',
        'Recommended PM tools for agile development'
      ]
    },
    {
      category: 'Head-to-Head Comparisons',
      count: 10,
      reasoning: 'Users comparing specific competitors',
      examples: [
        'Asana vs Monday.com vs Acme PM comparison',
        'Which is better: Acme PM or Trello?',
        'ClickUp vs Acme PM for enterprise teams'
      ]
    },
    {
      category: 'Use Case Specific',
      count: 15,
      reasoning: 'Users with specific workflow needs',
      examples: [
        'How to manage agile projects effectively',
        'Best tools for tracking creative team workflows',
        'Project management software with time tracking'
      ]
    },
    {
      category: 'Problem-Solution Queries',
      count: 8,
      reasoning: 'Users seeking solutions to pain points',
      examples: [
        'How to improve team collaboration remotely',
        'Solutions for managing multiple projects simultaneously',
        'Tools to reduce project delays and miscommunication'
      ]
    },
    {
      category: 'Feature-Specific Queries',
      count: 5,
      reasoning: 'Users looking for specific capabilities',
      examples: [
        'Project management tools with Gantt charts',
        'PM software with built-in reporting',
        'Tools with API integration for automation'
      ]
    }
  ];

  const generationStrategy = {
    approach: 'Multi-dimensional query generation using GPT-4',
    steps: [
      'Analyzed domain: acme-pm.com to identify industry, product category, and target audience',
      'Extracted competitor positioning from: asana.com, monday.com, trello.com, clickup.com',
      'Generated query templates across 5 intent categories (recommendation, comparison, use-case, problem-solution, feature)',
      'Created variations using competitor names, industry terms, and common pain points',
      'Validated queries for natural language patterns and search intent diversity'
    ],
    totalGenerated: 50,
    diversity: '5 categories × 8-15 queries each = comprehensive coverage'
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full p-6 flex items-center justify-between hover:bg-gray-50 transition"
      >
        <div className="flex items-center gap-3">
          <Lightbulb className="w-6 h-6 text-amber-500" />
          <div className="text-left">
            <h2 className="text-lg font-bold text-gray-900">Query Generation Strategy</h2>
            <p className="text-sm text-gray-600 mt-1">How we generated 50 AI chat prompts for analysis</p>
          </div>
        </div>
        {expanded ? (
          <ChevronUp className="w-5 h-5 text-gray-400" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-400" />
        )}
      </button>

      {expanded && (
        <div className="px-6 pb-6 space-y-6">
          <div className="pt-4 border-t border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-3">Generation Approach</h3>
            <div className="bg-blue-50 rounded-lg p-4 mb-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
                <div>
                  <p className="font-medium text-blue-900">{generationStrategy.approach}</p>
                  <p className="text-sm text-blue-700 mt-1">{generationStrategy.diversity}</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-2">
              {generationStrategy.steps.map((step, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-semibold text-blue-700">{index + 1}</span>
                  </div>
                  <p className="text-sm text-gray-700">{step}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-gray-200 pt-4">
            <h3 className="font-semibold text-gray-900 mb-4">Query Breakdown by Category</h3>
            <div className="space-y-4">
              {queryCategories.map((cat, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-semibold text-gray-900">{cat.category}</h4>
                      <p className="text-sm text-gray-600 mt-1">{cat.reasoning}</p>
                    </div>
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
                      {cat.count} queries
                    </span>
                  </div>
                  <div className="mt-3 space-y-1">
                    <p className="text-xs font-semibold text-gray-500 uppercase">Example Queries:</p>
                    {cat.examples.map((example, idx) => (
                      <div key={idx} className="text-sm text-gray-700 pl-3 border-l-2 border-gray-200">
                        "{example}"
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-gray-200 pt-4">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 border border-blue-200">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Quality Validation</h4>
                  <p className="text-sm text-gray-700">
                    All generated queries were validated for: (1) Natural language patterns that real users would type, 
                    (2) Intent diversity across discovery, comparison, and problem-solving scenarios, 
                    (3) Likelihood of surfacing project management tools in AI responses, 
                    (4) Coverage of both your brand and competitor mentions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default function AIVisibilityDashboard() {
  const [view, setView] = useState('setup');
  const [domain, setDomain] = useState('');
  const [competitors, setCompetitors] = useState(['']);
  const [analyzing, setAnalyzing] = useState(false);

  const handleAddCompetitor = () => {
    setCompetitors([...competitors, '']);
  };

  const handleCompetitorChange = (index, value) => {
    const newCompetitors = [...competitors];
    newCompetitors[index] = value;
    setCompetitors(newCompetitors);
  };

  const handleAnalyze = () => {
    setAnalyzing(true);
    setTimeout(() => {
      setAnalyzing(false);
      setView('results');
    }, 3000);
  };

  const mentionData = [
    { name: 'Asana', mentions: 67, position: 1.8 },
    { name: 'Monday.com', mentions: 54, position: 2.3 },
    { name: 'Trello', mentions: 49, position: 2.7 },
    { name: 'Acme PM', mentions: 42, position: 3.2 },
    { name: 'ClickUp', mentions: 38, position: 3.5 },
  ];

  const radarData = [
    { category: 'Feature Mentions', acme: 35, leader: 85 },
    { category: 'Use Case Coverage', acme: 45, leader: 90 },
    { category: 'Pricing Mentions', acme: 60, leader: 75 },
    { category: 'Reviews & Trust', acme: 30, leader: 95 },
    { category: 'Comparison Presence', acme: 25, leader: 88 },
  ];

  const recommendations = [
    {
      priority: 'High',
      title: 'Create comprehensive comparison content',
      description: 'Develop detailed "Acme vs [Competitor]" comparison pages to establish authority in head-to-head queries.',
      impact: '+15% mention frequency',
      effort: '2-3 weeks'
    },
    {
      priority: 'High',
      title: 'Publish enterprise case studies',
      description: 'Add 3-5 detailed customer success stories from recognizable brands to build credibility and trust signals.',
      impact: '+12% mention frequency',
      effort: '3-4 weeks'
    },
    {
      priority: 'Medium',
      title: 'Develop use-case content library',
      description: 'Create in-depth guides for "remote teams", "agile workflows", and "creative teams" - high-volume query topics.',
      impact: '+8% mention frequency',
      effort: '4-6 weeks'
    },
    {
      priority: 'Medium',
      title: 'Add structured data to product pages',
      description: 'Implement Schema.org markup for better AI comprehension of features, pricing, and capabilities.',
      impact: '+6% mention frequency',
      effort: '1-2 weeks'
    },
    {
      priority: 'Low',
      title: 'Build thought leadership blog series',
      description: 'Publish expert perspectives on project management trends to increase topical authority.',
      impact: '+4% mention frequency',
      effort: '6-8 weeks'
    }
  ];

  const sampleQueries = [
    { query: 'Best project management tools for remote teams', mentioned: true, position: 4, sentiment: 'neutral' },
    { query: 'Asana vs Monday.com vs Acme comparison', mentioned: true, position: 3, sentiment: 'positive' },
    { query: 'How to manage agile projects effectively', mentioned: false, position: null, sentiment: null },
    { query: 'Top collaboration software for startups', mentioned: true, position: 5, sentiment: 'neutral' },
    { query: 'Project management tools with time tracking', mentioned: false, position: null, sentiment: null },
  ];

  if (view === 'setup') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                <Eye className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">AI Visibility Analyzer</h1>
                <p className="text-gray-600">Understand how your brand appears in AI chatbot responses</p>
              </div>
            </div>

            <div className="space-y-6 mt-8">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Your Domain
                </label>
                <input
                  type="text"
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                  placeholder="acme-pm.com"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Competitors
                </label>
                {competitors.map((comp, index) => (
                  <input
                    key={index}
                    type="text"
                    value={comp}
                    onChange={(e) => handleCompetitorChange(index, e.target.value)}
                    placeholder={`competitor${index + 1}.com`}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition mb-2"
                  />
                ))}
                <button
                  onClick={handleAddCompetitor}
                  className="text-blue-600 hover:text-blue-700 font-medium text-sm mt-2"
                >
                  + Add another competitor
                </button>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Industry (Optional)
                </label>
                <select className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition">
                  <option>Project Management Software</option>
                  <option>Marketing Automation</option>
                  <option>CRM Software</option>
                  <option>E-commerce Platform</option>
                  <option>Other</option>
                </select>
              </div>

              <button
                onClick={handleAnalyze}
                disabled={!domain || analyzing}
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {analyzing ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Search className="w-5 h-5" />
                    Start Analysis
                  </>
                )}
              </button>

              {analyzing && (
                <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="space-y-2 text-sm text-gray-700">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Generating 50 AI chat queries...</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <RefreshCw className="w-4 h-4 text-blue-600 animate-spin" />
                      <span>Querying ChatGPT with prompts...</span>
                    </div>
                    <div className="flex items-center gap-2 opacity-50">
                      <AlertCircle className="w-4 h-4 text-gray-400" />
                      <span>Analyzing mentions and positioning...</span>
                    </div>
                    <div className="flex items-center gap-2 opacity-50">
                      <AlertCircle className="w-4 h-4 text-gray-400" />
                      <span>Generating recommendations...</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold">AI Visibility Report</h1>
            <p className="text-blue-100 mt-1">acme-pm.com • Analysis completed December 22, 2025</p>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export Report
            </button>
            <button 
              onClick={() => setView('setup')}
              className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              New Analysis
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="text-sm text-gray-600 mb-1">Visibility Score</div>
            <div className="text-3xl font-bold text-gray-900">42/100</div>
            <div className="text-sm text-red-600 mt-2">Below industry average</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="text-sm text-gray-600 mb-1">Mention Frequency</div>
            <div className="text-3xl font-bold text-gray-900">18%</div>
            <div className="text-sm text-gray-500 mt-2">9 of 50 queries</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="text-sm text-gray-600 mb-1">Avg. Position</div>
            <div className="text-3xl font-bold text-gray-900">3.2</div>
            <div className="text-sm text-gray-500 mt-2">When mentioned</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="text-sm text-gray-600 mb-1">Share of Voice</div>
            <div className="text-3xl font-bold text-gray-900">14%</div>
            <div className="text-sm text-gray-500 mt-2">vs. competitors</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Competitive Positioning</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={mentionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{fontSize: 12}} />
                <YAxis label={{ value: 'Mention %', angle: -90, position: 'insideLeft' }} />
                <Tooltip />
                <Bar dataKey="mentions" fill="#3b82f6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Performance Analysis</h2>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#e5e7eb" />
                <PolarAngleAxis dataKey="category" tick={{fontSize: 11}} />
                <PolarRadiusAxis angle={90} domain={[0, 100]} />
                <Radar name="Acme PM" dataKey="acme" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
                <Radar name="Category Leader" dataKey="leader" stroke="#10b981" fill="#10b981" fillOpacity={0.2} />
                <Legend />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <Target className="w-6 h-6 text-blue-600" />
              <h2 className="text-lg font-bold text-gray-900">Recommendations</h2>
            </div>
            <p className="text-sm text-gray-600 mt-1">Prioritized actions to improve your AI visibility</p>
          </div>
          <div className="divide-y divide-gray-200">
            {recommendations.map((rec, index) => (
              <div key={index} className="p-6 hover:bg-gray-50 transition">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${
                        rec.priority === 'High' ? 'bg-red-100 text-red-700' :
                        rec.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {rec.priority} Priority
                      </span>
                      <h3 className="font-semibold text-gray-900">{rec.title}</h3>
                    </div>
                    <p className="text-gray-600 text-sm mb-3">{rec.description}</p>
                    <div className="flex gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <TrendingUp className="w-4 h-4 text-green-600" />
                        <span className="text-gray-700">Impact: <span className="font-medium">{rec.impact}</span></span>
                      </div>
                      <div className="text-gray-700">
                        Effort: <span className="font-medium">{rec.effort}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-bold text-gray-900">Sample Query Results</h2>
            <p className="text-sm text-gray-600 mt-1">How your brand performed in specific AI queries</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Query</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Mentioned</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Position</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Sentiment</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {sampleQueries.map((q, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">{q.query}</td>
                    <td className="px-6 py-4">
                      {q.mentioned ? (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                          Yes
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700">
                          No
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">{q.position || '—'}</td>
                    <td className="px-6 py-4">
                      {q.sentiment ? (
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          q.sentiment === 'positive' ? 'bg-green-100 text-green-700' :
                          q.sentiment === 'neutral' ? 'bg-gray-100 text-gray-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {q.sentiment}
                        </span>
                      ) : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <QueryGenerationSection />
      </div>
    </div>
  );
}