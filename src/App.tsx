import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { jsPDF } from 'jspdf';
import SovereigntyChart from './components/SovereigntyChart';
import VslSection from './components/VslSection';
import {
  Shield,
  Activity,
  Zap,
  Globe,
  Lock,
  Download,
  ArrowRight,
  ChevronRight,
  ChevronLeft,
  User,
  Mail,
  DollarSign,
  CheckCircle,
  AlertTriangle,
  Play,
  Volume2,
  LockOpen,
  Coins,
  Cpu,
  Menu,
  FileText,
  Clock
} from 'lucide-react';

// --- CONFIG & CONSTANTS ---
const VSL_LINK = 'https://freedom-architecture.com/vsl-briefing';

interface Question {
  id: number;
  text: string;
  tag: string;
  pillar: 'income' | 'asset' | 'leverage' | 'platform' | 'options' | 'additional';
  options: {
    letter: string;
    text: string;
    score: number;
  }[];
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    tag: 'Current Position',
    pillar: 'income',
    text: 'How do you actually make your money right now?',
    options: [
      { letter: 'A', text: 'I get a paycheck from one job or one main client.', score: 1 },
      { letter: 'B', text: 'I work for myself but I have to show up to get paid.', score: 2 },
      { letter: 'C', text: "I own a business and some money comes in even when I'm not working.", score: 3 },
      { letter: 'D', text: 'I have a few different ways I make money and most of them work without me.', score: 4 }
    ]
  },
  {
    id: 2,
    tag: 'Income Backup',
    pillar: 'income',
    text: 'If your main income stopped tomorrow, what would you actually do?',
    options: [
      { letter: 'A', text: "I'd be in real trouble within a few weeks. I have no backup.", score: 1 },
      { letter: 'B', text: "I have some savings but no other income coming in. I'd be stressed fast.", score: 2 },
      { letter: 'C', text: 'I have one other income stream I could lean on for a bit.', score: 3 },
      { letter: 'D', text: 'I have a few streams. Losing one would hurt but it would not break me.', score: 4 }
    ]
  },
  {
    id: 3,
    tag: 'Where Your Money Lives',
    pillar: 'asset',
    text: 'Where does most of your money and wealth actually live right now?',
    options: [
      { letter: 'A', text: "In a bank account. That's basically it.", score: 1 },
      { letter: 'B', text: 'In traditional things like shares, super, or property. All inside the normal system.', score: 2 },
      { letter: 'C', text: 'I have some things outside the normal banking system too, like gold, crypto, or hard assets.', score: 3 },
      { letter: 'D', text: "I've spread things across different places and some of it no single bank or government can easily touch.", score: 4 }
    ]
  },
  {
    id: 4,
    tag: 'System Dependency',
    pillar: 'asset',
    text: 'If your bank froze your account tomorrow, how bad would it actually be?',
    options: [
      { letter: 'A', text: 'Everything I have is in one place. It would be a total disaster.', score: 1 },
      { letter: 'B', text: "Most of my money is in one place. I'd have a little bit elsewhere but not much.", score: 2 },
      { letter: 'C', text: "I've spread things around a bit on purpose. It would hurt but I'd have options.", score: 3 },
      { letter: 'D', text: "I've built it so no single bank or platform controls my money. I'd barely miss a beat.", score: 4 }
    ]
  },
  {
    id: 5,
    tag: 'How Your Money Works',
    pillar: 'leverage',
    text: 'Which one sounds most like how you make money right now?',
    options: [
      { letter: 'A', text: 'I swap my time for money. No time working means no money coming in.', score: 1 },
      { letter: 'B', text: "I get the idea of leverage but I haven't really made it work yet.", score: 2 },
      { letter: 'C', text: 'Some of my income comes from things I built, like content, a team, or a product.', score: 3 },
      { letter: 'D', text: "Most of my income runs through systems I set up. They work even when I'm not.", score: 4 }
    ]
  },
  {
    id: 6,
    tag: 'Systems & AI',
    pillar: 'leverage',
    text: 'Are you using AI or smart tools to do real work in your life or business?',
    options: [
      { letter: 'A', text: "Not at all. I'm not sure where to start.", score: 1 },
      { letter: 'B', text: "I use basic things like ChatGPT sometimes but it hasn't changed much for me.", score: 2 },
      { letter: 'C', text: "Yes, I've got AI or automation doing real tasks in parts of my work. It saves me time.", score: 3 },
      { letter: 'D', text: "AI and automation are a core part of how I earn and run things. They work when I don't.", score: 4 }
    ]
  },
  {
    id: 7,
    tag: 'Platform Risk',
    pillar: 'platform',
    text: 'How would you feel if one platform shut down your account tomorrow? Think Stripe, PayPal, Amazon, Instagram, or your bank.',
    options: [
      { letter: 'A', text: 'It would be a huge problem. I rely on one or two platforms for almost everything.', score: 1 },
      { letter: 'B', text: "It would be pretty bad. I don't have real backups in place.", score: 2 },
      { letter: 'C', text: 'It would be annoying but I have a few other ways to get paid or reach people.', score: 3 },
      { letter: 'D', text: "It would barely affect me. I've built things so no single platform controls my income or reach.", score: 4 }
    ]
  },
  {
    id: 8,
    tag: 'Location Freedom',
    pillar: 'platform',
    text: 'How tied are you to one place or one country to earn your money?',
    options: [
      { letter: 'A', text: "I have to be physically there. If I can't show up, I can't earn.", score: 1 },
      { letter: 'B', text: "I have a little flexibility but I'm still pretty tied to one place.", score: 2 },
      { letter: 'C', text: 'I can work from most places but there are still some real limits.', score: 3 },
      { letter: 'D', text: "I can earn from anywhere. I've set it up that way on purpose.", score: 4 }
    ]
  },
  {
    id: 9,
    tag: 'How You Handle Chaos',
    pillar: 'options',
    text: 'When something big breaks in the economy, like a bank panic, a platform shutdown, or a new law that changes the rules, what do you do?',
    options: [
      { letter: 'A', text: 'I get scared and freeze up. I just hope things go back to normal.', score: 1 },
      { letter: 'B', text: "I get worried and watch closely but I'm slow to actually do anything.", score: 2 },
      { letter: 'C', text: 'I think it through and use it as a chance to make a move. I have a basic plan.', score: 3 },
      { letter: 'D', text: "I stay calm. I've already built things to handle exactly this kind of situation.", score: 4 }
    ]
  },
  {
    id: 10,
    tag: "Where You're Headed",
    pillar: 'options',
    text: 'What are you actually trying to build in the next 12 months?',
    options: [
      { letter: 'A', text: 'I just want to protect what I have. Stop the bleeding. Stay safe.', score: 1 },
      { letter: 'B', text: 'I want to build a real second income so I have more options.', score: 2 },
      { letter: 'C', text: "I want to grow what I've already started with better systems and more leverage.", score: 3 },
      { letter: 'D', text: 'I want to build something that no single bank, platform, or government can take from me or my family.', score: 4 }
    ]
  },
  {
    id: 11,
    tag: 'Asset Sovereignty Check',
    pillar: 'additional',
    text: 'Do you currently own Bitcoin, crypto, gold/silver, or other assets outside the traditional system?',
    options: [
      { letter: 'Yes', text: 'Yes', score: 1 },
      { letter: 'No', text: 'No', score: 0 }
    ]
  },
  {
    id: 12,
    tag: 'Leverage Check',
    pillar: 'additional',
    text: 'Are you currently using AI or automation in your business or life?',
    options: [
      { letter: 'Yes', text: 'Yes', score: 1 },
      { letter: 'No', text: 'No', score: 0 }
    ]
  }
];

interface Interpretation {
  title: string;
  scoreRange: string;
  text: string;
}

const PILLAR_INTERPRETATIONS: Record<string, Interpretation[]> = {
  income: [
    {
      title: 'Critical',
      scoreRange: '1.25 to 3.75',
      text: 'Your income is your biggest weak spot right now. One source goes away and everything stops, so this is the first thing to fix.'
    },
    {
      title: 'Exposed',
      scoreRange: '5.0',
      text: 'You have some backup but not enough to feel safe if your main income stopped. Adding one more real income stream is your next move.'
    },
    {
      title: 'Building',
      scoreRange: '6.25',
      text: 'You have more than one way to earn, which is good. The gap now is making those streams more automatic so they work without you.'
    },
    {
      title: 'Resilient',
      scoreRange: '7.5',
      text: 'Your income is spread well and mostly works without you being there. Tighten the weakest stream and you are close to fully protected here.'
    },
    {
      title: 'Sovereign',
      scoreRange: '10',
      text: 'Your income is strong, diverse, and mostly runs on its own. This pillar is doing its job, so focus your energy on the others.'
    }
  ],
  asset: [
    {
      title: 'Critical',
      scoreRange: '1.25 to 3.75',
      text: 'Almost all your wealth is inside a system someone else controls. One bank decision or rule change could freeze it, so moving some outside is urgent.'
    },
    {
      title: 'Exposed',
      scoreRange: '5.0',
      text: 'Most of your money is in traditional places with a small amount elsewhere. You need at least one more layer outside the normal banking system.'
    },
    {
      title: 'Building',
      scoreRange: '6.25',
      text: 'You have started spreading your assets which is smart. The move now is adding a second layer so one authority cannot touch it all.'
    },
    {
      title: 'Resilient',
      scoreRange: '7.5',
      text: 'Your assets are spread across more than one system and that gives you real protection. The next step is making sure each layer is fully under your control.'
    },
    {
      title: 'Sovereign',
      scoreRange: '10',
      text: 'Your assets are well spread and no single authority can lock them all down. This is exactly where you want to be, so protect what you have built.'
    }
  ],
  leverage: [
    {
      title: 'Critical',
      scoreRange: '1.25 to 3.75',
      text: 'Right now your income stops the moment you stop working, and that is the most fragile position to be in. Building even one thing that earns without your time changes everything.'
    },
    {
      title: 'Exposed',
      scoreRange: '5.0',
      text: 'You understand leverage but it is not really working for you yet. Picking one content piece, tool, or system to build out is the move to make this month.'
    },
    {
      title: 'Building',
      scoreRange: '6.25',
      text: 'You have some leverage working which puts you ahead of most people. The gap is making it bigger so more of your income runs without you physically doing the work.'
    },
    {
      title: 'Resilient',
      scoreRange: '7.5',
      text: 'A good chunk of your income runs through systems you have already built. Keep reducing the parts that still need your time and this score goes to full.'
    },
    {
      title: 'Sovereign',
      scoreRange: '10',
      text: 'Most of your income runs without you and that is the whole game. This pillar is solid, so use your freed up time to strengthen the others.'
    }
  ],
  platform: [
    {
      title: 'Critical',
      scoreRange: '1.25 to 3.75',
      text: 'You are fully dependent on platforms and places you do not control. If Stripe, PayPal, Amazon, Instagram, or your bank made a decision tonight, your income would feel it tomorrow.'
    },
    {
      title: 'Exposed',
      scoreRange: '5.0',
      text: 'You rely on one or two platforms heavily with little real backup. Spreading your payments and your reach across more than one place is the priority here.'
    },
    {
      title: 'Building',
      scoreRange: '6.25',
      text: 'You have started reducing your platform dependency, which is the right call. The next step is making sure no single platform holds more than half your income or reach.'
    },
    {
      title: 'Resilient',
      scoreRange: '7.5',
      text: 'You are not locked into one platform or one location anymore. Audit the one place where you are still most dependent and reduce that last concentration.'
    },
    {
      title: 'Sovereign',
      scoreRange: '10',
      text: 'No single platform controls your money or your reach and that is rare. This pillar is protected, keep it that way as you build the others.'
    }
  ],
  options: [
    {
      title: 'Critical',
      scoreRange: '1.25 to 3.75',
      text: 'When something breaks you freeze, and that is a signal you do not have a plan yet. Building even one real backup option changes how you respond to everything.'
    },
    {
      title: 'Exposed',
      scoreRange: '5.0',
      text: 'You can see the problem but you are slow to act when things shift. Having a written one-page plan for what you do if your income or assets are disrupted is the starting point.'
    },
    {
      title: 'Building',
      scoreRange: '6.25',
      text: 'You have a framework for handling disruption and that already puts you ahead. The gap is stress testing it on paper before something real tests it for you.'
    },
    {
      title: 'Resilient',
      scoreRange: '7.5',
      text: 'You respond to disruption with strategy and you have options to move to. The next level is adding a second geographic or structural option so you always have somewhere to go.'
    },
    {
      title: 'Sovereign',
      scoreRange: '10',
      text: 'You have real options in place and you know how to use them when things shift. This is the end goal most people never reach, and you are already here.'
    }
  ]
};

interface Tier {
  id: number;
  name: string;
  title: string;
  range: string;
  description: string;
  ctaSubtext: string;
}

const TIERS: Tier[] = [
  {
    id: 1,
    name: 'Critical Exposure',
    title: 'TIER 1: CRITICAL EXPOSURE',
    range: '12 to 30',
    description: 'Your setup right now cannot survive a real shock.',
    ctaSubtext: 'See the exact 5 moves to start fixing this, in the right order.'
  },
  {
    id: 2,
    name: 'Exposed',
    title: 'TIER 2: EXPOSED BUT MOVING',
    range: '31 to 50',
    description: 'You know something is off. Now you can see what it is.',
    ctaSubtext: 'See exactly which move to make first based on your score.'
  },
  {
    id: 3,
    name: 'Building',
    title: 'TIER 3: BUILDING REAL RESILIENCE',
    range: '51 to 68',
    description: 'You have made good moves. A few gaps are still open.',
    ctaSubtext: 'See what the next move looks like from exactly where you are.'
  },
  {
    id: 4,
    name: 'Resilient',
    title: 'TIER 4: STRUCTURALLY RESILIENT',
    range: '69 to 85',
    description: 'You built something real. One gap is still costing you.',
    ctaSubtext: 'See the moves people at your level use to go from resilient to fully sovereign.'
  },
  {
    id: 5,
    name: 'Sovereign',
    title: 'TIER 5: SOVEREIGN',
    range: '86 to 100',
    description: 'You built what most people never will. One thing is still worth fixing.',
    ctaSubtext: 'See the architecture moves that take you from sovereign to generational.'
  }
];

function getTier(totalScore: number): Tier {
  if (totalScore <= 30) return TIERS[0];
  if (totalScore <= 50) return TIERS[1];
  if (totalScore <= 68) return TIERS[2];
  if (totalScore <= 85) return TIERS[3];
  return TIERS[4];
}

function getPillarLevel(scaledScore: number): 'Critical' | 'Exposed' | 'Building' | 'Resilient' | 'Sovereign' {
  if (scaledScore <= 3.75) return 'Critical';
  if (scaledScore <= 5.0) return 'Exposed';
  if (scaledScore <= 6.25) return 'Building';
  if (scaledScore <= 8.75) return 'Resilient';
  return 'Sovereign';
}

function getPillarInterpretation(pillar: string, scaledScore: number): string {
  const level = getPillarLevel(scaledScore);
  const list = PILLAR_INTERPRETATIONS[pillar];
  const item = list.find((i) => i.title === level);
  return item ? item.text : '';
}

export default function App() {
  // Navigation & Screens state
  const [step, setStep] = useState<'home' | 'contact' | 'questions' | 'loading' | 'results' | 'vsl'>('home');
  
  // Contact state
  const [contactInfo, setContactInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    monthlyIncome: ''
  });
  const [contactErrors, setContactErrors] = useState({
    firstName: false,
    lastName: false,
    email: false,
    monthlyIncome: false
  });

  // Assessment answers state
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);

  // Diagnostic loading state logs
  const [loadingLogs, setLoadingLogs] = useState<string[]>([]);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [activeLoadingTextIdx, setActiveLoadingTextIdx] = useState(0);

  const loadingTexts = [
    "Analyzing your setup...",
    "Mapping your income, assets, and leverage...",
    "Identifying your strongest and weakest points...",
    "Building your personalized result..."
  ];

  // VSL interaction state
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [vslSubmitting, setVslSubmitting] = useState(false);
  const [vslSubmitted, setVslSubmitted] = useState(false);
  const [vslForm, setVslForm] = useState({ phone: '', notes: '' });

  // Load state from localStorage on startup if any exists
  useEffect(() => {
    try {
      const savedContact = localStorage.getItem('fa_contact');
      const savedAnswers = localStorage.getItem('fa_answers');
      if (savedContact) setContactInfo(JSON.parse(savedContact));
      if (savedAnswers) setAnswers(JSON.parse(savedAnswers));
    } catch (e) {
      console.warn('Error loading local state', e);
    }
  }, []);

  // Sync state helpers
  const saveState = (updatedContact: typeof contactInfo, updatedAnswers: typeof answers) => {
    try {
      localStorage.setItem('fa_contact', JSON.stringify(updatedContact));
      localStorage.setItem('fa_answers', JSON.stringify(updatedAnswers));
    } catch (e) {
      console.warn('Error saving state', e);
    }
  };

  const handleStart = () => {
    setStep('contact');
  };

  const validateEmail = (emailStr: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailStr);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors = {
      firstName: !contactInfo.firstName.trim(),
      lastName: !contactInfo.lastName.trim(),
      email: !validateEmail(contactInfo.email),
      monthlyIncome: !contactInfo.monthlyIncome
    };

    setContactErrors(errors);

    const hasErrors = Object.values(errors).some(Boolean);
    if (!hasErrors) {
      saveState(contactInfo, answers);
      setStep('questions');
      setCurrentQuestionIdx(0);
    }
  };

  const handleOptionSelect = (scoreValue: number) => {
    const q = QUESTIONS[currentQuestionIdx];
    const newAnswers = { ...answers, [q.id]: scoreValue };
    setAnswers(newAnswers);
    saveState(contactInfo, newAnswers);

    // Auto advance after short delay for better interactive feel
    setTimeout(() => {
      if (currentQuestionIdx < QUESTIONS.length - 1) {
        setCurrentQuestionIdx(prev => prev + 1);
      }
    }, 280);
  };

  const handlePrevQuestion = () => {
    if (currentQuestionIdx > 0) {
      setCurrentQuestionIdx(prev => prev - 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIdx < QUESTIONS.length - 1) {
      setCurrentQuestionIdx(prev => prev + 1);
    }
  };

  const handleAssessmentSubmit = () => {
    // Check if all 12 questions are answered
    const unanswered = QUESTIONS.filter(q => answers[q.id] === undefined);
    if (unanswered.length > 0) {
      // Find the first unanswered question and jump to it
      const firstUnanswered = QUESTIONS.indexOf(unanswered[0]);
      setCurrentQuestionIdx(firstUnanswered);
      alert(`Please answer all questions. Question "${unanswered[0].tag}" is still pending.`);
      return;
    }

    // Sync contact with score to GHL in background
    fetch('/api/ghl-sync', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        firstName: contactInfo.firstName,
        lastName: contactInfo.lastName,
        email: contactInfo.email,
        monthlyIncome: contactInfo.monthlyIncome,
        score: scores.total,
        tier: currentTier.name,
        stage: 'assessment_completed'
      })
    }).catch(err => console.warn('GHL score sync failed', err));

    // Trigger highly professional diagnostic loading sequence
    setStep('loading');
    setLoadingProgress(0);
    setLoadingLogs([]);
    setActiveLoadingTextIdx(0);

    const logs = [
      'Establishing connection to Freedom Architecture Engine...',
      'Mapping income structure & backup coefficients (Pillar 1)...',
      'Assessing asset localization buffers and traditional system exposure (Pillar 2)...',
      'Calculating digital leverage multipliers and automation scores (Pillar 3)...',
      'Scanning single-point concentration of major payment gateways and channels (Pillar 4)...',
      'Analyzing strategic option buffers and crisis response indices (Pillar 5)...',
      'Correlating financial architecture tiers against historical macroeconomic risk models...',
      'Cross-referencing Bitcoin holdings & non-custodial asset redundancy layers...',
      'Synthesizing personalized architectural report and custom roadmap...',
      'Complete. Generating executive sovereign dashboard...'
    ];

    let logIdx = 0;

    // Rotate text every 750ms during the 3.0 second sequence
    let textIdx = 0;
    const textInterval = setInterval(() => {
      textIdx = (textIdx + 1) % loadingTexts.length;
      setActiveLoadingTextIdx(textIdx);
    }, 750);

    const interval = setInterval(() => {
      if (logIdx < logs.length) {
        setLoadingLogs(prev => [...prev, logs[logIdx]]);
        setLoadingProgress(prev => Math.min(prev + 10, 100));
        logIdx++;
      } else {
        clearInterval(interval);
        clearInterval(textInterval);
        setTimeout(() => {
          setStep('results');
        }, 400);
      }
    }, 300);
  };

  // --- CALCULATION LOGIC ---
  const calculatePillarScores = () => {
    // Pillar scores logic (based on standard Q1-Q10)
    // Pillar 1: Q1, Q2
    const p1Raw = (answers[1] || 1) + (answers[2] || 1);
    const p1Scaled = p1Raw * 1.25;

    // Pillar 2: Q3, Q4
    const p2Raw = (answers[3] || 1) + (answers[4] || 1);
    const p2Scaled = p2Raw * 1.25;

    // Pillar 3: Q5, Q6
    const p3Raw = (answers[5] || 1) + (answers[6] || 1);
    const p3Scaled = p3Raw * 1.25;

    // Pillar 4: Q7, Q8
    const p4Raw = (answers[7] || 1) + (answers[8] || 1);
    const p4Scaled = p4Raw * 1.25;

    // Pillar 5: Q9, Q10
    const p5Raw = (answers[9] || 1) + (answers[10] || 1);
    const p5Scaled = p5Raw * 1.25;

    const total = p1Scaled + p2Scaled + p3Scaled + p4Scaled + p5Scaled;

    return {
      income: p1Scaled,
      asset: p2Scaled,
      leverage: p3Scaled,
      platform: p4Scaled,
      options: p5Scaled,
      total: Math.round(total)
    };
  };

  const scores = calculatePillarScores();
  const currentTier = getTier(scores.total);

  // Dynamic commentary generation
  const lowestPillar = (() => {
    const pillarsList = [
      { id: 'income', name: 'Income Resilience', val: scores.income },
      { id: 'asset', name: 'Asset Sovereignty', val: scores.asset },
      { id: 'leverage', name: 'System Leverage', val: scores.leverage },
      { id: 'platform', name: 'Platform Redundancy', val: scores.platform },
      { id: 'options', name: 'Strategic Options', val: scores.options }
    ];
    pillarsList.sort((a, b) => a.val - b.val);
    return pillarsList[0];
  })();

  const highestPillar = (() => {
    const pillarsList = [
      { id: 'income', name: 'Income Resilience', val: scores.income },
      { id: 'asset', name: 'Asset Sovereignty', val: scores.asset },
      { id: 'leverage', name: 'System Leverage', val: scores.leverage },
      { id: 'platform', name: 'Platform Redundancy', val: scores.platform },
      { id: 'options', name: 'Strategic Options', val: scores.options }
    ];
    pillarsList.sort((a, b) => b.val - a.val);
    return pillarsList[0];
  })();

  const hasBitcoin = answers[11] === 1;
  const usesAI = answers[12] === 1;

  // --- PDF REPORT GENERATOR ---
  const handleDownloadPDF = () => {
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    const clientName = `${contactInfo.firstName} ${contactInfo.lastName}`;
    const dateStr = new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    // Color definitions
    const cBrandNavy = [11, 25, 44]; // Deep dark blue
    const cSecondary = [30, 41, 59]; // Slate
    const cAccent = [13, 148, 136]; // Teal
    const cGrey = [100, 116, 139]; // Cool gray
    const cLightBg = [248, 250, 252]; // Soft slate white

    // --- PAGE 1: COVER & EXECUTIVE SUMMARY ---
    // Title Banner
    doc.setFillColor(cBrandNavy[0], cBrandNavy[1], cBrandNavy[2]);
    doc.rect(0, 0, 210, 55, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(22);
    doc.text('FREEDOM ARCHITECTURE AI AUDIT', 20, 24);
    
    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(11);
    doc.text('PREMIUM SOVEREIGNTY ASSESSMENT REPORT', 20, 32);
    doc.text(`DATE GENERATED: ${dateStr.toUpperCase()}`, 20, 40);

    // Profile Box
    doc.setFillColor(cLightBg[0], cLightBg[1], cLightBg[2]);
    doc.rect(20, 65, 170, 30, 'F');
    doc.setDrawColor(226, 232, 240);
    doc.rect(20, 65, 170, 30, 'S');

    doc.setTextColor(cBrandNavy[0], cBrandNavy[1], cBrandNavy[2]);
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(10);
    doc.text('CLIENT PROFILE INFORMATION', 25, 72);

    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(cSecondary[0], cSecondary[1], cSecondary[2]);
    doc.text(`Client Name: ${clientName}`, 25, 80);
    doc.text(`Contact Email: ${contactInfo.email}`, 25, 85);
    doc.text(`Declared Income Baseline: ${contactInfo.monthlyIncome}`, 110, 80);
    doc.text('Assessment Level: Sovereign micro-SaaS framework', 110, 85);

    // Score Header
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(14);
    doc.setTextColor(cBrandNavy[0], cBrandNavy[1], cBrandNavy[2]);
    doc.text('EXECUTIVE DIAGNOSTIC SUMMARY', 20, 110);

    // Big Score Gauge Box
    doc.setFillColor(241, 245, 249);
    doc.rect(20, 116, 170, 42, 'F');
    doc.rect(20, 116, 170, 42, 'S');

    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(28);
    doc.setTextColor(cAccent[0], cAccent[1], cAccent[2]);
    doc.text(`${scores.total} / 100`, 30, 140);

    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(cBrandNavy[0], cBrandNavy[1], cBrandNavy[2]);
    doc.text(currentTier.title, 85, 128);

    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(cSecondary[0], cSecondary[1], cSecondary[2]);
    doc.text(`Classification Range: ${currentTier.range}`, 85, 134);
    
    // Tier Description
    doc.setFont('Helvetica', 'bold');
    doc.text(currentTier.description, 85, 142);
    
    doc.setFont('Helvetica', 'italic');
    doc.text(`Actionable Focus: ${currentTier.ctaSubtext}`, 85, 148);

    // Personalized Narrative Introduction
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(cBrandNavy[0], cBrandNavy[1], cBrandNavy[2]);
    doc.text('INITIAL MACRO ASSESSMENT ANALYSIS', 20, 172);

    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(cSecondary[0], cSecondary[1], cSecondary[2]);

    const introText = `Hello ${contactInfo.firstName},\n\nYour sovereign audit calculated a final index score of ${scores.total}/100, labeling your operation as ${currentTier.name}. At a systems level, pieces of your asset buffer are currently configured, but you lack unified legal and digital architecture. ` +
    `Your primary bottleneck resides within your ${lowestPillar.name} (${lowestPillar.val}/10), which severely caps your aggregate autonomy index. Conversely, your highest point of relative systems leverage is in your ${highestPillar.name} (${highestPillar.val}/10).\n\n` +
    `By implementing systematic redundancies and decoupling your time from your current cashflow model, you can rapidly transition your setup toward structurally resilient benchmarks. Review the following pages for a complete breakdown of each individual pillar.`;

    const splitIntro = doc.splitTextToSize(introText, 170);
    doc.text(splitIntro, 20, 180);

    // Footer Page 1
    doc.setDrawColor(226, 232, 240);
    doc.line(20, 275, 190, 275);
    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(cGrey[0], cGrey[1], cGrey[2]);
    doc.text('CONFIDENTIAL | FREEDOM ARCHITECTURE AI AUDIT REPORT', 20, 281);
    doc.text('PAGE 1 OF 3', 175, 281);

    // --- PAGE 2: PILLARS 1, 2, 3 ---
    doc.addPage();

    // Section title
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(14);
    doc.setTextColor(cBrandNavy[0], cBrandNavy[1], cBrandNavy[2]);
    doc.text('INDIVIDUAL PILLAR AUDIT DEEP-DIVE', 20, 25);
    doc.setFontSize(9);
    doc.setFont('Helvetica', 'normal');
    doc.text('Pillars are scaled to /10 based on raw assessments. Standard benchmarks require > 7.5 across all indices.', 20, 31);

    // PILLAR 1: INCOME
    let py = 42;
    doc.setFillColor(cLightBg[0], cLightBg[1], cLightBg[2]);
    doc.rect(20, py, 170, 42, 'F');
    doc.setDrawColor(226, 232, 240);
    doc.rect(20, py, 170, 42, 'S');

    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(cBrandNavy[0], cBrandNavy[1], cBrandNavy[2]);
    doc.text(`PILLAR 1: INCOME RESILIENCE  -  Score: ${scores.income} / 10`, 25, py + 8);
    
    // Status Badge background
    const p1Lvl = getPillarLevel(scores.income);
    doc.setFillColor(p1Lvl === 'Sovereign' || p1Lvl === 'Resilient' ? 209 : 254, p1Lvl === 'Sovereign' || p1Lvl === 'Resilient' ? 250 : 226, p1Lvl === 'Sovereign' || p1Lvl === 'Resilient' ? 229 : 226);
    doc.rect(155, py + 3, 30, 6, 'F');
    doc.setFontSize(8);
    doc.setTextColor(p1Lvl === 'Sovereign' || p1Lvl === 'Resilient' ? 6 : 153, p1Lvl === 'Sovereign' || p1Lvl === 'Resilient' ? 95 : 27, p1Lvl === 'Sovereign' || p1Lvl === 'Resilient' ? 70 : 27);
    doc.text(p1Lvl.toUpperCase(), 158, py + 7);

    // Progress Bar
    doc.setFillColor(226, 232, 240);
    doc.rect(25, py + 14, 160, 4, 'F');
    doc.setFillColor(cAccent[0], cAccent[1], cAccent[2]);
    doc.rect(25, py + 14, (scores.income / 10) * 160, 4, 'F');

    // Interpretation copy
    doc.setTextColor(cSecondary[0], cSecondary[1], cSecondary[2]);
    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(9);
    const p1Text = getPillarInterpretation('income', scores.income);
    const splitP1 = doc.splitTextToSize(p1Text, 160);
    doc.text(splitP1, 25, py + 24);

    // PILLAR 2: ASSETS
    py = 92;
    doc.setFillColor(cLightBg[0], cLightBg[1], cLightBg[2]);
    doc.rect(20, py, 170, 42, 'F');
    doc.rect(20, py, 170, 42, 'S');

    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(cBrandNavy[0], cBrandNavy[1], cBrandNavy[2]);
    doc.text(`PILLAR 2: ASSET SOVEREIGNTY  -  Score: ${scores.asset} / 10`, 25, py + 8);
    
    // Status Badge background
    const p2Lvl = getPillarLevel(scores.asset);
    doc.setFillColor(p2Lvl === 'Sovereign' || p2Lvl === 'Resilient' ? 209 : 254, p2Lvl === 'Sovereign' || p2Lvl === 'Resilient' ? 250 : 226, p2Lvl === 'Sovereign' || p2Lvl === 'Resilient' ? 229 : 226);
    doc.rect(155, py + 3, 30, 6, 'F');
    doc.setFontSize(8);
    doc.setTextColor(p2Lvl === 'Sovereign' || p2Lvl === 'Resilient' ? 6 : 153, p2Lvl === 'Sovereign' || p2Lvl === 'Resilient' ? 95 : 27, p2Lvl === 'Sovereign' || p2Lvl === 'Resilient' ? 70 : 27);
    doc.text(p2Lvl.toUpperCase(), 158, py + 7);

    // Progress Bar
    doc.setFillColor(226, 232, 240);
    doc.rect(25, py + 14, 160, 4, 'F');
    doc.setFillColor(cAccent[0], cAccent[1], cAccent[2]);
    doc.rect(25, py + 14, (scores.asset / 10) * 160, 4, 'F');

    // Interpretation copy
    doc.setTextColor(cSecondary[0], cSecondary[1], cSecondary[2]);
    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(9);
    const p2Text = getPillarInterpretation('asset', scores.asset);
    const splitP2 = doc.splitTextToSize(p2Text, 160);
    doc.text(splitP2, 25, py + 24);

    // PILLAR 3: LEVERAGE
    py = 142;
    doc.setFillColor(cLightBg[0], cLightBg[1], cLightBg[2]);
    doc.rect(20, py, 170, 42, 'F');
    doc.rect(20, py, 170, 42, 'S');

    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(cBrandNavy[0], cBrandNavy[1], cBrandNavy[2]);
    doc.text(`PILLAR 3: TIME & SYSTEM LEVERAGE  -  Score: ${scores.leverage} / 10`, 25, py + 8);
    
    // Status Badge background
    const p3Lvl = getPillarLevel(scores.leverage);
    doc.setFillColor(p3Lvl === 'Sovereign' || p3Lvl === 'Resilient' ? 209 : 254, p3Lvl === 'Sovereign' || p3Lvl === 'Resilient' ? 250 : 226, p3Lvl === 'Sovereign' || p3Lvl === 'Resilient' ? 229 : 226);
    doc.rect(155, py + 3, 30, 6, 'F');
    doc.setFontSize(8);
    doc.setTextColor(p3Lvl === 'Sovereign' || p3Lvl === 'Resilient' ? 6 : 153, p3Lvl === 'Sovereign' || p3Lvl === 'Resilient' ? 95 : 27, p3Lvl === 'Sovereign' || p3Lvl === 'Resilient' ? 70 : 27);
    doc.text(p3Lvl.toUpperCase(), 158, py + 7);

    // Progress Bar
    doc.setFillColor(226, 232, 240);
    doc.rect(25, py + 14, 160, 4, 'F');
    doc.setFillColor(cAccent[0], cAccent[1], cAccent[2]);
    doc.rect(25, py + 14, (scores.leverage / 10) * 160, 4, 'F');

    // Interpretation copy
    doc.setTextColor(cSecondary[0], cSecondary[1], cSecondary[2]);
    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(9);
    const p3Text = getPillarInterpretation('leverage', scores.leverage);
    const splitP3 = doc.splitTextToSize(p3Text, 160);
    doc.text(splitP3, 25, py + 24);

    // Narrative analysis box for first 3 pillars
    doc.setFillColor(241, 245, 249);
    doc.rect(20, 194, 170, 68, 'F');
    doc.rect(20, 194, 170, 68, 'S');
    
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(cBrandNavy[0], cBrandNavy[1], cBrandNavy[2]);
    doc.text('SYSTEMS ARCHITECT OBSERVATIONS (INCOME, ASSETS, LEVERAGE)', 25, 202);

    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(cSecondary[0], cSecondary[1], cSecondary[2]);

    const blockText1 = `Your score shows that while you may earn, your income relies on high active friction (your physical presence or one-platform concentration). In the traditional banking framework, your assets sit entirely in standard bank repositories, rendering them highly suspect to freezing under sudden macroeconomic legislative pivots. Integrating hard reserves (outside standard domestic accounts) is vital. Leveraging AI and custom workflow systems constitutes your fastest path to reclaim active working hours, reducing active trade of physical hours.`;
    const splitBlock1 = doc.splitTextToSize(blockText1, 160);
    doc.text(splitBlock1, 25, 210);

    // Footer Page 2
    doc.setDrawColor(226, 232, 240);
    doc.line(20, 275, 190, 275);
    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(cGrey[0], cGrey[1], cGrey[2]);
    doc.text('CONFIDENTIAL | FREEDOM ARCHITECTURE AI AUDIT REPORT', 20, 281);
    doc.text('PAGE 2 OF 3', 175, 281);

    // --- PAGE 3: PILLARS 4 & 5 + PERSONALIZATION & VSL CTA ---
    doc.addPage();

    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(14);
    doc.setTextColor(cBrandNavy[0], cBrandNavy[1], cBrandNavy[2]);
    doc.text('INDIVIDUAL PILLAR AUDIT DEEP-DIVE (CONT.)', 20, 25);

    // PILLAR 4: PLATFORM RISK
    py = 35;
    doc.setFillColor(cLightBg[0], cLightBg[1], cLightBg[2]);
    doc.rect(20, py, 170, 42, 'F');
    doc.setDrawColor(226, 232, 240);
    doc.rect(20, py, 170, 42, 'S');

    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(cBrandNavy[0], cBrandNavy[1], cBrandNavy[2]);
    doc.text(`PILLAR 4: PLATFORM REDUNDANCY  -  Score: ${scores.platform} / 10`, 25, py + 8);
    
    // Status Badge background
    const p4Lvl = getPillarLevel(scores.platform);
    doc.setFillColor(p4Lvl === 'Sovereign' || p4Lvl === 'Resilient' ? 209 : 254, p4Lvl === 'Sovereign' || p4Lvl === 'Resilient' ? 250 : 226, p4Lvl === 'Sovereign' || p4Lvl === 'Resilient' ? 229 : 226);
    doc.rect(155, py + 3, 30, 6, 'F');
    doc.setFontSize(8);
    doc.setTextColor(p4Lvl === 'Sovereign' || p4Lvl === 'Resilient' ? 6 : 153, p4Lvl === 'Sovereign' || p4Lvl === 'Resilient' ? 95 : 27, p4Lvl === 'Sovereign' || p4Lvl === 'Resilient' ? 70 : 27);
    doc.text(p4Lvl.toUpperCase(), 158, py + 7);

    // Progress Bar
    doc.setFillColor(226, 232, 240);
    doc.rect(25, py + 14, 160, 4, 'F');
    doc.setFillColor(cAccent[0], cAccent[1], cAccent[2]);
    doc.rect(25, py + 14, (scores.platform / 10) * 160, 4, 'F');

    // Interpretation copy
    doc.setTextColor(cSecondary[0], cSecondary[1], cSecondary[2]);
    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(9);
    const p4Text = getPillarInterpretation('platform', scores.platform);
    const splitP4 = doc.splitTextToSize(p4Text, 160);
    doc.text(splitP4, 25, py + 24);

    // PILLAR 5: OPTIONS
    py = 85;
    doc.setFillColor(cLightBg[0], cLightBg[1], cLightBg[2]);
    doc.rect(20, py, 170, 42, 'F');
    doc.rect(20, py, 170, 42, 'S');

    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(cBrandNavy[0], cBrandNavy[1], cBrandNavy[2]);
    doc.text(`PILLAR 5: STRATEGIC OPTIONS  -  Score: ${scores.options} / 10`, 25, py + 8);
    
    // Status Badge background
    const p5Lvl = getPillarLevel(scores.options);
    doc.setFillColor(p5Lvl === 'Sovereign' || p5Lvl === 'Resilient' ? 209 : 254, p5Lvl === 'Sovereign' || p5Lvl === 'Resilient' ? 250 : 226, p5Lvl === 'Sovereign' || p5Lvl === 'Resilient' ? 229 : 226);
    doc.rect(155, py + 3, 30, 6, 'F');
    doc.setFontSize(8);
    doc.setTextColor(p5Lvl === 'Sovereign' || p5Lvl === 'Resilient' ? 6 : 153, p5Lvl === 'Sovereign' || p5Lvl === 'Resilient' ? 95 : 27, p5Lvl === 'Sovereign' || p5Lvl === 'Resilient' ? 70 : 27);
    doc.text(p5Lvl.toUpperCase(), 158, py + 7);

    // Progress Bar
    doc.setFillColor(226, 232, 240);
    doc.rect(25, py + 14, 160, 4, 'F');
    doc.setFillColor(cAccent[0], cAccent[1], cAccent[2]);
    doc.rect(25, py + 14, (scores.options / 10) * 160, 4, 'F');

    // Interpretation copy
    doc.setTextColor(cSecondary[0], cSecondary[1], cSecondary[2]);
    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(9);
    const p5Text = getPillarInterpretation('options', scores.options);
    const splitP5 = doc.splitTextToSize(p5Text, 160);
    doc.text(splitP5, 25, py + 24);

    // SOVEREIGNTY NARRATIVE DEEP-DIVE
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(cBrandNavy[0], cBrandNavy[1], cBrandNavy[2]);
    doc.text('SOVEREIGN REDUNDANCY AND ACTION REPORT', 20, 137);

    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(cSecondary[0], cSecondary[1], cSecondary[2]);

    let specComm = '';
    if (hasBitcoin) {
      specComm += '• You hold hard reserves (Bitcoin/crypto/gold) outside traditional accounts. Your priority is transitioning these from exchange storage into secure, non-custodial multi-signature vaults.\n';
    } else {
      specComm += '• You currently maintain 100% exposure within the legacy state-controlled banking system. Establishing a secure hard-asset sovereign reserve (off-system) should be initiated immediately.\n';
    }

    if (usesAI) {
      specComm += '• You have integrated AI tools, but they operate primarily as tactical helpers. You must transition your team and workflows into structured automated pipelines that generate leverage without active management.\n';
    } else {
      specComm += '• Your operations lack AI automated systems. This is an unnecessary platform tax on your time. Implementing core automation will rapidly reclaim several high-value hours each week.\n';
    }

    // Bracket based analysis
    if (contactInfo.monthlyIncome === 'under $2k' || contactInfo.monthlyIncome === '$2k-$5k') {
      specComm += '• Income focus: At your current cashflow tier (<$5k/mo), your prime directive is high-leverage business model generation rather than legal entity structures. Focus purely on scaling time-independent client generation.';
    } else if (contactInfo.monthlyIncome === '$5k-$10k' || contactInfo.monthlyIncome === '$10k-$20k') {
      specComm += '• Transition zone: You earn healthy baseline income but trade active focus hours to maintain it. Transitioning into digital systems asset structure is essential to hedge against personal burnouts.';
    } else {
      specComm += '• Premium asset posture: Generating significant scale (>$20k/mo) necessitates advanced legal redundancies, international bank routing, and specialized tax hedges immediately to prevent massive systemic vulnerabilities.';
    }

    const splitSpec = doc.splitTextToSize(specComm, 170);
    doc.text(splitSpec, 20, 143);

    // Call To Action Box (VSL Briefing)
    doc.setFillColor(11, 25, 44); // Solid navy dark card
    doc.rect(20, 192, 170, 68, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(11);
    doc.text('CRITICAL NEXT STEP: ACCUMULATING TRUE SOVEREIGNTY', 25, 200);

    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(226, 232, 240);

    const ctaBlurb = `To help you resolve the vulnerabilities highlighted in your ${lowestPillar.name} score, we have recorded an exclusive, highly structured masterclass training. This briefing contains the exact blueprint to transition your income and asset structures away from systemic risk into an autonomous architecture.\n\nClick the button in your dashboard or type the following address into your web browser to gain private access:`;
    const splitCtaBlurb = doc.splitTextToSize(ctaBlurb, 160);
    doc.text(splitCtaBlurb, 25, 208);

    doc.setTextColor(20, 184, 166); // Teal accent text
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.text('ACCESS LINK: https://freedom-architecture.com/vsl-briefing', 25, 246);

    // Footer Page 3
    doc.setDrawColor(226, 232, 240);
    doc.line(20, 275, 190, 275);
    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(cGrey[0], cGrey[1], cGrey[2]);
    doc.text('CONFIDENTIAL | FREEDOM ARCHITECTURE AI AUDIT REPORT', 20, 281);
    doc.text('PAGE 3 OF 3', 175, 281);

    // Save File
    doc.save(`Freedom_Architecture_Audit_${contactInfo.firstName}.pdf`);
  };

  // --- RENDERS ---

  return (
    <div id="app-root" className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-[#f2a113] selection:text-white antialiased">
      
      {/* HEADER BAR */}
      <header id="nav-header" className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-slate-950 text-white p-2 rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-[#f2a113]" />
            </div>
            <div>
              <span className="font-bold text-slate-950 text-base tracking-tight block">FREEDOM ARCHITECTURE</span>
              <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider block -mt-1">AI SYSTEMS AUDIT</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-50 text-[#f2a113] border border-amber-200/50">
              <Activity className="w-3.5 h-3.5 mr-1 animate-pulse" />
              Sovereign Engine Live
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        
        {/* STEP 1: HOMEPAGE */}
        {step === 'home' && (
          <div id="view-home" className="max-w-3xl mx-auto text-center py-4 sm:py-8">
            <div className="inline-flex items-center justify-center space-x-2 bg-slate-100 text-slate-800 rounded-full px-4 py-1.5 mb-6 border border-slate-200">
              <span className="w-2 h-2 rounded-full bg-[#f2a113] animate-pulse"></span>
              <span className="text-xs font-semibold tracking-wide uppercase font-mono">Micro-SaaS Diagnostic Audit</span>
            </div>
            
            {/* EXACT COPY INSTRUCTIONS */}
            <p className="text-slate-600 text-sm sm:text-base font-medium max-w-2xl mx-auto leading-relaxed mb-4">
              For entrepreneurs and serious action-takers who want to build more income, sovereign assets, leverage and options.
            </p>
            
            <h1 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight leading-none mb-6">
              The Freedom Architecture Assessment
            </h1>

            <h2 className="text-xl sm:text-2xl font-bold text-slate-800 max-w-2xl mx-auto leading-snug mb-8">
              Are you actually building real freedom and autonomy, or just collecting scattered pieces?
            </h2>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm text-left mb-8">
              <p className="text-slate-700 text-base sm:text-lg leading-relaxed mb-6">
                You may already have pieces in place… income, crypto, assets, AI tools, structures, systems, maybe even a business.
              </p>
              <p className="text-slate-900 font-bold text-base sm:text-lg leading-relaxed mb-6">
                But pieces are not the same as architecture.
              </p>
              <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
                Take the 60-second assessment to identify where your current setup is strongest, where it may still be exposed, and what your next move should be.
              </p>
            </div>

            {/* THREE SUB-BULLETS */}
            <div className="grid grid-cols-3 gap-2 max-w-md mx-auto mb-10 text-center font-mono text-xs sm:text-sm text-slate-600">
              <div className="bg-slate-100 border border-slate-200 rounded-lg py-2 px-1">60-second analysis</div>
              <div className="bg-slate-100 border border-slate-200 rounded-lg py-2 px-1">No credit card</div>
              <div className="bg-slate-100 border border-slate-200 rounded-lg py-2 px-1">Instant results</div>
            </div>

            <button
              id="btn-start-assessment"
              onClick={handleStart}
              className="inline-flex items-center justify-center bg-slate-950 hover:bg-slate-800 text-white font-bold text-lg px-8 py-4 rounded-xl shadow-md transition-all duration-150 group"
            >
              Start Assessment
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        )}

        {/* STEP 2: CONTACT CAPTURE (MANDATORY FIRST) */}
        {step === 'contact' && (
          <div id="view-contact" className="max-w-md mx-auto">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
              <h2 className="text-2xl font-black text-slate-950 tracking-tight mb-2">Initialize Your Audit File</h2>
              <p className="text-slate-500 text-sm mb-6">Your personal contact data is secured and is required to calculate the sovereign benchmark indicators.</p>

              <form onSubmit={handleContactSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">First Name</label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alexis"
                      value={contactInfo.firstName}
                      onChange={e => setContactInfo({ ...contactInfo, firstName: e.target.value })}
                      className={`w-full bg-slate-50 border ${contactErrors.firstName ? 'border-red-500' : 'border-slate-200'} rounded-xl py-3 pl-10 pr-4 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-950 focus:bg-white`}
                    />
                  </div>
                  {contactErrors.firstName && <p className="text-xs text-red-500 mt-1 font-mono">First name is required</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">Last Name</label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Vance"
                      value={contactInfo.lastName}
                      onChange={e => setContactInfo({ ...contactInfo, lastName: e.target.value })}
                      className={`w-full bg-slate-50 border ${contactErrors.lastName ? 'border-red-500' : 'border-slate-200'} rounded-xl py-3 pl-10 pr-4 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-950 focus:bg-white`}
                    />
                  </div>
                  {contactErrors.lastName && <p className="text-xs text-red-500 mt-1 font-mono">Last name is required</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">Best Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                    <input
                      type="email"
                      required
                      placeholder="alexis@domain.com"
                      value={contactInfo.email}
                      onChange={e => setContactInfo({ ...contactInfo, email: e.target.value })}
                      className={`w-full bg-slate-50 border ${contactErrors.email ? 'border-red-500' : 'border-slate-200'} rounded-xl py-3 pl-10 pr-4 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-950 focus:bg-white`}
                    />
                  </div>
                  {contactErrors.email && <p className="text-xs text-red-500 mt-1 font-mono">Please enter a valid email address</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">Monthly Income Baseline</label>
                  <div className="relative">
                    <DollarSign className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                    <select
                      required
                      value={contactInfo.monthlyIncome}
                      onChange={e => setContactInfo({ ...contactInfo, monthlyIncome: e.target.value })}
                      className={`w-full bg-slate-50 border ${contactErrors.monthlyIncome ? 'border-red-500' : 'border-slate-200'} rounded-xl py-3 pl-10 pr-4 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-950 focus:bg-white appearance-none cursor-pointer`}
                    >
                      <option value="">Select current income tier...</option>
                      <option value="under $2k">under $2k</option>
                      <option value="$2k-$5k">$2k-$5k</option>
                      <option value="$5k-$10k">$5k-$10k</option>
                      <option value="$10k-$20k">$10k-$20k</option>
                      <option value="$20k-$30k">$20k-$30k</option>
                      <option value="$30k+">$30k+</option>
                    </select>
                  </div>
                  {contactErrors.monthlyIncome && <p className="text-xs text-red-500 mt-1 font-mono">Please select your monthly income baseline</p>}
                </div>

                <button
                  id="btn-submit-contact"
                  type="submit"
                  className="w-full bg-slate-950 hover:bg-slate-800 text-white font-bold py-3.5 rounded-xl shadow-sm transition-all text-sm mt-2 flex items-center justify-center group"
                >
                  Continue to Assessment
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </div>
          </div>
        )}

        {/* STEP 3: ASSESSMENT FLOW */}
        {step === 'questions' && (
          <div id="view-assessment" className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8">
            
            {/* Sidebar metadata panel */}
            <div className="md:col-span-4 space-y-6">
              <div className="bg-slate-100 border border-slate-200 rounded-2xl p-6">
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block mb-1">Active File</span>
                <p className="font-bold text-slate-900 text-sm truncate">{contactInfo.firstName} {contactInfo.lastName}</p>
                <p className="text-slate-500 text-xs truncate mb-4">{contactInfo.email}</p>
                
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block mb-1">Pillar Scope</span>
                <p className="font-bold text-slate-900 text-sm capitalize flex items-center mb-1">
                  {QUESTIONS[currentQuestionIdx].pillar === 'additional' ? (
                    <>
                      <Zap className="w-4 h-4 mr-1.5 text-[#f2a113]" />
                      Additional Resilience
                    </>
                  ) : (
                    <>
                      <Shield className="w-4 h-4 mr-1.5 text-slate-800" />
                      {QUESTIONS[currentQuestionIdx].pillar} score
                    </>
                  )}
                </p>
                <p className="text-slate-500 text-xs">Evaluating {QUESTIONS[currentQuestionIdx].tag}</p>

                {/* Question progress count */}
                <div className="mt-6 pt-6 border-t border-slate-200">
                  <div className="flex justify-between text-xs font-mono text-slate-500 mb-1.5">
                    <span>PROGRESS</span>
                    <span>{Math.round(((currentQuestionIdx) / QUESTIONS.length) * 100)}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-slate-950 transition-all duration-300"
                      style={{ width: `${((currentQuestionIdx) / QUESTIONS.length) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              {/* Encouragement tip card */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
                <p className="text-xs text-slate-500 leading-relaxed font-mono">
                  &ldquo;This tool operates as a pure architectural filter. Be as authentic as possible to ensure calculations generate high-converting strategic roadmaps.&rdquo;
                </p>
              </div>
            </div>

            {/* Main Question Interface Card */}
            <div className="md:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col justify-between">
              
              <div>
                {/* Question category indicator */}
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-xs font-bold tracking-wider text-slate-400 uppercase">
                    QUESTION {currentQuestionIdx + 1} OF {QUESTIONS.length}
                  </span>
                  <span className="bg-slate-100 text-slate-800 text-[10px] font-bold font-mono uppercase tracking-wider px-2 py-0.5 rounded border border-slate-200">
                    {QUESTIONS[currentQuestionIdx].tag}
                  </span>
                </div>

                {/* Question text */}
                <h3 className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight leading-snug mb-8">
                  {QUESTIONS[currentQuestionIdx].text}
                </h3>

                {/* Option card list */}
                <div className="space-y-4 mb-10">
                  {QUESTIONS[currentQuestionIdx].options.map((opt) => {
                    const isSelected = answers[QUESTIONS[currentQuestionIdx].id] === opt.score;
                    return (
                      <button
                        key={opt.letter}
                        onClick={() => handleOptionSelect(opt.score)}
                        className={`w-full text-left p-5 rounded-xl border transition-all duration-150 flex items-start space-x-4 ${
                          isSelected
                            ? 'bg-slate-950 border-slate-950 text-white shadow-sm'
                            : 'bg-slate-50 border-slate-200 hover:border-slate-400 text-slate-800'
                        }`}
                      >
                        <span className={`w-7 h-7 rounded-lg font-mono text-xs font-bold flex items-center justify-center shrink-0 border ${
                          isSelected 
                            ? 'bg-slate-800 border-slate-700 text-white' 
                            : 'bg-white border-slate-300 text-slate-900'
                        }`}>
                          {opt.letter}
                        </span>
                        <span className="text-sm sm:text-base font-semibold pt-0.5">{opt.text}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Navigation controls footer */}
              <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={handlePrevQuestion}
                  disabled={currentQuestionIdx === 0}
                  className="inline-flex items-center justify-center px-4 py-2 border border-slate-200 hover:border-slate-400 bg-white rounded-xl text-sm font-semibold text-slate-700 transition disabled:opacity-40 disabled:hover:border-slate-200 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-4 h-4 mr-1.5" />
                  Back
                </button>

                {currentQuestionIdx === QUESTIONS.length - 1 ? (
                  <button
                    id="btn-submit-assessment"
                    onClick={handleAssessmentSubmit}
                    disabled={answers[QUESTIONS[currentQuestionIdx].id] === undefined}
                    className="inline-flex items-center justify-center px-6 py-3 bg-[#f2a113] hover:bg-[#d97706] text-slate-950 rounded-xl text-sm font-bold shadow-sm transition disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Generate Audit Report
                    <CheckCircle className="w-4 h-4 ml-1.5" />
                  </button>
                ) : (
                  <button
                    onClick={handleNextQuestion}
                    disabled={answers[QUESTIONS[currentQuestionIdx].id] === undefined}
                    className="inline-flex items-center justify-center px-5 py-2.5 bg-slate-950 hover:bg-slate-800 text-white rounded-xl text-sm font-semibold shadow-sm transition disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Next Question
                    <ChevronRight className="w-4 h-4 ml-1.5" />
                  </button>
                )}
              </div>

            </div>

          </div>
        )}

        {/* STEP 4: DIAGNOSTIC LOADING / CALCULATING SCREEN */}
        {step === 'loading' && (
          <div id="view-loading" className="max-w-xl mx-auto py-16 text-center flex flex-col items-center justify-center min-h-[45vh]">
            {/* Cute Bouncing Yellow Blobs/Characters */}
            <div className="flex items-center justify-center space-x-5 mb-8 h-20">
              {[0, 1, 2].map((index) => (
                <motion.div
                  key={index}
                  className="w-10 h-10 rounded-full bg-[#f2a113] relative shadow-lg"
                  animate={{
                    y: [0, -32, 0],
                    scaleY: [1, 0.75, 1.2, 1],
                    scaleX: [1, 1.25, 0.8, 1],
                  }}
                  transition={{
                    duration: 1.0,
                    repeat: Infinity,
                    delay: index * 0.15,
                    ease: "easeInOut"
                  }}
                >
                  {/* Cute face/eyes on blobs for friendly personality */}
                  <div className="absolute top-3 left-2.5 right-2.5 flex justify-between px-0.5">
                    <span className="w-2 h-2 rounded-full bg-slate-950 block"></span>
                    <span className="w-2 h-2 rounded-full bg-slate-950 block"></span>
                  </div>
                  <div className="w-2.5 h-1.5 bg-slate-950 rounded-full mx-auto mt-4"></div>
                </motion.div>
              ))}
            </div>

            {/* Rotating Loading Text */}
            <div className="h-16 flex items-center justify-center mb-2">
              <AnimatePresence mode="wait">
                <motion.h3
                  key={activeLoadingTextIdx}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                  className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight text-center"
                >
                  {loadingTexts[activeLoadingTextIdx]}
                </motion.h3>
              </AnimatePresence>
            </div>

            <p className="text-slate-500 text-sm max-w-sm mx-auto mb-8 font-medium">
              Mapping answers against systems indicators and security benchmarks...
            </p>

            {/* Progress Bar with Yellow Highlight */}
            <div className="w-full bg-slate-200 rounded-full h-2 mb-8 overflow-hidden max-w-md mx-auto">
              <div className="bg-[#f2a113] h-full transition-all duration-300" style={{ width: `${loadingProgress}%` }}></div>
            </div>

            {/* Micro diagnostic console */}
            <div className="bg-slate-900 rounded-2xl p-5 text-left border border-slate-800 shadow-sm w-full max-w-md mx-auto font-mono text-[10px] text-[#f2a113] space-y-2.5 h-36 overflow-y-auto">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-1">
                <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">DIAGNOSTIC BENCHMARK LOGS</span>
                <span className="text-[#f2a113] font-bold">{loadingProgress}%</span>
              </div>
              {loadingLogs.slice(-3).map((log, idx) => (
                <div key={idx} className="flex items-start space-x-2 opacity-90">
                  <span className="text-slate-600 shrink-0">&gt;&gt;</span>
                  <span className="truncate">{log}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 5: RESULTS DASHBOARD ENGINE */}
        {step === 'results' && (
          <div id="view-results" className="space-y-10">
            
            {/* Visual Sovereignty Chart Dashboard Component */}
            <SovereigntyChart 
              scores={scores}
              currentTier={currentTier}
              firstName={contactInfo.firstName}
            />

            {/* Compact Executive Quick Actions bar */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center space-x-3">
                <span className="w-2.5 h-2.5 rounded-full bg-[#f2a113] animate-pulse"></span>
                <span className="text-xs font-mono font-bold text-slate-700">
                  SYSTEM READY: ACCESS PRIVATE BRIEFING SESSION
                </span>
              </div>
              <div className="flex items-center space-x-3 w-full sm:w-auto">
                <button
                  onClick={() => setStep('vsl')}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center bg-slate-950 hover:bg-slate-800 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition duration-150 shadow-xs cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 mr-1.5 text-[#f2a113] fill-[#f2a113]" />
                  Watch Free Training
                </button>
                <button
                  onClick={handleDownloadPDF}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-bold text-xs px-5 py-2.5 rounded-xl transition duration-150 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 mr-1.5" />
                  Download Report
                </button>
              </div>
            </div>


            {/* BENTO GRID: PILLAR SCORES */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-black text-slate-950 uppercase tracking-tight">Sovereignty Pillar Audits</h3>
                <span className="text-xs font-mono text-slate-500 uppercase">Benchmark target: &ge; 7.5</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                
                {/* Pillar 1 Card */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">PILLAR 1</span>
                        <h4 className="text-base font-bold text-slate-950 tracking-tight">Income Resilience</h4>
                      </div>
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold font-mono ${
                        getPillarLevel(scores.income) === 'Sovereign' || getPillarLevel(scores.income) === 'Resilient'
                          ? 'bg-amber-50 text-[#f2a113] border border-amber-200/50'
                          : 'bg-amber-50 text-amber-800 border border-amber-100'
                      }`}>
                        {getPillarLevel(scores.income)}
                      </span>
                    </div>

                    <div className="flex items-baseline space-x-1.5 mb-3 font-mono">
                      <span className="text-3xl font-black text-slate-900">{scores.income}</span>
                      <span className="text-sm text-slate-400">/ 10</span>
                    </div>

                    {/* Progress slider visually */}
                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden mb-4 border border-slate-200/55">
                      <div className="bg-slate-950 h-full" style={{ width: `${scores.income * 10}%` }}></div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed font-sans bg-slate-50 p-3 rounded-xl border border-slate-200/55">
                    {getPillarInterpretation('income', scores.income)}
                  </p>
                </div>

                {/* Pillar 2 Card */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">PILLAR 2</span>
                        <h4 className="text-base font-bold text-slate-950 tracking-tight">Asset Sovereignty</h4>
                      </div>
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold font-mono ${
                        getPillarLevel(scores.asset) === 'Sovereign' || getPillarLevel(scores.asset) === 'Resilient'
                          ? 'bg-amber-50 text-[#f2a113] border border-amber-200/50'
                          : 'bg-amber-50 text-amber-800 border border-amber-100'
                      }`}>
                        {getPillarLevel(scores.asset)}
                      </span>
                    </div>

                    <div className="flex items-baseline space-x-1.5 mb-3 font-mono">
                      <span className="text-3xl font-black text-slate-900">{scores.asset}</span>
                      <span className="text-sm text-slate-400">/ 10</span>
                    </div>

                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden mb-4 border border-slate-200/55">
                      <div className="bg-slate-950 h-full" style={{ width: `${scores.asset * 10}%` }}></div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed font-sans bg-slate-50 p-3 rounded-xl border border-slate-200/55">
                    {getPillarInterpretation('asset', scores.asset)}
                  </p>
                </div>

                {/* Pillar 3 Card */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">PILLAR 3</span>
                        <h4 className="text-base font-bold text-slate-950 tracking-tight">System Leverage</h4>
                      </div>
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold font-mono ${
                        getPillarLevel(scores.leverage) === 'Sovereign' || getPillarLevel(scores.leverage) === 'Resilient'
                          ? 'bg-amber-50 text-[#f2a113] border border-amber-200/50'
                          : 'bg-amber-50 text-amber-800 border border-amber-100'
                      }`}>
                        {getPillarLevel(scores.leverage)}
                      </span>
                    </div>

                    <div className="flex items-baseline space-x-1.5 mb-3 font-mono">
                      <span className="text-3xl font-black text-slate-900">{scores.leverage}</span>
                      <span className="text-sm text-slate-400">/ 10</span>
                    </div>

                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden mb-4 border border-slate-200/55">
                      <div className="bg-slate-950 h-full" style={{ width: `${scores.leverage * 10}%` }}></div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed font-sans bg-slate-50 p-3 rounded-xl border border-slate-200/55">
                    {getPillarInterpretation('leverage', scores.leverage)}
                  </p>
                </div>

                {/* Pillar 4 Card */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">PILLAR 4</span>
                        <h4 className="text-base font-bold text-slate-950 tracking-tight">Platform Redundancy</h4>
                      </div>
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold font-mono ${
                        getPillarLevel(scores.platform) === 'Sovereign' || getPillarLevel(scores.platform) === 'Resilient'
                          ? 'bg-amber-50 text-[#f2a113] border border-amber-200/50'
                          : 'bg-amber-50 text-amber-800 border border-amber-100'
                      }`}>
                        {getPillarLevel(scores.platform)}
                      </span>
                    </div>

                    <div className="flex items-baseline space-x-1.5 mb-3 font-mono">
                      <span className="text-3xl font-black text-slate-900">{scores.platform}</span>
                      <span className="text-sm text-slate-400">/ 10</span>
                    </div>

                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden mb-4 border border-slate-200/55">
                      <div className="bg-slate-950 h-full" style={{ width: `${scores.platform * 10}%` }}></div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed font-sans bg-slate-50 p-3 rounded-xl border border-slate-200/55">
                    {getPillarInterpretation('platform', scores.platform)}
                  </p>
                </div>

                {/* Pillar 5 Card */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">PILLAR 5</span>
                        <h4 className="text-base font-bold text-slate-950 tracking-tight">Strategic Options</h4>
                      </div>
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold font-mono ${
                        getPillarLevel(scores.options) === 'Sovereign' || getPillarLevel(scores.options) === 'Resilient'
                          ? 'bg-amber-50 text-[#f2a113] border border-amber-200/50'
                          : 'bg-amber-50 text-amber-800 border border-amber-100'
                      }`}>
                        {getPillarLevel(scores.options)}
                      </span>
                    </div>

                    <div className="flex items-baseline space-x-1.5 mb-3 font-mono">
                      <span className="text-3xl font-black text-slate-900">{scores.options}</span>
                      <span className="text-sm text-slate-400">/ 10</span>
                    </div>

                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden mb-4 border border-slate-200/55">
                      <div className="bg-slate-950 h-full" style={{ width: `${scores.options * 10}%` }}></div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed font-sans bg-slate-50 p-3 rounded-xl border border-slate-200/55">
                    {getPillarInterpretation('options', scores.options)}
                  </p>
                </div>

                {/* Additional Resilience Checks Card */}
                <div className="bg-slate-950 border border-slate-900 text-white rounded-2xl p-6 shadow-xs flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-[#f2a113] uppercase tracking-wider block mb-4">ADDITIONAL AUDIT INDICATORS</span>
                    
                    <div className="space-y-4 mb-6">
                      <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                        <span className="text-xs text-slate-400 font-medium">Hard Reserves (BTC/Gold/Silver)</span>
                        <span className={`text-xs font-bold font-mono uppercase ${hasBitcoin ? 'text-[#f2a113]' : 'text-amber-400'}`}>
                          {hasBitcoin ? 'YES (Sovereign)' : 'NO (Exposed)'}
                        </span>
                      </div>

                      <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                        <span className="text-xs text-slate-400 font-medium">Smart AI Utilization</span>
                        <span className={`text-xs font-bold font-mono uppercase ${usesAI ? 'text-[#f2a113]' : 'text-amber-400'}`}>
                          {usesAI ? 'YES (Leveraged)' : 'NO (Taxed)'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-400 italic leading-relaxed font-mono">
                    &ldquo;Real sovereign setups demand holding resources off-system (hard crypto assets) and deploying automation pipelines rather than trading physical time.&rdquo;
                  </p>
                </div>

              </div>
            </div>

            {/* DEEP PERSONALIZATION ANALYSIS (MANDATORY) */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
              <h3 className="text-lg font-black text-slate-950 uppercase tracking-tight mb-4">Systems Architect Observation File</h3>
              
              <div className="space-y-4 text-slate-700 text-sm sm:text-base leading-relaxed">
                <p>
                  Hello <span className="font-bold text-slate-950">{contactInfo.firstName}</span>, based on your calculated sovereign baseline score of <span className="font-bold text-slate-950">{scores.total}</span> (<span className="text-[#f2a113] font-bold">{currentTier.name}</span>), your setup right now represents a highly vulnerable architectural configuration. 
                </p>
                
                <p className="border-l-4 border-slate-900 pl-4 my-4 font-medium text-slate-900 italic">
                  &ldquo;Your primary systemic bottleneck resides within your <span className="text-[#f2a113] font-bold">{lowestPillar.name}</span>, which scores only {lowestPillar.val}/10. This is your single biggest weak spot.&rdquo;
                </p>

                {/* Crypto personalization */}
                {hasBitcoin ? (
                  <p>
                    <strong>On Asset Sovereignty:</strong> Holding Bitcoin or other hard crypto assets outside of the standard system provides an essential protection cushion. However, to maximize this, ensure these remain entirely in secure, cold-custody multi-signature systems rather than centralized custodial exchanges that present significant bank-freeze exposure.
                  </p>
                ) : (
                  <p>
                    <strong>On Asset Sovereignty:</strong> You currently hold 100% of your net capital within traditional state-controlled bank accounts. At a systems design level, this constitutes extreme platform exposure. Establishing a minor hard-asset reserve (entirely outside of standard checking files) is your highest-priority defensive action.
                  </p>
                )}

                {/* AI automation personalization */}
                {usesAI ? (
                  <p>
                    <strong>On Workflow Leverage:</strong> Utilizing AI in parts of your day is a valuable habit, but current configurations operate purely as active tools. To cross into true sovereign leverage, we must systematize these, transferring them into hands-off automation pipelines that maintain income streams without consuming active focus blocks.
                  </p>
                ) : (
                  <p>
                    <strong>On Workflow Leverage:</strong> Trading 100% manual effort to produce income represents a massive platform tax. Deploying core automation processes represents the single fastest path to reclaim active working hours, which can then be reinvested back into establishing your sovereign options.
                  </p>
                )}

                {/* Income bracket personalization */}
                {contactInfo.monthlyIncome === 'under $2k' || contactInfo.monthlyIncome === '$2k-$5k' ? (
                  <p>
                    <strong>Strategic Pivot:</strong> With a baseline income within the {contactInfo.monthlyIncome} bracket, your optimal move is not complex corporate tax optimization or offshore shell structures. You must focus 100% of your energy on expanding system leverage, establishing automatic client conversion systems, and decoupling your direct hours from cashflow.
                  </p>
                ) : contactInfo.monthlyIncome === '$5k-$10k' || contactInfo.monthlyIncome === '$10k-$20k' ? (
                  <p>
                    <strong>Strategic Pivot:</strong> At your level of scale ({contactInfo.monthlyIncome}), you represent a high-value system builder. However, trading hours for capital keeps you heavily exposed to health or structural burnouts. Setting up automated digital assets and diversifying payments processing should be initiated this month.
                  </p>
                ) : (
                  <p>
                    <strong>Strategic Pivot:</strong> At your premium cashflow scale ({contactInfo.monthlyIncome}), your primary objective is defensive structure and redundancy. Having singular concentration in one traditional merchant gateway (like Stripe or PayPal) or single domestic accounts means a singular platform decision could immediately compromise your business operations overnight.
                  </p>
                )}
              </div>
            </div>

            {/* SINGLE HIGH-CONVERTING CTA BLOCK */}
            <div className="bg-slate-950 text-white rounded-2xl p-6 sm:p-10 shadow-md border border-slate-900 text-center space-y-6">
              <div className="max-w-2xl mx-auto space-y-4">
                <span className="text-[#f2a113] font-mono text-xs font-bold tracking-widest uppercase">CRITICAL SYSTEM RESOLUTION</span>
                <h3 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
                  Access the Sovereign Architect Briefing Session
                </h3>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  We have mapped your exact profile answers to build a clear, step-by-step structural resolution roadmap. This session covers the exact architecture necessary to transition your active setup into a resilient sovereign framework.
                </p>
                <p className="text-slate-400 text-xs sm:text-sm italic font-mono">
                  {currentTier.ctaSubtext}
                </p>
              </div>

              <div>
                <button
                  onClick={() => setStep('vsl')}
                  className="inline-flex items-center justify-center bg-[#f2a113] hover:bg-[#d97706] text-slate-950 font-black text-base sm:text-lg px-8 py-4 rounded-xl shadow-md transition-all duration-150 group"
                >
                  Watch the Free Training
                  <Play className="w-5 h-5 ml-2 fill-slate-950" />
                </button>
              </div>
            </div>

          </div>
        )}

        {/* STEP 6: EXCLUSIVE HIGH-CONVERTING VSL PAGE */}
        {step === 'vsl' && (
          <VslSection 
            onBack={() => setStep('results')}
            firstName={contactInfo.firstName}
            lastName={contactInfo.lastName}
            totalScore={scores.total}
          />
        )}


      </main>

      {/* FOOTER GENERAL */}
      <footer id="app-footer" className="bg-white border-t border-slate-200 mt-20 py-8 text-center text-xs text-slate-500 space-y-1">
        <p>&copy; {new Date().getFullYear()} Freedom Architecture AI. All sovereign rights reserved.</p>
        <p>Premium System Diagnostic Audit Module &bull; Version 1.10.4</p>
      </footer>

    </div>
  );
}
