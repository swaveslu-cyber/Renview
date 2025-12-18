// This file simulates a backend API service using localStorage for persistence
// and artificial delays to mimic network latency.

import { 
  Property, Ticket, Payment, Expense, Document, Applicant, Notification, TeamMember, 
  Announcement, Vendor, Turnover, Package, AmenityBooking, UtilityReading, 
  MaintenanceSchedule, KeySet, KeyLog, Conversation, Message, Listing, Lead, 
  Violation, InventoryItem, Integration, Budget, IoTDevice, AuditLog, Project, 
  CommunityPost, CommunityEvent, AutomationWorkflow, ScreeningData, ParkingSpot, 
  Vehicle, Visitor, MarketComp, InvestmentProperty, DataImportJob, HelpArticle, DashboardConfig,
  Inspection, RenewalOffer
} from '../types';

import { 
  MOCK_PROPERTIES, INITIAL_TICKETS, MOCK_ASSETS, MOCK_PAYMENTS, MOCK_EXPENSES, 
  MOCK_DOCUMENTS, MOCK_APPLICANTS, MOCK_NOTIFICATIONS, MOCK_TEAM, 
  MOCK_ANNOUNCEMENTS, MOCK_VENDORS, MOCK_PACKAGES, MOCK_BOOKINGS, 
  MOCK_UTILITIES, MOCK_SCHEDULES, MOCK_CONVERSATIONS, MOCK_MESSAGES, 
  MOCK_LISTINGS, MOCK_LEADS, MOCK_VIOLATIONS, MOCK_INVENTORY, 
  MOCK_INTEGRATIONS, MOCK_BUDGET, MOCK_DEVICES, MOCK_AUDIT_LOGS, 
  MOCK_PROJECTS, MOCK_COMMUNITY_POSTS, MOCK_COMMUNITY_EVENTS, MOCK_WORKFLOWS, 
  MOCK_PARKING_SPOTS, MOCK_VEHICLES, MOCK_VISITORS, MOCK_COMPS, 
  MOCK_INVESTMENTS, MOCK_IMPORT_JOBS, MOCK_HELP_ARTICLES, MOCK_KEYS, MOCK_KEY_LOGS
} from '../constants';

const LATENCY = 500; // ms

// --- Utility Functions ---
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

const getStore = <T>(key: string, defaultData: T): T => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultData;
  } catch (e) {
    console.error(`Error reading from localStorage for key ${key}:`, e);
    return defaultData;
  }
};

const setStore = <T>(key: string, data: T): void => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.error(`Error writing to localStorage for key ${key}:`, e);
  }
};

const generateId = () => Math.random().toString(36).substr(2, 9);

// --- API Service Implementation ---

interface MockApiService {
  // Global / App State
  resetAllData(): Promise<void>;
  getDashboardConfig(): Promise<DashboardConfig>;
  updateDashboardConfig(config: DashboardConfig): Promise<DashboardConfig>;
  getTourCompletedStatus(): Promise<boolean>;
  setTourCompletedStatus(status: boolean): Promise<boolean>;

  // Properties
  getAllProperties(): Promise<Property[]>;
  getProperty(id: string): Promise<Property | undefined>;
  createProperty(property: Omit<Property, 'id'>): Promise<Property>;
  updateProperty(id: string, updates: Partial<Property>): Promise<Property>;
  deleteProperty(id: string): Promise<void>;

  // Tickets
  getAllTickets(): Promise<Ticket[]>;
  getTicket(id: string): Promise<Ticket | undefined>;
  createTicket(ticket: Omit<Ticket, 'id' | 'createdAt' | 'activityLog'>): Promise<Ticket>; // activityLog starts empty
  updateTicket(id: string, updates: Partial<Ticket>): Promise<Ticket>;
  
  // Payments
  getAllPayments(): Promise<Payment[]>;
  createPayment(payment: Omit<Payment, 'id'>): Promise<Payment>;

  // Expenses
  getAllExpenses(): Promise<Expense[]>;
  createExpense(expense: Omit<Expense, 'id'>): Promise<Expense>;

  // Announcements
  getAllAnnouncements(): Promise<Announcement[]>;
  createAnnouncement(announcement: Omit<Announcement, 'id' | 'date' | 'sender'>): Promise<Announcement>;

  // Conversations & Messages
  getAllConversations(): Promise<Conversation[]>;
  getConversationMessages(conversationId: string): Promise<Message[]>;
  createMessage(message: Omit<Message, 'id' | 'timestamp' | 'isRead'>): Promise<Message>;
  updateConversation(id: string, updates: Partial<Conversation>): Promise<Conversation>;

  // Schedules (PPM)
  getAllSchedules(): Promise<MaintenanceSchedule[]>;
  updateSchedule(id: string, updates: Partial<MaintenanceSchedule>): Promise<MaintenanceSchedule>;
  createSchedule(schedule: Omit<MaintenanceSchedule, 'id'>): Promise<MaintenanceSchedule>;

  // Community Posts
  getAllCommunityPosts(): Promise<CommunityPost[]>;
  createCommunityPost(post: Omit<CommunityPost, 'id' | 'likes' | 'comments' | 'timestamp'>): Promise<CommunityPost>;
  deleteCommunityPost(id: string): Promise<void>;

  // Workflows
  getAllWorkflows(): Promise<AutomationWorkflow[]>;
  createWorkflow(workflow: Omit<AutomationWorkflow, 'id' | 'lastRun'>): Promise<AutomationWorkflow>;
  updateWorkflow(id: string, updates: Partial<AutomationWorkflow>): Promise<AutomationWorkflow>;
  deleteWorkflow(id: string): Promise<void>;

  // Vendors
  getAllVendors(): Promise<Vendor[]>;
  updateVendor(id: string, updates: Partial<Vendor>): Promise<Vendor>;

  // Applicants
  getAllApplicants(): Promise<Applicant[]>;
  createApplicant(applicant: Omit<Applicant, 'id' | 'appliedDate'>): Promise<Applicant>;
  updateApplicant(id: string, updates: Partial<Applicant>): Promise<Applicant>;

  // Inspections
  getAllInspections(): Promise<Inspection[]>;
  createInspection(inspection: Omit<Inspection, 'id'>): Promise<Inspection>;

  // Renewal Offers
  getAllRenewalOffers(): Promise<RenewalOffer[]>;
  createRenewalOffer(offer: Omit<RenewalOffer, 'id' | 'sentDate'>): Promise<RenewalOffer>;
  updateRenewalOffer(id: string, updates: Partial<RenewalOffer>): Promise<RenewalOffer>;

  // Packages
  getAllPackages(): Promise<Package[]>;
  createPackage(pkg: Omit<Package, 'id' | 'arrivalDate' | 'pickupCode'>): Promise<Package>;
  updatePackage(id: string, updates: Partial<Package>): Promise<Package>;

  // Bookings
  getAllBookings(): Promise<AmenityBooking[]>;
  createBooking(booking: Omit<AmenityBooking, 'id'>): Promise<AmenityBooking>;

  // Utilities
  getAllUtilityReadings(): Promise<UtilityReading[]>;
  
  // Keys
  getAllKeys(): Promise<KeySet[]>;
  updateKey(id: string, updates: Partial<KeySet>): Promise<KeySet>;
  getAllKeyLogs(): Promise<KeyLog[]>;
  createKeyLog(log: Omit<KeyLog, 'id'>): Promise<KeyLog>;
  updateKeyLog(id: string, updates: Partial<KeyLog>): Promise<KeyLog>;

  // Listings
  getAllListings(): Promise<Listing[]>;
  updateListing(id: string, updates: Partial<Listing>): Promise<Listing>;

  // Leads
  getAllLeads(): Promise<Lead[]>;
  createLead(lead: Omit<Lead, 'id' | 'lastContact'>): Promise<Lead>;
  updateLead(id: string, updates: Partial<Lead>): Promise<Lead>;

  // Violations
  getAllViolations(): Promise<Violation[]>;
  createViolation(violation: Omit<Violation, 'id' | 'date' | 'history'>): Promise<Violation>;
  updateViolation(id: string, updates: Partial<Violation>): Promise<Violation>;

  // Inventory
  getAllInventoryItems(): Promise<InventoryItem[]>;
  updateInventoryItem(id: string, updates: Partial<InventoryItem>): Promise<InventoryItem>;

  // Integrations
  getAllIntegrations(): Promise<Integration[]>;
  updateIntegration(id: string, updates: Partial<Integration>): Promise<Integration>;

  // IoT Devices
  getAllIoTDevices(): Promise<IoTDevice[]>;
  updateIoTDevice(id: string, updates: Partial<IoTDevice>): Promise<IoTDevice>;

  // Audit Logs
  getAllAuditLogs(): Promise<AuditLog[]>;
  createAuditLog(log: Omit<AuditLog, 'id' | 'timestamp'>): Promise<AuditLog>;

  // Projects (CapEx)
  getAllProjects(): Promise<Project[]>;
  createProject(project: Omit<Project, 'id'>): Promise<Project>;
  updateProject(id: string, updates: Partial<Project>): Promise<Project>;

  // Community Events
  getAllCommunityEvents(): Promise<CommunityEvent[]>;
  createCommunityEvent(event: Omit<CommunityEvent, 'id'>): Promise<CommunityEvent>;

  // Parking
  getAllParkingSpots(): Promise<ParkingSpot[]>;
  updateParkingSpot(id: string, updates: Partial<ParkingSpot>): Promise<ParkingSpot>;
  getAllVehicles(): Promise<Vehicle[]>;
  createVehicle(vehicle: Omit<Vehicle, 'id'>): Promise<Vehicle>;
  updateVehicle(id: string, updates: Partial<Vehicle>): Promise<Vehicle>;

  // Visitors
  getAllVisitors(): Promise<Visitor[]>;
  createVisitor(visitor: Omit<Visitor, 'id'>): Promise<Visitor>;
  updateVisitor(id: string, updates: Partial<Visitor>): Promise<Visitor>;

  // Market Comps & Investments
  getAllMarketComps(): Promise<MarketComp[]>;
  getAllInvestmentProperties(): Promise<InvestmentProperty[]>;

  // Data Import Jobs
  getAllImportJobs(): Promise<DataImportJob[]>;
  createImportJob(job: Omit<DataImportJob, 'id' | 'submittedAt'>): Promise<DataImportJob>;

  // Help Articles
  getAllHelpArticles(): Promise<HelpArticle[]>;
}

const mockApiService: MockApiService = {
  // --- Global / App State ---
  async resetAllData() {
    await delay(LATENCY);
    localStorage.clear();
    // Re-initialize default data by simply calling the getters with defaultData.
    // Subsequent calls to getStore will then use the MOCK_DATA
    mockApiService.getAllProperties(); 
    mockApiService.getAllTickets();
    mockApiService.getAllPayments();
    mockApiService.getAllExpenses();
    mockApiService.getAllAnnouncements();
    mockApiService.getAllConversations();
    mockApiService.getConversationMessages(''); // Empty call to populate messages
    mockApiService.getAllSchedules();
    mockApiService.getAllCommunityPosts();
    mockApiService.getAllWorkflows();
    mockApiService.getAllVendors();
    mockApiService.getAllApplicants();
    mockApiService.getAllInspections();
    mockApiService.getAllRenewalOffers();
    mockApiService.getAllPackages();
    mockApiService.getAllBookings();
    mockApiService.getAllUtilityReadings();
    mockApiService.getAllKeys();
    mockApiService.getAllKeyLogs();
    mockApiService.getAllListings();
    mockApiService.getAllLeads();
    mockApiService.getAllViolations();
    mockApiService.getAllInventoryItems();
    mockApiService.getAllIntegrations();
    mockApiService.getAllIoTDevices();
    mockApiService.getAllAuditLogs();
    mockApiService.getAllProjects();
    mockApiService.getAllCommunityEvents();
    mockApiService.getAllParkingSpots();
    mockApiService.getAllVehicles();
    mockApiService.getAllVisitors();
    mockApiService.getAllImportJobs();
    mockApiService.getAllHelpArticles();
    // Reset specific app states
    mockApiService.updateDashboardConfig({
      showFinancials: true,
      showPortfolio: true,
      showReports: true,
      showUrgentIssues: true,
    });
    mockApiService.setTourCompletedStatus(false);
  },

  async getDashboardConfig(): Promise<DashboardConfig> {
    await delay(LATENCY);
    return getStore('dashboard_config', {
      showFinancials: true,
      showPortfolio: true,
      showReports: true,
      showUrgentIssues: true,
    });
  },
  async updateDashboardConfig(config: DashboardConfig): Promise<DashboardConfig> {
    await delay(LATENCY);
    setStore('dashboard_config', config);
    return config;
  },

  async getTourCompletedStatus(): Promise<boolean> {
    await delay(LATENCY);
    return getStore('tour_completed', false);
  },
  async setTourCompletedStatus(status: boolean): Promise<boolean> {
    await delay(LATENCY);
    setStore('tour_completed', status);
    return status;
  },

  // --- Properties ---
  async getAllProperties(): Promise<Property[]> {
    await delay(LATENCY);
    return getStore('properties', MOCK_PROPERTIES);
  },
  async getProperty(id: string): Promise<Property | undefined> {
    await delay(LATENCY);
    const properties = getStore<Property[]>('properties', MOCK_PROPERTIES);
    return properties.find(p => p.id === id);
  },
  async createProperty(newProperty: Omit<Property, 'id'>): Promise<Property> {
    await delay(LATENCY);
    const properties = getStore<Property[]>('properties', MOCK_PROPERTIES);
    const property: Property = { ...newProperty, id: generateId() };
    properties.unshift(property); // Add to beginning for visibility
    setStore('properties', properties);
    return property;
  },
  async updateProperty(id: string, updates: Partial<Property>): Promise<Property> {
    await delay(LATENCY);
    let properties = getStore<Property[]>('properties', MOCK_PROPERTIES);
    properties = properties.map(p => p.id === id ? { ...p, ...updates } : p);
    setStore('properties', properties);
    return properties.find(p => p.id === id)!;
  },
  async deleteProperty(id: string): Promise<void> {
    await delay(LATENCY);
    let properties = getStore<Property[]>('properties', MOCK_PROPERTIES);
    properties = properties.filter(p => p.id !== id);
    setStore('properties', properties);
  },

  // --- Tickets ---
  async getAllTickets(): Promise<Ticket[]> {
    await delay(LATENCY);
    return getStore('tickets', INITIAL_TICKETS);
  },
  async getTicket(id: string): Promise<Ticket | undefined> {
    await delay(LATENCY);
    const tickets = getStore<Ticket[]>('tickets', INITIAL_TICKETS);
    return tickets.find(t => t.id === id);
  },
  async createTicket(newTicket: Omit<Ticket, 'id' | 'createdAt' | 'activityLog'>): Promise<Ticket> {
    await delay(LATENCY);
    const tickets = getStore<Ticket[]>('tickets', INITIAL_TICKETS);
    const ticket: Ticket = { 
      ...newTicket, 
      id: generateId(), 
      createdAt: new Date().toISOString(), 
      activityLog: [{
        id: generateId(),
        type: 'status_change',
        userId: 'sys',
        userName: 'System',
        userRole: 'System',
        message: 'Ticket created',
        timestamp: new Date().toISOString()
      }]
    };
    tickets.unshift(ticket);
    setStore('tickets', tickets);
    return ticket;
  },
  async updateTicket(id: string, updates: Partial<Ticket>): Promise<Ticket> {
    await delay(LATENCY);
    let tickets = getStore<Ticket[]>('tickets', INITIAL_TICKETS);
    const updatedTicket = tickets.find(t => t.id === id);
    if (!updatedTicket) throw new Error('Ticket not found');
    
    const newTicket = { ...updatedTicket, ...updates };
    tickets = tickets.map(t => t.id === id ? newTicket : t);
    setStore('tickets', tickets);
    return newTicket;
  },

  // --- Payments ---
  async getAllPayments(): Promise<Payment[]> {
    await delay(LATENCY);
    return getStore('payments', MOCK_PAYMENTS);
  },
  async createPayment(newPayment: Omit<Payment, 'id'>): Promise<Payment> {
    await delay(LATENCY);
    const payments = getStore<Payment[]>('payments', MOCK_PAYMENTS);
    const payment: Payment = { ...newPayment, id: generateId() };
    payments.unshift(payment);
    setStore('payments', payments);
    return payment;
  },

  // --- Expenses ---
  async getAllExpenses(): Promise<Expense[]> {
    await delay(LATENCY);
    return getStore('expenses', MOCK_EXPENSES);
  },
  async createExpense(newExpense: Omit<Expense, 'id'>): Promise<Expense> {
    await delay(LATENCY);
    const expenses = getStore<Expense[]>('expenses', MOCK_EXPENSES);
    const expense: Expense = { ...newExpense, id: generateId() };
    expenses.unshift(expense);
    setStore('expenses', expenses);
    return expense;
  },

  // --- Announcements ---
  async getAllAnnouncements(): Promise<Announcement[]> {
    await delay(LATENCY);
    return getStore('announcements', MOCK_ANNOUNCEMENTS);
  },
  async createAnnouncement(newAnnouncement: Omit<Announcement, 'id' | 'date' | 'sender'>): Promise<Announcement> {
    await delay(LATENCY);
    const announcements = getStore<Announcement[]>('announcements', MOCK_ANNOUNCEMENTS);
    const announcement: Announcement = { 
      ...newAnnouncement, 
      id: generateId(), 
      date: new Date().toISOString(), 
      sender: 'Manager' 
    };
    announcements.unshift(announcement);
    setStore('announcements', announcements);
    return announcement;
  },

  // --- Conversations & Messages ---
  async getAllConversations(): Promise<Conversation[]> {
    await delay(LATENCY);
    return getStore('conversations', MOCK_CONVERSATIONS);
  },
  async getConversationMessages(conversationId: string): Promise<Message[]> {
    await delay(LATENCY);
    return getStore('messages', MOCK_MESSAGES.filter(m => m.conversationId === conversationId));
  },
  async createMessage(newMessageData: Omit<Message, 'id' | 'timestamp' | 'isRead'>): Promise<Message> {
    await delay(LATENCY);
    const messages = getStore<Message[]>('messages', MOCK_MESSAGES);
    const message: Message = { ...newMessageData, id: generateId(), timestamp: new Date(), isRead: true };
    messages.push(message);
    setStore('messages', messages);
    return message;
  },
  async updateConversation(id: string, updates: Partial<Conversation>): Promise<Conversation> {
    await delay(LATENCY);
    let conversations = getStore<Conversation[]>('conversations', MOCK_CONVERSATIONS);
    const updatedConv = conversations.find(c => c.id === id);
    if (!updatedConv) throw new Error('Conversation not found');
    const newConversation = { ...updatedConv, ...updates };
    conversations = conversations.map(c => c.id === id ? newConversation : c);
    setStore('conversations', conversations);
    return newConversation;
  },

  // --- Schedules (PPM) ---
  async getAllSchedules(): Promise<MaintenanceSchedule[]> {
    await delay(LATENCY);
    return getStore('schedules', MOCK_SCHEDULES);
  },
  async updateSchedule(id: string, updates: Partial<MaintenanceSchedule>): Promise<MaintenanceSchedule> {
    await delay(LATENCY);
    let schedules = getStore<MaintenanceSchedule[]>('schedules', MOCK_SCHEDULES);
    const updatedSchedule = schedules.find(s => s.id === id);
    if (!updatedSchedule) throw new Error('Schedule not found');
    const newSchedule = { ...updatedSchedule, ...updates };
    schedules = schedules.map(s => s.id === id ? newSchedule : s);
    setStore('schedules', schedules);
    return newSchedule;
  },
  async createSchedule(newSchedule: Omit<MaintenanceSchedule, 'id'>): Promise<MaintenanceSchedule> {
    await delay(LATENCY);
    const schedules = getStore<MaintenanceSchedule[]>('schedules', MOCK_SCHEDULES);
    const schedule: MaintenanceSchedule = { ...newSchedule, id: generateId() };
    schedules.unshift(schedule);
    setStore('schedules', schedules);
    return schedule;
  },

  // --- Community Posts ---
  async getAllCommunityPosts(): Promise<CommunityPost[]> {
    await delay(LATENCY);
    return getStore('community_posts', MOCK_COMMUNITY_POSTS);
  },
  async createCommunityPost(newPost: Omit<CommunityPost, 'id' | 'likes' | 'comments' | 'timestamp'>): Promise<CommunityPost> {
    await delay(LATENCY);
    const posts = getStore<CommunityPost[]>('community_posts', MOCK_COMMUNITY_POSTS);
    const post: CommunityPost = { 
      ...newPost, 
      id: generateId(), 
      likes: 0, 
      comments: 0, 
      timestamp: new Date().toISOString() 
    };
    posts.unshift(post);
    setStore('community_posts', posts);
    return post;
  },
  async deleteCommunityPost(id: string): Promise<void> {
    await delay(LATENCY);
    let posts = getStore<CommunityPost[]>('community_posts', MOCK_COMMUNITY_POSTS);
    posts = posts.filter(p => p.id !== id);
    setStore('community_posts', posts);
  },

  // --- Workflows ---
  async getAllWorkflows(): Promise<AutomationWorkflow[]> {
    await delay(LATENCY);
    return getStore('workflows', MOCK_WORKFLOWS);
  },
  async createWorkflow(newWorkflow: Omit<AutomationWorkflow, 'id' | 'lastRun'>): Promise<AutomationWorkflow> {
    await delay(LATENCY);
    const workflows = getStore<AutomationWorkflow[]>('workflows', MOCK_WORKFLOWS);
    const workflow: AutomationWorkflow = { ...newWorkflow, id: generateId() };
    workflows.unshift(workflow);
    setStore('workflows', workflows);
    return workflow;
  },
  async updateWorkflow(id: string, updates: Partial<AutomationWorkflow>): Promise<AutomationWorkflow> {
    await delay(LATENCY);
    let workflows = getStore<AutomationWorkflow[]>('workflows', MOCK_WORKFLOWS);
    const updatedWorkflow = workflows.find(w => w.id === id);
    if (!updatedWorkflow) throw new Error('Workflow not found');
    const newWorkflow = { ...updatedWorkflow, ...updates };
    workflows = workflows.map(w => w.id === id ? newWorkflow : w);
    setStore('workflows', workflows);
    return newWorkflow;
  },
  async deleteWorkflow(id: string): Promise<void> {
    await delay(LATENCY);
    let workflows = getStore<AutomationWorkflow[]>('workflows', MOCK_WORKFLOWS);
    workflows = workflows.filter(w => w.id !== id);
    setStore('workflows', workflows);
  },

  // --- Vendors ---
  async getAllVendors(): Promise<Vendor[]> {
    await delay(LATENCY);
    return getStore('vendors', MOCK_VENDORS);
  },
  async updateVendor(id: string, updates: Partial<Vendor>): Promise<Vendor> {
    await delay(LATENCY);
    let vendors = getStore<Vendor[]>('vendors', MOCK_VENDORS);
    const updatedVendor = vendors.find(v => v.id === id);
    if (!updatedVendor) throw new Error('Vendor not found');
    const newVendor = { ...updatedVendor, ...updates };
    vendors = vendors.map(v => v.id === id ? newVendor : v);
    setStore('vendors', vendors);
    return newVendor;
  },

  // --- Applicants ---
  async getAllApplicants(): Promise<Applicant[]> {
    await delay(LATENCY);
    return getStore('applicants', MOCK_APPLICANTS);
  },
  async createApplicant(newApplicant: Omit<Applicant, 'id' | 'appliedDate'>): Promise<Applicant> {
    await delay(LATENCY);
    const applicants = getStore<Applicant[]>('applicants', MOCK_APPLICANTS);
    const applicant: Applicant = { 
      ...newApplicant, 
      id: generateId(), 
      appliedDate: new Date().toISOString() 
    };
    applicants.unshift(applicant);
    setStore('applicants', applicants);
    return applicant;
  },
  async updateApplicant(id: string, updates: Partial<Applicant>): Promise<Applicant> {
    await delay(LATENCY);
    let applicants = getStore<Applicant[]>('applicants', MOCK_APPLICANTS);
    const updatedApplicant = applicants.find(a => a.id === id);
    if (!updatedApplicant) throw new Error('Applicant not found');
    const newApplicant = { ...updatedApplicant, ...updates };
    applicants = applicants.map(a => a.id === id ? newApplicant : a);
    setStore('applicants', applicants);
    return newApplicant;
  },

  // --- Inspections ---
  async getAllInspections(): Promise<Inspection[]> {
    await delay(LATENCY);
    return getStore('inspections', []);
  },
  async createInspection(newInspection: Omit<Inspection, 'id'>): Promise<Inspection> {
    await delay(LATENCY);
    const inspections = getStore<Inspection[]>('inspections', []);
    const inspection: Inspection = { ...newInspection, id: generateId() };
    inspections.unshift(inspection);
    setStore('inspections', inspections);
    return inspection;
  },

  // --- Renewal Offers ---
  async getAllRenewalOffers(): Promise<RenewalOffer[]> {
    await delay(LATENCY);
    return getStore('renewal_offers', []);
  },
  async createRenewalOffer(newOffer: Omit<RenewalOffer, 'id' | 'sentDate'>): Promise<RenewalOffer> {
    await delay(LATENCY);
    const offers = getStore<RenewalOffer[]>('renewal_offers', []);
    const offer: RenewalOffer = { ...newOffer, id: generateId(), sentDate: new Date().toISOString() };
    offers.unshift(offer);
    setStore('renewal_offers', offers);
    return offer;
  },
  async updateRenewalOffer(id: string, updates: Partial<RenewalOffer>): Promise<RenewalOffer> {
    await delay(LATENCY);
    let offers = getStore<RenewalOffer[]>('renewal_offers', []);
    const updatedOffer = offers.find(o => o.id === id);
    if (!updatedOffer) throw new Error('Renewal offer not found');
    const newOffer = { ...updatedOffer, ...updates };
    offers = offers.map(o => o.id === id ? newOffer : o);
    setStore('renewal_offers', offers);
    return newOffer;
  },

  // --- Packages ---
  async getAllPackages(): Promise<Package[]> {
    await delay(LATENCY);
    return getStore('packages', MOCK_PACKAGES);
  },
  async createPackage(newPkg: Omit<Package, 'id' | 'arrivalDate' | 'pickupCode'>): Promise<Package> {
    await delay(LATENCY);
    const packages = getStore<Package[]>('packages', MOCK_PACKAGES);
    const pkg: Package = { 
      ...newPkg, 
      id: generateId(), 
      arrivalDate: new Date().toISOString(), 
      pickupCode: Math.floor(1000 + Math.random() * 9000).toString() 
    };
    packages.unshift(pkg);
    setStore('packages', packages);
    return pkg;
  },
  async updatePackage(id: string, updates: Partial<Package>): Promise<Package> {
    await delay(LATENCY);
    let packages = getStore<Package[]>('packages', MOCK_PACKAGES);
    const updatedPkg = packages.find(p => p.id === id);
    if (!updatedPkg) throw new Error('Package not found');
    const newPkg = { ...updatedPkg, ...updates };
    packages = packages.map(p => p.id === id ? newPkg : p);
    setStore('packages', packages);
    return newPkg;
  },

  // --- Bookings ---
  async getAllBookings(): Promise<AmenityBooking[]> {
    await delay(LATENCY);
    return getStore('bookings', MOCK_BOOKINGS);
  },
  async createBooking(newBooking: Omit<AmenityBooking, 'id'>): Promise<AmenityBooking> {
    await delay(LATENCY);
    const bookings = getStore<AmenityBooking[]>('bookings', MOCK_BOOKINGS);
    const booking: AmenityBooking = { ...newBooking, id: generateId() };
    bookings.unshift(booking);
    setStore('bookings', bookings);
    return booking;
  },

  // --- Utilities ---
  async getAllUtilityReadings(): Promise<UtilityReading[]> {
    await delay(LATENCY);
    return getStore('utility_readings', MOCK_UTILITIES);
  },

  // --- Keys ---
  async getAllKeys(): Promise<KeySet[]> {
    await delay(LATENCY);
    return getStore('keys', MOCK_KEYS);
  },
  async updateKey(id: string, updates: Partial<KeySet>): Promise<KeySet> {
    await delay(LATENCY);
    let keys = getStore<KeySet[]>('keys', MOCK_KEYS);
    const updatedKey = keys.find(k => k.id === id);
    if (!updatedKey) throw new Error('Key not found');
    const newKey = { ...updatedKey, ...updates };
    keys = keys.map(k => k.id === id ? newKey : k);
    setStore('keys', keys);
    return newKey;
  },
  async getAllKeyLogs(): Promise<KeyLog[]> {
    await delay(LATENCY);
    return getStore('key_logs', MOCK_KEY_LOGS);
  },
  async createKeyLog(newLog: Omit<KeyLog, 'id'>): Promise<KeyLog> {
    await delay(LATENCY);
    const logs = getStore<KeyLog[]>('key_logs', MOCK_KEY_LOGS);
    const log: KeyLog = { ...newLog, id: generateId() };
    logs.unshift(log);
    setStore('key_logs', logs);
    return log;
  },
  async updateKeyLog(id: string, updates: Partial<KeyLog>): Promise<KeyLog> {
    await delay(LATENCY);
    let logs = getStore<KeyLog[]>('key_logs', MOCK_KEY_LOGS);
    const updatedLog = logs.find(l => l.id === id);
    if (!updatedLog) throw new Error('Key log not found');
    const newLog = { ...updatedLog, ...updates };
    logs = logs.map(l => l.id === id ? newLog : l);
    setStore('key_logs', logs);
    return newLog;
  },

  // --- Listings ---
  async getAllListings(): Promise<Listing[]> {
    await delay(LATENCY);
    return getStore('listings', MOCK_LISTINGS);
  },
  async updateListing(id: string, updates: Partial<Listing>): Promise<Listing> {
    await delay(LATENCY);
    let listings = getStore<Listing[]>('listings', MOCK_LISTINGS);
    const updatedListing = listings.find(l => l.id === id);
    if (!updatedListing) throw new Error('Listing not found');
    const newListing = { ...updatedListing, ...updates };
    listings = listings.map(l => l.id === id ? newListing : l);
    setStore('listings', listings);
    return newListing;
  },

  // --- Leads ---
  async getAllLeads(): Promise<Lead[]> {
    await delay(LATENCY);
    return getStore('leads', MOCK_LEADS);
  },
  async createLead(newLead: Omit<Lead, 'id' | 'lastContact'>): Promise<Lead> {
    await delay(LATENCY);
    const leads = getStore<Lead[]>('leads', MOCK_LEADS);
    const lead: Lead = { ...newLead, id: generateId(), lastContact: new Date().toISOString() };
    leads.unshift(lead);
    setStore('leads', leads);
    return lead;
  },
  async updateLead(id: string, updates: Partial<Lead>): Promise<Lead> {
    await delay(LATENCY);
    let leads = getStore<Lead[]>('leads', MOCK_LEADS);
    const updatedLead = leads.find(l => l.id === id);
    if (!updatedLead) throw new Error('Lead not found');
    const newLead = { ...updatedLead, ...updates };
    leads = leads.map(l => l.id === id ? newLead : l);
    setStore('leads', leads);
    return newLead;
  },

  // --- Violations ---
  async getAllViolations(): Promise<Violation[]> {
    await delay(LATENCY);
    return getStore('violations', MOCK_VIOLATIONS);
  },
  async createViolation(newViolation: Omit<Violation, 'id' | 'date' | 'history'>): Promise<Violation> {
    await delay(LATENCY);
    const violations = getStore<Violation[]>('violations', MOCK_VIOLATIONS);
    const violation: Violation = { 
      ...newViolation, 
      id: generateId(), 
      date: new Date().toISOString(), 
      history: [{ date: new Date().toISOString(), action: 'Violation Logged' }]
    };
    violations.unshift(violation);
    setStore('violations', violations);
    return violation;
  },
  async updateViolation(id: string, updates: Partial<Violation>): Promise<Violation> {
    await delay(LATENCY);
    let violations = getStore<Violation[]>('violations', MOCK_VIOLATIONS);
    const updatedViolation = violations.find(v => v.id === id);
    if (!updatedViolation) throw new Error('Violation not found');
    const newViolation = { ...updatedViolation, ...updates };
    violations = violations.map(v => v.id === id ? newViolation : v);
    setStore('violations', violations);
    return newViolation;
  },

  // --- Inventory ---
  async getAllInventoryItems(): Promise<InventoryItem[]> {
    await delay(LATENCY);
    return getStore('inventory_items', MOCK_INVENTORY);
  },
  async updateInventoryItem(id: string, updates: Partial<InventoryItem>): Promise<InventoryItem> {
    await delay(LATENCY);
    let items = getStore<InventoryItem[]>('inventory_items', MOCK_INVENTORY);
    const updatedItem = items.find(i => i.id === id);
    if (!updatedItem) throw new Error('Inventory item not found');
    const newItem = { ...updatedItem, ...updates };
    items = items.map(i => i.id === id ? newItem : i);
    setStore('inventory_items', items);
    return newItem;
  },

  // --- Integrations ---
  async getAllIntegrations(): Promise<Integration[]> {
    await delay(LATENCY);
    return getStore('integrations', MOCK_INTEGRATIONS);
  },
  async updateIntegration(id: string, updates: Partial<Integration>): Promise<Integration> {
    await delay(LATENCY);
    let integrations = getStore<Integration[]>('integrations', MOCK_INTEGRATIONS);
    const updatedIntegration = integrations.find(i => i.id === id);
    if (!updatedIntegration) throw new Error('Integration not found');
    const newIntegration = { ...updatedIntegration, ...updates };
    integrations = integrations.map(i => i.id === id ? newIntegration : i);
    setStore('integrations', integrations);
    return newIntegration;
  },

  // --- IoT Devices ---
  async getAllIoTDevices(): Promise<IoTDevice[]> {
    await delay(LATENCY);
    return getStore('iot_devices', MOCK_DEVICES);
  },
  async updateIoTDevice(id: string, updates: Partial<IoTDevice>): Promise<IoTDevice> {
    await delay(LATENCY);
    let devices = getStore<IoTDevice[]>('iot_devices', MOCK_DEVICES);
    const updatedDevice = devices.find(d => d.id === id);
    if (!updatedDevice) throw new Error('IoT Device not found');
    const newDevice = { ...updatedDevice, ...updates };
    devices = devices.map(d => d.id === id ? newDevice : d);
    setStore('iot_devices', devices);
    return newDevice;
  },

  // --- Audit Logs ---
  async getAllAuditLogs(): Promise<AuditLog[]> {
    await delay(LATENCY);
    return getStore('audit_logs', MOCK_AUDIT_LOGS);
  },
  async createAuditLog(newLog: Omit<AuditLog, 'id' | 'timestamp'>): Promise<AuditLog> {
    await delay(LATENCY);
    const logs = getStore<AuditLog[]>('audit_logs', MOCK_AUDIT_LOGS);
    const log: AuditLog = { ...newLog, id: generateId(), timestamp: new Date().toISOString() };
    logs.unshift(log);
    setStore('audit_logs', logs);
    return log;
  },

  // --- Projects (CapEx) ---
  async getAllProjects(): Promise<Project[]> {
    await delay(LATENCY);
    return getStore('projects', MOCK_PROJECTS);
  },
  async createProject(newProject: Omit<Project, 'id'>): Promise<Project> {
    await delay(LATENCY);
    const projects = getStore<Project[]>('projects', MOCK_PROJECTS);
    const project: Project = { ...newProject, id: generateId() };
    projects.unshift(project);
    setStore('projects', projects);
    return project;
  },
  async updateProject(id: string, updates: Partial<Project>): Promise<Project> {
    await delay(LATENCY);
    let projects = getStore<Project[]>('projects', MOCK_PROJECTS);
    const updatedProject = projects.find(p => p.id === id);
    if (!updatedProject) throw new Error('Project not found');
    const newProject = { ...updatedProject, ...updates };
    projects = projects.map(p => p.id === id ? newProject : p);
    setStore('projects', projects);
    return newProject;
  },

  // --- Community Events ---
  async getAllCommunityEvents(): Promise<CommunityEvent[]> {
    await delay(LATENCY);
    return getStore('community_events', MOCK_COMMUNITY_EVENTS);
  },
  async createCommunityEvent(newEvent: Omit<CommunityEvent, 'id'>): Promise<CommunityEvent> {
    await delay(LATENCY);
    const events = getStore<CommunityEvent[]>('community_events', MOCK_COMMUNITY_EVENTS);
    const event: CommunityEvent = { ...newEvent, id: generateId() };
    events.unshift(event);
    setStore('community_events', events);
    return event;
  },

  // --- Parking ---
  async getAllParkingSpots(): Promise<ParkingSpot[]> {
    await delay(LATENCY);
    return getStore('parking_spots', MOCK_PARKING_SPOTS);
  },
  async updateParkingSpot(id: string, updates: Partial<ParkingSpot>): Promise<ParkingSpot> {
    await delay(LATENCY);
    let spots = getStore<ParkingSpot[]>('parking_spots', MOCK_PARKING_SPOTS);
    const updatedSpot = spots.find(s => s.id === id);
    if (!updatedSpot) throw new Error('Parking spot not found');
    const newSpot = { ...updatedSpot, ...updates };
    spots = spots.map(s => s.id === id ? newSpot : s);
    setStore('parking_spots', spots);
    return newSpot;
  },
  async getAllVehicles(): Promise<Vehicle[]> {
    await delay(LATENCY);
    return getStore('vehicles', MOCK_VEHICLES);
  },
  async createVehicle(newVehicle: Omit<Vehicle, 'id'>): Promise<Vehicle> {
    await delay(LATENCY);
    const vehicles = getStore<Vehicle[]>('vehicles', MOCK_VEHICLES);
    const vehicle: Vehicle = { ...newVehicle, id: generateId() };
    vehicles.unshift(vehicle);
    setStore('vehicles', vehicles);
    return vehicle;
  },
  async updateVehicle(id: string, updates: Partial<Vehicle>): Promise<Vehicle> {
    await delay(LATENCY);
    let vehicles = getStore<Vehicle[]>('vehicles', MOCK_VEHICLES);
    const updatedVehicle = vehicles.find(v => v.id === id);
    if (!updatedVehicle) throw new Error('Vehicle not found');
    const newVehicle = { ...updatedVehicle, ...updates };
    vehicles = vehicles.map(v => v.id === id ? newVehicle : v);
    setStore('vehicles', vehicles);
    return newVehicle;
  },

  // --- Visitors ---
  async getAllVisitors(): Promise<Visitor[]> {
    await delay(LATENCY);
    return getStore('visitors', MOCK_VISITORS);
  },
  async createVisitor(newVisitor: Omit<Visitor, 'id'>): Promise<Visitor> {
    await delay(LATENCY);
    const visitors = getStore<Visitor[]>('visitors', MOCK_VISITORS);
    const visitor: Visitor = { ...newVisitor, id: generateId() };
    visitors.unshift(visitor);
    setStore('visitors', visitors);
    return visitor;
  },
  async updateVisitor(id: string, updates: Partial<Visitor>): Promise<Visitor> {
    await delay(LATENCY);
    let visitors = getStore<Visitor[]>('visitors', MOCK_VISITORS);
    const updatedVisitor = visitors.find(v => v.id === id);
    if (!updatedVisitor) throw new Error('Visitor not found');
    const newVisitor = { ...updatedVisitor, ...updates };
    visitors = visitors.map(v => v.id === id ? newVisitor : v);
    setStore('visitors', visitors);
    return newVisitor;
  },

  // --- Market Comps & Investments ---
  async getAllMarketComps(): Promise<MarketComp[]> {
    await delay(LATENCY);
    return getStore('market_comps', MOCK_COMPS);
  },
  async getAllInvestmentProperties(): Promise<InvestmentProperty[]> {
    await delay(LATENCY);
    return getStore('investment_properties', MOCK_INVESTMENTS);
  },

  // --- Data Import Jobs ---
  async getAllImportJobs(): Promise<DataImportJob[]> {
    await delay(LATENCY);
    return getStore('import_jobs', MOCK_IMPORT_JOBS);
  },
  async createImportJob(newJob: Omit<DataImportJob, 'id' | 'submittedAt'>): Promise<DataImportJob> {
    await delay(LATENCY);
    const jobs = getStore<DataImportJob[]>('import_jobs', MOCK_IMPORT_JOBS);
    const job: DataImportJob = { ...newJob, id: generateId(), submittedAt: new Date().toISOString() };
    jobs.unshift(job);
    setStore('import_jobs', jobs);
    return job;
  },

  // --- Help Articles ---
  async getAllHelpArticles(): Promise<HelpArticle[]> {
    await delay(LATENCY);
    return getStore('help_articles', MOCK_HELP_ARTICLES);
  },
};

export default mockApiService;
