export type ActionKey = 'book' | 'price' | 'voice';

export interface ChatBubble {
  id: string;
  sender: 'client' | 'ai';
  text: string;
  time: string;
  isVoice?: boolean;
  voiceDuration?: string;
}

export interface ActionReply {
  userMessage: string;
  isVoice?: boolean;
  voiceDuration?: string;
  aiMessage: string;
  crmStatusLabel: string;
  crmDetail: string;
  crmStage: string;
  responseTime: string;
}

export interface BusinessPreset {
  id: string;
  category: string;
  botName: string;
  benefit: string;
  features: [string, string, string];
  channel: string;
  tagline: string;
  /** Dedicated 3:2 feathered silk & pearl ribbon background */
  bgImage: string;
  /** Seamless left ivory gradient base color matching each image */
  baseIvory: string;
  /** Pastel-jewel luxury theme colors */
  primary: string;
  secondary: string;
  tertiary: string;
  softTint: string;
  bezelBorder: string;
  textOnPrimary: string;
  textOnSecondary: string;
  textOnTertiary: string;
  /** Refined dark jewel tone for eyebrow / highlights on light pearl canvas */
  inkAccent: string;
  metrics: {
    leftValue: string;
    leftLabel: string;
    rightValue: string;
    rightLabel: string;
  };
  steps: [
    { num: string; title: string; subtitle: string },
    { num: string; title: string; subtitle: string },
    { num: string; title: string; subtitle: string }
  ];
  crmName: string;
  initialMessages: ChatBubble[];
  initialRecord: {
    leadName: string;
    status: string;
    detail: string;
    stage: string;
  };
  actions: Record<ActionKey, ActionReply>;
}

export const BUSINESS_PRESETS: BusinessPreset[] = [
  {
    id: 'real-estate',
    category: 'Real Estate',
    botName: 'AI Real Estate Bot',
    benefit: '24/7 Property Matching & Tour Booking',
    features: [
      'Instant 24/7 replies in Telegram & WhatsApp',
      'Auto-books viewing slots in Calendar',
      'Sends hot lead summary to agent',
    ],
    channel: 'WhatsApp · Direct',
    tagline: 'Champagne & Warm Sand',
    bgImage: '/src/assets/images/silk_bg_champagne_1798218441891.jpg',
    baseIvory: '#FAF7F2',
    primary: '#B88424',
    secondary: '#91671C',
    tertiary: '#C59A4B',
    softTint: '#F8F2E4',
    bezelBorder: '#D8C7A8',
    textOnPrimary: '#FFFFFF',
    textOnSecondary: '#FFFFFF',
    textOnTertiary: '#FFFFFF',
    inkAccent: '#8C6218',
    metrics: {
      leftValue: '+340%',
      leftLabel: 'Leads',
      rightValue: '0',
      rightLabel: 'Missed Calls',
    },
    steps: [
      { num: '1', title: 'Client Writes', subtitle: 'WhatsApp inquiry captured' },
      { num: '2', title: 'AI Replies in 3s', subtitle: 'Instant quote & slot check' },
      { num: '3', title: 'Deal Saved in CRM', subtitle: 'Synced to HubSpot pipeline' },
    ],
    crmName: 'HubSpot CRM',
    initialMessages: [
      {
        id: 're-1',
        sender: 'client',
        text: 'Hi! Is the 3BR Marina Penthouse still open for viewing?',
        time: '14:02',
      },
      {
        id: 're-2',
        sender: 'ai',
        text: 'Yes, Unit 42B is available. I can book a private tour today or send the full pricing sheet now.',
        time: '14:02',
      },
    ],
    initialRecord: {
      leadName: 'Daniel Mercer',
      status: 'Qualified Lead',
      detail: 'Marina Penthouse 42B',
      stage: 'Viewing Ready',
    },
    actions: {
      book: {
        userMessage: 'Please book a viewing for tomorrow at 11:00 AM.',
        aiMessage: 'Confirmed for Thu, 11:00 AM with advisor Claire Bennett. Calendar invite sent.',
        crmStatusLabel: 'Viewing Booked',
        crmDetail: 'Thu 11:00 AM · Unit 42B',
        crmStage: 'Tour Scheduled',
        responseTime: '2.4s',
      },
      price: {
        userMessage: 'What is the asking price and payment plan?',
        aiMessage: 'Asking price: $1,280,000. 20% down, flexible 4-year plan. PDF breakdown sent.',
        crmStatusLabel: 'Quote Sent',
        crmDetail: '$1,280,000 · 4-Yr Plan',
        crmStage: 'Proposal Sent',
        responseTime: '2.1s',
      },
      voice: {
        userMessage: 'Looking for sea view, high floor, move-in ready.',
        isVoice: true,
        voiceDuration: '0:09',
        aiMessage: 'Voice note transcribed. Matched 2 sea-view units above Floor 35 and reserved alerts.',
        crmStatusLabel: 'Voice Parsed',
        crmDetail: 'Sea view · Floor 35+',
        crmStage: 'Preferences Saved',
        responseTime: '3.0s',
      },
    },
  },
  {
    id: 'clinic-beauty',
    category: 'Clinic & Beauty',
    botName: 'AI Clinic & Beauty Bot',
    benefit: '24/7 Appointment Scheduling & Reminders',
    features: [
      'Shows live doctor & specialist slots',
      'Books appointments directly in chat',
      'Sends automated 24h SMS reminders',
    ],
    channel: 'Instagram · DM',
    tagline: 'Rose Quartz & Blush Silk',
    bgImage: '/src/assets/images/silk_bg_rosequartz_1798218442311.jpg',
    baseIvory: '#FCF7F7',
    primary: '#B8546C',
    secondary: '#128567',
    tertiary: '#C97085',
    softTint: '#F9EEF0',
    bezelBorder: '#E2CBD0',
    textOnPrimary: '#FFFFFF',
    textOnSecondary: '#FFFFFF',
    textOnTertiary: '#FFFFFF',
    inkAccent: '#993E55',
    metrics: {
      leftValue: '+215%',
      leftLabel: 'Bookings',
      rightValue: '-68%',
      rightLabel: 'No-Shows',
    },
    steps: [
      { num: '1', title: 'Client Writes', subtitle: 'DM or web form received' },
      { num: '2', title: 'AI Replies in 3s', subtitle: 'Matches doctor & treatment' },
      { num: '3', title: 'Deal Saved in CRM', subtitle: 'Booked inside clinic calendar' },
    ],
    crmName: 'Cliniko CRM',
    initialMessages: [
      {
        id: 'cl-1',
        sender: 'client',
        text: 'Do you have a slot this week for a HydraFacial consultation?',
        time: '10:15',
      },
      {
        id: 'cl-2',
        sender: 'ai',
        text: 'Welcome to Aura Atelier. Dr. Lin has Friday openings and package pricing ready.',
        time: '10:15',
      },
    ],
    initialRecord: {
      leadName: 'Sofia Rossi',
      status: 'New Patient',
      detail: 'HydraFacial Consult',
      stage: 'Intake Active',
    },
    actions: {
      book: {
        userMessage: 'Book Friday at 3:30 PM with Dr. Lin.',
        aiMessage: 'Booked for Fri, 3:30 PM. Pre-care checklist and 24h SMS reminder scheduled.',
        crmStatusLabel: 'Slot Reserved',
        crmDetail: 'Fri 3:30 PM · Dr. Lin',
        crmStage: 'Confirmed Visit',
        responseTime: '2.2s',
      },
      price: {
        userMessage: 'How much is a single session vs. 3-pack?',
        aiMessage: 'Single session is $185. The 3-session glow pack is $465 (save $90).',
        crmStatusLabel: 'Pricing Shared',
        crmDetail: '$465 · 3-Session Pack',
        crmStage: 'Offer Viewed',
        responseTime: '1.9s',
      },
      voice: {
        userMessage: 'Sensitive skin, first time booking laser or facial.',
        isVoice: true,
        voiceDuration: '0:07',
        aiMessage: 'Audio noted. Flagged sensitive-skin protocol for Dr. Lin before your visit.',
        crmStatusLabel: 'Intake Saved',
        crmDetail: 'Sensitive-skin note',
        crmStage: 'Chart Updated',
        responseTime: '2.8s',
      },
    },
  },
  {
    id: 'online-store',
    category: 'Online Store',
    botName: 'AI Store & Order Bot',
    benefit: 'In-Chat Product Selection, Payment & Tracking',
    features: [
      'Recommends sizes & items from catalog',
      'Accepts instant payment inside chat',
      'Syncs stock & sends delivery tracking',
    ],
    channel: 'Shopify · Chat',
    tagline: 'Soft Lavender & Pearl',
    bgImage: '/src/assets/images/silk_bg_lavender_1798218441717.jpg',
    baseIvory: '#FAF8FC',
    primary: '#7547B8',
    secondary: '#9E4C9A',
    tertiary: '#635BC4',
    softTint: '#F2ECF8',
    bezelBorder: '#D6CBE6',
    textOnPrimary: '#FFFFFF',
    textOnSecondary: '#FFFFFF',
    textOnTertiary: '#FFFFFF',
    inkAccent: '#5C3299',
    metrics: {
      leftValue: '+42%',
      leftLabel: 'Recovered',
      rightValue: '3s',
      rightLabel: 'Reply Time',
    },
    steps: [
      { num: '1', title: 'Client Writes', subtitle: 'Cart or sizing question' },
      { num: '2', title: 'AI Replies in 3s', subtitle: 'Checks live Shopify stock' },
      { num: '3', title: 'Deal Saved in CRM', subtitle: 'Order tagged in Klaviyo' },
    ],
    crmName: 'Shopify + Klaviyo',
    initialMessages: [
      {
        id: 'ec-1',
        sender: 'client',
        text: 'Is the Pearl Cashmere Coat in Medium still in stock?',
        time: '19:41',
      },
      {
        id: 'ec-2',
        sender: 'ai',
        text: 'Yes—only 3 Medium coats left! Want express shipping rates or a checkout link?',
        time: '19:41',
      },
    ],
    initialRecord: {
      leadName: 'Maya Patel',
      status: 'High-Intent Cart',
      detail: 'Cashmere Coat · Size M',
      stage: 'Checkout Ready',
    },
    actions: {
      book: {
        userMessage: 'Reserve Medium and send the fast checkout link.',
        aiMessage: 'Reserved for 30 mins. Checkout link ready with complimentary express delivery.',
        crmStatusLabel: 'Cart Reserved',
        crmDetail: 'Size M · Express Free',
        crmStage: 'Order Pending',
        responseTime: '1.8s',
      },
      price: {
        userMessage: 'Any bundle price with the matching scarf?',
        aiMessage: 'Coat ($340) + Scarf ($75) bundles at $375 total with code PEARL10 applied.',
        crmStatusLabel: 'Bundle Quoted',
        crmDetail: '$375 · Save $40',
        crmStage: 'Upsell Sent',
        responseTime: '2.0s',
      },
      voice: {
        userMessage: 'I am 5ft 8in—does Medium fit relaxed or slim?',
        isVoice: true,
        voiceDuration: '0:06',
        aiMessage: 'Voice heard! Medium has a tailored shoulder with room for knitwear underneath.',
        crmStatusLabel: 'Sizing Answered',
        crmDetail: 'Fit: Tailored Medium',
        crmStage: 'Customer Assisted',
        responseTime: '2.6s',
      },
    },
  },
  {
    id: 'voice-crm',
    category: 'Sales CRM',
    botName: 'Voice-to-CRM Bot',
    benefit: 'Turns 10-Sec Voice Notes into CRM Deals',
    features: [
      'Transcribes manager voice notes in 3s',
      'Auto-fills client card & deal stage',
      'Schedules automatic follow-up tasks',
    ],
    channel: 'Telegram · Voice',
    tagline: 'Warm Apricot & Honey Amber',
    bgImage: '/src/assets/images/silk_bg_apricot_1798218443004.jpg',
    baseIvory: '#FCF8F2',
    primary: '#B8542B',
    secondary: '#B27616',
    tertiary: '#9F612B',
    softTint: '#F9EFE4',
    bezelBorder: '#E3CCB2',
    textOnPrimary: '#FFFFFF',
    textOnSecondary: '#FFFFFF',
    textOnTertiary: '#FFFFFF',
    inkAccent: '#943F1D',
    metrics: {
      leftValue: '12 hrs',
      leftLabel: 'Saved / Wk',
      rightValue: '100%',
      rightLabel: 'CRM Logged',
    },
    steps: [
      { num: '1', title: 'Client Writes', subtitle: 'Audio or text call summary' },
      { num: '2', title: 'AI Replies in 3s', subtitle: 'Extracts budget & next step' },
      { num: '3', title: 'Deal Saved in CRM', subtitle: 'Pipedrive card updated' },
    ],
    crmName: 'Pipedrive CRM',
    initialMessages: [
      {
        id: 'vc-1',
        sender: 'client',
        text: 'Just finished a discovery call with Apex Logistics.',
        time: '16:28',
      },
      {
        id: 'vc-2',
        sender: 'ai',
        text: 'Ready to log. Send a quick voice recap, request pricing, or lock a follow-up call.',
        time: '16:28',
      },
    ],
    initialRecord: {
      leadName: 'Apex Logistics',
      status: 'Active Deal',
      detail: 'Enterprise Fleet Plan',
      stage: 'Discovery Done',
    },
    actions: {
      book: {
        userMessage: 'Schedule demo with their COO next Tuesday 10 AM.',
        aiMessage: 'Demo locked for Tue, 10:00 AM. Follow-up task assigned and invite dispatched.',
        crmStatusLabel: 'Demo Scheduled',
        crmDetail: 'Tue 10:00 AM · COO',
        crmStage: 'Demo Booked',
        responseTime: '2.3s',
      },
      price: {
        userMessage: 'Draft a quote for 45 seats billed annually.',
        aiMessage: '45 seats × $49/mo annual = $26,460/yr. Clean proposal link saved to deal.',
        crmStatusLabel: 'Quote Attached',
        crmDetail: '$26,460/yr · 45 Seats',
        crmStage: 'Quote Drafted',
        responseTime: '2.0s',
      },
      voice: {
        userMessage: 'Budget $25–30k, decision date May 15, send case study.',
        isVoice: true,
        voiceDuration: '0:11',
        aiMessage: 'Parsed: $27.5k est. value, close date May 15. Case study email queued for approval.',
        crmStatusLabel: 'Deal Updated',
        crmDetail: '$27.5k · Close May 15',
        crmStage: 'Fields Synced',
        responseTime: '2.9s',
      },
    },
  },
  {
    id: 'consulting',
    category: 'Docs & Support',
    botName: 'AI Document & FAQ Bot',
    benefit: '24/7 Consultant Trained on Your Price List & PDFs',
    features: [
      'Answers pricing & policy questions 24/7',
      'Trained on your PDFs, Notion & site',
      'Transfers complex VIP leads to human',
    ],
    channel: 'Web · Client Portal',
    tagline: 'Ice Glacier & Platinum',
    bgImage: '/src/assets/images/silk_bg_glacier_1798218441959.jpg',
    baseIvory: '#F7FAFC',
    primary: '#1D5CA8',
    secondary: '#365880',
    tertiary: '#2872B8',
    softTint: '#EAF1F8',
    bezelBorder: '#C5D3E2',
    textOnPrimary: '#FFFFFF',
    textOnSecondary: '#FFFFFF',
    textOnTertiary: '#FFFFFF',
    inkAccent: '#164784',
    metrics: {
      leftValue: '+285%',
      leftLabel: 'Qualified',
      rightValue: '24/7',
      rightLabel: 'Coverage',
    },
    steps: [
      { num: '1', title: 'Client Writes', subtitle: 'Matter brief submitted' },
      { num: '2', title: 'AI Replies in 3s', subtitle: 'Scopes tier & partner fit' },
      { num: '3', title: 'Deal Saved in CRM', subtitle: 'Matter logged in Salesforce' },
    ],
    crmName: 'Salesforce',
    initialMessages: [
      {
        id: 'co-1',
        sender: 'client',
        text: 'We need M&A advisory support before our Q3 board review.',
        time: '09:12',
      },
      {
        id: 'co-2',
        sender: 'ai',
        text: 'Understood. I can reserve a partner briefing, share retainer tiers, or transcribe your brief.',
        time: '09:12',
      },
    ],
    initialRecord: {
      leadName: 'Kestrel Capital',
      status: 'Priority Brief',
      detail: 'Q3 M&A Readiness',
      stage: 'Partner Review',
    },
    actions: {
      book: {
        userMessage: 'Reserve a partner briefing this Thursday at 2 PM.',
        aiMessage: 'Briefing booked Thu, 2:00 PM with Managing Partner David Cole. NDA link sent.',
        crmStatusLabel: 'Briefing Booked',
        crmDetail: 'Thu 2:00 PM · Partner',
        crmStage: 'NDA Dispatched',
        responseTime: '2.1s',
      },
      price: {
        userMessage: 'Share your fixed-fee advisory retainer options.',
        aiMessage: 'Core Diagnostic: $12,000. Full M&A Readiness Retainer: $28,500 fixed scope.',
        crmStatusLabel: 'Retainer Sent',
        crmDetail: '$28,500 Fixed Scope',
        crmStage: 'Fee Sheet Shared',
        responseTime: '1.9s',
      },
      voice: {
        userMessage: 'Two EU subsidiaries, target close in 90 days.',
        isVoice: true,
        voiceDuration: '0:08',
        aiMessage: 'Summary logged: Cross-border EU scope, 90-day timeline. Assigned to senior counsel.',
        crmStatusLabel: 'Brief Transcribed',
        crmDetail: 'EU Cross-Border · 90d',
        crmStage: 'Counsel Assigned',
        responseTime: '2.7s',
      },
    },
  },
];
