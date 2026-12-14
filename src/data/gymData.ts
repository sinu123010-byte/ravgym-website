export interface UnifiedPlanItem {
  id: string;
  row: 'Membership' | 'Special Programs';
  name: string;
  price: string;
  period?: string;
  badge?: string;
  subtitle: string;
  features: string[];
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: 'Strength Floor' | 'Bench & Machines' | 'Members & Coaching';
  caption: string;
  src: string;
  alt: string;
  objectPosition?: string;
}

export interface TransformationCase {
  id: string;
  memberName: string;
  ageAndTrack: string;
  timeframe: string;
  headlineMetric: string;
  beforeStats: {
    weight: string;
    waist: string;
    strength: string;
    note: string;
  };
  afterStats: {
    weight: string;
    waist: string;
    strength: string;
    note: string;
  };
  trendPoints: number[];
}

export interface MemberTestimonial {
  id: string;
  name: string;
  role: string;
  planUsed: string;
  outcomeMetric: string;
  quote: string;
}

export interface TrainerCard {
  id: string;
  name: string;
  role: string;
  experience?: string;
  specialty: string;
  specialtiesList?: string[];
  photoSrc?: string;
  photoAlt?: string;
}

export const GYM_CONTACT = {
  brandName: 'RAV GYM',
  ownerName: 'Kushagra Ardhendu',
  ownerNameUpper: 'KUSHAGRA ARDHENDU',
  headerOwnerLine: 'By: Kushagra Ardhendu',
  tagline: 'Your Transformation Starts Here',
  slogan: 'NO EXCUSE, JUST RESULTS',
  destinationTagline: "Gorakhpur's Premium Fitness Destination",
  addressLine: '104 G, Vikas Nagar, Near Khaitan Hospital, Gorakhpur',
  fullAddress:
    '104 G, Vikas Nagar Colony, Near Khaitan Hospital, Gorakhpur, Uttar Pradesh 273007',
  mapSearchQuery: 'RAV GYM, Vikas Nagar, Gorakhpur',
  mapCoordinates: {lat: 26.8002427, lng: 83.3574087},
  phoneDisplay: '7007862140',
  phoneFormatted: '+91 70078 62140',
  phoneHref: 'tel:+917007862140',
  whatsappNumber: '917007862140',
  email: 'ravgymbykushagraardhendu@gmail.com',
  emailHref: 'mailto:ravgymbykushagraardhendu@gmail.com',
  instagramHandle: '@ravgym1513',
  instagramUrl: 'https://www.instagram.com/ravgym1513',
  mapsDirectionsUrl: 'https://maps.app.goo.gl/wnK8kRDezSdeZpQx9',
};

export const GYM_TIMINGS = {
  morning: '5:00 AM - 10:00 AM',
  evening: '4:00 PM - 9:00 PM',
  sunday: '6:00 AM - 10:00 AM',
};

export const REAL_STATS = [
  {
    id: 'members',
    target: 100,
    suffix: '+',
    label: 'Active Members',
    detail: 'Training consistently across morning & evening batches',
  },
  {
    id: 'trainers',
    target: 2,
    suffix: '',
    label: 'Expert Trainers',
    detail: 'Hands-on floor coaching by Kushagra Ardhendu & Prince Singh',
  },
  {
    id: 'trust',
    target: 2,
    suffix: '+',
    label: 'Years of Trust',
    detail: 'Trusted strength & transformation community in Vikas Nagar',
  },
];

// Strictly ONLY these 9 Plans (5 Membership + 4 Special Programs). Fitness & Assessment Services deleted.
export const UNIFIED_PLANS: UnifiedPlanItem[] = [
  // Membership Plans
  {
    id: 'plan-day-pass',
    row: 'Membership',
    name: 'Day Pass / Trial',
    price: '₹100',
    period: '/ Day',
    subtitle: 'Full-Floor Single Session Trial Pass',
    features: [
      'Full Gym & Cardio Floor Access',
      '1-Day Guided Strength Session',
      'Equipment & Facility Walkthrough',
      'Trainer Form Check Included',
    ],
  },
  {
    id: 'plan-basic',
    row: 'Membership',
    name: 'Basic Plan',
    price: '₹1,599',
    period: '/ Month',
    subtitle: 'Full Gym & Strength Floor Access',
    features: [
      'Full Gym Equipment Access',
      'Strength & Cardio Training',
      'Floor Coaching Support',
      'Morning, Evening & Sunday Batches',
    ],
  },
  {
    id: 'plan-transformation',
    row: 'Membership',
    name: 'Transformation Plan',
    price: '₹4,199',
    period: '/ 3 Months',
    badge: 'BEST SELLER',
    subtitle: 'Steady Strength & Fat Loss Momentum',
    features: [
      'Full Gym & Cardio Access',
      'Structured Workout Split Guidance',
      'BMI & Progress Check-Ins',
      'Save Over Monthly Billing',
    ],
  },
  {
    id: 'plan-premium',
    row: 'Membership',
    name: 'Premium Fitness Plan',
    price: '₹7,499',
    period: '/ 6 Months',
    subtitle: 'Serious Body Recomposition & Muscle Gain',
    features: [
      'Full Gym & Free Weights Access',
      'Customized Workout Split Plan',
      'Exercise Form Correction Support',
      'Lower Effective Monthly Cost',
    ],
  },
  {
    id: 'plan-1-year',
    row: 'Membership',
    name: '1 Year Plan',
    price: '₹13,000',
    period: '/ Year',
    badge: 'BEST VALUE',
    subtitle: 'Serious Body Recomposition & Muscle Gain',
    features: [
      'Full Gym & Free Weights Access',
      'Customized Workout Split Plan',
      'Exercise Form Correction Support',
      'Lower Effective Monthly Cost',
    ],
  },

  // Special Programs
  {
    id: 'prog-athletic',
    row: 'Special Programs',
    name: 'Athletic Conditioning Program',
    price: '₹4,000',
    subtitle: 'Speed, Power & Explosive Sports Conditioning',
    features: [
      'Plyometric & Agility Drills',
      'Power-Based Strength Work',
      'Speed & Velocity Conditioning',
      'Ideal for Sports Athletes',
    ],
  },
  {
    id: 'prog-pt',
    row: 'Special Programs',
    name: 'Personal Training',
    price: '₹5,000 / Month',
    subtitle: 'Dedicated 1-on-1 Coaching & Accountability',
    features: [
      'One-to-One Supervised Workouts',
      'Custom Workout + Diet Guidance',
      'Strict Rep & Form Correction',
      'Fast, Measurable Progress',
    ],
  },
  {
    id: 'prog-pt-person',
    row: 'Special Programs',
    name: 'Personal Training (Per Person)',
    price: '₹5,000 / Month',
    subtitle: 'Semi-Private Focused Coaching Session',
    features: [
      'Per-Person Custom Progression',
      'Strength & Fat Loss Focus',
      'Coach Spot & Load Tracking',
      'Consistent Weekly Reviews',
    ],
  },
  {
    id: 'prog-physio',
    row: 'Special Programs',
    name: 'Physiotherapy & Injury Rehabilitation',
    price: '₹1,000',
    subtitle: 'Mobility, Form Recovery & Safe Lifting',
    features: [
      'Joint Mobility & Stability Assessment',
      'Post-Injury Rehab Drills',
      'Safe Lifting Mechanics Correction',
      'Pain-Free Strength Return',
    ],
  },
];

// Strictly ONLY these 9 Plans for ContactSection enquiry dropdown
export const MEMBERSHIP_PLANS = [
  {id: 'day-pass', name: 'Day Pass / Trial', duration: '1 Day', price: '₹100'},
  {id: 'basic', name: 'Basic Plan', duration: '1 Month', price: '₹1,599'},
  {
    id: 'transformation',
    name: 'Transformation Plan (BEST SELLER)',
    duration: '3 Months',
    price: '₹4,199',
  },
  {
    id: 'premium',
    name: 'Premium Fitness Plan',
    duration: '6 Months',
    price: '₹7,499',
  },
  {
    id: 'yearly',
    name: '1 Year Plan (BEST VALUE)',
    duration: '1 Year',
    price: '₹13,000',
  },
  {
    id: 'athletic',
    name: 'Athletic Conditioning Program',
    duration: 'Program',
    price: '₹4,000',
  },
  {
    id: 'personal-training',
    name: 'Personal Training',
    duration: 'Per Month',
    price: '₹5,000 / Month',
  },
  {
    id: 'personal-training-person',
    name: 'Personal Training (Per Person)',
    duration: 'Per Month',
    price: '₹5,000 / Month',
  },
  {
    id: 'physio',
    name: 'Physiotherapy & Injury Rehabilitation',
    duration: 'Program',
    price: '₹1,000',
  },
];

// Exactly 2 Trainers — No 3rd trainer added
export const TRAINER_CARDS: TrainerCard[] = [
  {
    id: 'trainer-1',
    name: 'Kushagra Ardhendu',
    role: 'Head Coach & Founder',
    experience: '8+ Years Experience',
    specialty:
      'Certified Fitness Trainer, Fat Loss Specialist, Certified Nutritionist & Functional Training Expert',
    specialtiesList: [
      'Certified Fitness Trainer',
      'Fat Loss Specialist',
      'Certified Nutritionist',
      'Functional Training Expert',
    ],
    photoSrc: '/assets/aistudio/IMG-20261211-WA0098_8fd18c2e.jpg',
    photoAlt: 'Kushagra Ardhendu - Head Coach and Founder at RAV GYM Gorakhpur',
  },
  {
    id: 'trainer-prince',
    name: 'Prince Singh',
    role: 'Head Trainer - RAV GYM',
    specialty:
      'Certified Fitness Trainer, Fat Loss Specialist, Certified Nutritionist, Functional Training Expert & AEC Certified',
    specialtiesList: [
      'Certified Fitness Trainer',
      'Fat Loss Specialist',
      'Certified Nutritionist',
      'Functional Training Expert',
      'AEC Certified',
    ],
  },
];

export const TIMINGS_SCHEDULE = {
  morning: {
    label: 'Morning · 5:00 AM - 10:00 AM',
    hours: '5:00 AM - 10:00 AM',
    summary:
      'High-energy morning iron hours for fat loss, strength splits, and athletic conditioning.',
    slots: [
      {time: '5:00 AM - 7:00 AM', focus: 'Early Iron & Strength Morning Batch'},
      {time: '7:00 AM - 8:30 AM', focus: 'General Floor, Cardio & Guided Form'},
      {time: '8:30 AM - 10:00 AM', focus: 'Personal Training & Mobility Sessions'},
    ],
  },
  evening: {
    label: 'Evening · 4:00 PM - 9:00 PM',
    hours: '4:00 PM - 9:00 PM',
    summary:
      'Full evening coaching window for students, working professionals, and serious lifters.',
    slots: [
      {time: '4:00 PM - 5:30 PM', focus: 'Beginners, Students & Athletic Drills'},
      {time: '5:30 PM - 7:30 PM', focus: 'Peak Muscle Building & Transformation Batch'},
      {time: '7:30 PM - 9:00 PM', focus: 'Strength, Cardio & Late-Evening Training'},
    ],
  },
  sunday: {
    label: 'Sunday · 6:00 AM - 10:00 AM',
    hours: '6:00 AM - 10:00 AM',
    summary:
      'Open on Sundays for makeup workouts, heavy compound sessions, and mobility drills.',
    slots: [
      {time: '6:00 AM - 8:00 AM', focus: 'Sunday Morning Strength & Conditioning'},
      {time: '8:00 AM - 10:00 AM', focus: 'Active Recovery, Stretching & Form Check'},
    ],
  },
};

export const TERMS_AND_CONDITIONS = [
  'Fees Are Non-Refundable',
  'Fees Are Non-Transferable',
  'Fees Are Non-Adjustable',
  'Fees Are Fixed & Non-Negotiable',
  'Membership Cannot Be Frozen for Any Reason',
];

export const TRANSFORMATIONS: TransformationCase[] = [
  {
    id: 'rohan-cut',
    memberName: 'Rohan Yadav',
    ageAndTrack: '22 yrs · Transformation Plan',
    timeframe: '12 Weeks',
    headlineMetric: '-12 kg Body Weight in 12 Weeks',
    beforeStats: {
      weight: '89 kg',
      waist: '37 in',
      strength: '40 kg Bench',
      note: 'Irregular schedule, low stamina, zero structured nutrition.',
    },
    afterStats: {
      weight: '77 kg',
      waist: '32 in',
      strength: '80 kg Bench',
      note: '4x/week customized split + personalized diet chart + BMI tracking.',
    },
    trendPoints: [89, 86.8, 84.5, 82.4, 80.2, 78.4, 77],
  },
  {
    id: 'sneha-strength',
    memberName: 'Sneha Chaturvedi',
    ageAndTrack: '26 yrs · Personal Training',
    timeframe: '12 Weeks',
    headlineMetric: '-9.5 kg & Stronger Core in 12 Weeks',
    beforeStats: {
      weight: '71 kg',
      waist: '32 in',
      strength: '25 kg Squat',
      note: 'Hesitant with free weights, constant desk stiffness.',
    },
    afterStats: {
      weight: '61.5 kg',
      waist: '27.5 in',
      strength: '65 kg Squat',
      note: 'Consistent morning form correction, mobility work, and calorie control.',
    },
    trendPoints: [71, 69.2, 67.5, 65.8, 64, 62.6, 61.5],
  },
  {
    id: 'aman-lean',
    memberName: 'Aman Pandey',
    ageAndTrack: '20 yrs · Premium Fitness Plan',
    timeframe: '6 Months',
    headlineMetric: '+6.5 kg Lean Muscle in 6 Months',
    beforeStats: {
      weight: '57 kg',
      waist: '28 in',
      strength: '50 kg Deadlift',
      note: 'Underweight lifter struggling to build clean strength.',
    },
    afterStats: {
      weight: '63.5 kg',
      waist: '29 in',
      strength: '115 kg Deadlift',
      note: 'Proper 6-month split plan + electronic body measurements + high-protein diet.',
    },
    trendPoints: [57, 58.1, 59.4, 60.6, 61.8, 62.7, 63.5],
  },
];

export const TESTIMONIALS: MemberTestimonial[] = [
  {
    id: 'aarav',
    name: 'Aarav Verma',
    role: 'Student · Vikas Nagar, Gorakhpur',
    planUsed: 'Transformation Plan (₹4,199)',
    outcomeMetric: '+25 kg on Squat in 10 Weeks',
    quote:
      'Having a certified trainer watch my form every evening made all the difference. The customized workout split and diet chart kept me consistent without guessing what to lift next.',
  },
  {
    id: 'priya',
    name: 'Priya Srivastava',
    role: 'Working Professional · Near Khaitan Hospital',
    planUsed: 'Personal Training (₹5,000 / Month)',
    outcomeMetric: '-8 kg in 3 Months · Better Mobility',
    quote:
      'RAV GYM is a clean, focused gym right in Vikas Nagar. The environment is disciplined and welcoming, and regular coaching kept my progress measurable.',
  },
  {
    id: 'rohit',
    name: 'Rohit Tiwari',
    role: 'Software Engineer · Gorakhpur',
    planUsed: 'Premium Fitness Plan (₹7,499)',
    outcomeMetric: 'Consistent 5:30 AM Routine · 6 Months',
    quote:
      'No excuse, just results—the morning 5 AM batch fits my office schedule perfectly. Longer plans genuinely bring the monthly cost down while keeping accountability high.',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'g1',
    title: 'Main Strength & Dumbbell Floor',
    category: 'Strength Floor',
    caption: 'Leg press, squat rack, cable station, EZ-bars, and organized dumbbell racks.',
    src: '/assets/aistudio/motion_photo_419228907756202432_9364bb87.jpg',
    alt: 'Main strength floor with leg press, racks, and dumbbells at RAV GYM Gorakhpur',
    objectPosition: 'object-center',
  },
  {
    id: 'g2',
    title: 'Barbell Bench & Chest-Back Zone',
    category: 'Bench & Machines',
    caption: 'Flat and incline barbell bench stations alongside pec-deck and back machines.',
    src: '/assets/aistudio/motion_photo_2668151687613812027_17ce4bd9.jpg',
    alt: 'Barbell bench press and upper-body machine stations at RAV GYM',
    objectPosition: 'object-center',
  },
  {
    id: 'g3',
    title: 'RAV GYM Members Community',
    category: 'Members & Coaching',
    caption: 'Friendly, disciplined training community at our Vikas Nagar gym.',
    src: '/assets/aistudio/motion_photo_6820596552862428347_254f4633.jpg',
    alt: 'RAV GYM members and trainer celebrating together inside the gym',
    objectPosition: 'object-top',
  },
  {
    id: 'g4',
    title: 'Evening Strength Squad',
    category: 'Members & Coaching',
    caption: 'Members training together on the cable crossover and power rack floor.',
    src: '/assets/aistudio/IMG-20261211-WA0107_0b3d4202.jpg',
    alt: 'Head coach Kushagra Ardhendu and members in front of cable and rack stations',
    objectPosition: 'object-top',
  },
  {
    id: 'g5',
    title: 'Head Coach Kushagra Ardhendu',
    category: 'Members & Coaching',
    caption: 'Direct floor supervision and form coaching from Founder Kushagra Ardhendu.',
    src: '/assets/aistudio/IMG-20261211-WA0108_4f215ad6.jpg',
    alt: 'Kushagra Ardhendu inside RAV GYM training floor',
    objectPosition: 'object-top',
  },
  {
    id: 'g6',
    title: 'Motivational Wall & Bench Area',
    category: 'Bench & Machines',
    caption: 'Dedicated barbell bench space framed by our iconic Hanuman strength mural.',
    src: '/assets/aistudio/IMG-20261211-WA0105_0a8163e3.jpg',
    alt: 'Kushagra Ardhendu standing in front of RAV GYM mural and barbell bench',
    objectPosition: 'object-top',
  },
];
