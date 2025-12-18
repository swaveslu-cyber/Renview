
import { supabase } from './supabaseClient';
import { 
  Property, Ticket, Payment, Expense, Announcement, Conversation, Message, 
  MaintenanceSchedule, CommunityPost, AutomationWorkflow, Vendor, Applicant, 
  Inspection, RenewalOffer, Package, AmenityBooking, UtilityReading, KeySet, 
  KeyLog, Listing, Lead, Violation, InventoryItem, Integration, IoTDevice, 
  AuditLog, Project, CommunityEvent, ParkingSpot, Vehicle, Visitor, MarketComp, 
  InvestmentProperty, DataImportJob, HelpArticle, DashboardConfig 
} from '../types';

// Helper to handle Supabase responses
const handleResponse = async <T>(promise: Promise<any>): Promise<T> => {
  const { data, error } = await promise;
  if (error) {
    const isTableMissing = 
      error.code === '42P01' || 
      (error.message && error.message.includes('Could not find the table')) ||
      (error.message && error.message.includes('schema cache'));

    if (isTableMissing) {
      console.warn(`Supabase Table Missing/Cache Issue: ${error.message}. Returning empty list.`);
      return [] as unknown as T;
    }
    
    console.error('Supabase Error:', error);
    throw new Error(error.message);
  }
  return data as T;
};

// Helper for single response
const handleSingleResponse = async <T>(promise: Promise<any>): Promise<T> => {
  const { data, error } = await promise;
  if (error) {
    const isTableMissing = 
      error.code === '42P01' || 
      (error.message && error.message.includes('Could not find the table')) ||
      (error.message && error.message.includes('schema cache'));

    if (isTableMissing) {
      console.warn(`Supabase Table Missing/Cache Issue: ${error.message}. Returning undefined.`);
      return undefined as unknown as T;
    }
    
    console.error('Supabase Error:', error);
    throw new Error(error.message);
  }
  return data as T;
};

export const supabaseService = {
  // --- Global / App State ---
  async resetAllData(): Promise<void> {
    console.warn('Reset Data is not supported in production mode (Supabase).');
  },

  async getDashboardConfig(): Promise<DashboardConfig> {
    const { data, error } = await supabase.from('user_settings').select('dashboard_config').single();
    if (error) {
       // Check for table missing or row missing (PGRST116)
       const isTableMissing = error.code === '42P01' || (error.message && error.message.includes('Could not find the table'));
       
       if (isTableMissing || error.code === 'PGRST116') {
         return { showFinancials: true, showPortfolio: true, showReports: true, showUrgentIssues: true };
       }
       console.error(error);
    }
    return data?.dashboard_config || {
      showFinancials: true,
      showPortfolio: true,
      showReports: true,
      showUrgentIssues: true,
    };
  },

  async updateDashboardConfig(config: DashboardConfig): Promise<DashboardConfig> {
    const { data, error } = await supabase.from('user_settings').upsert({ id: 1, dashboard_config: config }).select('dashboard_config').single();
    if (error) {
        const isTableMissing = error.code === '42P01' || (error.message && error.message.includes('Could not find the table'));
        if (isTableMissing) return config; // Fail silently if table missing
        throw error;
    }
    return data.dashboard_config;
  },

  async getTourCompletedStatus(): Promise<boolean> {
    const { data, error } = await supabase.from('user_settings').select('tour_completed').single();
    const isTableMissing = error && (error.code === '42P01' || error.message.includes('Could not find the table'));
    if (isTableMissing) return false;
    return !!data?.tour_completed;
  },

  async setTourCompletedStatus(status: boolean): Promise<boolean> {
    const { data, error } = await supabase.from('user_settings').upsert({ id: 1, tour_completed: status }).select('tour_completed').single();
    if (error) {
        const isTableMissing = error.code === '42P01' || (error.message && error.message.includes('Could not find the table'));
        if (isTableMissing) return status;
        throw error;
    }
    return !!data.tour_completed;
  },

  // --- Properties ---
  async getAllProperties(): Promise<Property[]> {
    return handleResponse<Property[]>(supabase.from('properties').select('*'));
  },
  async getProperty(id: string): Promise<Property | undefined> {
    const data = await handleSingleResponse<Property>(supabase.from('properties').select('*').eq('id', id).single());
    return data;
  },
  async createProperty(property: Omit<Property, 'id'>): Promise<Property> {
    return handleSingleResponse<Property>(supabase.from('properties').insert(property).select().single());
  },
  async updateProperty(id: string, updates: Partial<Property>): Promise<Property> {
    return handleSingleResponse<Property>(supabase.from('properties').update(updates).eq('id', id).select().single());
  },
  async deleteProperty(id: string): Promise<void> {
    const { error } = await supabase.from('properties').delete().eq('id', id);
    if (error) throw error;
  },

  // --- Tickets (With Pagination) ---
  async getAllTickets(page = 1, limit = 50): Promise<Ticket[]> {
    const from = (page - 1) * limit;
    const to = from + limit - 1;
    
    return handleResponse<Ticket[]>(
      supabase.from('tickets')
        .select('*')
        .order('createdAt', { ascending: false })
        .range(from, to)
    );
  },
  async getTicket(id: string): Promise<Ticket | undefined> {
    return handleSingleResponse<Ticket>(supabase.from('tickets').select('*').eq('id', id).single());
  },
  async createTicket(ticket: Omit<Ticket, 'id' | 'createdAt' | 'activityLog'>): Promise<Ticket> {
    const logId = Math.random().toString(36).substring(2, 11);
    
    const newTicket = { 
      ...ticket, 
      activityLog: [{
        id: logId,
        type: 'status_change',
        userId: 'sys',
        userName: 'System',
        userRole: 'System',
        message: 'Ticket created',
        timestamp: new Date().toISOString()
      }]
    };
    return handleSingleResponse<Ticket>(supabase.from('tickets').insert(newTicket).select().single());
  },
  async updateTicket(id: string, updates: Partial<Ticket>): Promise<Ticket> {
    return handleSingleResponse<Ticket>(supabase.from('tickets').update(updates).eq('id', id).select().single());
  },

  // --- Payments ---
  async getAllPayments(): Promise<Payment[]> {
    return handleResponse<Payment[]>(supabase.from('payments').select('*').order('date', { ascending: false }));
  },
  async createPayment(payment: Omit<Payment, 'id'>): Promise<Payment> {
    return handleSingleResponse<Payment>(supabase.from('payments').insert(payment).select().single());
  },

  // --- Expenses ---
  async getAllExpenses(): Promise<Expense[]> {
    return handleResponse<Expense[]>(supabase.from('expenses').select('*').order('date', { ascending: false }));
  },
  async createExpense(expense: Omit<Expense, 'id'>): Promise<Expense> {
    return handleSingleResponse<Expense>(supabase.from('expenses').insert(expense).select().single());
  },

  // --- Announcements ---
  async getAllAnnouncements(): Promise<Announcement[]> {
    return handleResponse<Announcement[]>(supabase.from('announcements').select('*').order('date', { ascending: false }));
  },
  async createAnnouncement(announcement: Omit<Announcement, 'id' | 'date' | 'sender'>): Promise<Announcement> {
    const newAnnouncement = { ...announcement, date: new Date().toISOString(), sender: 'Manager' };
    return handleSingleResponse<Announcement>(supabase.from('announcements').insert(newAnnouncement).select().single());
  },

  // --- Conversations & Messages ---
  async getAllConversations(): Promise<Conversation[]> {
    return handleResponse<Conversation[]>(supabase.from('conversations').select('*').order('lastMessageTime', { ascending: false }));
  },
  async getConversationMessages(conversationId: string): Promise<Message[]> {
    return handleResponse<Message[]>(supabase.from('messages').select('*').eq('conversationId', conversationId).order('timestamp', { ascending: true }));
  },
  async createMessage(message: Omit<Message, 'id' | 'timestamp' | 'isRead'>): Promise<Message> {
    const newMessage = { ...message, timestamp: new Date().toISOString(), isRead: true };
    return handleSingleResponse<Message>(supabase.from('messages').insert(newMessage).select().single());
  },
  async updateConversation(id: string, updates: Partial<Conversation>): Promise<Conversation> {
    return handleSingleResponse<Conversation>(supabase.from('conversations').update(updates).eq('id', id).select().single());
  },

  // --- Schedules ---
  async getAllSchedules(): Promise<MaintenanceSchedule[]> {
    return handleResponse<MaintenanceSchedule[]>(supabase.from('maintenance_schedules').select('*'));
  },
  async updateSchedule(id: string, updates: Partial<MaintenanceSchedule>): Promise<MaintenanceSchedule> {
    return handleSingleResponse<MaintenanceSchedule>(supabase.from('maintenance_schedules').update(updates).eq('id', id).select().single());
  },
  async createSchedule(schedule: Omit<MaintenanceSchedule, 'id'>): Promise<MaintenanceSchedule> {
    return handleSingleResponse<MaintenanceSchedule>(supabase.from('maintenance_schedules').insert(schedule).select().single());
  },

  // --- Community Posts ---
  async getAllCommunityPosts(): Promise<CommunityPost[]> {
    return handleResponse<CommunityPost[]>(supabase.from('community_posts').select('*').order('timestamp', { ascending: false }));
  },
  async createCommunityPost(post: Omit<CommunityPost, 'id' | 'likes' | 'comments' | 'timestamp'>): Promise<CommunityPost> {
    const newPost = { ...post, likes: 0, comments: 0, timestamp: new Date().toISOString() };
    return handleSingleResponse<CommunityPost>(supabase.from('community_posts').insert(newPost).select().single());
  },
  async deleteCommunityPost(id: string): Promise<void> {
    const { error } = await supabase.from('community_posts').delete().eq('id', id);
    if (error) throw error;
  },

  // --- Workflows ---
  async getAllWorkflows(): Promise<AutomationWorkflow[]> {
    return handleResponse<AutomationWorkflow[]>(supabase.from('workflows').select('*'));
  },
  async createWorkflow(workflow: Omit<AutomationWorkflow, 'id' | 'lastRun'>): Promise<AutomationWorkflow> {
    return handleSingleResponse<AutomationWorkflow>(supabase.from('workflows').insert(workflow).select().single());
  },
  async updateWorkflow(id: string, updates: Partial<AutomationWorkflow>): Promise<AutomationWorkflow> {
    return handleSingleResponse<AutomationWorkflow>(supabase.from('workflows').update(updates).eq('id', id).select().single());
  },
  async deleteWorkflow(id: string): Promise<void> {
    const { error } = await supabase.from('workflows').delete().eq('id', id);
    if (error) throw error;
  },

  // --- Vendors ---
  async getAllVendors(): Promise<Vendor[]> {
    return handleResponse<Vendor[]>(supabase.from('vendors').select('*'));
  },
  async updateVendor(id: string, updates: Partial<Vendor>): Promise<Vendor> {
    return handleSingleResponse<Vendor>(supabase.from('vendors').update(updates).eq('id', id).select().single());
  },

  // --- Applicants ---
  async getAllApplicants(): Promise<Applicant[]> {
    return handleResponse<Applicant[]>(supabase.from('applicants').select('*'));
  },
  async createApplicant(applicant: Omit<Applicant, 'id' | 'appliedDate'>): Promise<Applicant> {
    const newApplicant = { ...applicant, appliedDate: new Date().toISOString() };
    return handleSingleResponse<Applicant>(supabase.from('applicants').insert(newApplicant).select().single());
  },
  async updateApplicant(id: string, updates: Partial<Applicant>): Promise<Applicant> {
    return handleSingleResponse<Applicant>(supabase.from('applicants').update(updates).eq('id', id).select().single());
  },

  // --- Inspections ---
  async getAllInspections(): Promise<Inspection[]> {
    return handleResponse<Inspection[]>(supabase.from('inspections').select('*'));
  },
  async createInspection(inspection: Omit<Inspection, 'id'>): Promise<Inspection> {
    return handleSingleResponse<Inspection>(supabase.from('inspections').insert(inspection).select().single());
  },

  // --- Renewal Offers ---
  async getAllRenewalOffers(): Promise<RenewalOffer[]> {
    return handleResponse<RenewalOffer[]>(supabase.from('renewal_offers').select('*'));
  },
  async createRenewalOffer(offer: Omit<RenewalOffer, 'id' | 'sentDate'>): Promise<RenewalOffer> {
    const newOffer = { ...offer, sentDate: new Date().toISOString() };
    return handleSingleResponse<RenewalOffer>(supabase.from('renewal_offers').insert(newOffer).select().single());
  },
  async updateRenewalOffer(id: string, updates: Partial<RenewalOffer>): Promise<RenewalOffer> {
    return handleSingleResponse<RenewalOffer>(supabase.from('renewal_offers').update(updates).eq('id', id).select().single());
  },

  // --- Packages ---
  async getAllPackages(): Promise<Package[]> {
    return handleResponse<Package[]>(supabase.from('packages').select('*').order('arrivalDate', { ascending: false }));
  },
  async createPackage(pkg: Omit<Package, 'id' | 'arrivalDate' | 'pickupCode'>): Promise<Package> {
    const newPkg = { 
      ...pkg, 
      arrivalDate: new Date().toISOString(), 
      pickupCode: Math.floor(1000 + Math.random() * 9000).toString() 
    };
    return handleSingleResponse<Package>(supabase.from('packages').insert(newPkg).select().single());
  },
  async updatePackage(id: string, updates: Partial<Package>): Promise<Package> {
    return handleSingleResponse<Package>(supabase.from('packages').update(updates).eq('id', id).select().single());
  },

  // --- Bookings ---
  async getAllBookings(): Promise<AmenityBooking[]> {
    return handleResponse<AmenityBooking[]>(supabase.from('amenity_bookings').select('*').order('date', { ascending: true }));
  },
  async createBooking(booking: Omit<AmenityBooking, 'id'>): Promise<AmenityBooking> {
    return handleSingleResponse<AmenityBooking>(supabase.from('amenity_bookings').insert(booking).select().single());
  },

  // --- Utilities ---
  async getAllUtilityReadings(): Promise<UtilityReading[]> {
    return handleResponse<UtilityReading[]>(supabase.from('utility_readings').select('*').order('date', { ascending: false }));
  },

  // --- Keys ---
  async getAllKeys(): Promise<KeySet[]> {
    return handleResponse<KeySet[]>(supabase.from('key_sets').select('*'));
  },
  async updateKey(id: string, updates: Partial<KeySet>): Promise<KeySet> {
    return handleSingleResponse<KeySet>(supabase.from('key_sets').update(updates).eq('id', id).select().single());
  },
  async getAllKeyLogs(): Promise<KeyLog[]> {
    return handleResponse<KeyLog[]>(supabase.from('key_logs').select('*').order('checkoutDate', { ascending: false }));
  },
  async createKeyLog(log: Omit<KeyLog, 'id'>): Promise<KeyLog> {
    return handleSingleResponse<KeyLog>(supabase.from('key_logs').insert(log).select().single());
  },
  async updateKeyLog(id: string, updates: Partial<KeyLog>): Promise<KeyLog> {
    return handleSingleResponse<KeyLog>(supabase.from('key_logs').update(updates).eq('id', id).select().single());
  },

  // --- Listings ---
  async getAllListings(): Promise<Listing[]> {
    return handleResponse<Listing[]>(supabase.from('listings').select('*'));
  },
  async updateListing(id: string, updates: Partial<Listing>): Promise<Listing> {
    return handleSingleResponse<Listing>(supabase.from('listings').update(updates).eq('id', id).select().single());
  },

  // --- Leads ---
  async getAllLeads(): Promise<Lead[]> {
    return handleResponse<Lead[]>(supabase.from('leads').select('*'));
  },
  async createLead(lead: Omit<Lead, 'id' | 'lastContact'>): Promise<Lead> {
    const newLead = { ...lead, lastContact: new Date().toISOString() };
    return handleSingleResponse<Lead>(supabase.from('leads').insert(newLead).select().single());
  },
  async updateLead(id: string, updates: Partial<Lead>): Promise<Lead> {
    return handleSingleResponse<Lead>(supabase.from('leads').update(updates).eq('id', id).select().single());
  },

  // --- Violations ---
  async getAllViolations(): Promise<Violation[]> {
    return handleResponse<Violation[]>(supabase.from('violations').select('*'));
  },
  async createViolation(violation: Omit<Violation, 'id' | 'date' | 'history'>): Promise<Violation> {
    const newViolation = { 
      ...violation, 
      date: new Date().toISOString(),
      history: [{ date: new Date().toISOString(), action: 'Violation Logged' }]
    };
    return handleSingleResponse<Violation>(supabase.from('violations').insert(newViolation).select().single());
  },
  async updateViolation(id: string, updates: Partial<Violation>): Promise<Violation> {
    return handleSingleResponse<Violation>(supabase.from('violations').update(updates).eq('id', id).select().single());
  },

  // --- Inventory ---
  async getAllInventoryItems(): Promise<InventoryItem[]> {
    return handleResponse<InventoryItem[]>(supabase.from('inventory_items').select('*'));
  },
  async updateInventoryItem(id: string, updates: Partial<InventoryItem>): Promise<InventoryItem> {
    return handleSingleResponse<InventoryItem>(supabase.from('inventory_items').update(updates).eq('id', id).select().single());
  },

  // --- Integrations ---
  async getAllIntegrations(): Promise<Integration[]> {
    return handleResponse<Integration[]>(supabase.from('integrations').select('*'));
  },
  async updateIntegration(id: string, updates: Partial<Integration>): Promise<Integration> {
    return handleSingleResponse<Integration>(supabase.from('integrations').update(updates).eq('id', id).select().single());
  },

  // --- IoT Devices ---
  async getAllIoTDevices(): Promise<IoTDevice[]> {
    return handleResponse<IoTDevice[]>(supabase.from('iot_devices').select('*'));
  },
  async updateIoTDevice(id: string, updates: Partial<IoTDevice>): Promise<IoTDevice> {
    return handleSingleResponse<IoTDevice>(supabase.from('iot_devices').update(updates).eq('id', id).select().single());
  },

  // --- Audit Logs ---
  async getAllAuditLogs(): Promise<AuditLog[]> {
    return handleResponse<AuditLog[]>(supabase.from('audit_logs').select('*').order('timestamp', { ascending: false }));
  },
  async createAuditLog(log: Omit<AuditLog, 'id' | 'timestamp'>): Promise<AuditLog> {
    const newLog = { ...log, timestamp: new Date().toISOString() };
    return handleSingleResponse<AuditLog>(supabase.from('audit_logs').insert(newLog).select().single());
  },

  // --- Projects (CapEx) ---
  async getAllProjects(): Promise<Project[]> {
    return handleResponse<Project[]>(supabase.from('projects').select('*'));
  },
  async createProject(project: Omit<Project, 'id'>): Promise<Project> {
    return handleSingleResponse<Project>(supabase.from('projects').insert(project).select().single());
  },
  async updateProject(id: string, updates: Partial<Project>): Promise<Project> {
    return handleSingleResponse<Project>(supabase.from('projects').update(updates).eq('id', id).select().single());
  },

  // --- Community Events ---
  async getAllCommunityEvents(): Promise<CommunityEvent[]> {
    return handleResponse<CommunityEvent[]>(supabase.from('community_events').select('*'));
  },
  async createCommunityEvent(event: Omit<CommunityEvent, 'id'>): Promise<CommunityEvent> {
    return handleSingleResponse<CommunityEvent>(supabase.from('community_events').insert(event).select().single());
  },

  // --- Parking ---
  async getAllParkingSpots(): Promise<ParkingSpot[]> {
    return handleResponse<ParkingSpot[]>(supabase.from('parking_spots').select('*'));
  },
  async updateParkingSpot(id: string, updates: Partial<ParkingSpot>): Promise<ParkingSpot> {
    return handleSingleResponse<ParkingSpot>(supabase.from('parking_spots').update(updates).eq('id', id).select().single());
  },
  async getAllVehicles(): Promise<Vehicle[]> {
    return handleResponse<Vehicle[]>(supabase.from('vehicles').select('*'));
  },
  async createVehicle(vehicle: Omit<Vehicle, 'id'>): Promise<Vehicle> {
    return handleSingleResponse<Vehicle>(supabase.from('vehicles').insert(vehicle).select().single());
  },
  async updateVehicle(id: string, updates: Partial<Vehicle>): Promise<Vehicle> {
    return handleSingleResponse<Vehicle>(supabase.from('vehicles').update(updates).eq('id', id).select().single());
  },

  // --- Visitors ---
  async getAllVisitors(): Promise<Visitor[]> {
    return handleResponse<Visitor[]>(supabase.from('visitors').select('*'));
  },
  async createVisitor(visitor: Omit<Visitor, 'id'>): Promise<Visitor> {
    return handleSingleResponse<Visitor>(supabase.from('visitors').insert(visitor).select().single());
  },
  async updateVisitor(id: string, updates: Partial<Visitor>): Promise<Visitor> {
    return handleSingleResponse<Visitor>(supabase.from('visitors').update(updates).eq('id', id).select().single());
  },

  // --- Market Comps & Investments ---
  async getAllMarketComps(): Promise<MarketComp[]> {
    return handleResponse<MarketComp[]>(supabase.from('market_comps').select('*'));
  },
  async getAllInvestmentProperties(): Promise<InvestmentProperty[]> {
    return handleResponse<InvestmentProperty[]>(supabase.from('investment_properties').select('*'));
  },

  // --- Data Import Jobs ---
  async getAllImportJobs(): Promise<DataImportJob[]> {
    return handleResponse<DataImportJob[]>(supabase.from('data_import_jobs').select('*'));
  },
  async createImportJob(job: Omit<DataImportJob, 'id' | 'submittedAt'>): Promise<DataImportJob> {
    const newJob = { ...job, submittedAt: new Date().toISOString() };
    return handleSingleResponse<DataImportJob>(supabase.from('data_import_jobs').insert(newJob).select().single());
  },

  // --- Help Articles ---
  async getAllHelpArticles(): Promise<HelpArticle[]> {
    return handleResponse<HelpArticle[]>(supabase.from('help_articles').select('*'));
  },
};
