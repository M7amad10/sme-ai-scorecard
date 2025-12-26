
import React, { useState, useMemo, useEffect } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell 
} from 'recharts';
import { 
  BrainCircuit, 
  Database, 
  Users, 
  Target, 
  ShieldCheck, 
  ChevronRight, 
  ChevronLeft, 
  RotateCcw,
  LayoutDashboard,
  CheckCircle2,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { View, Answer, Category } from './types';
import { QUESTIONS, OPTIONS, RECOMMENDATIONS } from './constants';
import { getAIAdvice } from './services/geminiService';

// --- Sub-components ---

const Header: React.FC = () => (
  <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
    <div className="max-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between h-16 items-center">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <BrainCircuit className="text-white w-6 h-6" />
          </div>
          <span className="font-bold text-xl text-slate-900 tracking-tight">ReadinessAI</span>
        </div>
        <nav className="hidden md:flex space-x-8">
          <a href="#" className="text-sm font-medium text-slate-500 hover:text-slate-900">Platform</a>
          <a href="#" className="text-sm font-medium text-slate-500 hover:text-slate-900">Solutions</a>
          <a href="#" className="text-sm font-medium text-slate-500 hover:text-slate-900">Resources</a>
        </nav>
        <button className="bg-slate-900 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-slate-800 transition-colors">
          Talk to Consultant
        </button>
      </div>
    </div>
  </header>
);

const Hero: React.FC<{ onStart: () => void }> = ({ onStart }) => (
  <section className="py-16 md:py-24 overflow-hidden relative">
    <div className="absolute top-0 right-0 -z-10 opacity-5">
       <BrainCircuit size={400} />
    </div>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-sm font-medium mb-6">
        <Sparkles size={16} />
        <span>Analyze your SME's Digital Potential</span>
      </div>
      <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 mb-6 tracking-tight">
        Your AI Journey <br /> <span className="text-indigo-600">Starts with a Map.</span>
      </h1>
      <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
        Don't guess your AI readiness. Get a data-backed assessment of your data, culture, strategy, and governance in under 3 minutes.
      </p>
      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <button 
          onClick={onStart}
          className="bg-indigo-600 text-white px-8 py-4 rounded-xl text-lg font-bold hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200 flex items-center justify-center gap-2"
        >
          Begin Free Assessment <ArrowRight size={20} />
        </button>
        <button className="bg-white text-slate-700 border border-slate-200 px-8 py-4 rounded-xl text-lg font-bold hover:bg-slate-50 transition-all">
          View Example Report
        </button>
      </div>
      <div className="mt-16 flex justify-center gap-8 grayscale opacity-60">
        <img src="https://picsum.photos/120/40?random=1" alt="Partner 1" className="h-6" />
        <img src="https://picsum.photos/120/40?random=2" alt="Partner 2" className="h-6" />
        <img src="https://picsum.photos/120/40?random=3" alt="Partner 3" className="h-6" />
      </div>
    </div>
  </section>
);

const Quiz: React.FC<{ 
  onComplete: (answers: Answer[]) => void;
  onRestart: () => void;
}> = ({ onComplete, onRestart }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);

  const progress = Math.round((currentIndex / QUESTIONS.length) * 100);
  const currentQuestion = QUESTIONS[currentIndex];

  const handleAnswer = (score: number) => {
    const newAnswers = [...answers];
    const existingIndex = newAnswers.findIndex(a => a.questionId === currentQuestion.id);
    
    if (existingIndex > -1) {
      newAnswers[existingIndex] = { questionId: currentQuestion.id, score };
    } else {
      newAnswers.push({ questionId: currentQuestion.id, score });
    }
    
    setAnswers(newAnswers);

    if (currentIndex < QUESTIONS.length - 1) {
      setTimeout(() => setCurrentIndex(prev => prev + 1), 300);
    } else {
      onComplete(newAnswers);
    }
  };

  const getCategoryIcon = (category: Category) => {
    switch (category) {
      case Category.DATA: return <Database className="text-indigo-600" />;
      case Category.CULTURE: return <Users className="text-indigo-600" />;
      case Category.STRATEGY: return <Target className="text-indigo-600" />;
      case Category.GOVERNANCE: return <ShieldCheck className="text-indigo-600" />;
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 min-h-[600px]">
      <div className="mb-12">
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm font-semibold text-indigo-600 uppercase tracking-wider">Step {currentIndex + 1} of {QUESTIONS.length}</span>
          <span className="text-sm font-medium text-slate-500">{progress}% Complete</span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
          <div 
            className="bg-indigo-600 h-full transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 p-8 md:p-12 border border-slate-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          {getCategoryIcon(currentQuestion.category)}
        </div>

        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-indigo-50 rounded-lg">
            {getCategoryIcon(currentQuestion.category)}
          </div>
          <span className="text-sm font-bold text-slate-500 uppercase">{currentQuestion.category}</span>
        </div>

        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4 leading-tight">
          {currentQuestion.text}
        </h2>
        <p className="text-slate-500 mb-10 text-lg">
          {currentQuestion.description}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {OPTIONS.map((opt) => {
            const isSelected = answers.find(a => a.questionId === currentQuestion.id)?.score === opt.value;
            return (
              <button
                key={opt.value}
                onClick={() => handleAnswer(opt.value)}
                className={`
                  p-6 rounded-2xl text-left border-2 transition-all group relative overflow-hidden
                  ${isSelected 
                    ? 'border-indigo-600 bg-indigo-50/50 ring-4 ring-indigo-50' 
                    : 'border-slate-100 hover:border-indigo-200 hover:bg-slate-50'}
                `}
              >
                <div className="flex items-center justify-between">
                  <span className={`font-semibold text-lg ${isSelected ? 'text-indigo-700' : 'text-slate-700'}`}>
                    {opt.label}
                  </span>
                  {isSelected && <CheckCircle2 className="text-indigo-600" size={24} />}
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-12 flex items-center justify-between border-t border-slate-100 pt-8">
          <button 
            disabled={currentIndex === 0}
            onClick={() => setCurrentIndex(prev => prev - 1)}
            className="flex items-center gap-2 text-slate-400 hover:text-slate-600 font-medium disabled:opacity-0 transition-all"
          >
            <ChevronLeft size={20} /> Previous
          </button>
          <button 
            onClick={onRestart}
            className="text-slate-400 hover:text-slate-600 text-sm flex items-center gap-1"
          >
            <RotateCcw size={16} /> Reset
          </button>
        </div>
      </div>
    </div>
  );
};

const ResultsDashboard: React.FC<{ 
  answers: Answer[];
  onRestart: () => void;
}> = ({ answers, onRestart }) => {
  const [aiInsight, setAiInsight] = useState<string>("");
  const [loadingAi, setLoadingAi] = useState(true);

  const stats = useMemo(() => {
    const scoresByCategory: Record<Category, { total: number, count: number }> = {
      [Category.DATA]: { total: 0, count: 0 },
      [Category.CULTURE]: { total: 0, count: 0 },
      [Category.STRATEGY]: { total: 0, count: 0 },
      [Category.GOVERNANCE]: { total: 0, count: 0 },
    };

    answers.forEach(ans => {
      const q = QUESTIONS.find(question => question.id === ans.questionId);
      if (q) {
        scoresByCategory[q.category].total += ans.score;
        scoresByCategory[q.category].count += 1;
      }
    });

    const categories = Object.keys(scoresByCategory) as Category[];
    const categoryDetails = categories.map(cat => {
      const { total, count } = scoresByCategory[cat];
      const maxPossible = count * 3;
      const percentage = Math.round((total / maxPossible) * 100);
      return { name: cat, score: percentage };
    });

    const totalScoreRaw = answers.reduce((acc, curr) => acc + curr.score, 0);
    const maxScoreRaw = QUESTIONS.length * 3;
    const overallScore = Math.round((totalScoreRaw / maxScoreRaw) * 100);

    const lowestCategory = categoryDetails.reduce((min, p) => p.score < min.score ? p : min, categoryDetails[0]);

    return { categoryDetails, overallScore, lowestCategory };
  }, [answers]);

  useEffect(() => {
    const fetchAI = async () => {
      const categoryMap = stats.categoryDetails.reduce((acc, curr) => ({ ...acc, [curr.name]: curr.score }), {});
      const advice = await getAIAdvice(stats.overallScore, categoryMap);
      setAiInsight(advice);
      setLoadingAi(false);
    };
    fetchAI();
  }, [stats]);

  const COLORS = ['#4f46e5', '#6366f1', '#818cf8', '#a5b4fc'];

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 animate-in fade-in duration-700">
      {/* Header Info */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
        <div>
          <h2 className="text-sm font-bold text-indigo-600 uppercase tracking-[0.2em] mb-2">Diagnostic Report</h2>
          <h1 className="text-4xl font-extrabold text-slate-900">Your AI Readiness Profile</h1>
        </div>
        <button 
          onClick={onRestart}
          className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 font-semibold transition-colors bg-slate-100 hover:bg-indigo-50 px-4 py-2 rounded-xl"
        >
          <RotateCcw size={18} /> Re-Take Assessment
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        {/* Main Score Card */}
        <div className="lg:col-span-1 bg-white rounded-3xl p-8 shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col items-center justify-center text-center">
          <div className="relative w-48 h-48 mb-6">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="96" cy="96" r="80"
                fill="transparent"
                stroke="#f1f5f9"
                strokeWidth="12"
              />
              <circle
                cx="96" cy="96" r="80"
                fill="transparent"
                stroke="#4f46e5"
                strokeWidth="12"
                strokeDasharray={502.6}
                strokeDashoffset={502.6 - (502.6 * stats.overallScore) / 100}
                className="transition-all duration-1000 ease-out"
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-5xl font-black text-slate-900">{stats.overallScore}</span>
              <span className="text-sm font-bold text-slate-400 uppercase">Score</span>
            </div>
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">
            {stats.overallScore > 75 ? 'AI Forward' : stats.overallScore > 50 ? 'Developing' : 'Foundational'}
          </h3>
          <p className="text-slate-500 text-sm px-4">
            Based on your responses, your organization is at the 
            <strong> {stats.overallScore > 75 ? 'Advanced' : stats.overallScore > 50 ? 'Intermediate' : 'Early'} </strong> 
            stage of AI maturity.
          </p>
        </div>

        {/* Chart Card */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-8 shadow-xl shadow-slate-200/50 border border-slate-100">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-slate-900 flex items-center gap-2">
              <LayoutDashboard size={20} className="text-indigo-600" />
              Category Breakdown
            </h3>
            <span className="text-xs font-bold text-slate-400 uppercase">Scores out of 100</span>
          </div>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.categoryDetails} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                <XAxis type="number" hide domain={[0, 100]} />
                <YAxis 
                  dataKey="name" 
                  type="category" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748b', fontSize: 12, fontWeight: 600 }}
                  width={140}
                />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }} 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="score" radius={[0, 4, 4, 0]} barSize={24}>
                  {stats.categoryDetails.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* AI Insight Section */}
      <div className="bg-indigo-900 text-white rounded-3xl p-8 md:p-10 mb-12 relative overflow-hidden shadow-2xl shadow-indigo-200">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Sparkles size={120} />
        </div>
        <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
          <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-sm shrink-0">
             <BrainCircuit size={40} className="text-indigo-200" />
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
              AI Strategist Analysis
              <span className="text-[10px] bg-indigo-500/50 px-2 py-0.5 rounded uppercase tracking-tighter">Gemini v3 Flash</span>
            </h3>
            {loadingAi ? (
              <div className="flex gap-2">
                <div className="h-2 w-2 bg-indigo-400 rounded-full animate-bounce"></div>
                <div className="h-2 w-2 bg-indigo-400 rounded-full animate-bounce delay-75"></div>
                <div className="h-2 w-2 bg-indigo-400 rounded-full animate-bounce delay-150"></div>
              </div>
            ) : (
              <p className="text-lg text-indigo-100 leading-relaxed font-medium">
                "{aiInsight}"
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Next Steps */}
      <div>
        <h3 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
          <CheckCircle2 size={24} className="text-emerald-500" />
          Personalized Strategic Next Steps
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {RECOMMENDATIONS[stats.lowestCategory.name].map((rec, i) => (
            <div key={i} className="bg-white border border-slate-100 p-8 rounded-2xl shadow-lg shadow-slate-200/50 hover:shadow-xl transition-shadow group">
              <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 font-bold mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                {i + 1}
              </div>
              <p className="text-slate-700 font-medium leading-relaxed">
                {rec}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer CTA */}
      <div className="mt-20 border-t border-slate-200 pt-12 text-center">
        <h4 className="text-xl font-bold text-slate-900 mb-2">Want a custom AI implementation roadmap?</h4>
        <p className="text-slate-500 mb-8">Our consultants can turn these insights into a 12-month transformation plan.</p>
        <button className="bg-slate-900 text-white px-8 py-3 rounded-full font-bold hover:bg-slate-800 transition-all flex items-center gap-2 mx-auto">
          Schedule Consultation <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}

// --- Main App ---

export default function App() {
  const [view, setView] = useState<View>('hero');
  const [answers, setAnswers] = useState<Answer[]>([]);

  const handleStart = () => setView('quiz');
  const handleComplete = (finalAnswers: Answer[]) => {
    setAnswers(finalAnswers);
    setView('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const handleRestart = () => {
    setAnswers([]);
    setView('hero');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        {view === 'hero' && <Hero onStart={handleStart} />}
        {view === 'quiz' && (
          <Quiz 
            onComplete={handleComplete} 
            onRestart={handleRestart} 
          />
        )}
        {view === 'result' && (
          <ResultsDashboard 
            answers={answers} 
            onRestart={handleRestart} 
          />
        )}
      </main>

      <footer className="bg-slate-50 border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div>
              <h5 className="font-bold text-slate-900 mb-4">Product</h5>
              <ul className="space-y-2 text-slate-500 text-sm">
                <li><a href="#" className="hover:text-indigo-600">Features</a></li>
                <li><a href="#" className="hover:text-indigo-600">Integrations</a></li>
                <li><a href="#" className="hover:text-indigo-600">Security</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold text-slate-900 mb-4">Company</h5>
              <ul className="space-y-2 text-slate-500 text-sm">
                <li><a href="#" className="hover:text-indigo-600">About Us</a></li>
                <li><a href="#" className="hover:text-indigo-600">Careers</a></li>
                <li><a href="#" className="hover:text-indigo-600">Privacy</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold text-slate-900 mb-4">Support</h5>
              <ul className="space-y-2 text-slate-500 text-sm">
                <li><a href="#" className="hover:text-indigo-600">Help Center</a></li>
                <li><a href="#" className="hover:text-indigo-600">Status</a></li>
                <li><a href="#" className="hover:text-indigo-600">Contact</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold text-slate-900 mb-4">Newsletter</h5>
              <p className="text-sm text-slate-500 mb-4">Get AI strategy tips weekly.</p>
              <div className="flex gap-2">
                <input type="email" placeholder="Email" className="bg-white border border-slate-200 px-3 py-2 rounded-lg text-sm w-full focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                <button className="bg-indigo-600 text-white px-3 py-2 rounded-lg text-sm font-bold">Join</button>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm">© 2025 ReadinessAI Diagnostic Tool. Built for SMEs.</p>
            <div className="flex gap-6">
              <a href="#" className="text-slate-400 hover:text-slate-600"><Database size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-slate-600"><Users size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-slate-600"><Target size={20} /></a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
