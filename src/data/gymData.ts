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

export interface HeroSlide {
  id: string;
  src: string;
  alt: string;
  label: string;
  objectPosition?: string;
}

export interface FacilityPhoto {
  id: string;
  title: string;
  subtitle: string;
  src: string;
  alt: string;
  objectPosition?: string;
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

export interface CommunityMediaItem {
  id: string;
  memberName: string;
  caption: string;
  mediaType: 'image' | 'video';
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
  instagramHandle: '@ravgym1513',
  instagramUrl: 'https://www.instagram.com/ravgym1513',
  mapsDirectionsUrl: 'https://maps.app.goo.gl/wnK8kRDezSdeZpQx9',
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'hero-1',
    src: '/assets/aistudio/motion_photo_419228907756202432_9364bb87.jpg',
    alt: 'RAV GYM main strength floor with leg press, squat rack, and dumbbell racks in Gorakhpur',
    label: 'Main Strength & Dumbbell Floor',
    objectPosition: 'object-center',
  },
  {
    id: 'hero-2',
    src: '/assets/aistudio/motion_photo_2668151687613812027_17ce4bd9.jpg',
    alt: 'RAV GYM barbell bench press stations and chest fly machine zone',
    label: 'Barbell Bench & Machine Zone',
    objectPosition: 'object-center',
  },
  {
    id: 'hero-3',
    src: '/assets/aistudio/motion_photo_6820596552862428347_254f4633.jpg',
    alt: 'RAV GYM unisex members and coach celebrating together inside the gym',
    label: 'Unisex Training Community',
    objectPosition: 'object-top',
  },
  {
    id: 'hero-4',
    src: '/assets/aistudio/IMG-20261211-WA0107_0b3d4202.jpg',
    alt: 'Head coach Kushagra Ardhendu with RAV GYM members on the cable machine floor',
    label: 'Morning & Evening Coaching Squad',
    objectPosition: 'object-top',
  },
];

export const FACILITY_PHOTOS: FacilityPhoto[] = [
  {
    id: 'fac-1',
    title: 'Main Strength & Free-Weight Floor',
    subtitle: 'Leg press, squat rack, cable station, and full dumbbell rack',
    src: '/assets/aistudio/motion_photo_419228907756202432_9364bb87.jpg',
    alt: 'RAV GYM main equipment floor with leg press, racks, and organized dumbbells',
    objectPosition: 'object-center',
  },
  {
    id: 'fac-2',
    title: 'Bench Press & Upper-Body Station',
    subtitle: 'Flat & incline barbell benches, pec-deck machine, and clean rubber flooring',
    src: '/assets/aistudio/motion_photo_2668151687613812027_17ce4bd9.jpg',
    alt: 'Barbell bench press and chest-back machine stations inside RAV GYM',
    objectPosition: 'object-center',
  },
];

export const CERTIFIED_TRAINER = {
  name: 'Kushagra Ardhendu',
  title: 'Head Coach & Founder',
  experience: '8+ Years Experience',
  specialty: 'Strength Training, Muscle Gain & Fat Loss',
  subtitle: 'Led by Founder Kushagra Ardhendu',
  description:
    'Direct floor supervision, proper exercise form correction, and result-oriented strength, fat-loss, and athletic programming during morning and evening sessions.',
  shift: 'Morning 6:00 AM – 10:00 AM · Evening 4:00 PM – 9:00 PM',
  imageSrc: '/assets/aistudio/IMG-20261211-WA0098_8fd18c2e.jpg',
  imageAlt: 'Kushagra Ardhendu - Head Coach and Founder at RAV GYM Gorakhpur',
};

export interface TrainerCard {
  id: string;
  name: string;
  role: string;
  experience: string;
  specialty: string;
  photoSrc?: string;
  photoAlt?: string;
}

export const TRAINER_CARDS: TrainerCard[] = [
  {
    id: 'trainer-1',
    name: 'Kushagra Ardhendu',
    role: 'Head Coach & Founder',
    experience: '8+ Years Experience',
    specialty: 'Strength Training, Muscle Gain & Fat Loss',
    photoSrc: '/assets/aistudio/IMG-20261211-WA0098_8fd18c2e.jpg',
    photoAlt: 'Kushagra Ardhendu - Head Coach and Founder at RAV GYM Gorakhpur',
  },
  {
    id: 'trainer-2',
    name: 'Certified Trainer',
    role: 'Strength & Conditioning Coach',
    experience: 'Floor Coaching & Form Support',
    specialty: 'Muscle Building, Hypertrophy Splits & Exercise Form Correction',
  },
  {
    id: 'trainer-3',
    name: 'Certified Trainer',
    role: 'Athletic & Mobility Coach',
    experience: 'Conditioning & Transformation Support',
    specialty: 'Cardio Conditioning, Mobility Drills & Fat Loss Guidance',
  },
];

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
    title: 'RAV GYM Unisex Members',
    category: 'Members & Coaching',
    caption: 'Friendly, disciplined unisex training community at our Vikas Nagar gym.',
    src: '/assets/aistudio/motion_photo_6820596552862428347_254f4633.jpg',
    alt: 'RAV GYM unisex members and trainer celebrating together inside the gym',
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

export const COMMUNITY_GALLERY_ITEMS: CommunityMediaItem[] = [
  {
    id: 'cg-1',
    memberName: 'RAV GYM Unisex Batch',
    caption: 'Morning and evening members celebrating consistency and milestones together.',
    mediaType: 'image',
    src: '/assets/aistudio/motion_photo_6820596552862428347_254f4633.jpg',
    alt: 'Unisex members and coach at RAV GYM Gorakhpur',
    objectPosition: 'object-top',
  },
  {
    id: 'cg-2',
    memberName: 'Evening Lifting Crew',
    caption: 'Post-workout group check-in after heavy cable and compound sessions.',
    mediaType: 'image',
    src: '/assets/aistudio/IMG-20261211-WA0107_0b3d4202.jpg',
    alt: 'RAV GYM evening crew posing on the gym floor',
    objectPosition: 'object-top',
  },
  {
    id: 'cg-3',
    memberName: 'Coach & Member Session',
    caption: 'Focused one-on-one strength guidance near the bench and plate station.',
    mediaType: 'image',
    src: '/assets/aistudio/motion_photo_8196200729122445981_2fad5a7f.jpg',
    alt: 'Coach Kushagra Ardhendu and member at RAV GYM',
    objectPosition: 'object-top',
  },
  {
    id: 'cg-4',
    memberName: 'Vikas Nagar Main Floor',
    caption: 'Leg press, smith rack, and dumbbell stations ready for daily training.',
    mediaType: 'image',
    src: '/assets/aistudio/motion_photo_419228907756202432_9364bb87.jpg',
    alt: 'Main training floor at RAV GYM Gorakhpur',
    objectPosition: 'object-center',
  },
  {
    id: 'cg-5',
    memberName: 'Bench & Upper-Body Floor',
    caption: 'Clean, structured bench press and machine stations for daily hypertrophy splits.',
    mediaType: 'image',
    src: '/assets/aistudio/motion_photo_2668151687613812027_17ce4bd9.jpg',
    alt: 'Bench press and machine zone at RAV GYM',
    objectPosition: 'object-center',
  },
  {
    id: 'cg-6',
    memberName: 'Coach Check-In',
    caption: 'Daily form review and progress check by Head Coach Kushagra Ardhendu.',
    mediaType: 'image',
    src: '/assets/aistudio/IMG-20261211-WA0105_0a8163e3.jpg',
    alt: 'Kushagra Ardhendu on the bench press floor at RAV GYM',
    objectPosition: 'object-top',
  },
];
