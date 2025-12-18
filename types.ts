import React from 'react';

export type Priority = 'Low' | 'Medium' | 'High' | 'Emergency';
export type TicketStatus = 'New' | 'Assigned' | 'In Progress' | 'Completed';
export type TicketCategory = 'Plumbing' | 'Electrical' | 'HVAC' | 'Appliance' | 'General' | 'Structural';

export interface User {
  id: string;
  name: string;
  role: 'Owner' | 'Manager' | 'Tenant' | 'Contractor';
  avatar?: string;
}

export interface Property {
  id: string;
  name: string;
  address: string;
  units: number;
  occupancyRate: number; // percentage 0-100
  image: string;
  latitude?: number;
  longitude?: number;
}

export interface Asset {
  id: string;
  name: string;
  propertyId: string;
  serialNumber: string;
  installDate: string;
  warrantyExpiry: string;
  purchasePrice?: number;
  usefulLife?: number; // In years, for depreciation
  status: 'Good' | 'Needs Maintenance' | 'End of Life';
}

export interface MaintenanceSchedule {
  id: string;
  title: string;
  assetId: string;
  propertyId: string;
  frequency: 'Monthly' | 'Quarterly' | 'Biannual' | 'Annual';
  lastPerformed: string;
  nextDue: string;
  assignedVendorId?: string;
  priority: Priority;
  status: 'Active' | 'Overdue' | 'Paused';
}

export interface TicketActivity {
  id: string;
  type: 'comment' | 'status_change' | 'assignment';
  userId: string; // Added for audit trail
  userName: string; // Added for audit trail
  userRole: string; // Added for audit trail
  message: string;
  timestamp: string;
}

export interface AIAnalysisResult {
  confidence: number;
  suggestedAction: string;
  estimatedCost: string;
  summary?: string; // Optional concise title
}

export interface Ticket {
  id: string;
  title: string;
  description: string;
  propertyId: string;
  unitId: string;
  tenantName: string;
  status: TicketStatus;
  priority: Priority;
  category: TicketCategory;
  createdAt: string;
  assignedTo?: string; // Vendor name
  scheduledDate?: string;
  proposedTimes?: string[]; // For tenant to select from
  aiAnalysis?: AIAnalysisResult;
  activityLog?: TicketActivity[];
  rating?: number; // For tenant feedback
  review?: string; // For tenant feedback
  assetId?: string; // Link to an asset
}

export type PaymentType = 'Rent' | 'Late Fee' | 'Deposit' | 'Other';
export type PaymentStatus = 'Paid' | 'Pending' | 'Late' | 'Refunded';

export interface Payment {
  id: string;
  tenantName: string;
  propertyId: string;
  unitId: string;
  amount: number;
  date: string;
  status: PaymentStatus;
  type: PaymentType;
}

export type ExpenseCategory = 'Maintenance' | 'Utilities' | 'Insurance' | 'Management Fee' | 'Capital Expenditure' | 'Other';

export interface Expense {
  id: string;
  description: string;
  propertyId: string;
  amount: number;
  date: string;
  category: ExpenseCategory;
  ticketId?: string; // Link to a maintenance ticket
}

export type DocumentType = 'PDF' | 'DOCX' | 'JPEG' | 'PNG' | 'Other';
export type DocumentCategory = 'Lease' | 'Insurance' | 'Compliance' | 'Deed' | 'Financial' | 'Other';
export type DocumentStatus = 'Valid' | 'Expiring Soon' | 'Expired';

export interface Document {
  id: string;
  title: string;
  type: DocumentType;
  category: DocumentCategory;
  propertyId: string;
  uploadDate: string;
  expiryDate?: string;
  status: DocumentStatus;
  size: string;
}

export type ApplicantStatus = 'New' | 'Screening' | 'Approved' | 'Lease Sent' | 'Rejected';

export interface Applicant {
  id: string;
  name: string;
  email: string;
  propertyId: string;
  unitId: string;
  status: ApplicantStatus;
  appliedDate: string;
  creditScore?: number;
  monthlyIncome?: number;
}

export type NotificationType = 'alert' | 'info' | 'success';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}

export type TeamRole = 'Admin' | 'Manager' | 'Viewer';

export interface TeamMember {
  id: string;
  name: string;
  role: TeamRole;
  email: string;
  avatar?: string;
  status: 'Active' | 'Invited' | 'Inactive';
}

export type AnnouncementPriority = 'Normal' | 'Urgent';
export type AnnouncementChannel = 'email' | 'sms' | 'push';

export interface Announcement {
  id: string;
  title: string;
  message: string;
  propertyId: string; // 'all' for all properties
  priority: AnnouncementPriority;
  date: string;
  sender: string;
  channels: AnnouncementChannel[];
}

export type VendorSpecialty = 'Plumbing' | 'Electrical' | 'HVAC' | 'Appliance' | 'General' | 'Structural' | 'Landscaping' | 'Cleaning' | 'Painting';
export type VendorStatus = 'Active' | 'Inactive' | 'On Hold';

export interface Vendor {
  id: string;
  name: string; // Contact person name
  companyName: string;
  specialty: VendorSpecialty;
  email: string;
  phone: string;
  rating: number; // 1-5 scale
  insuranceExpiry: string;
  status: VendorStatus;
  jobsCompleted: number;
  avatar?: string;
}

export type TurnoverStatus = 'Move-Out' | 'Inspection' | 'Maintenance' | 'Cleaning' | 'Marketing' | 'Ready';

export interface TurnoverTask {
  id: string;
  name: string;
  completed: boolean;
}

export interface Turnover {
  id: string;
  unitId: string;
  propertyId: string;
  previousTenant: string;
  moveOutDate: string;
  projectedReadyDate: string;
  status: TurnoverStatus;
  budget: number;
  expenses: number;
  tasks: TurnoverTask[];
}

export type PackageCarrier = 'Amazon' | 'UPS' | 'FedEx' | 'USPS' | 'Other';
export type PackageStatus = 'Pending Pickup' | 'Picked Up';

export interface Package {
  id: string;
  carrier: PackageCarrier;
  recipientName: string;
  unitId: string;
  propertyId: string;
  arrivalDate: string;
  status: PackageStatus;
  pickupCode: string;
}

export type AmenityType = 'Gym' | 'Pool' | 'Clubhouse' | 'Meeting Room' | 'BBQ Pit' | 'Freight Elevator';
export type AmenityBookingStatus = 'Pending' | 'Confirmed' | 'Cancelled' | 'Completed';

export interface AmenityBooking {
  id: string;
  amenity: AmenityType | string;
  tenantName: string;
  unitId: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:MM
  endTime: string; // HH:MM
  status: AmenityBookingStatus;
}

export type UtilityType = 'Electric' | 'Water' | 'Gas' | 'Trash';
export type UtilityStatus = 'Normal' | 'High' | 'Low' | 'Anomaly';

export interface UtilityReading {
  id: string;
  propertyId: string;
  type: UtilityType;
  date: string; // YYYY-MM (for monthly reading)
  usage: number; // e.g., kWh, gallons, therms
  cost: number;
  status: UtilityStatus;
}

export type KeyStatus = 'In' | 'Out' | 'Lost';

export interface KeySet {
  id: string;
  unitId: string;
  propertyId: string;
  name: string; // e.g., "Master", "Spare", "Storage"
  status: KeyStatus;
  lastHolder?: string;
  lastCheckedOut?: string;
}

export type KeyLogStatus = 'Active' | 'Returned' | 'Overdue';

export interface KeyLog {
  id: string;
  keyId: string;
  holderName: string;
  checkoutDate: string;
  expectedReturn?: string;
  actualReturn?: string;
  status: KeyLogStatus;
}

export type ConversationStatus = 'Open' | 'Closed' | 'Archived';

export interface Conversation {
  id: string;
  userId: string; // Tenant or Vendor ID
  userName: string;
  userRole: User['role'];
  userAvatar?: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  propertyId?: string;
  unitId?: string;
  ticketId?: string;
  status?: ConversationStatus;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string; // 'manager', 'u1', 'v1' etc.
  text: string;
  timestamp: Date;
  isRead: boolean;
}

export type ListingStatus = 'Draft' | 'Active' | 'Pending' | 'Off-Market';

export interface Listing {
  id: string;
  propertyId: string;
  unitId: string;
  marketRent: number;
  sqFt: number;
  bedrooms: number;
  bathrooms: number;
  status: ListingStatus;
  daysOnMarket: number;
  views: number;
  inquiries: number;
  channels: string[]; // e.g., 'Zillow', 'Website'
  image?: string;
}

export type LeadStatus = 'New' | 'Contacted' | 'Tour Scheduled' | 'Application Invited' | 'Lost';

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  propertyId: string;
  interestedUnitId: string;
  source: string; // e.g., 'Zillow', 'Website', 'Referral'
  status: LeadStatus;
  tourDate?: string;
  lastContact: string;
}

export type ViolationType = 'Noise' | 'Smoking' | 'Pet' | 'Alteration' | 'Other';
export type ViolationStatus = 'Draft' | 'Notice Sent' | 'Fined' | 'Resolved' | 'Eviction Process';

export interface ViolationHistoryEntry {
  date: string;
  action: string;
}

export interface Violation {
  id: string;
  propertyId: string;
  unitId: string;
  tenantName: string;
  type: ViolationType;
  description: string;
  date: string;
  status: ViolationStatus;
  fineAmount?: number;
  history: ViolationHistoryEntry[];
}

export type InventoryCategory = 'HVAC' | 'Plumbing' | 'Electrical' | 'Paint' | 'Cleaning' | 'General';

export interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  category: InventoryCategory;
  quantity: number;
  unitCost: number;
  reorderPoint: number;
  location: string;
  lastRestocked: string;
}

export type IntegrationCategory = 'Accounting' | 'Payment' | 'Communication' | 'IoT' | 'Marketing' | 'CRM' | 'Smart Home';
export type IntegrationStatus = 'Connected' | 'Disconnected' | 'Pending';

export interface Integration {
  id: string;
  name: string;
  description: string;
  category: IntegrationCategory;
  status: IntegrationStatus;
  icon: string; // Name of Lucide icon
}

export type BudgetType = 'Income' | 'Expense';
export type BudgetCategory = ExpenseCategory | PaymentType | 'General Income' | 'General Expense'; // Extend as needed

export interface Budget {
  id: string;
  propertyId: string;
  year: number;
  category: BudgetCategory;
  type: BudgetType;
  monthlyAmount: number;
}

export type IoTDeviceType = 'Lock' | 'Thermostat' | 'Camera' | 'Sensor' | 'Lighting';
export type IoTDeviceStatus = 'Online' | 'Offline' | 'Low Battery';

export interface IoTDeviceState {
  locked?: boolean;
  temperature?: number;
  targetTemperature?: number;
  mode?: 'Heat' | 'Cool' | 'Auto' | 'Eco' | 'Off';
  motionDetected?: boolean;
  leakDetected?: boolean;
  lightOn?: boolean;
  brightness?: number;
}

export interface IoTDevice {
  id: string;
  propertyId: string;
  unitId: string; // 'Common' for common areas
  type: IoTDeviceType;
  name: string;
  status: IoTDeviceStatus;
  batteryLevel: number; // 0-100
  state: IoTDeviceState;
  lastUpdate: string;
}

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  action: string; // e.g., "Created Ticket", "Approved Invoice"
  target: string; // e.g., "Ticket #T1", "Inv #8821", "Unit 402 Lease"
  timestamp: string;
  ipAddress: string;
}

export type ProjectType = 'Renovation' | 'Repair' | 'Upgrade' | 'Development';
export type ProjectStatus = 'Planning' | 'In Progress' | 'Completed' | 'On Hold';

export interface ProjectMilestone {
  id: string;
  title: string;
  date: string;
  status: 'Pending' | 'In Progress' | 'Completed' | 'Delayed';
}

export interface Project {
  id: string;
  title: string;
  propertyId: string;
  type: ProjectType;
  status: ProjectStatus;
  budget: number;
  spent: number;
  startDate: string;
  endDate: string;
  progress: number; // percentage
  projectedRentIncrease?: number; // per month after completion
  milestones: ProjectMilestone[];
}

export type CommunityPostType = 'General' | 'Marketplace' | 'Question' | 'Alert';

export interface CommunityPost {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar?: string;
  propertyId: string; // 'all' for all properties
  type: CommunityPostType;
  content: string;
  image?: string;
  price?: number; // For marketplace posts
  likes: number;
  comments: number;
  timestamp: string;
}

export interface CommunityEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  propertyId: string; // 'all' for all properties
  attendees: number;
  image?: string;
}

export type AutomationTrigger = 'Ticket Created' | 'Rent Overdue' | 'Lease Expiring' | 'Move-Out Scheduled' | 'Package Received';
export type AutomationAction = 'Send Email' | 'Send SMS' | 'Assign Vendor' | 'Apply Fee' | 'Create Task' | 'Log Event';

export interface AutomationWorkflow {
  id: string;
  name: string;
  trigger: AutomationTrigger;
  condition?: string; // e.g., "Priority = High AND Category = Plumbing"
  action: AutomationAction;
  target: string; // e.g., "Tenant", "Manager", "Mario's Plumbing", "Notification Channel"
  active: boolean;
  lastRun?: string;
}

export interface ScreeningData {
  applicantId: string;
  creditScore: number;
  paymentHistory: number; // percentage of on-time payments
  creditUtilization: number; // percentage
  derogatoryMarks: number;
  criminalRecord: 'Clear' | 'Minor Infraction' | 'Major Offense';
  evictionRecord: 'Clear' | 'Found';
  employmentStatus: 'Employed' | 'Self-Employed' | 'Unemployed' | 'Student';
  annualIncome: number;
  debtToIncome: number; // percentage
  recommendation: 'Approve' | 'Conditional' | 'Decline';
  notes?: string;
}

export type ParkingSpotType = 'Standard' | 'Compact' | 'Handicap' | 'EV' | 'Motorcycle';
export type ParkingSpotStatus = 'Available' | 'Occupied' | 'Reserved' | 'Disabled';

export interface ParkingSpot {
  id: string;
  number: string;
  propertyId: string;
  type: ParkingSpotType;
  status: ParkingSpotStatus;
  vehicleId?: string; // Link to vehicle if occupied
  unitId?: string; // Assigned to a unit
  level?: string; // P1, P2, etc.
}

export interface Vehicle {
  id: string;
  propertyId: string;
  unitId: string;
  ownerName: string;
  make: string;
  model: string;
  color: string;
  plate: string;
  permitNumber?: string;
}

export type VisitorType = 'Guest' | 'Delivery' | 'Service';
export type VisitorStatus = 'Scheduled' | 'Checked In' | 'Departed';

export interface Visitor {
  id: string;
  guestName: string;
  type: VisitorType;
  hostName: string; // Tenant name or Manager
  unitId: string;
  propertyId: string;
  accessCode: string;
  validFrom: string;
  validUntil: string;
  status: VisitorStatus;
  checkInTime?: string;
  checkOutTime?: string;
}

export interface MarketComp {
  id: string;
  address: string;
  rent: number;
  sqft: number;
  bedrooms: number;
  bathrooms: number;
  daysOnMarket: number;
  source: string; // e.g., Zillow, Apartments.com
}

export interface InvestmentProperty {
  id: string;
  address: string;
  price: number;
  units: number;
  noi: number; // Net Operating Income
  capRate: number; // Capitalization Rate (e.g., 0.055 for 5.5%)
  status: 'For Sale' | 'Pending' | 'Sold';
}

export type DataImportType = 'Properties' | 'Tenants' | 'Vehicles' | 'Vendors' | 'Expenses';
export type DataImportStatus = 'Pending' | 'Processing' | 'Completed' | 'Failed';

export interface DataImportJob {
  id: string;
  type: DataImportType;
  status: DataImportStatus;
  fileName: string;
  recordCount: number;
  errors: number;
  submittedAt: string;
}

export type HelpArticleCategory = 'Getting Started' | 'Financials' | 'Maintenance' | 'Leasing' | 'Account' | 'Community' | 'Integrations';

export interface HelpArticle {
  id: string;
  title: string;
  category: HelpArticleCategory;
  content: string;
  tags: string[];
}

export interface StatCardProps {
  title: string;
  value: string;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
  icon: React.ReactNode;
}

export interface DashboardConfig {
  showFinancials: boolean;
  showPortfolio: boolean;
  showReports: boolean;
  showUrgentIssues: boolean;
}

export interface OnboardingStep {
  targetId: string;
  title: string;
  content: string;
  position: 'top' | 'bottom' | 'left' | 'right';
}

export interface InspectionItem {
  id: string;
  name: string;
  status: 'Good' | 'Fair' | 'Damaged';
  hasPhoto: boolean;
  notes?: string;
}

export interface Inspection {
  id: string;
  propertyId: string;
  unitId: string;
  type: 'Move-In' | 'Move-Out' | 'Periodic';
  date: string;
  inspector: string;
  status: 'Scheduled' | 'In Progress' | 'Completed';
  items: Record<string, InspectionItem[]>; // Grouped by room, e.g., { "Kitchen": [...], "Bedroom": [...] }
  summary?: string;
}

export interface RenewalOffer {
  id: string;
  propertyId: string;
  unitId: string;
  tenantName: string;
  currentRent: number;
  newRent: number;
  leaseStart: string; // YYYY-MM-DD
  leaseEnd: string; // YYYY-MM-DD
  status: 'Pending' | 'Accepted' | 'Declined';
  sentDate: string;
}

export type CalendarEventType = 'Maintenance' | 'Lease' | 'Payment' | 'Reminder';

export interface CalendarEvent {
  id: string;
  title: string;
  date: string; // ISO string
  type: CalendarEventType;
  status?: 'Urgent' | 'Upcoming' | 'Completed';
  description?: string;
  relatedId?: string; // Link to ticket, document, etc.
}

export interface MarketingSiteConfig {
  propertyId: string;
  headline: string;
  subheadline: string;
  primaryColor: string;
  showAmenities: boolean;
  showFloorplans: boolean;
  contactEmail: string;
  // Potentially more options like custom domain, SEO, etc.
}

export interface ReportDefinition {
  id: string;
  name: string;
  description: string;
  category: string;
  columns: string[];
}
