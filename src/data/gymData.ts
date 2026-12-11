export interface GymPlan {
  id: string;
  name: string;
  duration: string;
  price: string;
  subtitle: string;
  highlight?: boolean;
  features: string[];
  ctaLabel: string;
}

export interface ServicePackage {
  id: string;
  code: string;
  title: string;
  price: string;
  subtitle: string;
  features: string[];
}

export interface AddonServiceItem {
  id: string;
  name: string;
  price: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: 'Strength Floor' | 'Cardio & Turf' | 'Coaching';
  caption: string;
  src: string;
  alt: string;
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

export const GYM_CONTACT = {
  brandName: 'RAV GYM',
  ownerName: 'KUSHAGRA ARDHENDU',
  headerOwnerLine: 'By: Kushagra Ardhendu',
  gymType: 'A UNISEX GYM',
  tagline: 'Your Transformation Starts Here',
  slogan: 'NO EXCUSE, ONLY RESULTS',
  addressLine: '104 G, Vikas Nagar, Near Khaitan Hospital, Gorakhpur',
  fullAddress:
    '104 G, Vikas Nagar Colony, Near Khaitan Hospital, Gorakhpur, Uttar Pradesh 273007',
  mapSearchQuery: 'RAV GYM, Vikas Nagar, Gorakhpur',
  mapCoordinates: {lat: 26.8002427, lng: 83.3574087},
  phoneDisplay: '7007862140',
  phoneFormatted: '+91 70078 62140',
  phoneHref: 'tel:+917007862140',
  whatsappNumber: '917007862140',
  instagramHandle: '@ravgym.gorakhpur',
  instagramUrl: 'https://www.instagram.com/ravgym.gorakhpur/',
  mapsDirectionsUrl: 'https://maps.app.goo.gl/wnK8kRDezSdeZpQx9',
};

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_rav_gym_1796929350710.jpg',
  alt: 'RAV GYM strength floor at 104 G Vikas Nagar, Gorakhpur',
};

export const ABOUT_IMAGE = {
  src: '/src/assets/images/about_gym_equipment_1796929350294.jpg',
  alt: 'Modern strength dumbbells and weight plates at RAV GYM Gorakhpur',
};

export const CERTIFIED_TRAINER = {
  title: 'Certified Trainer',
  subtitle: 'Led by Owner Kushagra Ardhendu',
  description:
    'Direct floor supervision, proper exercise form correction, and result-oriented strength, fat-loss, and athletic programming during morning and evening sessions.',
  shift: 'Morning 6:00 AM – 10:00 AM · Evening 4:00 PM – 9:00 PM',
  imageSrc: '/src/assets/images/trainer_portrait_head_1796929351707.jpg',
  imageAlt: 'Certified Trainer at RAV GYM Gorakhpur',
};

export const KEY_HIGHLIGHTS = [
  {label: 'Morning Timings', value: '6:00 AM – 10:00 AM'},
  {label: 'Evening Timings', value: '4:00 PM – 9:00 PM'},
  {label: 'Registration Fee', value: '₹199/- Only'},
  {label: 'Day Pass / Trial', value: '₹100 Only'},
];

export const WHY_CHOOSE_POINTS = [
  'Certified Trainer',
  'Result Oriented Training',
  'Modern Strength & Cardio Equipment',
  'Clean & Friendly Environment',
  'Professional Guidance',
  'Fat Loss, Muscle Gain, Fitness Transformation',
  'Affordable Membership Plans',
  'Longer Plan = Lower Monthly Cost',
  'Complete Body Transformation Program',
  'Customized Diet & Exercise Plan',
  '4 Times Body Fat Percentage + BMI Check',
  '4 Times Electronic Body Measurements',
  'Advanced Workout Guidance',
  'Priority Training Support',
  'Long-Term Fitness Monitoring',
];

export const REGISTRATION_FEE_NOTE = 'Registration Fee: ₹199/- Only';

export const MEMBERSHIP_PLANS: GymPlan[] = [
  {
    id: 'day-pass',
    name: 'DAY PASS / TRIAL',
    duration: '1 Day Trial',
    price: '₹100',
    subtitle: 'Best for Trial Users',
    features: [
      'Full Gym Access for 1 Day',
      'Strength + Cardio Zone Access',
      'Equipment & Floor Walkthrough',
      'Ideal before choosing a monthly plan',
    ],
    ctaLabel: 'Book Trial Pass',
  },
  {
    id: 'basic',
    name: 'BASIC PLAN',
    duration: '1 Month',
    price: '₹1,599',
    subtitle: 'Best for Beginners & Trial Users',
    features: [
      'Full Gym Access',
      'Strength + Cardio Training',
      'Basic Workout Guidance',
      'General Training Support',
      'Basic Workout & Diet Chart',
    ],
    ctaLabel: 'Choose Basic Plan',
  },
  {
    id: 'transformation',
    name: 'TRANSFORMATION PLAN',
    duration: '3 Months',
    price: '₹4,199',
    subtitle: 'Most Popular - Best for Serious Beginners',
    highlight: true,
    features: [
      'Customized Workout Plan',
      'Personalized Diet Chart',
      '1 Time Body Fat Percentage + BMI Check',
      'General Training Support',
      'Strength & Cardio Access',
    ],
    ctaLabel: 'Choose Transformation',
  },
  {
    id: 'premium',
    name: 'PREMIUM FITNESS PLAN',
    duration: '6 Months',
    price: '₹7,499',
    subtitle: 'Best for Fitness Lovers & Muscle Building',
    features: [
      'Full Gym Access',
      'Proper Workout Split Plan',
      'Advanced Training Guidance',
      '2 Times Body Fat Percentage + BMI Check',
      'Electronic Body Measurements',
      'Exercise Form Correction Support',
      'Personalized Workout & Diet Plan',
    ],
    ctaLabel: 'Choose Premium Plan',
  },
  {
    id: 'athletic',
    name: 'ATHLETIC CONDITIONING PROGRAM',
    duration: 'Program',
    price: '₹4,000',
    subtitle: 'Best for Athletes & Sports Persons',
    features: [
      'Plyometric Training',
      'Agility Drills',
      'Power-Based Training',
      'Speed & Velocity Training',
      'Sports Conditioning',
      'Explosive Performance Development',
    ],
    ctaLabel: 'Join Athletic Program',
  },
];

export const COACHING_PACKAGES: ServicePackage[] = [
  {
    id: 'personal-training',
    code: 'A)',
    title: 'PERSONAL TRAINING',
    price: '₹9,999 / Month',
    subtitle: 'One-to-One Premium Coaching',
    features: [
      'One-to-One Premium Coaching',
      'Personal Attention',
      'Evidence-Based Personalized Exercise Program',
      'Proper Form Correction',
      'Workout + Diet Guidance',
      'Fast & Effective Results',
      'Premium Fitness Experience',
    ],
  },
  {
    id: 'group-training',
    code: 'B)',
    title: 'GROUP TRAINING',
    price: '₹5,999 / Month (Per Person)',
    subtitle: 'Max 3 Members Only',
    features: [
      'Semi-Personal Attention',
      'Motivation Through Team Training',
      'Strength + Fat Loss Workouts',
      'Affordable Premium Coaching',
      'Limited Members for Better Focus',
    ],
  },
  {
    id: 'movement-performance',
    code: 'D)',
    title: 'MOVEMENT & PERFORMANCE TRAINING',
    price: '₹1,000',
    subtitle: 'Mechanics, Mobility & Injury Prevention',
    features: [
      'Form Correction',
      'Mobility Training',
      'Flexibility Training',
      'Balance & Stability Training',
      'Injury Prevention Guidance',
    ],
  },
];

export const FITNESS_TRANSFORMATION_SERVICES: AddonServiceItem[] = [
  {
    id: 'diet-chart',
    name: 'Customized Fat Loss / Muscle Gain Diet Chart',
    price: '₹500',
  },
  {
    id: 'workout-plan',
    name: 'Customized Workout Plan',
    price: '₹500',
  },
  {
    id: 'stretching',
    name: 'Full Body Stretching (5 Sessions Included)',
    price: '₹500 / Month',
  },
  {
    id: 'bmi-check',
    name: 'BMI, BMR, Body Fat Check',
    price: '₹300',
  },
  {
    id: 'body-measurements',
    name: 'Electronic Body Measurements',
    price: '₹100',
  },
];

export const TIMINGS_SCHEDULE = {
  morning: {
    label: 'Morning · 6:00 AM – 10:00 AM',
    hours: '6:00 AM – 10:00 AM',
    summary:
      'High-focus morning floor hours for fat loss, strength splits, and athletic conditioning.',
    slots: [
      {time: '6:00 AM – 7:30 AM', focus: 'Strength & Fat Loss Morning Batch'},
      {time: '7:30 AM – 9:00 AM', focus: 'General Floor, Cardio & Guided Form'},
      {time: '9:00 AM – 10:00 AM', focus: 'Personal Training & Mobility Sessions'},
    ],
  },
  evening: {
    label: 'Evening · 4:00 PM – 9:00 PM',
    hours: '4:00 PM – 9:00 PM',
    summary:
      'Full evening coaching window for students, working professionals, and serious lifters.',
    slots: [
      {time: '4:00 PM – 5:30 PM', focus: 'Beginners, Students & Athletic Drills'},
      {time: '5:30 PM – 7:30 PM', focus: 'Peak Muscle Building & Transformation Batch'},
      {time: '7:30 PM – 9:00 PM', focus: 'Strength, Cardio & Late-Evening Training'},
    ],
  },
};

export const IMPORTANT_NOTES = [
  'All Supplements Available at Wholesale Prices',
  'Treadmill Usage Limited to 10 Minutes',
  'No Towel, No Training',
  'Please Avoid Spending More Than 1 Hour 30 Minutes in Gym',
  'Use Equipment & Facilities at Your Own Risk',
];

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
    ageAndTrack: '22 yrs · Transformation Plan (3 Months)',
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
    ageAndTrack: '20 yrs · Premium Fitness Plan (6 Months)',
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
    planUsed: 'Transformation Plan (₹4,199 / 3 Months)',
    outcomeMetric: '+25 kg on Squat in 10 Weeks',
    quote:
      'Having a certified trainer watch my form every evening made all the difference. The customized workout split and diet chart kept me consistent without guessing what to lift next.',
  },
  {
    id: 'priya',
    name: 'Priya Srivastava',
    role: 'Working Professional · Near Khaitan Hospital',
    planUsed: 'Personal Training (₹9,999 / Month)',
    outcomeMetric: '-8 kg in 3 Months · Better Mobility',
    quote:
      'RAV GYM is a clean, friendly unisex gym right in Vikas Nagar. The environment is disciplined and welcoming, and the regular BMI and electronic measurements kept my progress measurable.',
  },
  {
    id: 'rohit',
    name: 'Rohit Tiwari',
    role: 'Software Engineer · Gorakhpur',
    planUsed: 'Premium Fitness Plan (₹7,499 / 6 Months)',
    outcomeMetric: 'Consistent 6:00 AM Routine · 6 Months',
    quote:
      'No excuse, only results—the morning 6 AM batch fits my office schedule perfectly. Longer plans genuinely bring the monthly cost down while keeping accountability high.',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'g1',
    title: 'Main Power Rack & Barbell Floor',
    category: 'Strength Floor',
    caption: 'Calibrated Olympic bars, squat racks, and heavy-duty lifting platforms.',
    src: '/src/assets/images/hero_rav_gym_1796929350710.jpg',
    alt: 'Main power rack and barbell strength zone at RAV GYM Gorakhpur',
  },
  {
    id: 'g2',
    title: 'Deadlift & Sled Turf Zone',
    category: 'Strength Floor',
    caption: 'Dedicated heavy lifting platforms alongside athletic sled push lanes.',
    src: '/src/assets/images/gallery_workout_zone_1796929352113.jpg',
    alt: 'Athletes performing barbell deadlifts and sled pushes at RAV GYM',
  },
  {
    id: 'g3',
    title: 'Cardio Row & 20m Sprint Track',
    category: 'Cardio & Turf',
    caption: 'Modern treadmills, air bikes, and sprint turf for conditioning drills.',
    src: '/src/assets/images/gallery_cardio_turf_1796929353222.jpg',
    alt: 'Cardio machines and 20-meter indoor sprint track at RAV GYM',
  },
  {
    id: 'g4',
    title: 'Clean Dumbbell & Plate Racks',
    category: 'Strength Floor',
    caption: 'Organized hex dumbbells and weight plates maintained in a clean floor.',
    src: '/src/assets/images/about_gym_equipment_1796929350294.jpg',
    alt: 'Neatly organized black dumbbells and weight plates at RAV GYM',
  },
  {
    id: 'g5',
    title: 'Certified Trainer Guidance',
    category: 'Coaching',
    caption: 'Hands-on form correction and result-oriented supervision every shift.',
    src: '/src/assets/images/trainer_portrait_head_1796929351707.jpg',
    alt: 'Certified Trainer at RAV GYM Gorakhpur',
  },
];
