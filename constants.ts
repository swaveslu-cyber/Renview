// @ts-ignore
import { Property, Ticket, Asset, Payment, Expense, Document, Applicant, Notification, TeamMember, Announcement, Vendor, Turnover, Package, AmenityBooking, UtilityReading, MaintenanceSchedule, KeySet, KeyLog, Conversation, Message, Listing, Lead, Violation, InventoryItem, Integration, Budget, IoTDevice, AuditLog, Project, CommunityPost, CommunityEvent, AutomationWorkflow, ScreeningData, ParkingSpot, Vehicle, Visitor, MarketComp, InvestmentProperty, DataImportJob, HelpArticle } from './types';

export const MOCK_PROPERTIES: Property[] = [
  {
    id: 'p1',
    name: 'Sunset Heights',
    address: '1240 Sunset Blvd, Los Angeles, CA',
    units: 24,
    occupancyRate: 92,
    image: 'https://picsum.photos/id/122/400/300',
    latitude: 34.0522,
    longitude: -118.2437
  },
  {
    id: 'p2',
    name: 'The Highland Lofts',
    address: '88 Highland Ave, Seattle, WA',
    units: 12,
    occupancyRate: 100,
    image: 'https://picsum.photos/id/124/400/300',
    latitude: 47.6162,
    longitude: -122.3521
  },
  {
    id: 'p3',
    name: 'Oakwood Garden',
    address: '442 Oakwood Dr, Austin, TX',
    units: 8,
    occupancyRate: 85,
    image: 'https://picsum.photos/id/132/400/300',
    latitude: 30.2672,
    longitude: -97.7431
  }
];

export const MOCK_ASSETS: Asset[] = [
  {
    id: 'a1',
    name: 'HVAC Unit - Roof A',
    propertyId: 'p1',
    serialNumber: 'HVAC-29384-X',
    installDate: '2021-05-15',
    warrantyExpiry: '2026-05-15',
    purchasePrice: 12500,
    usefulLife: 15,
    status: 'Good'
  },
  {
    id: 'a2',
    name: 'Industrial Refrigerator',
    propertyId: 'p2',
    serialNumber: 'SAMS-9928-L',
    installDate: '2022-11-01',
    warrantyExpiry: '2025-11-01',
    purchasePrice: 4200,
    usefulLife: 10,
    status: 'Needs Maintenance'
  },
  {
    id: 'a3',
    name: 'Boiler System',
    propertyId: 'p3',
    serialNumber: 'BLR-8833-K',
    installDate: '2019-02-20',
    warrantyExpiry: '2029-02-20',
    purchasePrice: 8500,
    usefulLife: 20,
    status: 'Good'
  },
  {
    id: 'a4',
    name: 'Elevator Control Board',
    propertyId: 'p1',
    serialNumber: 'ELV-CTRL-22',
    installDate: '2020-01-10',
    warrantyExpiry: '2025-01-10',
    purchasePrice: 5000,
    usefulLife: 12,
    status: 'Good'
  }
];

export const MOCK_SCHEDULES: MaintenanceSchedule[] = [
  {
    id: 'ppm1',
    title: 'HVAC Filter Replacement',
    assetId: 'a1',
    propertyId: 'p1',
    frequency: 'Quarterly',
    lastPerformed: '2023-08-15',
    nextDue: '2023-11-15', // Due soon
    assignedVendorId: 'v3',
    priority: 'Medium',
    status: 'Active'
  },
  {
    id: 'ppm2',
    title: 'Elevator Safety Inspection',
    assetId: 'a4',
    propertyId: 'p1',
    frequency: 'Annual',
    lastPerformed: '2022-11-20',
    nextDue: '2023-11-20', // Due soon
    priority: 'High',
    status: 'Active'
  },
  {
    id: 'ppm3',
    title: 'Boiler Flush & Service',
    assetId: 'a3',
    propertyId: 'p3',
    frequency: 'Biannual',
    lastPerformed: '2023-05-10',
    nextDue: '2023-11-10', // Overdue mock
    priority: 'High',
    status: 'Overdue'
  },
  {
    id: 'ppm4',
    title: 'Fire Alarm Testing',
    assetId: '',
    propertyId: 'p2',
    frequency: 'Annual',
    lastPerformed: '2023-01-15',
    nextDue: '2024-01-15',
    priority: 'High',
    status: 'Active'
  }
];

export const INITIAL_TICKETS: Ticket[] = [
  {
    id: 't1',
    title: 'Leaking Pipe in Unit 402',
    description: 'Water is dripping constantly from under the kitchen sink. It is starting to ruin the cabinet wood.',
    propertyId: 'p1',
    unitId: '402',
    tenantName: 'Sarah Jenkins',
    status: 'New',
    priority: 'High',
    category: 'Plumbing',
    createdAt: '2023-10-25T09:30:00Z',
    aiAnalysis: {
      confidence: 0.95,
      suggestedAction: 'Dispatch licensed plumber immediately to prevent structural damage.',
      estimatedCost: '$150 - $300'
    },
    activityLog: [
      { id: 'ac1', type: 'comment', userId: 'u1', userName: 'Sarah Jenkins', userRole: 'Tenant', message: 'It seems to be getting worse, please hurry!', timestamp: '2023-10-25T09:45:00Z' },
      { id: 'ac2', type: 'status_change', userId: 'sys', userName: 'System', userRole: 'System', message: 'Ticket created with High Priority', timestamp: '2023-10-25T09:30:00Z' }
    ]
  },
  {
    id: 't2',
    title: 'AC Not Cooling',
    description: 'The air conditioner is running but blowing warm air. The temperature is 85 degrees inside.',
    propertyId: 'p2',
    unitId: '201',
    assetId: 'a2', // Linked to Refrigerator/HVAC asset for demo
    tenantName: 'Mike Ross',
    status: 'Assigned',
    assignedTo: 'CoolAir Pros',
    priority: 'Medium',
    category: 'HVAC',
    createdAt: '2023-10-24T14:15:00Z',
    scheduledDate: '2023-10-27T10:00:00Z',
    activityLog: [
      { id: 'ac3', type: 'assignment', userId: 'm1', userName: 'Alex Morgan', userRole: 'Manager', message: 'Assigned to CoolAir Pros', timestamp: '2023-10-24T15:00:00Z' },
      { id: 'ac4', type: 'comment', userId: 'c1', userName: 'CoolAir Pros', userRole: 'Contractor', message: 'I can be there Friday morning at 10am.', timestamp: '2023-10-24T16:20:00Z' },
      { id: 'ac5', type: 'comment', userId: 'u2', userName: 'Mike Ross', userRole: 'Tenant', message: 'Friday works for me.', timestamp: '2023-10-24T16:45:00Z' }
    ]
  },
  {
    id: 't3',
    title: 'Lobby Light Flickering',
    description: 'The main overhead light in the entrance lobby flickers intermittently.',
    propertyId: 'p1',
    unitId: 'Lobby',
    tenantName: 'Building Manager',
    status: 'In Progress',
    assignedTo: 'Sparky Electric',
    priority: 'Low',
    category: 'Electrical',
    createdAt: '2023-10-23T10:00:00Z',
    activityLog: []
  },
  {
    id: 't4',
    title: 'Broken Window Latch',
    description: 'Bedroom window latch is stuck and wont close completely.',
    propertyId: 'p3',
    unitId: '104',
    tenantName: 'Emily Chen',
    status: 'Completed',
    assignedTo: 'Handy Fixers Inc',
    priority: 'Low',
    category: 'Structural',
    createdAt: '2023-10-20T16:45:00Z',
    activityLog: [
      { id: 'ac6', type: 'status_change', userId: 'c2', userName: 'Handy Fixers Inc', userRole: 'Contractor', message: 'Marked as Completed', timestamp: '2023-10-22T14:00:00Z' }
    ]
  }
];

export const MOCK_PAYMENTS: Payment[] = [
  { id: 'pay1', tenantName: 'Sarah Jenkins', propertyId: 'p1', unitId: '402', amount: 2450, date: '2023-11-01', status: 'Paid', type: 'Rent' },
  { id: 'pay2', tenantName: 'Mike Ross', propertyId: 'p2', unitId: '201', amount: 1800, date: '2023-11-01', status: 'Paid', type: 'Rent' },
  { id: 'pay3', tenantName: 'Emily Chen', propertyId: 'p3', unitId: '104', amount: 1500, date: '2023-11-02', status: 'Late', type: 'Rent' },
  { id: 'pay4', tenantName: 'John Smith', propertyId: 'p1', unitId: '101', amount: 2100, date: '2023-11-01', status: 'Paid', type: 'Rent' },
  { id: 'pay5', tenantName: 'Lisa Wong', propertyId: 'p1', unitId: '102', amount: 2100, date: '2023-11-05', status: 'Pending', type: 'Rent' },
];

export const MOCK_EXPENSES: Expense[] = [
  { id: 'exp1', description: 'Emergency Plumbing Repair', propertyId: 'p1', amount: 450, date: '2023-10-28', category: 'Maintenance', ticketId: 't1' },
  { id: 'exp2', description: 'October Landscaping', propertyId: 'p1', amount: 1200, date: '2023-10-01', category: 'Maintenance' },
  { id: 'exp3', description: 'Water Bill - Building A', propertyId: 'p2', amount: 340, date: '2023-10-15', category: 'Utilities' },
  { id: 'exp4', description: 'Property Insurance Premium', propertyId: 'p3', amount: 2100, date: '2023-10-01', category: 'Insurance' },
];

export const MOCK_BUDGET: Budget[] = [
  { id: 'b1', propertyId: 'p1', year: 2023, category: 'Maintenance', type: 'Expense', monthlyAmount: 1500 },
  { id: 'b2', propertyId: 'p1', year: 2023, category: 'Utilities', type: 'Expense', monthlyAmount: 400 },
  { id: 'b3', propertyId: 'p1', year: 2023, category: 'Rent', type: 'Income', monthlyAmount: 45000 },
  { id: 'b4', propertyId: 'p1', year: 2023, category: 'Insurance', type: 'Expense', monthlyAmount: 1000 },
  { id: 'b5', propertyId: 'p2', year: 2023, category: 'Maintenance', type: 'Expense', monthlyAmount: 800 },
];

export const MOCK_DOCUMENTS: Document[] = [
  { id: 'd1', title: 'Property Insurance Policy 2023-24', type: 'PDF', category: 'Insurance', propertyId: 'p1', uploadDate: '2023-01-15', expiryDate: '2024-01-15', status: 'Expiring Soon', size: '2.4 MB' },
  { id: 'd2', title: 'Master Deed - Highland Lofts', type: 'PDF', category: 'Deed', propertyId: 'p2', uploadDate: '2022-06-10', status: 'Valid', size: '5.1 MB' },
  { id: 'd3', title: 'Fire Safety Inspection Cert', type: 'PDF', category: 'Compliance', propertyId: 'p1', uploadDate: '2023-03-20', expiryDate: '2023-09-20', status: 'Expired', size: '1.2 MB' },
  { id: 'd4', title: 'Unit 402 Lease Agreement', type: 'PDF', category: 'Lease', propertyId: 'p1', uploadDate: '2023-08-01', expiryDate: '2024-07-31', status: 'Valid', size: '3.3 MB' },
  { id: 'd5', title: 'Elevator Maintenance Contract', type: 'DOCX', category: 'Compliance', propertyId: 'p1', uploadDate: '2023-02-15', expiryDate: '2024-02-15', status: 'Valid', size: '0.8 MB' },
];

export const MOCK_APPLICANTS: Applicant[] = [
  { id: 'app1', name: 'David Kim', email: 'david.k@example.com', propertyId: 'p1', unitId: '305', status: 'Screening', appliedDate: '2023-11-01', creditScore: 720, monthlyIncome: 6500 },
  { id: 'app2', name: 'Maria Garcia', email: 'm.garcia@example.com', propertyId: 'p1', unitId: '202', status: 'Approved', appliedDate: '2023-10-28', creditScore: 750, monthlyIncome: 7200 },
  { id: 'app3', name: 'James Wilson', email: 'j.wilson@example.com', propertyId: 'p3', unitId: '101', status: 'Lease Sent', appliedDate: '2023-10-25', creditScore: 680, monthlyIncome: 5500 },
];

export const MOCK_SCREENINGS: ScreeningData[] = [
  {
    applicantId: 'app1',
    creditScore: 720,
    paymentHistory: 98,
    creditUtilization: 15,
    derogatoryMarks: 0,
    criminalRecord: 'Clear',
    evictionRecord: 'Clear',
    employmentStatus: 'Employed',
    annualIncome: 78000,
    debtToIncome: 22,
    recommendation: 'Approve',
    notes: 'Strong candidate with stable income. No prior evictions.'
  },
  {
    applicantId: 'app2',
    creditScore: 750,
    paymentHistory: 100,
    creditUtilization: 10,
    derogatoryMarks: 0,
    criminalRecord: 'Clear',
    evictionRecord: 'Clear',
    employmentStatus: 'Employed',
    annualIncome: 86400,
    debtToIncome: 18,
    recommendation: 'Approve'
  },
  {
    applicantId: 'app3',
    creditScore: 680,
    paymentHistory: 92,
    creditUtilization: 45,
    derogatoryMarks: 1,
    criminalRecord: 'Clear',
    evictionRecord: 'Clear',
    employmentStatus: 'Employed',
    annualIncome: 66000,
    debtToIncome: 35,
    recommendation: 'Conditional',
    notes: 'Higher DTI ratio. Recommend double deposit.'
  }
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  { id: 'n1', type: 'alert', title: 'Emergency Maintenance', message: 'New high priority ticket for Unit 402 reported.', timestamp: '2023-11-05T09:35:00Z', read: false },
  { id: 'n2', type: 'success', title: 'Rent Received', message: 'Sarah Jenkins paid $2,450 for Unit 402.', timestamp: '2023-11-01T10:00:00Z', read: false },
  { id: 'n3', type: 'info', title: 'Lease Expiring Soon', message: 'Unit 104 lease expires in 60 days.', timestamp: '2023-10-30T14:00:00Z', read: true },
  { id: 'n4', type: 'info', title: 'Contractor Assigned', message: 'CoolAir Pros accepted ticket #T2.', timestamp: '2023-10-29T11:20:00Z', read: true },
];

export const MOCK_TEAM: TeamMember[] = [
  { id: 'tm1', name: 'Alex Morgan', role: 'Admin', email: 'alex@propstream.com', avatar: 'https://i.pravatar.cc/150?img=11', status: 'Active' },
  { id: 'tm2', name: 'Jamie Rivera', role: 'Manager', email: 'jamie@propstream.com', avatar: 'https://i.pravatar.cc/150?img=32', status: 'Active' },
  { id: 'tm3', name: 'Sam Chen', role: 'Viewer', email: 'sam@investors.com', avatar: 'https://i.pravatar.cc/150?img=59', status: 'Invited' },
];

export const MOCK_ANNOUNCEMENTS: Announcement[] = [
  { 
    id: 'a1', 
    title: 'Water Shut-off Warning', 
    message: 'Water will be shut off for maintenance in Building A on Nov 15th from 9AM to 2PM.', 
    propertyId: 'p1', 
    priority: 'Urgent', 
    date: '2023-11-10T09:00:00Z', 
    sender: 'Alex Morgan',
    channels: ['email', 'sms']
  },
  { 
    id: 'a2', 
    title: 'New Gym Access Codes', 
    message: 'The gym access codes have been updated. Please check your email for the new pin.', 
    propertyId: 'all', 
    priority: 'Normal', 
    date: '2023-11-01T10:00:00Z', 
    sender: 'Jamie Rivera',
    channels: ['email']
  },
  { 
    id: 'a3', 
    title: 'Holiday Office Hours', 
    message: 'The leasing office will be closed on Thanksgiving Day.', 
    propertyId: 'all', 
    priority: 'Normal', 
    date: '2023-10-25T14:00:00Z', 
    sender: 'Alex Morgan',
    channels: ['email', 'push']
  }
];

export const MOCK_VENDORS: Vendor[] = [
  {
    id: 'v1',
    name: 'Mario Rossi',
    companyName: 'Mario\'s Plumbing',
    specialty: 'Plumbing',
    email: 'mario@plumbing.com',
    phone: '(555) 123-4567',
    rating: 4.8,
    insuranceExpiry: '2024-12-31',
    status: 'Active',
    jobsCompleted: 45,
    avatar: 'https://i.pravatar.cc/150?img=60'
  },
  {
    id: 'v2',
    name: 'Sarah Connor',
    companyName: 'Sparky Electric',
    specialty: 'Electrical',
    email: 'sarah@sparky.com',
    phone: '(555) 987-6543',
    rating: 4.9,
    insuranceExpiry: '2024-06-15',
    status: 'Active',
    jobsCompleted: 32,
    avatar: 'https://i.pravatar.cc/150?img=44'
  },
  {
    id: 'v3',
    name: 'John Doe',
    companyName: 'CoolAir Pros',
    specialty: 'HVAC',
    email: 'contact@coolairpros.com',
    phone: '(555) 234-5678',
    rating: 4.6,
    insuranceExpiry: '2023-10-01', // Expired mock
    status: 'Active',
    jobsCompleted: 28,
    avatar: 'https://i.pravatar.cc/150?img=12'
  },
  {
    id: 'v4',
    name: 'Bill Fixit',
    companyName: 'Handy Fixers Inc',
    specialty: 'General',
    email: 'bill@handy.com',
    phone: '(555) 876-5432',
    rating: 4.2,
    insuranceExpiry: '2025-01-20',
    status: 'Active',
    jobsCompleted: 15,
    avatar: 'https://i.pravatar.cc/150?img=13'
  },
   {
    id: 'v5',
    name: 'Tim Toolman',
    companyName: 'Structure Safe',
    specialty: 'Structural',
    email: 'tim@structure.com',
    phone: '(555) 111-2222',
    rating: 5.0,
    insuranceExpiry: '2024-09-01',
    status: 'Active',
    jobsCompleted: 8,
    avatar: 'https://i.pravatar.cc/150?img=8'
  }
];

export const MOCK_TURNOVERS: Turnover[] = [
  {
    id: 'tr1',
    unitId: '305',
    propertyId: 'p1',
    previousTenant: 'Alice Cooper',
    moveOutDate: '2023-10-31',
    projectedReadyDate: '2023-11-15',
    status: 'Maintenance',
    budget: 1200,
    expenses: 450,
    tasks: [
      { id: 't1', name: 'Move-Out Inspection', completed: true },
      { id: 't2', name: 'Change Locks', completed: true },
      { id: 't3', name: 'Patch & Paint Walls', completed: false },
      { id: 't4', name: 'Carpet Cleaning', completed: false },
      { id: 't5', name: 'Final Clean', completed: false }
    ]
  },
  {
    id: 'tr2',
    unitId: '102',
    propertyId: 'p2',
    previousTenant: 'Bob Builder',
    moveOutDate: '2023-11-05',
    projectedReadyDate: '2023-11-10',
    status: 'Inspection',
    budget: 500,
    expenses: 0,
    tasks: [
      { id: 't6', name: 'Move-Out Inspection', completed: false },
      { id: 't7', name: 'Check Appliances', completed: false }
    ]
  },
  {
    id: 'tr3',
    unitId: '204',
    propertyId: 'p1',
    previousTenant: 'Charlie Day',
    moveOutDate: '2023-10-15',
    projectedReadyDate: '2023-11-01',
    status: 'Marketing',
    budget: 2000,
    expenses: 1850,
    tasks: [
      { id: 't8', name: 'Full Renovation', completed: true },
      { id: 't9', name: 'Deep Clean', completed: true },
      { id: 't10', name: 'Take Marketing Photos', completed: false }
    ]
  }
];

export const MOCK_PACKAGES: Package[] = [
  { id: 'pkg1', carrier: 'Amazon', recipientName: 'Sarah Jenkins', unitId: '402', propertyId: 'p1', arrivalDate: '2023-11-05T14:30:00Z', status: 'Pending Pickup', pickupCode: '8842' },
  { id: 'pkg2', carrier: 'FedEx', recipientName: 'Mike Ross', unitId: '201', propertyId: 'p2', arrivalDate: '2023-11-05T10:15:00Z', status: 'Pending Pickup', pickupCode: '1928' },
  { id: 'pkg3', carrier: 'UPS', recipientName: 'John Smith', unitId: '101', propertyId: 'p1', arrivalDate: '2023-11-04T16:00:00Z', status: 'Picked Up', pickupCode: '0000' }
];

export const MOCK_BOOKINGS: AmenityBooking[] = [
  { id: 'bk1', amenity: 'Freight Elevator', tenantName: 'David Kim', unitId: '305', date: '2023-11-15', startTime: '09:00', endTime: '13:00', status: 'Confirmed' },
  { id: 'bk2', amenity: 'Clubhouse', tenantName: 'Sarah Jenkins', unitId: '402', date: '2023-11-20', startTime: '18:00', endTime: '22:00', status: 'Confirmed' },
  { id: 'bk3', amenity: 'BBQ Pit', tenantName: 'Mike Ross', unitId: '201', date: '2023-11-12', startTime: '12:00', endTime: '15:00', status: 'Pending' }
];

export const MOCK_UTILITIES: UtilityReading[] = [
  // Property 1 - Sunset Heights
  { id: 'u1', propertyId: 'p1', type: 'Electric', date: '2023-10', usage: 4200, cost: 840, status: 'Normal' },
  { id: 'u2', propertyId: 'p1', type: 'Water', date: '2023-10', usage: 15000, cost: 450, status: 'High' }, // Anomaly
  { id: 'u3', propertyId: 'p1', type: 'Gas', date: '2023-10', usage: 200, cost: 180, status: 'Normal' },
  
  { id: 'u4', propertyId: 'p1', type: 'Electric', date: '2023-09', usage: 4500, cost: 900, status: 'High' }, // Summer
  { id: 'u5', propertyId: 'p1', type: 'Water', date: '2023-09', usage: 11000, cost: 330, status: 'Normal' },
  { id: 'u6', propertyId: 'p1', type: 'Gas', date: '2023-09', usage: 180, cost: 160, status: 'Normal' },

  { id: 'u7', propertyId: 'p1', type: 'Electric', date: '2023-08', usage: 4800, cost: 960, status: 'High' }, // Summer peak
  { id: 'u8', propertyId: 'p1', type: 'Water', date: '2023-08', usage: 12000, cost: 360, status: 'Normal' },
  { id: 'u9', propertyId: 'p1', type: 'Gas', date: '2023-08', usage: 150, cost: 140, status: 'Normal' },
];

export const MOCK_KEYS: KeySet[] = [
  { id: 'k1', unitId: '402', propertyId: 'p1', name: 'Master', status: 'In' },
  { id: 'k2', unitId: '402', propertyId: 'p1', name: 'Spare', status: 'Out', lastHolder: 'Mario\'s Plumbing', lastCheckedOut: '2023-11-05T09:00:00Z' },
  { id: 'k3', unitId: '201', propertyId: 'p2', name: 'Master', status: 'In' },
  { id: 'k4', unitId: '101', propertyId: 'p3', name: 'Master', status: 'Lost', lastHolder: 'John Doe' },
];

export const MOCK_KEY_LOGS: KeyLog[] = [
  { id: 'kl1', keyId: 'k2', holderName: 'Mario\'s Plumbing', checkoutDate: '2023-11-05T09:00:00Z', expectedReturn: '2023-11-05T17:00:00Z', status: 'Active' },
  { id: 'kl2', keyId: 'k4', holderName: 'John Doe', checkoutDate: '2023-10-15T14:00:00Z', expectedReturn: '2023-10-15T16:00:00Z', status: 'Overdue' }
];

export const MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: 'c1',
    userId: 'u1',
    userName: 'Sarah Jenkins',
    userRole: 'Tenant',
    userAvatar: 'https://i.pravatar.cc/150?img=5',
    lastMessage: 'Is it okay if I pay rent on the 2nd next month?',
    lastMessageTime: '2023-11-05T10:30:00Z',
    unreadCount: 1,
    propertyId: 'p1',
    unitId: '402'
  },
  {
    id: 'c2',
    userId: 'u2',
    userName: 'Mike Ross',
    userRole: 'Tenant',
    userAvatar: 'https://i.pravatar.cc/150?img=8',
    lastMessage: 'Thanks for fixing the AC so quickly!',
    lastMessageTime: '2023-11-04T16:15:00Z',
    unreadCount: 0,
    propertyId: 'p2',
    unitId: '201'
  },
  {
    id: 'c3',
    userId: 'v3',
    userName: 'CoolAir Pros',
    userRole: 'Contractor',
    userAvatar: 'https://i.pravatar.cc/150?img=12',
    lastMessage: 'Invoice #8821 attached for the HVAC repair.',
    lastMessageTime: '2023-11-03T09:00:00Z',
    unreadCount: 0
  }
];

export const MOCK_MESSAGES: Message[] = [
  { id: 'm1', conversationId: 'c1', senderId: 'u1', text: 'Hi Alex, quick question.', timestamp: new Date('2023-11-05T10:28:00Z'), isRead: true },
  { id: 'm2', conversationId: 'c1', senderId: 'u1', text: 'Is it okay if I pay rent on the 2nd next month?', timestamp: new Date('2023-11-05T10:30:00Z'), isRead: false },
  
  { id: 'm3', conversationId: 'c2', senderId: 'manager', text: 'Hi Mike, just checking if the AC is working fine now?', timestamp: new Date('2023-11-04T16:00:00Z'), isRead: true },
  { id: 'm4', conversationId: 'c2', senderId: 'u2', text: 'Yes, it is freezing in here now! Thanks for fixing the AC so quickly!', timestamp: new Date('2023-11-04T16:15:00Z'), isRead: true }
];

export const MOCK_LISTINGS: Listing[] = [
  {
    id: 'lst1',
    propertyId: 'p1',
    unitId: '305',
    marketRent: 2600,
    sqFt: 850,
    bedrooms: 2,
    bathrooms: 2,
    status: 'Active',
    daysOnMarket: 12,
    views: 450,
    inquiries: 8,
    channels: ['Zillow', 'Website']
  },
  {
    id: 'lst2',
    propertyId: 'p2',
    unitId: '102',
    marketRent: 1800,
    sqFt: 600,
    bedrooms: 1,
    bathrooms: 1,
    status: 'Draft',
    daysOnMarket: 0,
    views: 0,
    inquiries: 0,
    channels: []
  }
];

export const MOCK_LEADS: Lead[] = [
  {
    id: 'lead1',
    name: 'Jennifer Aniston',
    email: 'jen@example.com',
    phone: '(555) 999-8888',
    propertyId: 'p1',
    interestedUnitId: '305',
    source: 'Zillow',
    status: 'Tour Scheduled',
    tourDate: '2023-11-12T14:00:00Z',
    lastContact: '2023-11-05T10:00:00Z'
  },
  {
    id: 'lead2',
    name: 'Brad Pitt',
    email: 'brad@example.com',
    phone: '(555) 777-6666',
    propertyId: 'p1',
    interestedUnitId: '305',
    source: 'Website',
    status: 'New',
    lastContact: '2023-11-06T09:00:00Z'
  },
  {
    id: 'lead3',
    name: 'Angelina Jolie',
    email: 'angie@example.com',
    phone: '(555) 444-3333',
    propertyId: 'p2',
    interestedUnitId: '102',
    source: 'Referral',
    status: 'Application Invited',
    lastContact: '2023-11-01T15:00:00Z'
  }
];

export const MOCK_VIOLATIONS: Violation[] = [
  {
    id: 'vio1',
    propertyId: 'p1',
    unitId: '402',
    tenantName: 'Sarah Jenkins',
    type: 'Noise',
    description: 'Loud music reported by neighbors after 11 PM.',
    date: '2023-11-04T08:00:00Z',
    status: 'Notice Sent',
    history: [
      { date: '2023-11-04T08:00:00Z', action: 'Violation Reported' },
      { date: '2023-11-04T10:00:00Z', action: 'First Warning Email Sent' }
    ]
  },
  {
    id: 'vio2',
    propertyId: 'p2',
    unitId: '201',
    tenantName: 'Mike Ross',
    type: 'Smoking',
    description: 'Evidence of smoking in a non-smoking unit.',
    date: '2023-10-28T14:00:00Z',
    status: 'Fined',
    fineAmount: 250,
    history: [
      { date: '2023-10-28T14:00:00Z', action: 'Violation Reported' },
      { date: '2023-10-29T09:00:00Z', action: '$250 Fine Applied to Ledger' }
    ]
  },
  {
    id: 'vio3',
    propertyId: 'p3',
    unitId: '104',
    tenantName: 'Emily Chen',
    type: 'Pet',
    description: 'Unauthorized dog observed on premises.',
    date: '2023-10-15T11:00:00Z',
    status: 'Resolved',
    history: [
      { date: '2023-10-15T11:00:00Z', action: 'Violation Reported' },
      { date: '2023-10-20T10:00:00Z', action: 'Tenant provided pet deposit. Violation cleared.' }
    ]
  }
];

export const MOCK_INVENTORY: InventoryItem[] = [
  {
    id: 'inv1',
    name: 'Air Filter (16x20x1)',
    sku: 'FLT-1620',
    category: 'HVAC',
    quantity: 45,
    unitCost: 8.50,
    reorderPoint: 20,
    location: 'Building A - Room 101',
    lastRestocked: '2023-10-15'
  },
  {
    id: 'inv2',
    name: 'LED Bulb (60W Warm)',
    sku: 'LGT-60W',
    category: 'Electrical',
    quantity: 12,
    unitCost: 2.20,
    reorderPoint: 15,
    location: 'Building A - Room 101',
    lastRestocked: '2023-09-20'
  },
  {
    id: 'inv3',
    name: 'Eggshell White Paint (Gallon)',
    sku: 'PNT-WHT-EGG',
    category: 'Paint',
    quantity: 5,
    unitCost: 45.00,
    reorderPoint: 8,
    location: 'Building B - Shed',
    lastRestocked: '2023-10-01'
  },
  {
    id: 'inv4',
    name: 'Faucet Washer Kit',
    sku: 'PLM-WSH-KIT',
    category: 'Plumbing',
    quantity: 30,
    unitCost: 5.00,
    reorderPoint: 10,
    location: 'Building A - Room 101',
    lastRestocked: '2023-08-15'
  }
];

export const MOCK_INTEGRATIONS: Integration[] = [
  {
    id: 'int1',
    name: 'QuickBooks Online',
    description: 'Sync income and expenses automatically.',
    category: 'Accounting',
    status: 'Connected',
    icon: 'book'
  },
  {
    id: 'int2',
    name: 'Stripe Connect',
    description: 'Process rent payments and security deposits.',
    category: 'Payment',
    status: 'Connected',
    icon: 'credit-card'
  },
  {
    id: 'int3',
    name: 'Slack',
    description: 'Receive maintenance alerts in your team channel.',
    category: 'Communication',
    status: 'Connected',
    icon: 'slack'
  },
  {
    id: 'int4',
    name: 'Yale Access',
    description: 'Manage smart locks and issue temporary pins.',
    category: 'IoT',
    status: 'Disconnected',
    icon: 'lock'
  },
  {
    id: 'int5',
    name: 'Mailchimp',
    description: 'Sync tenant lists for newsletters.',
    category: 'Marketing',
    status: 'Disconnected',
    icon: 'mail'
  },
  {
    id: 'int6',
    name: 'Zillow Rental Manager',
    description: 'Syndicate vacancies instantly.',
    category: 'Marketing',
    status: 'Connected',
    icon: 'home'
  }
];

export const MOCK_DEVICES: IoTDevice[] = [
  {
    id: 'dev1',
    propertyId: 'p1',
    unitId: '402',
    type: 'Lock',
    name: 'Front Door Lock',
    status: 'Online',
    batteryLevel: 85,
    state: { locked: true },
    lastUpdate: '2023-11-05T14:30:00Z'
  },
  {
    id: 'dev2',
    propertyId: 'p1',
    unitId: '402',
    type: 'Thermostat',
    name: 'Living Room Thermo',
    status: 'Online',
    batteryLevel: 92,
    state: { temperature: 72, targetTemperature: 72, mode: 'Cool' },
    lastUpdate: '2023-11-05T14:35:00Z'
  },
  {
    id: 'dev3',
    propertyId: 'p1',
    unitId: '305',
    type: 'Thermostat',
    name: 'Main Thermostat',
    status: 'Online',
    batteryLevel: 40,
    state: { temperature: 78, targetTemperature: 78, mode: 'Eco' }, // Vacant unit logic
    lastUpdate: '2023-11-05T12:00:00Z'
  },
  {
    id: 'dev4',
    propertyId: 'p1',
    unitId: 'Common',
    type: 'Camera',
    name: 'Lobby Cam 1',
    status: 'Online',
    batteryLevel: 100, // Wired
    state: { motionDetected: false },
    lastUpdate: '2023-11-05T14:40:00Z'
  },
  {
    id: 'dev5',
    propertyId: 'p2',
    unitId: '201',
    type: 'Sensor',
    name: 'Kitchen Leak Detector',
    status: 'Offline',
    batteryLevel: 10,
    state: { leakDetected: false },
    lastUpdate: '2023-11-01T09:00:00Z'
  }
];

export const MOCK_AUDIT_LOGS: AuditLog[] = [
  { id: 'log1', userId: 'tm1', userName: 'Alex Morgan', action: 'Created Ticket', target: 'Ticket #T1', timestamp: '2023-11-05T09:30:00Z', ipAddress: '192.168.1.1' },
  { id: 'log2', userId: 'tm1', userName: 'Alex Morgan', action: 'Approved Invoice', target: 'Inv #8821', timestamp: '2023-11-04T16:00:00Z', ipAddress: '192.168.1.1' },
  { id: 'log3', userId: 'tm2', userName: 'Jamie Rivera', action: 'Sent Broadcast', target: 'Water Shut-off', timestamp: '2023-11-04T14:30:00Z', ipAddress: '192.168.1.4' },
  { id: 'log4', userId: 'sys', userName: 'System', action: 'Auto-Pay Processed', target: 'Unit 402 Rent', timestamp: '2023-11-01T09:00:00Z', ipAddress: 'Server' },
  { id: 'log5', userId: 'tm1', userName: 'Alex Morgan', action: 'Added Property', target: 'Oakwood Garden', timestamp: '2023-10-25T11:00:00Z', ipAddress: '192.168.1.1' },
];

export const MOCK_PROJECTS: Project[] = [
  {
    id: 'proj1',
    title: 'Lobby Renovation',
    propertyId: 'p1',
    type: 'Renovation',
    status: 'In Progress',
    budget: 45000,
    spent: 18500,
    startDate: '2023-10-01',
    endDate: '2023-12-15',
    progress: 40,
    projectedRentIncrease: 1500, // +$1500 monthly portfolio revenue
    milestones: [
      { id: 'm1', title: 'Design Approval', date: '2023-10-05', status: 'Completed' },
      { id: 'm2', title: 'Demolition', date: '2023-10-15', status: 'Completed' },
      { id: 'm3', title: 'Flooring Install', date: '2023-11-10', status: 'In Progress' },
      { id: 'm4', title: 'Furniture & Decor', date: '2023-12-01', status: 'Pending' }
    ]
  },
  {
    id: 'proj2',
    title: 'Roof Replacement',
    propertyId: 'p2',
    type: 'Repair',
    status: 'Planning',
    budget: 28000,
    spent: 0,
    startDate: '2024-03-01',
    endDate: '2024-03-15',
    progress: 0,
    milestones: [
      { id: 'm5', title: 'Vendor Bidding', date: '2023-11-30', status: 'Pending' },
      { id: 'm6', title: 'Permits', date: '2024-01-15', status: 'Pending' },
      { id: 'm7', title: 'Construction', date: '2024-03-01', status: 'Pending' }
    ]
  },
  {
    id: 'proj3',
    title: 'Smart Lock Rollout',
    propertyId: 'p1',
    type: 'Upgrade',
    status: 'Completed',
    budget: 12000,
    spent: 11800,
    startDate: '2023-09-01',
    endDate: '2023-09-20',
    progress: 100,
    projectedRentIncrease: 600,
    milestones: [
      { id: 'm8', title: 'Purchase Hardware', date: '2023-09-01', status: 'Completed' },
      { id: 'm9', title: 'Installation', date: '2023-09-10', status: 'Completed' },
      { id: 'm10', title: 'Tenant Onboarding', date: '2023-09-20', status: 'Completed' }
    ]
  }
];

export const MOCK_COMMUNITY_POSTS: CommunityPost[] = [
  {
    id: 'post1',
    authorId: 'u2',
    authorName: 'Mike Ross',
    authorAvatar: 'https://i.pravatar.cc/150?img=8',
    propertyId: 'p1',
    type: 'General',
    content: 'Has anyone seen a set of keys with a blue keychain in the lobby? I think I dropped them last night.',
    likes: 2,
    comments: 1,
    timestamp: '2023-11-05T09:00:00Z'
  },
  {
    id: 'post2',
    authorId: 'u3',
    authorName: 'Jessica Pearson',
    authorAvatar: 'https://i.pravatar.cc/150?img=9',
    propertyId: 'p1',
    type: 'Marketplace',
    content: 'Selling my IKEA sofa. Great condition, moving out next week. $200 OBO.',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    price: 200,
    likes: 5,
    comments: 3,
    timestamp: '2023-11-04T14:30:00Z'
  },
  {
    id: 'post3',
    authorId: 'm1',
    authorName: 'Alex Morgan (Manager)',
    authorAvatar: 'https://i.pravatar.cc/150?img=11',
    propertyId: 'p1',
    type: 'Alert',
    content: 'Reminder: Window cleaning is scheduled for tomorrow morning starting at 9 AM.',
    likes: 12,
    comments: 0,
    timestamp: '2023-11-03T10:00:00Z'
  }
];

export const MOCK_COMMUNITY_EVENTS: CommunityEvent[] = [
  {
    id: 'evt1',
    title: 'Summer BBQ Mixer',
    description: 'Join us on the rooftop for burgers, drinks, and music! Meet your neighbors.',
    date: '2023-11-15T18:00:00Z',
    location: 'Rooftop Lounge',
    propertyId: 'p1',
    attendees: 24,
    image: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'evt2',
    title: 'Yoga by the Pool',
    description: 'Morning yoga session with instructor Sarah. Bring your own mat!',
    date: '2023-11-12T09:00:00Z',
    location: 'Pool Deck',
    propertyId: 'p1',
    attendees: 8,
    image: 'https://images.unsplash.com/photo-1544367563-12123d8965cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }
];

export const MOCK_WORKFLOWS: AutomationWorkflow[] = [
  {
    id: 'wf1',
    name: 'Auto-Assign Emergency Plumbing',
    trigger: 'Ticket Created',
    condition: 'Category = Plumbing AND Priority = Emergency',
    action: 'Assign Vendor',
    target: "Mario's Plumbing",
    active: true,
    lastRun: '2023-11-05T09:30:00Z'
  },
  {
    id: 'wf2',
    name: 'Late Rent Nudge',
    trigger: 'Rent Overdue',
    condition: 'Days Late > 2',
    action: 'Send Email',
    target: 'Tenant',
    active: true,
    lastRun: '2023-11-03T10:00:00Z'
  },
  {
    id: 'wf3',
    name: 'Renewal Reminder',
    trigger: 'Lease Expiring',
    condition: 'Days Remaining = 90',
    action: 'Create Task',
    target: 'Manager',
    active: false
  }
];

export const MOCK_PARKING_SPOTS: ParkingSpot[] = [
  { id: 'ps1', number: '101', propertyId: 'p1', type: 'Standard', status: 'Occupied', vehicleId: 'v1', unitId: '402', level: 'P1' },
  { id: 'ps2', number: '102', propertyId: 'p1', type: 'Standard', status: 'Available', level: 'P1' },
  { id: 'ps3', number: '103', propertyId: 'p1', type: 'Compact', status: 'Occupied', vehicleId: 'v2', unitId: '202', level: 'P1' },
  { id: 'ps4', number: '104', propertyId: 'p1', type: 'Handicap', status: 'Reserved', unitId: '101', level: 'P1' },
  { id: 'ps5', number: '105', propertyId: 'p1', type: 'EV', status: 'Available', level: 'P1' },
];

export const MOCK_VEHICLES: Vehicle[] = [
  { id: 'v1', propertyId: 'p1', unitId: '402', ownerName: 'Sarah Jenkins', make: 'Toyota', model: 'Prius', color: 'Silver', plate: '7XYZ123', permitNumber: 'P-101' },
  { id: 'v2', propertyId: 'p1', unitId: '202', ownerName: 'Maria Garcia', make: 'Honda', model: 'Civic', color: 'Blue', plate: '8ABC456', permitNumber: 'P-103' },
];

export const MOCK_VISITORS: Visitor[] = [
  { id: 'vis1', guestName: 'Alice Green', type: 'Guest', hostName: 'Sarah Jenkins', unitId: '402', propertyId: 'p1', accessCode: '9921', validFrom: '2023-11-05T18:00:00Z', validUntil: '2023-11-05T23:00:00Z', status: 'Scheduled' },
  { id: 'vis2', guestName: 'Uber Eats', type: 'Delivery', hostName: 'Mike Ross', unitId: '201', propertyId: 'p2', accessCode: '1102', validFrom: '2023-11-05T12:00:00Z', validUntil: '2023-11-05T13:00:00Z', status: 'Checked In', checkInTime: '2023-11-05T12:15:00Z' },
];

export const MOCK_COMPS: MarketComp[] = [
  { id: 'c1', address: '1255 Sunset Blvd, LA', rent: 2500, sqft: 750, bedrooms: 1, bathrooms: 1, daysOnMarket: 12, source: 'Zillow' },
  { id: 'c2', address: '1260 Sunset Blvd, LA', rent: 3200, sqft: 1000, bedrooms: 2, bathrooms: 2, daysOnMarket: 5, source: 'Apartments.com' },
  { id: 'c3', address: '1230 Sunset Blvd, LA', rent: 2400, sqft: 720, bedrooms: 1, bathrooms: 1, daysOnMarket: 25, source: 'Zillow' },
];

export const MOCK_INVESTMENTS: InvestmentProperty[] = [
  { id: 'i1', address: '900 Highland Ave, Seattle', price: 4500000, units: 16, noi: 247500, capRate: 5.5, status: 'For Sale' },
  { id: 'i2', address: '400 Oakwood Dr, Austin', price: 2100000, units: 8, noi: 115500, capRate: 5.5, status: 'Pending' },
];

export const MOCK_IMPORT_JOBS: DataImportJob[] = [
  {
    id: 'imp1',
    type: 'Properties',
    status: 'Completed',
    fileName: 'building_list_final.csv',
    recordCount: 3,
    errors: 0,
    submittedAt: '2023-10-25T10:00:00Z'
  },
  {
    id: 'imp2',
    type: 'Tenants',
    status: 'Failed',
    fileName: 'tenant_rentroll_q3.csv',
    recordCount: 48,
    errors: 4,
    submittedAt: '2023-10-28T14:30:00Z'
  }
];

export const MOCK_HELP_ARTICLES: HelpArticle[] = [
  {
    id: 'gs1',
    title: 'How to add a new property?',
    category: 'Getting Started',
    content: 'To add a new property, navigate to the "Properties" section and click the "Add New Property" button. Fill in the required details like name, address, and total units. This will create the property and generate a unit grid for you to manage.',
    tags: ['property', 'onboarding', 'new']
  },
  {
    id: 'fin1',
    title: 'How do I record a rent payment?',
    category: 'Financials',
    content: 'In the "Financials" module, under the "Rent Roll" tab, you can manually record a payment for a tenant. Select the tenant, enter the amount, and confirm the date. For automated payments, tenants can set up Auto-Pay in their portal.',
    tags: ['rent', 'payment', 'financials']
  },
  {
    id: 'main1',
    title: 'Using the AI Maintenance Triage',
    category: 'Maintenance',
    content: 'When creating a new ticket, describe the issue in plain English. Our Gemini-powered AI will analyze the text to suggest a priority, category, and potential cost, helping you dispatch vendors faster.',
    tags: ['maintenance', 'ai', 'ticket']
  },
  {
    id: 'lease1',
    title: 'What is the Tenant Invitation "Magic Link"?',
    category: 'Leasing',
    content: 'The "Magic Link" is a unique, secure URL you generate to invite a new tenant. When they click it, it takes them to a personalized onboarding wizard where they can verify their details, sign the digital lease, and set up their account.',
    tags: ['leasing', 'onboarding', 'tenant']
  }
];