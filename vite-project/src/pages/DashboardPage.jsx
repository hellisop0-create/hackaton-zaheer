import React, { useState } from 'react';
import { 
  Zap, 
  Dumbbell, 
  Utensils, 
  Activity, 
  Flame, 
  Award,
  User,
  LogOut,
  Target,
  Heart,
  Plus,
  Trash2,
  CheckCircle2,
  Home
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function DashboardPage({ onLogout, onNavigate }) {
  const { userProfile, logout } = useAuth();

  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'workouts' | 'diet' | 'create' | 'profile'
  
  // Custom Plan Builder State
  const [customPlan, setCustomPlan] = useState({
    title: '',
    goalType: 'Weight Loss',
    dailyCalories: '',
    protein: '',
    carbs: '',
    fats: '',
    mealName: '',
    mealDesc: '',
    exercises: []
  });

  // Current exercise being typed into form
  const [exerciseInput, setExerciseInput] = useState({
    name: '',
    sets: '',
    rest: ''
  });

  // Active loaded plan (defaults to userProfile or custom state)
  const [activePlan, setActivePlan] = useState(null);

  const handleLogout = async () => {
    if (logout) await logout();
    if (onLogout) onLogout();
  };

  const handleAddExercise = (e) => {
    e.preventDefault();
    if (!exerciseInput.name) return;
    
    setCustomPlan((prev) => ({
      ...prev,
      exercises: [
        ...prev.exercises,
        { ...exerciseInput, status: 'Pending' }
      ]
    }));

    setExerciseInput({ name: '', sets: '', rest: '' });
  };

  const handleRemoveExercise = (indexToRemove) => {
    setCustomPlan((prev) => ({
      ...prev,
      exercises: prev.exercises.filter((_, idx) => idx !== indexToRemove)
    }));
  };

  const handleSavePlan = (e) => {
    e.preventDefault();
    setActivePlan(customPlan);
    setActiveTab('overview');
  };

  // Determine current active display data
  const currentTitle = activePlan?.title || userProfile?.workoutTitle || 'No Plan Created Yet';
  const currentGoal = activePlan?.goalType || userProfile?.goal || 'Custom Focus';
  const currentCalories = activePlan?.dailyCalories || userProfile?.dailyCalories || '0';
  const [isChatOpen, setIsChatOpen] = useState(false);
  const currentExercises = activePlan?.exercises || userProfile?.exercises || [];
  const currentMacros = {
    protein: activePlan?.protein ? `${activePlan.protein}g` : (userProfile?.macros?.protein || '0g'),
    carbs: activePlan?.carbs ? `${activePlan.carbs}g` : (userProfile?.macros?.carbs || '0g'),
    fats: activePlan?.fats ? `${activePlan.fats}g` : (userProfile?.macros?.fats || '0g'),
  };
  const currentMeal = {
    name: activePlan?.mealName || userProfile?.recommendedMeal?.name || 'No Meal Set',
    desc: activePlan?.mealDesc || userProfile?.recommendedMeal?.desc || 'Create a custom plan to define your target nutrition.'
  };

  // Dynamic progress calculation function
  const calculateProgress = (current, target) => {
    if (!target || target === '0' || isNaN(target)) return 0;
    const percentage = (Number(current) / Number(target)) * 100;
    return Math.min(Math.max(percentage, 0), 100);
  };

  const completedExercisesCount = currentExercises.filter(ex => ex.status === 'Completed').length;
  const exerciseProgress = currentExercises.length > 0 
    ? (completedExercisesCount / currentExercises.length) * 100 
    : 0;

  return (
    <div className="min-h-screen bg-[#0A0A0C] text-white flex flex-col font-sans selection:bg-brand-neon selection:text-black">
      
      {/* Top Navigation */}
      <nav className="sticky top-0 z-50 bg-[#121215]/85 backdrop-blur-md border-b border-white/10 px-6 lg:px-12 py-4 flex items-center justify-between">
        
        {/* Clicking Logo now switches view to landing page cleanly */}
        <div 
          className="flex items-center space-x-2 font-black text-xl tracking-wider cursor-pointer" 
          onClick={() => onNavigate && onNavigate('landing')}
        >
          <Zap className="text-brand-neon fill-brand-neon" size={22} />
          <span>PULSE <span className="text-brand-neon">AI</span></span>
        </div>

        {/* User Profile & Navigation Buttons */}
        <div className="flex items-center space-x-4">
          
          {/* Button to go back to Landing Page without logging out */}
          <button 
            onClick={() => onNavigate && onNavigate('landing')}
            className="hidden sm:flex items-center space-x-1 text-xs font-bold text-gray-300 hover:text-white bg-[#18181C] hover:bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full transition cursor-pointer"
          >
            <span>Home</span>
          </button>

          {/* User Profile Info Badge */}
          <div className="flex items-center space-x-2 bg-[#18181C] border border-white/10 px-3.5 py-1.5 rounded-full">
            {userProfile?.photoURL ? (
              <img 
                src={userProfile.photoURL} 
                alt="Profile" 
                className="w-6 h-6 rounded-full object-cover border border-brand-neon"
              />
            ) : (
              <div className="w-6 h-6 rounded-full bg-brand-neon/20 border border-brand-neon flex items-center justify-center text-brand-neon text-xs font-bold">
                <User size={12} />
              </div>
            )}
            <span className="text-xs font-bold text-white hidden sm:inline">
              {userProfile?.fullName || userProfile?.displayName || 'Athlete'}
            </span>
          </div>

          {/* Actual Logout Button */}
          <button 
            onClick={handleLogout}
            className="text-brand-muted hover:text-red-400 transition cursor-pointer p-2"
            title="Log Out"
          >
            <LogOut size={18} />
          </button>
        </div>
      </nav>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto w-full px-6 lg:px-12 py-8 space-y-8">
        
        {/* VIEW: CREATE A PLAN FORM */}
        {activeTab === 'create' ? (
          <div className="bg-[#121215] border border-white/10 rounded-3xl p-6 md:p-8 space-y-8 max-w-4xl mx-auto">
            <div>
              <h1 className="text-2xl font-black uppercase tracking-wide">Create Custom Fitness & Nutrition Plan</h1>
              <p className="text-xs text-brand-muted mt-1">Design your targets, exercises, and dietary benchmarks.</p>
            </div>

            <form onSubmit={handleSavePlan} className="space-y-6">
              
              {/* Basic Goal Info */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-brand-muted uppercase">Plan Title</label>
                  <input 
                    type="text"
                    required
                    placeholder="e.g. 12-Week Lean Bulk Protocol"
                    value={customPlan.title}
                    onChange={(e) => setCustomPlan({ ...customPlan, title: e.target.value })}
                    className="w-full bg-[#18181C] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-neon"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-brand-muted uppercase">Primary Goal Type</label>
                  <select 
                    value={customPlan.goalType}
                    onChange={(e) => setCustomPlan({ ...customPlan, goalType: e.target.value })}
                    className="w-full bg-[#18181C] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-neon"
                  >
                    <option value="Weight Loss">Weight Loss / Fat Burning</option>
                    <option value="Muscle Gain">Muscle Gain / Hypertrophy</option>
                    <option value="Maintenance">Body Recomposition / Maintenance</option>
                    <option value="Endurance">Endurance & Cardio</option>
                  </select>
                </div>
              </div>

              {/* Nutrition Benchmarks */}
              <div className="pt-4 border-t border-white/10 space-y-4">
                <h3 className="text-sm font-bold uppercase text-brand-neon flex items-center gap-2">
                  <Utensils size={16} /> Daily Nutrition Targets
                </h3>

                <div className="grid sm:grid-cols-4 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-brand-muted uppercase">Daily Calories (kcal)</label>
                    <input 
                      type="number"
                      placeholder="2200"
                      value={customPlan.dailyCalories}
                      onChange={(e) => setCustomPlan({ ...customPlan, dailyCalories: e.target.value })}
                      className="w-full bg-[#18181C] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-neon"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-brand-muted uppercase">Protein (g)</label>
                    <input 
                      type="number"
                      placeholder="180"
                      value={customPlan.protein}
                      onChange={(e) => setCustomPlan({ ...customPlan, protein: e.target.value })}
                      className="w-full bg-[#18181C] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-neon"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-brand-muted uppercase">Carbs (g)</label>
                    <input 
                      type="number"
                      placeholder="200"
                      value={customPlan.carbs}
                      onChange={(e) => setCustomPlan({ ...customPlan, carbs: e.target.value })}
                      className="w-full bg-[#18181C] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-neon"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-brand-muted uppercase">Fats (g)</label>
                    <input 
                      type="number"
                      placeholder="60"
                      value={customPlan.fats}
                      onChange={(e) => setCustomPlan({ ...customPlan, fats: e.target.value })}
                      className="w-full bg-[#18181C] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-neon"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 pt-2">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-brand-muted uppercase">Key Meal Name</label>
                    <input 
                      type="text"
                      placeholder="e.g. Post-Workout Steak & Quinoa Bowl"
                      value={customPlan.mealName}
                      onChange={(e) => setCustomPlan({ ...customPlan, mealName: e.target.value })}
                      className="w-full bg-[#18181C] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-neon"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-brand-muted uppercase">Meal Description / Ingredients</label>
                    <input 
                      type="text"
                      placeholder="e.g. 200g Grilled Steak, 1 cup Quinoa, Broccoli"
                      value={customPlan.mealDesc}
                      onChange={(e) => setCustomPlan({ ...customPlan, mealDesc: e.target.value })}
                      className="w-full bg-[#18181C] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-neon"
                    />
                  </div>
                </div>
              </div>

              {/* Workout Routine Builder */}
              <div className="pt-4 border-t border-white/10 space-y-4">
                <h3 className="text-sm font-bold uppercase text-brand-neon flex items-center gap-2">
                  <Dumbbell size={16} /> Workout Exercises
                </h3>

                {/* Add Exercise Fields */}
                <div className="bg-[#18181C] p-4 rounded-2xl border border-white/5 space-y-3">
                  <div className="grid sm:grid-cols-3 gap-3">
                    <input 
                      type="text"
                      placeholder="Exercise Name (e.g. Bench Press)"
                      value={exerciseInput.name}
                      onChange={(e) => setExerciseInput({ ...exerciseInput, name: e.target.value })}
                      className="bg-[#121215] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                    />
                    <input 
                      type="text"
                      placeholder="Sets & Reps (e.g. 4 Sets x 10 Reps)"
                      value={exerciseInput.sets}
                      onChange={(e) => setExerciseInput({ ...exerciseInput, sets: e.target.value })}
                      className="bg-[#121215] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                    />
                    <input 
                      type="text"
                      placeholder="Rest Interval (e.g. 60s Rest)"
                      value={exerciseInput.rest}
                      onChange={(e) => setExerciseInput({ ...exerciseInput, rest: e.target.value })}
                      className="bg-[#121215] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                    />
                  </div>
                  <button 
                    type="button"
                    onClick={handleAddExercise}
                    className="w-full py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Plus size={14} /> Add Exercise to List
                  </button>
                </div>

                {/* List of Added Exercises */}
                {customPlan.exercises.length > 0 && (
                  <div className="space-y-2">
                    {customPlan.exercises.map((ex, idx) => (
                      <div key={idx} className="bg-[#18181C] border border-white/5 p-3 rounded-xl flex items-center justify-between">
                        <div>
                          <p className="text-xs font-bold">{ex.name}</p>
                          <p className="text-[10px] text-brand-muted">{ex.sets || 'Standard sets'} • {ex.rest || '60s rest'}</p>
                        </div>
                        <button 
                          type="button"
                          onClick={() => handleRemoveExercise(idx)}
                          className="text-brand-muted hover:text-red-400 p-1 transition cursor-pointer"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Submit Buttons */}
              <div className="pt-6 border-t border-white/10 flex justify-end gap-3">
                <button 
                  type="button"
                  onClick={() => setActiveTab('overview')}
                  className="px-5 py-2.5 rounded-xl border border-white/10 text-xs font-bold text-brand-muted hover:text-white transition cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-6 py-2.5 bg-brand-neon text-black rounded-xl text-xs font-black uppercase hover:opacity-90 transition flex items-center gap-2 cursor-pointer"
                >
                  <CheckCircle2 size={16} /> Activate Custom Plan
                </button>
              </div>

            </form>
          </div>
        ) : (
          
          /* VIEW: DASHBOARD OVERVIEW */
          <>
            {/* Header Banner */}
            <div className="relative rounded-3xl bg-gradient-to-r from-purple-950/40 via-[#121215] to-black border border-white/10 p-6 md:p-8 overflow-hidden">
              <div className="absolute top-0 right-0 w-80 h-80 bg-brand-neon/10 rounded-full blur-3xl pointer-events-none" />
              
              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <div className="inline-flex items-center gap-2 bg-brand-neon/10 border border-brand-neon/30 px-3 py-1 rounded-full text-xs font-bold text-brand-neon mb-3">
                    <Target size={14} /> Active Focus: {currentTitle}
                  </div>
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black uppercase tracking-tight">
                    Welcome back, {userProfile?.fullName || userProfile?.displayName || 'Athlete'}!
                  </h1>
                  <p className="text-xs text-brand-muted mt-1 max-w-xl">
                    Tracking goals calibrated for your <span className="text-white font-bold">{currentGoal}</span> plan.
                  </p>
                </div>

                <button 
                  onClick={() => setActiveTab('create')}
                  className="bg-brand-neon text-black font-extrabold px-5 py-3 rounded-2xl text-xs uppercase tracking-wider hover:opacity-90 transition self-start md:self-center flex items-center gap-2 cursor-pointer"
                >
                  <Plus size={16} /> Create New Plan
                </button>
              </div>
            </div>

            {/* Dynamic Metric Cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-[#121215] border border-white/10 p-5 rounded-2xl">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-brand-muted uppercase">Daily Calorie Target</span>
                  <Flame size={18} className="text-brand-neon" />
                </div>
                <p className="text-2xl font-black">{currentCalories} kcal</p>
                <div className="w-full bg-white/10 h-1.5 rounded-full mt-3 overflow-hidden">
                  <div 
                    className="bg-amber-500 h-full transition-all duration-500" 
                    style={{ width: `${calculateProgress(userProfile?.loggedCalories || 0, currentCalories)}%` }} 
                  />
                </div>
              </div>

              <div className="bg-[#121215] border border-white/10 p-5 rounded-2xl">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-brand-muted uppercase">Active Goal</span>
                  <Activity size={18} className="text-brand-neon" />
                </div>
                <p className="text-2xl font-black">{currentGoal}</p>
                <div className="w-full bg-white/10 h-1.5 rounded-full mt-3 overflow-hidden">
                  <div className="bg-brand-neon h-full w-full" />
                </div>
              </div>

              <div className="bg-[#121215] border border-white/10 p-5 rounded-2xl">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-brand-muted uppercase">Target Protein</span>
                  <Heart size={18} className="text-brand-neon" />
                </div>
                <p className="text-2xl font-black">{currentMacros.protein}</p>
                <div className="w-full bg-white/10 h-1.5 rounded-full mt-3 overflow-hidden">
                  <div 
                    className="bg-purple-400 h-full transition-all duration-500" 
                    style={{ width: `${calculateProgress(userProfile?.loggedProtein || 0, parseInt(currentMacros.protein))}%` }} 
                  />
                </div>
              </div>

              <div className="bg-[#121215] border border-white/10 p-5 rounded-2xl">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-brand-muted uppercase">Exercises Configured</span>
                  <Award size={18} className="text-brand-neon" />
                </div>
                <p className="text-2xl font-black">{currentExercises.length}</p>
                <div className="w-full bg-white/10 h-1.5 rounded-full mt-3 overflow-hidden">
                  <div 
                    className="bg-emerald-400 h-full transition-all duration-500" 
                    style={{ width: `${exerciseProgress}%` }} 
                  />
                </div>
              </div>
            </div>

            {/* AI Workout & Nutrition Breakdown */}
            <div className="grid lg:grid-cols-3 gap-8">
              
              {/* Active Exercise List */}
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-[#121215] border border-white/10 rounded-3xl p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-lg font-black uppercase">{currentTitle}</h2>
                      <p className="text-xs text-brand-muted">Targeted routine for {currentGoal}</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {currentExercises.length > 0 ? (
                      currentExercises.map((item, idx) => (
                        <div key={idx} className="bg-[#18181C] border border-white/5 p-4 rounded-2xl flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center font-bold text-xs text-white">
                              {idx + 1}
                            </div>
                            <div>
                              <p className="text-xs font-bold text-white">{item.name}</p>
                              <p className="text-[10px] text-brand-muted">{item.sets} • {item.rest}</p>
                            </div>
                          </div>
                          <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-white/5 text-brand-muted">
                            {item.status || 'Pending'}
                          </span>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-10 space-y-3">
                        <p className="text-xs text-brand-muted">No custom exercises configured for this plan.</p>
                        <button 
                          onClick={() => setActiveTab('create')}
                          className="text-xs font-bold text-brand-neon hover:underline cursor-pointer"
                        >
                          + Add Exercises Now
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Active Nutrition Section */}
              <div className="space-y-6">
                <div className="bg-[#121215] border border-white/10 rounded-3xl p-6">
                  <h2 className="text-lg font-black uppercase mb-1">Tailored Nutrition</h2>
                  <p className="text-xs text-brand-muted mb-6">Macro targets for {currentGoal}</p>

                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-xs font-bold mb-1">
                        <span>Protein</span>
                        <span className="text-brand-neon">{currentMacros.protein}</span>
                      </div>
                      <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                        <div 
                          className="bg-brand-neon h-full transition-all duration-500" 
                          style={{ width: `${calculateProgress(userProfile?.loggedProtein || 0, parseInt(currentMacros.protein))}%` }} 
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-bold mb-1">
                        <span>Carbohydrates</span>
                        <span className="text-purple-400">{currentMacros.carbs}</span>
                      </div>
                      <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                        <div 
                          className="bg-purple-400 h-full transition-all duration-500" 
                          style={{ width: `${calculateProgress(userProfile?.loggedCarbs || 0, parseInt(currentMacros.carbs))}%` }} 
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-bold mb-1">
                        <span>Healthy Fats</span>
                        <span className="text-amber-400">{currentMacros.fats}</span>
                      </div>
                      <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                        <div 
                          className="bg-amber-400 h-full transition-all duration-500" 
                          style={{ width: `${calculateProgress(userProfile?.loggedFats || 0, parseInt(currentMacros.fats))}%` }} 
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t border-white/10 space-y-3">
                    <p className="text-xs font-bold text-white uppercase">Goal Meal Focus</p>
                    <div className="bg-[#18181C] p-3.5 rounded-xl border border-white/5 flex items-center space-x-3">
                      <Utensils className="text-brand-neon shrink-0" size={18} />
                      <div>
                        <p className="text-xs font-bold text-white">{currentMeal.name}</p>
                        <p className="text-[10px] text-brand-muted">{currentMeal.desc}</p>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </>
        )}

      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 py-6 text-center text-xs text-brand-muted mt-auto">
        PULSE AI Engine • Goal Mode: {currentGoal}
      </footer>

    </div>
  );
}