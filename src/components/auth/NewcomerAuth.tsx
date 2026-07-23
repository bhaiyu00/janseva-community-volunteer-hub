import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { UserRole, BadgeType } from '../../types';
import { 
  Sparkles, 
  UserPlus, 
  LogIn, 
  ShieldCheck, 
  CheckCircle2, 
  MapPin, 
  Phone, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  Award, 
  HeartHandshake, 
  Scale, 
  Stethoscope, 
  QrCode, 
  HelpCircle, 
  ArrowRight,
  Send,
  AlertCircle,
  Users,
  Check
} from 'lucide-react';

export const NewcomerAuth: React.FC = () => {
  const { registerUser, loginUser, users, setActiveTab, t } = useApp();

  const [mode, setMode] = useState<'register' | 'login'>('register');
  const [showPassword, setShowPassword] = useState(false);
  const [isForgotOpen, setIsForgotOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSuccess, setForgotSuccess] = useState(false);

  // OTP State for phone verification
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [isPhoneVerified, setIsPhoneVerified] = useState(false);
  const [otpError, setOtpError] = useState('');

  // Register Form State
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regRole, setRegRole] = useState<UserRole>('Volunteer');
  const [regCity, setRegCity] = useState('Mumbai');
  const [regState, setRegState] = useState('Maharashtra');
  const [selectedSkills, setSelectedSkills] = useState<string[]>(['First Aid', 'Field Relief']);
  const [selectedLangs, setSelectedLangs] = useState<string[]>(['English', 'Hindi']);
  const [pledgeAccepted, setPledgeAccepted] = useState(true);
  const [regError, setRegError] = useState('');

  // Login Form State
  const [loginIdentity, setLoginIdentity] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Registration Success Celebration Modal
  const [welcomeUser, setWelcomeUser] = useState<any | null>(null);

  const availableSkills = [
    'First Aid', 'Field Relief', 'Legal Aid', 'Disaster Triage', 
    'Food Distribution', 'Teaching', 'Logistics', 'Public Speaking', 
    'Driving', 'Tech Support', 'Photography', 'Counseling'
  ];

  const availableLanguages = ['English', 'Hindi', 'Marathi', 'Bengali', 'Tamil', 'Spanish', 'Gujarati', 'Punjabi'];

  const toggleSkill = (skill: string) => {
    setSelectedSkills(prev => 
      prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]
    );
  };

  const toggleLang = (lang: string) => {
    setSelectedLangs(prev => 
      prev.includes(lang) ? prev.filter(l => l !== lang) : [...prev, lang]
    );
  };

  const handleSendOtp = () => {
    if (!regPhone || regPhone.length < 8) {
      setOtpError('Please enter a valid mobile phone number first.');
      return;
    }
    setOtpError('');
    setOtpSent(true);
  };

  const handleVerifyOtp = () => {
    if (otpCode === '1234' || otpCode.length === 4) {
      setIsPhoneVerified(true);
      setOtpError('');
    } else {
      setOtpError('Invalid OTP code. Enter 1234 for quick demo verification.');
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName.trim() || !regEmail.trim() || !regPhone.trim()) {
      setRegError('Please fill in all required contact fields.');
      return;
    }
    if (!pledgeAccepted) {
      setRegError('You must agree to the Citizen Oath and Community Code.');
      return;
    }

    setRegError('');
    const created = registerUser({
      name: regName,
      email: regEmail,
      phone: regPhone,
      city: regCity,
      role: regRole,
      skills: selectedSkills.length ? selectedSkills : ['Community Member'],
      languages: selectedLangs.length ? selectedLangs : ['English'],
      interests: ['Community Service', 'Local Welfare'],
      avatar: `https://images.unsplash.com/photo-${1534528741775 + Math.floor(Math.random() * 10000)}?auto=format&fit=crop&q=80&w=200`,
    });

    setWelcomeUser(created);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginIdentity.trim()) {
      setLoginError('Please enter your email, phone number, or Member ID.');
      return;
    }

    const success = loginUser(loginIdentity);
    if (success) {
      setActiveTab('dashboard');
    } else {
      setLoginError('No matching account found with that identity. Try clicking one of the Quick Demo Logins below!');
    }
  };

  const handleDemoLogin = (userId: string) => {
    const success = loginUser(userId);
    if (success) {
      setActiveTab('dashboard');
    }
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (forgotEmail) {
      setForgotSuccess(true);
      setTimeout(() => {
        setForgotSuccess(false);
        setIsForgotOpen(false);
      }, 2500);
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-12">
      
      {/* Hero Welcome Banner for Newcomers */}
      <div className="relative overflow-hidden bg-gradient-to-br from-sky-900 via-indigo-900 to-slate-900 rounded-3xl p-6 sm:p-10 text-white shadow-2xl border border-sky-800/50">
        <div className="absolute top-0 right-0 -mr-12 -mt-12 w-64 h-64 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-12 -mb-12 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/20 border border-sky-400/30 text-sky-200 text-xs font-bold uppercase tracking-wider backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-sky-400 animate-pulse" />
            <span>Official JanSeva Newcomer Gateway</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
            Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-teal-300 to-emerald-400">JanSeva Community Network</span>
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
            Whether you are joining as a grassroots volunteer, seeking pro-bono legal counsel, offering medical expertise, or coordinating local drives — register today to get your digital citizen identity and start impacting lives.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="p-3 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
              <div>
                <p className="text-xs font-bold">100% Free</p>
                <p className="text-[10px] text-slate-400">Citizen Service</p>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 flex items-center gap-2.5">
              <QrCode className="w-5 h-5 text-sky-400 shrink-0" />
              <div>
                <p className="text-xs font-bold">Instant Badge</p>
                <p className="text-[10px] text-slate-400">QR ID Card</p>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 flex items-center gap-2.5">
              <Users className="w-5 h-5 text-teal-400 shrink-0" />
              <div>
                <p className="text-xs font-bold">85+ Cities</p>
                <p className="text-[10px] text-slate-400">Active Chapters</p>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 flex items-center gap-2.5">
              <HeartHandshake className="w-5 h-5 text-rose-400 shrink-0" />
              <div>
                <p className="text-xs font-bold">Field Ready</p>
                <p className="text-[10px] text-slate-400">Tasks & Relief</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Auth Form Container */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
        
        {/* Mode Switcher Tabs */}
        <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
          <button
            id="tab-newcomer-register"
            onClick={() => setMode('register')}
            className={`flex-1 py-4 text-xs sm:text-sm font-bold flex items-center justify-center gap-2 border-b-2 transition-all ${
              mode === 'register'
                ? 'border-sky-600 text-sky-600 dark:text-sky-400 bg-white dark:bg-slate-900'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <UserPlus className="w-4 h-4" />
            <span>Newcomer Registration (Sign Up)</span>
          </button>

          <button
            id="tab-citizen-login"
            onClick={() => setMode('login')}
            className={`flex-1 py-4 text-xs sm:text-sm font-bold flex items-center justify-center gap-2 border-b-2 transition-all ${
              mode === 'login'
                ? 'border-sky-600 text-sky-600 dark:text-sky-400 bg-white dark:bg-slate-900'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <LogIn className="w-4 h-4" />
            <span>Citizen & Member Login</span>
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 sm:p-8">
          {mode === 'register' ? (
            /* REGISTER FORM */
            <form onSubmit={handleRegisterSubmit} className="space-y-6">
              <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
                <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <UserPlus className="w-5 h-5 text-sky-600" />
                  Join the JanSeva Citizen Volunteer Network
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Fill out your details to receive an official digital volunteer badge and join active local chapters.
                </p>
              </div>

              {regError && (
                <div className="p-3 bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 rounded-2xl flex items-center gap-2 text-xs text-rose-700 dark:text-rose-300">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{regError}</span>
                </div>
              )}

              {/* Grid 1: Basic Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Full Name */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={regName}
                      onChange={e => setRegName(e.target.value)}
                      placeholder="e.g. Ananya Sharma"
                      className="w-full pl-3 pr-3 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Email Address */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Email Address <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="email"
                      required
                      value={regEmail}
                      onChange={e => setRegEmail(e.target.value)}
                      placeholder="ananya@example.com"
                      className="w-full pl-9 pr-3 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Phone & OTP Verification */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Mobile Number <span className="text-rose-500">*</span>
                  </label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        type="tel"
                        required
                        value={regPhone}
                        onChange={e => setRegPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full pl-9 pr-3 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:outline-none"
                      />
                    </div>
                    {!isPhoneVerified ? (
                      <button
                        type="button"
                        onClick={handleSendOtp}
                        className="px-3 py-2.5 bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 text-xs font-bold rounded-xl hover:bg-sky-200 transition-colors whitespace-nowrap"
                      >
                        {otpSent ? 'Resend OTP' : 'Verify Mobile'}
                      </button>
                    ) : (
                      <span className="px-3 py-2.5 bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-bold rounded-xl flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" /> Verified
                      </span>
                    )}
                  </div>

                  {otpSent && !isPhoneVerified && (
                    <div className="mt-2 p-2.5 bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 rounded-xl space-y-2">
                      <p className="text-[11px] text-sky-800 dark:text-sky-200">
                        OTP code sent! Enter demo code <span className="font-mono font-bold">1234</span> to verify.
                      </p>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          maxLength={4}
                          value={otpCode}
                          onChange={e => setOtpCode(e.target.value)}
                          placeholder="1234"
                          className="w-24 px-2 py-1 text-xs font-mono text-center rounded-lg border border-sky-300 focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={handleVerifyOtp}
                          className="px-3 py-1 bg-sky-600 text-white text-xs font-bold rounded-lg hover:bg-sky-700"
                        >
                          Confirm
                        </button>
                      </div>
                      {otpError && <p className="text-[10px] text-rose-600 font-semibold">{otpError}</p>}
                    </div>
                  )}
                </div>

                {/* Password */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Create Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={regPassword}
                      onChange={e => setRegPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-9 pr-10 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3 text-slate-400 hover:text-slate-600"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

              </div>

              {/* Grid 2: Location & Primary Role */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-100 dark:border-slate-800">
                
                {/* State */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    State / Union Territory
                  </label>
                  <input
                    type="text"
                    value={regState}
                    onChange={e => setRegState(e.target.value)}
                    placeholder="Maharashtra"
                    className="w-full px-3 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:outline-none"
                  />
                </div>

                {/* City */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    City / District Chapter
                  </label>
                  <input
                    type="text"
                    value={regCity}
                    onChange={e => setRegCity(e.target.value)}
                    placeholder="Mumbai"
                    className="w-full px-3 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:outline-none"
                  />
                </div>

                {/* Role Interest */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Primary Role Interest
                  </label>
                  <select
                    value={regRole}
                    onChange={e => setRegRole(e.target.value as UserRole)}
                    className="w-full px-3 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:outline-none"
                  >
                    <option value="Volunteer">Volunteer Field Worker</option>
                    <option value="Member">General Citizen Member</option>
                    <option value="Lawyer">Legal Aid Advisor (Lawyer)</option>
                    <option value="Medical Volunteer">Medical & Health Volunteer</option>
                    <option value="Coordinator">Regional Operations Coordinator</option>
                  </select>
                </div>

              </div>

              {/* Skills Tag Selector */}
              <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center justify-between">
                  <span>Select Skills & Experience Tags</span>
                  <span className="text-[10px] text-slate-400 font-normal">Click to toggle tags</span>
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {availableSkills.map(skill => {
                    const isSel = selectedSkills.includes(skill);
                    return (
                      <button
                        key={skill}
                        type="button"
                        onClick={() => toggleSkill(skill)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                          isSel
                            ? 'bg-sky-600 text-white shadow-xs'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                        }`}
                      >
                        {isSel ? '✓ ' : '+ '}{skill}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Languages Selector */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Languages You Speak
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {availableLanguages.map(lang => {
                    const isSel = selectedLangs.includes(lang);
                    return (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => toggleLang(lang)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                          isSel
                            ? 'bg-indigo-600 text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        {lang}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Oath Pledge */}
              <div className="p-4 bg-sky-50/60 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800 rounded-2xl space-y-2">
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={pledgeAccepted}
                    onChange={e => setPledgeAccepted(e.target.checked)}
                    className="mt-0.5 rounded border-sky-400 text-sky-600 focus:ring-sky-500"
                  />
                  <span className="text-xs text-slate-700 dark:text-slate-300 leading-normal">
                    <strong className="text-sky-900 dark:text-sky-200">JanSeva Citizen Oath:</strong> I pledge to serve with dignity, respect citizen privacy, maintain strict neutrality, and actively support emergency relief drives in my local chapter.
                  </span>
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                id="btn-complete-newcomer-register"
                className="w-full py-3.5 bg-gradient-to-r from-sky-600 via-indigo-600 to-teal-600 hover:from-sky-700 hover:to-teal-700 text-white font-bold text-sm rounded-2xl shadow-lg shadow-sky-600/25 active:scale-98 transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Complete Newcomer Registration & Generate QR Badge</span>
              </button>

            </form>
          ) : (
            /* LOGIN FORM */
            <form onSubmit={handleLoginSubmit} className="space-y-6 max-w-lg mx-auto">
              <div className="text-center space-y-1">
                <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center justify-center gap-2">
                  <LogIn className="w-5 h-5 text-sky-600" />
                  Sign In to Your JanSeva Account
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Enter your registered email, mobile phone, or Member ID code.
                </p>
              </div>

              {loginError && (
                <div className="p-3 bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 rounded-2xl text-xs text-rose-700 dark:text-rose-300 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{loginError}</span>
                </div>
              )}

              {/* Identity */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Email, Mobile, or Member ID
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    value={loginIdentity}
                    onChange={e => setLoginIdentity(e.target.value)}
                    placeholder="e.g. aarav.sharma@janseva.org or +91 98200 11223"
                    className="w-full pl-9 pr-3 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Password</label>
                  <button
                    type="button"
                    onClick={() => setIsForgotOpen(true)}
                    className="text-[11px] font-semibold text-sky-600 dark:text-sky-400 hover:underline"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={loginPassword}
                    onChange={e => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-10 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                id="btn-login-submit"
                className="w-full py-3 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl shadow-md shadow-sky-600/20 active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <LogIn className="w-4 h-4" />
                <span>Sign In to Dashboard</span>
              </button>

              {/* Quick Demo Preset Users */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
                <div className="text-center">
                  <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-[10px] font-bold uppercase tracking-wider rounded-full">
                    ⚡ Quick Demo Preset Logins
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {users.slice(0, 4).map(usr => (
                    <button
                      key={usr.id}
                      type="button"
                      onClick={() => handleDemoLogin(usr.id)}
                      className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 hover:bg-sky-50 dark:hover:bg-slate-800 transition-all text-left flex items-center gap-2.5"
                    >
                      <img src={usr.avatar} alt={usr.name} className="w-8 h-8 rounded-lg object-cover" />
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-900 dark:text-white truncate">{usr.name}</p>
                        <p className="text-[10px] text-sky-600 font-medium">{usr.role} • {usr.city}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

            </form>
          )}
        </div>
      </div>

      {/* Newcomer Onboarding Guide & FAQ Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
        
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 space-y-3">
          <div className="w-10 h-10 rounded-2xl bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-400 flex items-center justify-center font-bold">
            1
          </div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Digital QR Identity</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Every registered newcomer gets a unique encrypted QR badge for instant field check-ins and volunteer verification at relief desks.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 space-y-3">
          <div className="w-10 h-10 rounded-2xl bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold">
            2
          </div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Daily Field Check-In</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Mark your city availability daily to automatically receive task alerts for food distribution, medical support, or legal aid desks.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 space-y-3">
          <div className="w-10 h-10 rounded-2xl bg-teal-100 dark:bg-teal-950 text-teal-600 dark:text-teal-400 flex items-center justify-center font-bold">
            3
          </div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Earn Badges & Certs</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Complete field assignments and training modules to earn recognized community service badges and downloadable volunteer certificates.
          </p>
        </div>

      </div>

      {/* Forgot Password Modal */}
      {isForgotOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Lock className="w-4 h-4 text-sky-600" />
              Reset Your Password
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Enter your registered email address or mobile number to receive a simulated password reset OTP.
            </p>

            {forgotSuccess ? (
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 rounded-2xl text-xs text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
                <Check className="w-4 h-4 shrink-0" />
                <span>Password reset link sent to {forgotEmail}!</span>
              </div>
            ) : (
              <form onSubmit={handleForgotSubmit} className="space-y-3">
                <input
                  type="text"
                  required
                  value={forgotEmail}
                  onChange={e => setForgotEmail(e.target.value)}
                  placeholder="Enter email or mobile phone..."
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                />
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsForgotOpen(false)}
                    className="px-3 py-1.5 text-xs text-slate-500 hover:underline"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 bg-sky-600 text-white font-bold text-xs rounded-xl hover:bg-sky-700"
                  >
                    Send Reset Link
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Welcome Celebration Modal for Newcomer */}
      {welcomeUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-md">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl border border-sky-300 dark:border-sky-800 space-y-4 text-center animate-in fade-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-sky-500 to-teal-400 text-white flex items-center justify-center mx-auto shadow-lg shadow-sky-500/30">
              <Sparkles className="w-8 h-8 animate-bounce" />
            </div>

            <div className="space-y-1">
              <h3 className="text-lg font-black text-slate-900 dark:text-white">
                Welcome to JanSeva, {welcomeUser.name}!
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Your newcomer profile has been created successfully.
              </p>
            </div>

            {/* QR Card Preview */}
            <div className="p-4 bg-slate-50 dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700 text-left space-y-2">
              <div className="flex items-center gap-3">
                <img src={welcomeUser.avatar} alt={welcomeUser.name} className="w-12 h-12 rounded-xl object-cover ring-2 ring-sky-500" />
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">{welcomeUser.name}</p>
                  <p className="text-[10px] text-sky-600 font-bold">{welcomeUser.role} • {welcomeUser.city}</p>
                  <p className="text-[10px] text-slate-400 font-mono mt-0.5">{welcomeUser.qrCode}</p>
                </div>
              </div>
            </div>

            <button
              id="btn-enter-dashboard"
              onClick={() => {
                setWelcomeUser(null);
                setActiveTab('dashboard');
              }}
              className="w-full py-3 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl shadow-md active:scale-95 transition-all"
            >
              Enter JanSeva Dashboard →
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
