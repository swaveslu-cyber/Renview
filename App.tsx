
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { 
  LayoutDashboard, Building, Wrench, ClipboardList, Settings, Plus, Search, Bell,
  CreditCard, FileText, ShieldCheck, Users, LogOut, Check, CalendarDays, Menu, X,
  Home, ChevronRight, AlertCircle, Megaphone, Briefcase, TrendingUp, Package, Zap,
  Clock, MessageSquare, BarChart2, Gavel, Box, Share2, Cpu, Command, Hammer, Globe,
  Smile, Workflow, Car, Map, UploadCloud, LifeBuoy, Loader2, RefreshCw, Database,
  Wifi
} from 'lucide-react';

import { Dashboard } from './components/Dashboard';
import { OwnerDashboard } from './components/OwnerDashboard';
import { MaintenanceBoard } from './components/MaintenanceBoard';
import { TicketModal } from './components/TicketModal';
import { TicketDetail } from './components/TicketDetail';
import { TenantDashboard } from './components/TenantDashboard';
import { ContractorDashboard } from './components/ContractorDashboard';
import { AssetManager } from './components/AssetManager';
import { Financials } from './components/Financials';
import { DocumentVault } from './components/DocumentVault';
import { LeasingCenter } from './components/LeasingCenter';
import { PropertyDetail } from './components/PropertyDetail';
import { Settings as SettingsComponent } from './components/Settings';
import { PaymentModal } from './components/PaymentModal';
import { TenantOnboarding } from './components/TenantOnboarding';
import { SmartCalendar } from './components/SmartCalendar';
import { CommunicationHub } from './components/CommunicationHub';
import { AuthScreen } from './components/AuthScreen';
import { VendorDirectory } from './components/VendorDirectory';
import { AddPropertyModal } from './components/AddPropertyModal';
import { InviteTenantModal } from './components/InviteTenantModal';
import { RateServiceModal } from './components/RateServiceModal';
import { InspectionModal } from './components/InspectionModal';
import { RenewLeaseModal } from './components/RenewLeaseModal';
import { Concierge } from './components/Concierge';
import { UtilityTracker } from './components/UtilityTracker';
import { PreventativeMaintenance } from './components/PreventativeMaintenance';
import { MessageCenter } from './components/MessageCenter';
import { ReportsAnalytics } from './components/ReportsAnalytics';
import { MarketingHub } from './components/MarketingHub';
import { LegalCompliance } from './components/LegalCompliance';
import { InventoryManager } from './components/InventoryManager';
import { Integrations } from './components/Integrations';
import { SmartBuilding } from './components/SmartBuilding';
import { CommandPalette } from './components/CommandPalette';
import { PropBot } from './components/PropBot';
import { CapexProjects } from './components/CapexProjects';
import { MarketingSiteBuilder } from './components/MarketingSiteBuilder';
import { ResidentCommunity } from './components/ResidentCommunity';
import { WorkflowAutomation } from './components/WorkflowAutomation';
import { ParkingManager } from './components/ParkingManager';
import { VisitorAccessModal } from './components/VisitorAccessModal';
import { MarketAnalysis } from './components/MarketAnalysis';
import { PortfolioMapView } from './components/PortfolioMapView';
import { DataImportCenter } from './components/DataImportCenter';
import { HelpCenter } from './components/HelpCenter';
import { OnboardingTour } from './components/OnboardingTour';
import { ToastContainer, ToastMessage, ToastType } from './components/Toast';
import { MobileNav } from './components/MobileNav';

import { api } from './services/api'; 
import { supabase, isSupabaseConfigured } from './services/supabaseClient';
import mockApiService from './services/mockApiService'; // Import to check instance type

import { 
  Ticket, TicketStatus, TicketActivity, Payment, Expense, Announcement, Vendor, 
  Property, Applicant, Inspection, RenewalOffer, Package as PackageType, AmenityBooking, 
  UtilityReading, MaintenanceSchedule, Message, Conversation, Violation, InventoryItem, 
  Integration, CommunityPost, CommunityEvent, AutomationWorkflow, Visitor, DashboardConfig, 
  OnboardingStep, Asset, KeySet, KeyLog, Listing, Lead, DataImportJob, HelpArticle, ParkingSpot, Vehicle, MarketComp, InvestmentProperty, Project, IoTDevice, AuditLog
} from './types';
import { MOCK_ASSETS, MOCK_NOTIFICATIONS, MOCK_DOCUMENTS, MOCK_TEAM } from './constants';

// Custom Hook for Local Storage Persistence
function useStickyState<T>(defaultValue: T, key: string): [T, React.Dispatch<React.SetStateAction<T>>] {
  const [value, setValue] = useState<T>(() => {
    try {
      const stickyValue = window.localStorage.getItem(key);
      return stickyValue !== null ? JSON.parse(stickyValue) : defaultValue;
    } catch (e) {
      console.warn(`Error reading from localStorage for key ${key}, using default.`, e);
      return defaultValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.error("Failed to save state to localStorage", e);
    }
  }, [key, value]);

  return [value, setValue];
}

const MANAGER_TOUR: OnboardingStep[] = [
  { targetId: 'kpi-cards', title: 'Your Dashboard at a Glance', content: 'These cards give you a real-time overview of your portfolio\'s key metrics like revenue, occupancy, and urgent issues.', position: 'bottom' },
  { targetId: 'financial-chart', title: 'Track Financial Performance', content: 'This chart visualizes your income vs. expenses over time, helping you monitor profitability.', position: 'bottom' },
  { targetId: 'sidebar-maintenance', title: 'Manage Maintenance', content: 'Click here to view the maintenance board, where you can track tickets from "New" to "Completed".', position: 'right' },
  { targetId: 'header-new-ticket', title: 'Create a Ticket', content: 'Use this button to quickly log a new maintenance issue for any property.', position: 'bottom' },
  { targetId: 'sidebar-leasing', title: 'Handle Leasing', content: 'Manage applicants, see which units are vacant, and send digital leases all from this section.', position: 'right' },
  { targetId: 'tour-complete', title: 'You\'re All Set!', content: 'You can now explore PropStream on your own. For more help, visit our Help Center.', position: 'bottom' },
];

const TENANT_TOUR: OnboardingStep[] = [
  { targetId: 'kpi-cards', title: 'Your Home Dashboard', content: 'Quickly see your rent balance, upcoming events, and package notifications here.', position: 'bottom' },
  { targetId: 'pay-rent-btn', title: 'Pay Rent Easily', content: 'Click here to make secure payments instantly.', position: 'bottom' },
  { targetId: 'report-issue-btn', title: 'Report Issues', content: 'Something broken? Report it here and track the repair status.', position: 'bottom' },
];

function App() {
  // App-level UI state
  const [isAuthenticated, setIsAuthenticated] = useStickyState(false, 'propstream_authenticated');
  const [userRole, setUserRole] = useStickyState<'Manager' | 'Owner' | 'Tenant' | 'Contractor' | 'New Tenant'>('Manager', 'propstream_user_role');
  const [dashboardConfig, setDashboardConfig] = useStickyState<DashboardConfig>({
    showFinancials: true,
    showPortfolio: true,
    showReports: true,
    showUrgentIssues: true,
  }, 'propstream_dashboard_config');
  const [tourCompleted, setTourCompleted] = useStickyState<boolean>(false, 'propstream_tour_completed');

  // Check if we are running in Demo Mode (Mock API)
  const isDemoMode = api === mockApiService;

  // Supabase Session Logic
  useEffect(() => {
    if (!isSupabaseConfigured()) return;

    // Check active session on load
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        setIsAuthenticated(true);
        // Use metadata role if available, otherwise keep current or default to Manager
        const role = session.user.user_metadata?.role as any;
        if (role) setUserRole(role);
      }
    });

    // Listen for changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) {
        setIsAuthenticated(true);
        const role = session.user.user_metadata?.role as any;
        if (role) setUserRole(role);
      } else {
        setIsAuthenticated(false);
      }
    });

    return () => subscription.unsubscribe();
  }, [setIsAuthenticated, setUserRole]);

  // Data States
  const [properties, setProperties] = useState<Property[]>([]);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [schedules, setSchedules] = useState<MaintenanceSchedule[]>([]);
  const [communityPosts, setCommunityPosts] = useState<CommunityPost[]>([]);
  const [communityEvents, setCommunityEvents] = useState<CommunityEvent[]>([]);
  const [workflows, setWorkflows] = useState<AutomationWorkflow[]>([]);
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [applicants, setApplicants] = useState<Applicant[]>([]);
  const [inspections, setInspections] = useState<Inspection[]>([]);
  const [renewalOffers, setRenewalOffers] = useState<RenewalOffer[]>([]);
  const [packages, setPackages] = useState<PackageType[]>([]);
  const [bookings, setBookings] = useState<AmenityBooking[]>([]);
  const [utilityReadings, setUtilityReadings] = useState<UtilityReading[]>([]);
  const [keySets, setKeySets] = useState<KeySet[]>([]);
  const [keyLogs, setKeyLogs] = useState<KeyLog[]>([]);
  const [listings, setListings] = useState<Listing[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [violations, setViolations] = useState<Violation[]>([]);
  const [inventoryItems, setInventoryItems] = useState<InventoryItem[]>([]);
  const [integrations, setIntegrations] = useState<Integration[]>([]);
  const [iotDevices, setIoTDevices] = useState<IoTDevice[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [parkingSpots, setParkingSpots] = useState<ParkingSpot[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [visitors, setVisitors] = useState<Visitor[]>([]);
  const [marketComps, setMarketComps] = useState<MarketComp[]>([]);
  const [investmentProperties, setInvestmentProperties] = useState<InvestmentProperty[]>([]);
  const [importJobs, setImportJobs] = useState<DataImportJob[]>([]);
  const [helpArticles, setHelpArticles] = useState<HelpArticle[]>([]);

  // Loading States
  const [isLoading, setIsLoading] = useState(true);
  const [dataError, setDataError] = useState<string | null>(null);
  
  // Toast State
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (title: string, message?: string, type: ToastType = 'success') => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts(prev => [...prev, { id, title, message, type }]);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };
  
  // UI States
  const [currentView, setCurrentView] = useState<'dashboard' | 'properties' | 'propertyDetail' | 'maintenance' | 'preventative' | 'assets' | 'inventory' | 'financials' | 'documents' | 'leasing' | 'payments' | 'lease' | 'jobs' | 'earnings' | 'settings' | 'calendar' | 'communications' | 'vendors' | 'concierge' | 'utilities' | 'messages' | 'reports' | 'legal' | 'integrations' | 'iot' | 'capex' | 'sitebuilder' | 'community' | 'automation' | 'parking' | 'market' | 'data-import' | 'help'>('dashboard');
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(null);
  const [isTicketModalOpen, setIsTicketModalOpen] = useState(false);
  const [ticketModalPrefill, setTicketModalPrefill] = useState<any>(null);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isAddPropertyModalOpen, setIsAddPropertyModalOpen] = useState(false);
  const [isInviteTenantModalOpen, setIsInviteTenantModalOpen] = useState(false);
  const [isInspectionModalOpen, setIsInspectionModalOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isVisitorModalOpen, setIsVisitorModalOpen] = useState(false);

  const [selectedUnitForInvite, setSelectedUnitForInvite] = useState<{propertyId: string, unitId: string} | null>(null);
  const [selectedUnitForInspection, setSelectedUnitForInspection] = useState<{propertyId: string, unitId: string} | null>(null);
  const [renewalTarget, setRenewalTarget] = useState<{tenant: string, rent: number, propertyId: string, unitId: string} | null>(null);
  
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [selectedTicketForRating, setSelectedTicketForRating] = useState<Ticket | null>(null);
  const [highlightedAssetId, setHighlightedAssetId] = useState<string | null>(null);
  
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Mock Users (fallback)
  const MANAGER_USER = { id: 'usr-manager', name: 'Alex Morgan', role: 'Manager' as const, avatar: 'https://i.pravatar.cc/150?img=11' };
  
  // Use real user data if available
  const [currentUserProfile, setCurrentUserProfile] = useState(MANAGER_USER);

  useEffect(() => {
    if (isSupabaseConfigured()) {
      supabase.auth.getUser().then(({ data: { user } }) => {
        if (user) {
          setCurrentUserProfile({
            id: user.id,
            name: user.user_metadata?.full_name || user.email?.split('@')[0] || 'User',
            role: user.user_metadata?.role || userRole,
            avatar: user.user_metadata?.avatar_url || 'https://i.pravatar.cc/150?img=11'
          });
        }
      });
    }
  }, [userRole, isAuthenticated]);

  const currentUser = isAuthenticated && isSupabaseConfigured() ? currentUserProfile : (
    userRole === 'Manager' ? MANAGER_USER :
    userRole === 'Owner' ? { id: 'usr-owner', name: 'Marcus Sterling', role: 'Owner' as const, avatar: 'https://i.pravatar.cc/150?img=15' } :
    userRole === 'Tenant' ? { id: 'usr-tenant', name: 'Sarah Jenkins', role: 'Tenant' as const, avatar: 'https://i.pravatar.cc/150?img=5' } :
    userRole === 'Contractor' ? { id: 'usr-contractor', name: 'CoolAir Pros', role: 'Contractor' as const, avatar: 'https://i.pravatar.cc/150?img=60' } :
    { id: 'usr-newtenant', name: 'New User', role: 'Tenant' as const, avatar: '' }
  );

  // Fetch all initial data
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      setDataError(null);
      try {
        setProperties(await api.getAllProperties());
        setTickets(await api.getAllTickets());
        setPayments(await api.getAllPayments());
        setExpenses(await api.getAllExpenses());
        setAnnouncements(await api.getAllAnnouncements());
        setConversations(await api.getAllConversations());
        setMessages(await api.getConversationMessages('c1'));
        setSchedules(await api.getAllSchedules());
        setCommunityPosts(await api.getAllCommunityPosts());
        setCommunityEvents(await api.getAllCommunityEvents());
        setWorkflows(await api.getAllWorkflows());
        setVendors(await api.getAllVendors());
        setApplicants(await api.getAllApplicants());
        setInspections(await api.getAllInspections());
        setRenewalOffers(await api.getAllRenewalOffers());
        setPackages(await api.getAllPackages());
        setBookings(await api.getAllBookings());
        setUtilityReadings(await api.getAllUtilityReadings());
        setKeySets(await api.getAllKeys());
        setKeyLogs(await api.getAllKeyLogs());
        setListings(await api.getAllListings());
        setLeads(await api.getAllLeads());
        setViolations(await api.getAllViolations());
        setInventoryItems(await api.getAllInventoryItems());
        setIntegrations(await api.getAllIntegrations());
        setIoTDevices(await api.getAllIoTDevices());
        setAuditLogs(await api.getAllAuditLogs());
        setProjects(await api.getAllProjects());
        setParkingSpots(await api.getAllParkingSpots());
        setVehicles(await api.getAllVehicles());
        setVisitors(await api.getAllVisitors());
        setMarketComps(await api.getAllMarketComps());
        setInvestmentProperties(await api.getAllInvestmentProperties());
        setImportJobs(await api.getAllImportJobs());
        setHelpArticles(await api.getAllHelpArticles());
        setDashboardConfig(await api.getDashboardConfig());
        setTourCompleted(await api.getTourCompletedStatus()); // FIX: Use get instead of set(false)

      } catch (error) {
        console.error("Failed to fetch initial data:", error);
        setDataError("Failed to load application data. Please check your connection.");
      } finally {
        setIsLoading(false);
      }
    };

    if (isAuthenticated || userRole === 'New Tenant') {
      fetchData();
    }
  }, [isAuthenticated, userRole]);

  // Context Data for PropBot
  const botContext = useMemo(() => {
    return {
      userRole,
      propertiesCount: properties.length,
      openTicketsCount: tickets.filter((t: Ticket) => t.status !== 'Completed').length,
      totalRevenue: payments.reduce((acc, p: Payment) => p.status === 'Paid' ? acc + p.amount : acc, 0),
      occupancy: properties.length > 0 ? Math.round(properties.reduce((acc, p: Property) => acc + p.occupancyRate, 0) / properties.length) : 0,
      recentTickets: tickets.slice(0, 3).map((t: Ticket) => t.title).join(', ')
    };
  }, [userRole, properties, tickets, payments]);

  // Keyboard Shortcuts Listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isAuthenticated) {
          setIsCommandPaletteOpen(prev => !prev);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAuthenticated]);

  const handleLogin = (role: 'Manager' | 'Owner' | 'Tenant' | 'Contractor') => {
    setUserRole(role);
    setIsAuthenticated(true);
    setTourCompleted(false); // Reset tour for demo experience
    if (role === 'Manager') setCurrentView('dashboard');
    if (role === 'Tenant') setCurrentView('dashboard');
    if (role === 'Contractor') setCurrentView('jobs');
    addToast('Welcome back!', `Signed in as ${role}`);
  };

  const handleLogout = useCallback(async () => {
    if (isSupabaseConfigured()) {
      await supabase.auth.signOut();
    }
    setIsAuthenticated(false);
    setUserRole('Manager');
  }, [setIsAuthenticated, setUserRole]);

  const handleSystemReset = useCallback(async () => {
    if (window.confirm('Are you sure you want to wipe all local data and reset the demo? This cannot be undone.')) {
      setIsLoading(true);
      await api.resetAllData();
      await new Promise(resolve => setTimeout(resolve, 500));
      setIsLoading(false);
      window.location.reload(); 
    }
  }, []);

  // Handlers (kept same as before, leveraging currentUser context)
  const handleCreateTicket = useCallback(async (newTicket: Omit<Ticket, 'id' | 'createdAt' | 'activityLog'>) => {
    const ticket = await api.createTicket({
      ...newTicket,
      tenantName: userRole === 'Tenant' ? currentUser.name : newTicket.tenantName,
    });
    setTickets(prev => [ticket, ...prev]);
    setTicketModalPrefill(null);
    addToast('Ticket Created', `Ticket #${ticket.id} has been logged.`);
    api.createAuditLog({ userId: currentUser.id, userName: currentUser.name, action: 'Created Ticket', target: `Ticket #${ticket.id}`, ipAddress: '127.0.0.1' });
  }, [userRole, currentUser]);

  const handleUpdateTicketStatus = useCallback(async (id: string, status: TicketStatus, scheduledDate?: string, proposedTimes?: string[]) => {
    const existingTicket = tickets.find(t => t.id === id);
    if (!existingTicket) return;

    const log: TicketActivity = {
        id: Math.random().toString(36).substr(2, 9),
        type: 'status_change',
        userId: currentUser.id, 
        userName: currentUser.name, 
        userRole: currentUser.role, 
        message: `Status changed to ${status}`,
        timestamp: new Date().toISOString()
    };
    const updatedActivityLog = existingTicket.activityLog ? [...existingTicket.activityLog, log] : [log];

    const updatedTicket = await api.updateTicket(id, { 
      status, 
      scheduledDate, 
      proposedTimes,
      activityLog: updatedActivityLog
    });
    setTickets(prev => prev.map(t => t.id === id ? updatedTicket : t));
    if (selectedTicket?.id === id) setSelectedTicket(updatedTicket); 
    
    addToast('Status Updated', `Ticket #${id} is now ${status}`);
    api.createAuditLog({ userId: currentUser.id, userName: currentUser.name, action: `Updated Ticket Status`, target: `Ticket #${id} to ${status}`, ipAddress: '127.0.0.1' });
  }, [tickets, selectedTicket, currentUser]);

  const handleAddComment = useCallback(async (ticketId: string, message: string) => {
    const existingTicket = tickets.find(t => t.id === ticketId);
    if (!existingTicket) return;

    let assignedToUpdate: { assignedTo?: string } = {};
    let activityType: TicketActivity['type'] = 'comment';
    if (message.startsWith('Assigned to ')) {
        assignedToUpdate = { assignedTo: message.replace('Assigned to ', '') };
        activityType = 'assignment';
    }

    const log: TicketActivity = {
        id: Math.random().toString(36).substr(2, 9),
        type: activityType,
        userId: currentUser.id, 
        userName: currentUser.name, 
        userRole: userRole === 'New Tenant' ? 'Tenant' : currentUser.role, 
        message: message,
        timestamp: new Date().toISOString()
    };
    const updatedActivityLog = existingTicket.activityLog ? [...existingTicket.activityLog, log] : [log];

    const updatedTicket = await api.updateTicket(ticketId, {
      ...assignedToUpdate,
      activityLog: updatedActivityLog
    });
    setTickets(prev => prev.map(t => t.id === ticketId ? updatedTicket : t));
    if (selectedTicket?.id === ticketId) setSelectedTicket(updatedTicket); 
  }, [tickets, selectedTicket, currentUser, userRole]);
  
  const handleRecordPayment = useCallback(async (newPayment: Omit<Payment, 'id'>) => {
    const payment = await api.createPayment(newPayment);
    setPayments(prev => [payment, ...prev]);
    addToast('Payment Recorded', `Received $${payment.amount} from ${payment.tenantName}`);
    api.createAuditLog({ userId: currentUser.id, userName: currentUser.name, action: 'Recorded Payment', target: `Payment #${payment.id}`, ipAddress: '127.0.0.1' });
  }, [currentUser]);

  const handleAddExpense = useCallback(async (newExpense: Omit<Expense, 'id'>) => {
    const expense = await api.createExpense(newExpense);
    setExpenses(prev => [expense, ...prev]);
    addToast('Expense Added', `$${expense.amount} for ${expense.description}`);
    api.createAuditLog({ userId: currentUser.id, userName: currentUser.name, action: 'Added Expense', target: `Expense #${expense.id}`, ipAddress: '127.0.0.1' });
  }, [currentUser]);

  const handleInvoiceSubmit = useCallback(async (newExpense: Expense) => {
    const expense = await api.createExpense(newExpense);
    setExpenses(prev => [expense, ...prev]);
    if (expense.ticketId) {
      await handleUpdateTicketStatus(expense.ticketId, 'Completed');
      await handleAddComment(expense.ticketId, `Invoice #${expense.id} submitted for $${expense.amount}. Job marked as complete.`);
    }
    addToast('Invoice Submitted', `Invoice for $${expense.amount} processed.`);
    api.createAuditLog({ userId: currentUser.id, userName: currentUser.name, action: 'Submitted Invoice', target: `Expense #${expense.id}`, ipAddress: '127.0.0.1' });
  }, [handleUpdateTicketStatus, handleAddComment, currentUser]);

  const handleCreateAnnouncement = useCallback(async (newAnnouncement: Omit<Announcement, 'id' | 'date' | 'sender'>) => {
    const announcement = await api.createAnnouncement(newAnnouncement);
    setAnnouncements(prev => [announcement, ...prev]);
    addToast('Announcement Sent', `"${announcement.title}" broadcasted successfully.`);
    api.createAuditLog({ userId: currentUser.id, userName: currentUser.name, action: 'Sent Announcement', target: `Announc. #${announcement.id}`, ipAddress: '127.0.0.1' });
  }, [currentUser]);

  const handleAddProperty = useCallback(async (newProperty: Omit<Property, 'id'>) => {
    const property = await api.createProperty(newProperty);
    setProperties(prev => [property, ...prev]);
    addToast('Property Added', `${property.name} is now active.`);
    api.createAuditLog({ userId: currentUser.id, userName: currentUser.name, action: 'Added Property', target: `Property: ${property.name}`, ipAddress: '127.0.0.1' });
  }, [currentUser]);

  const handleInviteTenant = useCallback(async (newApplicant: Omit<Applicant, 'id' | 'appliedDate'>) => {
    const applicant = await api.createApplicant(newApplicant);
    setApplicants(prev => [applicant, ...prev]);
    addToast('Invitation Sent', `Invite sent to ${applicant.email}`);
    api.createAuditLog({ userId: currentUser.id, userName: currentUser.name, action: 'Invited Tenant', target: `Applicant: ${applicant.name}`, ipAddress: '127.0.0.1' });
  }, [currentUser]);

  const handleSubmitRating = useCallback(async (rating: number, review: string) => {
    if (!selectedTicketForRating) return;
    const existingTicket = tickets.find(t => t.id === selectedTicketForRating.id);
    if (!existingTicket) return;

    const log: TicketActivity = {
        id: Math.random().toString(36).substr(2, 9),
        type: 'comment',
        userId: currentUser.id,
        userName: currentUser.name,
        userRole: 'Tenant',
        message: `Rated Service: ${rating} Stars. "${review}"`,
        timestamp: new Date().toISOString()
    };
    const updatedActivityLog = existingTicket.activityLog ? [...existingTicket.activityLog, log] : [log];

    const updatedTicket = await api.updateTicket(selectedTicketForRating.id, { 
      rating, 
      review, 
      activityLog: updatedActivityLog
    });
    setTickets(prev => prev.map(t => t.id === selectedTicketForRating.id ? updatedTicket : t));
    setSelectedTicketForRating(null);

    const vendorName = selectedTicketForRating.assignedTo;
    if (vendorName) {
      const vendor = vendors.find(v => v.companyName === vendorName);
      if (vendor) {
        const newTotalJobs = vendor.jobsCompleted + 1;
        const newRating = ((vendor.rating * vendor.jobsCompleted) + rating) / newTotalJobs;
        const updatedVendor = await api.updateVendor(vendor.id, { 
          rating: parseFloat(newRating.toFixed(1)), 
          jobsCompleted: newTotalJobs 
        });
        setVendors(prev => prev.map(v => v.id === vendor.id ? updatedVendor : v));
      }
    }
    addToast('Rating Submitted', 'Thank you for your feedback!');
    api.createAuditLog({ userId: currentUser.id, userName: currentUser.name, action: 'Rated Service', target: `Ticket #${selectedTicketForRating.id}`, ipAddress: '127.0.0.1' });
  }, [selectedTicketForRating, tickets, vendors, currentUser]);

  const handleInspectionSubmit = useCallback(async (newInspection: Omit<Inspection, 'id'>) => {
     const inspection = await api.createInspection(newInspection);
     setInspections(prev => [...prev, inspection]);
     addToast('Inspection Completed', `Report filed for Unit ${newInspection.unitId}`);
     api.createAuditLog({ userId: currentUser.id, userName: currentUser.name, action: 'Completed Inspection', target: `Unit ${newInspection.unitId}`, ipAddress: '127.0.0.1' });
  }, [currentUser]);

  const handleCreateRenewalOffer = useCallback(async (newOffer: Omit<RenewalOffer, 'id' | 'sentDate'>) => {
     const offer = await api.createRenewalOffer(newOffer);
     setRenewalOffers(prev => [...prev, offer]);
     addToast('Offer Sent', `Renewal offer sent to ${offer.tenantName}`);
     api.createAuditLog({ userId: currentUser.id, userName: currentUser.name, action: 'Created Renewal Offer', target: `Unit ${newOffer.unitId}`, ipAddress: '127.0.0.1' });
  }, [currentUser]);

  const handleAcceptRenewal = useCallback(async (offerId: string) => {
     const updatedOffer = await api.updateRenewalOffer(offerId, { status: 'Accepted' });
     setRenewalOffers(prev => prev.map(o => o.id === offerId ? updatedOffer : o));
     addToast('Renewal Accepted!', 'Lease documents have been updated.');
     api.createAuditLog({ userId: currentUser.id, userName: currentUser.name, action: 'Accepted Renewal Offer', target: `Offer #${offerId}`, ipAddress: '127.0.0.1' });
  }, [currentUser]);

  const handleSendMessage = useCallback(async (conversationId: string, text: string) => {
     const newMessage = await api.createMessage({
       conversationId,
       senderId: currentUser.id,
       text,
     });
     setMessages(prev => [...prev, newMessage]);

     const updatedConversation = await api.updateConversation(conversationId, {
       lastMessage: text,
       lastMessageTime: new Date().toISOString(),
       unreadCount: 0 
     });
     setConversations(prev => prev.map(c => c.id === conversationId ? updatedConversation : c));
     api.createAuditLog({ userId: currentUser.id, userName: currentUser.name, action: 'Sent Message', target: `Conv #${conversationId}`, ipAddress: '127.0.0.1' });
  }, [currentUser]);

  const handleNewCommunityPost = useCallback(async (newPost: Omit<CommunityPost, 'id' | 'likes' | 'comments' | 'timestamp'>) => {
    const post = await api.createCommunityPost(newPost);
    setCommunityPosts(prev => [post, ...prev]);
    addToast('Post Published', 'Your message is now live in the community feed.');
    api.createAuditLog({ userId: currentUser.id, userName: currentUser.name, action: 'Created Community Post', target: `Post #${post.id}`, ipAddress: '127.0.0.1' });
  }, [currentUser]);

  const handleDeletePost = useCallback(async (postId: string) => {
    await api.deleteCommunityPost(postId);
    setCommunityPosts(prev => prev.filter(p => p.id !== postId));
    addToast('Post Removed', 'Community post has been deleted.');
    api.createAuditLog({ userId: currentUser.id, userName: currentUser.name, action: 'Deleted Community Post', target: `Post #${postId}`, ipAddress: '127.0.0.1' });
  }, [currentUser]);

  const handleAddWorkflow = useCallback(async (newWf: Omit<AutomationWorkflow, 'id' | 'lastRun'>) => {
    const workflow = await api.createWorkflow(newWf);
    setWorkflows(prev => [...prev, workflow]);
    addToast('Workflow Active', `Automation "${workflow.name}" created.`);
    api.createAuditLog({ userId: currentUser.id, userName: currentUser.name, action: 'Created Workflow', target: `Workflow: ${workflow.name}`, ipAddress: '127.0.0.1' });
  }, [currentUser]);

  const handleToggleWorkflow = useCallback(async (id: string) => {
    const existingWf = workflows.find(wf => wf.id === id);
    if (!existingWf) return;
    const updatedWf = await api.updateWorkflow(id, { active: !existingWf.active });
    setWorkflows(prev => prev.map(wf => wf.id === id ? updatedWf : wf));
    addToast(`Workflow ${updatedWf.active ? 'Resumed' : 'Paused'}`, `Updated status for "${updatedWf.name}".`);
    api.createAuditLog({ userId: currentUser.id, userName: currentUser.name, action: `Toggled Workflow ${updatedWf.active ? 'On' : 'Off'}`, target: `Workflow: ${updatedWf.name}`, ipAddress: '127.0.0.1' });
  }, [workflows, currentUser]);

  const handleDeleteWorkflow = useCallback(async (id: string) => {
    await api.deleteWorkflow(id);
    setWorkflows(prev => prev.filter(wf => wf.id !== id));
    addToast('Workflow Deleted', 'Automation rule removed.');
    api.createAuditLog({ userId: currentUser.id, userName: currentUser.name, action: 'Deleted Workflow', target: `Workflow #${id}`, ipAddress: '127.0.0.1' });
  }, [currentUser]);

  const handleGenerateVisitorPass = useCallback(async (newVisitor: Omit<Visitor, 'id'>) => {
    const visitor = await api.createVisitor(newVisitor);
    setVisitors(prev => [visitor, ...prev]);
    addToast('Visitor Pass Generated', `Access code created for ${visitor.guestName}`);
    api.createAuditLog({ userId: currentUser.id, userName: currentUser.name, action: 'Generated Visitor Pass', target: `Visitor: ${visitor.guestName}`, ipAddress: '127.0.0.1' });
  }, [currentUser]);

  const openInviteModal = useCallback((propertyId: string, unitId: string) => {
    setSelectedUnitForInvite({ propertyId, unitId });
    setIsInviteTenantModalOpen(true);
  }, []);

  const openInspectionModal = useCallback((propertyId: string, unitId: string) => {
    setSelectedUnitForInspection({ propertyId, unitId });
    setIsInspectionModalOpen(true);
  }, []);

  const openRenewalModal = useCallback((tenant: string, rent: number, propertyId: string, unitId: string) => {
    setRenewalTarget({ tenant, rent, propertyId, unitId });
  }, []);

  const switchRole = useCallback(async (role: 'Manager' | 'Owner' | 'Tenant' | 'Contractor' | 'New Tenant') => {
    setUserRole(role);
    setIsMobileMenuOpen(false);
    if (role === 'Manager' || role === 'Owner') setCurrentView('dashboard');
    if (role === 'Tenant') setCurrentView('dashboard');
    if (role === 'Contractor') setCurrentView('jobs');
    if (role === 'Manager') {
      const completed = await api.getTourCompletedStatus();
      setTourCompleted(completed);
    }
    addToast('View Switched', `Now viewing as ${role}`);
  }, [setUserRole, setTourCompleted]);

  const handleManageProperty = useCallback((propertyId: string) => {
    setSelectedPropertyId(propertyId);
    setCurrentView('propertyDetail');
  }, []);

  const handleViewChange = useCallback((view: typeof currentView) => {
    setCurrentView(view);
    setIsMobileMenuOpen(false);
  }, []);

  if (!isAuthenticated && userRole !== 'New Tenant') {
    return <AuthScreen onLogin={(role) => handleLogin(role as any)} />;
  }

  if (userRole === 'New Tenant') {
    return <TenantOnboarding onComplete={() => switchRole('Tenant')} />;
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="flex flex-col items-center">
          <Loader2 className="w-12 h-12 text-indigo-600 animate-spin mb-4" />
          <p className="text-gray-700 text-lg font-medium">Loading PropStream...</p>
        </div>
      </div>
    );
  }

  if (dataError) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100 animate-fadeIn">
        <div className="flex flex-col items-center max-w-md text-center p-8 bg-white rounded-2xl shadow-xl border border-gray-100">
          <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mb-6">
             <AlertCircle className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Connection Issue</h2>
          <p className="text-gray-600 mb-8 leading-relaxed">{dataError}</p>
          <div className="flex flex-col sm:flex-row gap-3 w-full">
             <button 
               onClick={() => window.location.reload()} 
               className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition shadow-lg shadow-indigo-200"
             >
               <RefreshCw className="w-4 h-4" /> Retry
             </button>
             <button 
               onClick={() => { localStorage.setItem('propstream_use_mock', 'true'); window.location.reload(); }} 
               className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-bold hover:bg-gray-200 transition flex items-center justify-center gap-2"
             >
               <Database className="w-4 h-4" /> Use Demo Mode
             </button>
          </div>
        </div>
      </div>
    );
  }

  const NavItem = ({ view, icon: Icon, label, id }: { view: typeof currentView, icon: any, label: string, id?: string }) => (
    <button
      id={id}
      onClick={() => handleViewChange(view)}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
        (currentView === view || (view === 'properties' && currentView === 'propertyDetail'))
          ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' 
          : 'text-gray-500 hover:bg-white hover:text-indigo-600'
      }`}
    >
      <Icon className="w-5 h-5" />
      <span className="font-medium">{label}</span>
    </button>
  );

  return (
    <div className="flex h-screen bg-[#F3F4F6] text-slate-800 overflow-hidden font-sans">
      
      {/* Toast Notification Container */}
      <ToastContainer toasts={toasts} onRemove={removeToast} />

      {/* Onboarding Tour */}
      {isAuthenticated && !tourCompleted && userRole === 'Manager' && (
        <OnboardingTour 
          steps={MANAGER_TOUR} 
          onComplete={() => api.setTourCompletedStatus(true).then(setTourCompleted)} 
        />
      )}
      {isAuthenticated && !tourCompleted && userRole === 'Tenant' && (
        <OnboardingTour 
          steps={TENANT_TOUR} 
          onComplete={() => api.setTourCompletedStatus(true).then(setTourCompleted)} 
        />
      )}

      {/* Sidebar (Desktop) */}
      <aside className="w-72 bg-[#F9FAFB] border-r border-gray-200 flex flex-col p-6 hidden md:flex transition-all">
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-200">
            P
          </div>
          <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">PropStream</span>
        </div>

        <nav className="flex-1 space-y-2 overflow-y-auto">
          {userRole === 'Manager' && (
            <>
              <NavItem view="dashboard" icon={LayoutDashboard} label="Dashboard" id="header-nav-dashboard" />
              <NavItem view="messages" icon={MessageSquare} label="Messages" />
              <NavItem view="properties" icon={Building} label="Properties" />
              <NavItem view="concierge" icon={Package} label="Concierge Desk" />
              <NavItem view="community" icon={Smile} label="Community" />
              <NavItem view="calendar" icon={CalendarDays} label="Schedule" />
              <NavItem view="leasing" icon={Users} label="Leasing & Tenants" id="sidebar-leasing" />
              <NavItem view="communications" icon={Megaphone} label="Broadcasts" />
              <NavItem view="financials" icon={CreditCard} label="Financials" />
              <NavItem view="reports" icon={BarChart2} label="Reports" />
              <NavItem view="capex" icon={Hammer} label="Capital Projects" />
              <NavItem view="market" icon={Map} label="Market Analysis" />
              <NavItem view="legal" icon={Gavel} label="Legal & Compliance" />
              <div className="pt-2 pb-1 text-xs font-semibold text-gray-400 uppercase tracking-wider px-4">Maintenance</div>
              <NavItem view="maintenance" icon={Wrench} label="Tickets" id="sidebar-maintenance" />
              <NavItem view="preventative" icon={Clock} label="Preventative (PPM)" />
              <NavItem view="assets" icon={ClipboardList} label="Assets" />
              <NavItem view="inventory" icon={Box} label="Inventory" />
              <NavItem view="utilities" icon={Zap} label="Utilities" />
              <NavItem view="vendors" icon={Briefcase} label="Vendors" />
              <NavItem view="documents" icon={ShieldCheck} label="Documents" />
              <div className="pt-2 pb-1 text-xs font-semibold text-gray-400 uppercase tracking-wider px-4">System</div>
              <NavItem view="parking" icon={Car} label="Parking Management" />
              <NavItem view="automation" icon={Workflow} label="Automations" />
              <NavItem view="data-import" icon={UploadCloud} label="Data Import" />
              <NavItem view="sitebuilder" icon={Globe} label="Public Site" />
              <NavItem view="iot" icon={Cpu} label="Smart Building & IoT" />
              <NavItem view="integrations" icon={Share2} label="Integrations" />
            </>
          )}
          {userRole === 'Owner' && (
            <>
              <NavItem view="dashboard" icon={LayoutDashboard} label="Overview" />
              <NavItem view="financials" icon={TrendingUp} label="Financial Reports" />
              <NavItem view="properties" icon={Building} label="My Properties" />
              <NavItem view="capex" icon={Hammer} label="Renovations (CapEx)" />
              <NavItem view="market" icon={Map} label="Market Analysis" />
              <NavItem view="documents" icon={FileText} label="Documents" />
            </>
          )}
          {userRole === 'Tenant' && (
            <>
              <NavItem view="dashboard" icon={LayoutDashboard} label="My Home" />
              <NavItem view="messages" icon={MessageSquare} label="Messages" />
              <NavItem view="community" icon={Smile} label="Community" />
              <NavItem view="payments" icon={CreditCard} label="Payments" />
              <NavItem view="lease" icon={FileText} label="Lease Documents" />
            </>
          )}
          {userRole === 'Contractor' && (
            <>
              <NavItem view="jobs" icon={Wrench} label="Assigned Jobs" />
              <NavItem view="messages" icon={MessageSquare} label="Messages" />
              <NavItem view="earnings" icon={CreditCard} label="Earnings" />
            </>
          )}
        </nav>

        <div className="mt-auto pt-6 border-t border-gray-200">
          
          <div className="flex gap-1">
            <button 
              onClick={() => handleViewChange('help')}
              className={`flex items-center justify-center gap-3 px-3 py-3 transition rounded-xl flex-1 ${currentView === 'help' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-indigo-600'}`}
              title="Help Center"
            >
              <LifeBuoy className="w-5 h-5" />
            </button>
            <button 
              onClick={() => handleViewChange('settings')}
              className={`flex items-center gap-3 px-4 py-3 transition w-full rounded-xl flex-[3] ${currentView === 'settings' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-indigo-600'}`}
            >
              <Settings className="w-5 h-5" />
              <span className="font-medium">Settings</span>
            </button>
          </div>
          
          <div className="flex items-center gap-3 mt-4 px-4 cursor-pointer hover:bg-gray-100 p-2 rounded-lg transition" onClick={handleLogout} title="Sign Out">
             <img src={currentUser.avatar || 'https://i.pravatar.cc/150?img=12'} alt="User" className="w-10 h-10 rounded-full border-2 border-white shadow-sm object-cover" />
             <div className="flex flex-col">
                <span className="text-sm font-bold text-gray-800">{currentUser.name}</span>
                <span className="text-xs text-gray-500">{userRole}</span>
             </div>
             <LogOut className="w-4 h-4 text-gray-400 ml-auto" />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        
        {/* Header */}
        {currentView !== 'propertyDetail' && (
          <header className="h-16 md:h-20 bg-white/80 backdrop-blur-md border-b border-gray-200 flex items-center justify-between px-4 md:px-8 z-10 shrink-0">
            <div className="flex items-center gap-3 md:gap-4 flex-1">
              <h1 className="text-xl md:text-2xl font-bold text-gray-800 capitalize truncate">
                {userRole === 'Contractor' && currentView === 'jobs' ? 'Work Orders' :
                  currentView === 'dashboard' ? (userRole === 'Tenant' ? 'My Home' : userRole === 'Owner' ? 'Investor Portal' : 'Dashboard') : 
                  currentView === 'maintenance' ? 'Maintenance' : 
                  currentView === 'preventative' ? 'Preventative Maintenance' :
                  currentView === 'leasing' ? 'Leasing Center' : 
                  currentView === 'communications' ? 'Broadcasts' : 
                  currentView === 'vendors' ? 'Vendor Directory' : 
                  currentView === 'concierge' ? 'Concierge Desk' :
                  currentView === 'utilities' ? 'Utility Tracker' :
                  currentView === 'messages' ? 'Message Center' :
                  currentView === 'reports' ? 'Reports & Analytics' :
                  currentView === 'legal' ? 'Legal & Compliance' :
                  currentView === 'inventory' ? 'Inventory' :
                  currentView === 'integrations' ? 'Integrations & API' :
                  currentView === 'iot' ? 'Smart Building' :
                  currentView === 'capex' ? 'Capital Projects' :
                  currentView === 'sitebuilder' ? 'Public Site Builder' :
                  currentView === 'community' ? 'Resident Community' :
                  currentView === 'automation' ? 'Workflow Automation' :
                  currentView === 'parking' ? 'Parking Management' :
                  currentView === 'market' ? 'Market Analysis' :
                  currentView === 'data-import' ? 'Data Import Center' :
                  currentView === 'help' ? 'Help Center' :
                  currentView === 'calendar' ? 'Schedule' : currentView}
              </h1>
              {currentView === 'maintenance' && userRole === 'Manager' && (
                  <span className="hidden md:inline-block bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold">
                    {tickets.filter(t => t.status !== 'Completed').length} Active
                  </span>
              )}
              
              {/* Demo Mode Badge */}
              {isDemoMode && (
                <span className="hidden sm:inline-flex items-center gap-1.5 bg-yellow-100 border border-yellow-200 text-yellow-700 px-3 py-1 rounded-full text-xs font-bold shadow-sm ml-2">
                  <Database className="w-3 h-3" /> Demo Mode
                </span>
              )}
              
              {/* Live Mode Badge */}
              {!isDemoMode && (
                <span className="hidden sm:inline-flex items-center gap-1.5 bg-green-100 border border-green-200 text-green-700 px-3 py-1 rounded-full text-xs font-bold shadow-sm ml-2 animate-pulse">
                  <Wifi className="w-3 h-3" /> Live System
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 md:gap-4">
              
              <button
                onClick={() => setIsCommandPaletteOpen(true)}
                className="hidden lg:flex items-center gap-2 px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm text-gray-500 border border-transparent hover:border-gray-300 transition"
              >
                <Search className="w-4 h-4" />
                <span className="mr-4">Search...</span>
                <div className="flex items-center gap-1 text-xs font-mono bg-white px-1.5 py-0.5 rounded border border-gray-200">
                  <Command className="w-3 h-3" /> K
                </div>
              </button>

              <div className="relative">
                <button 
                  onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                  className="p-2 text-gray-400 hover:text-indigo-600 transition relative rounded-full hover:bg-gray-100"
                >
                  <Bell className="w-6 h-6" />
                  <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                </button>
                
                {isNotificationsOpen && (
                  <>
                    <div 
                      className="fixed inset-0 z-10" 
                      onClick={() => setIsNotificationsOpen(false)}
                    ></div>
                    <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-2xl border border-gray-100 z-20 overflow-hidden animate-fadeIn">
                       <div className="p-4 border-b border-gray-50 flex justify-between items-center">
                          <h4 className="font-bold text-gray-800">Notifications</h4>
                          <button className="text-xs text-indigo-600 font-medium">Mark all read</button>
                       </div>
                       <div className="max-h-80 overflow-y-auto">
                          {MOCK_NOTIFICATIONS.map(n => (
                            <div key={n.id} className={`p-4 border-b border-gray-50 hover:bg-gray-50 transition cursor-pointer flex gap-3 ${!n.read ? 'bg-indigo-50/50' : ''}`}>
                               <div className={`mt-1 p-1.5 rounded-full shrink-0 ${
                                 n.type === 'alert' ? 'bg-red-100 text-red-600' :
                                 n.type === 'success' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'
                               }`}>
                                  {n.type === 'success' ? <Check className="w-3 h-3" /> : <Bell className="w-3 h-3" />}
                               </div>
                               <div>
                                  <p className="text-sm font-semibold text-gray-800 mb-0.5">{n.title}</p>
                                  <p className="text-xs text-gray-500 mb-1">{n.message}</p>
                                  <p className="text-[10px] text-gray-400">{new Date(n.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                               </div>
                            </div>
                          ))}
                       </div>
                    </div>
                  </>
                )}
              </div>

              {(userRole === 'Manager' && currentView === 'maintenance') && (
                <button 
                  id="header-new-ticket"
                  onClick={() => setIsTicketModalOpen(true)}
                  className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-3 md:px-4 py-2 rounded-lg font-medium shadow-lg shadow-indigo-200 transition text-sm md:text-base"
                >
                  <Plus className="w-4 h-4" />
                  <span className="hidden md:inline">New Ticket</span>
                </button>
              )}
            </div>
          </header>
        )}

        <div className={`flex-1 overflow-auto ${currentView !== 'propertyDetail' ? 'p-4 md:p-8' : ''} pb-24 md:pb-8`}>
          
          {userRole === 'Manager' && (
            <>
              {currentView === 'dashboard' && (
                 <Dashboard 
                   properties={properties} 
                   tickets={tickets} 
                   payments={payments} 
                   expenses={expenses}
                   config={dashboardConfig}
                   setConfig={setDashboardConfig}
                   onAddProperty={() => setIsAddPropertyModalOpen(true)}
                 />
              )}
              {currentView === 'maintenance' && (
                <MaintenanceBoard 
                  tickets={tickets} 
                  onUpdateStatus={handleUpdateTicketStatus} 
                  onTicketClick={setSelectedTicket}
                />
              )}
              {currentView === 'financials' && (
                <Financials 
                   payments={payments} 
                   expenses={expenses} 
                   properties={properties}
                   onAddExpense={handleAddExpense}
                />
              )}
              {currentView === 'settings' && (
                <SettingsComponent 
                  teamMembers={MOCK_TEAM} 
                  onReset={handleSystemReset} 
                  auditLogs={auditLogs}
                  isDemoMode={isDemoMode}
                />
              )}
              {currentView === 'preventative' && (
                <PreventativeMaintenance 
                  schedules={schedules}
                  assets={MOCK_ASSETS}
                  properties={properties}
                  vendors={vendors}
                  onCreateTicket={handleCreateTicket}
                />
              )}
              {currentView === 'reports' && (
                <ReportsAnalytics 
                   properties={properties} 
                   payments={payments} 
                   expenses={expenses}
                   tickets={tickets}
                />
              )}
              {currentView === 'capex' && (
                <CapexProjects properties={properties} projects={projects} />
              )}
              {currentView === 'market' && (
                <MarketAnalysis properties={properties} comps={marketComps} investments={investmentProperties} />
              )}
              {currentView === 'documents' && (
                <DocumentVault 
                  documents={MOCK_DOCUMENTS} 
                  properties={properties} 
                />
              )}
              {currentView === 'leasing' && (
                <LeasingCenter 
                  properties={properties} 
                  applicants={applicants}
                  renewalOffers={renewalOffers}
                  onInviteTenant={openInviteModal}
                  onStartInspection={openInspectionModal}
                  onStartRenewal={openRenewalModal}
                />
              )}
              {currentView === 'calendar' && (
                 <SmartCalendar 
                    tickets={tickets}
                    documents={MOCK_DOCUMENTS}
                    payments={payments}
                 />
              )}
              {currentView === 'communications' && (
                 <CommunicationHub
                    announcements={announcements}
                    properties={properties}
                    onCreateAnnouncement={handleCreateAnnouncement}
                 />
              )}
              {currentView === 'messages' && (
                 <MessageCenter
                    conversations={conversations}
                    initialMessages={messages}
                    properties={properties}
                    tickets={tickets}
                    onSendMessage={handleSendMessage}
                    onCreateTicket={(prefill) => {
                       setTicketModalPrefill(prefill);
                       setIsTicketModalOpen(true);
                    }}
                 />
              )}
              {currentView === 'vendors' && (
                 <VendorDirectory vendors={vendors} />
              )}
              {currentView === 'concierge' && (
                 <Concierge 
                    packages={packages} 
                    bookings={bookings}
                    properties={properties}
                    keySets={keySets}
                    keyLogs={keyLogs}
                    visitors={visitors}
                 />
              )}
              {currentView === 'utilities' && (
                 <UtilityTracker
                    properties={properties}
                    readings={utilityReadings}
                    onCreateTicket={() => setIsTicketModalOpen(true)}
                 />
              )}
              {currentView === 'legal' && (
                 <LegalCompliance
                    properties={properties}
                    violations={violations}
                 />
              )}
              {currentView === 'inventory' && (
                 <InventoryManager inventory={inventoryItems} />
              )}
              {currentView === 'iot' && (
                 <SmartBuilding properties={properties} devices={iotDevices} />
              )}
              {currentView === 'integrations' && (
                 <Integrations integrations={integrations} />
              )}
              {currentView === 'data-import' && (
                 <DataImportCenter jobs={importJobs} />
              )}
              {currentView === 'automation' && (
                 <WorkflowAutomation 
                    workflows={workflows}
                    onAddWorkflow={handleAddWorkflow}
                    onToggleWorkflow={handleToggleWorkflow}
                    onDeleteWorkflow={handleDeleteWorkflow}
                 />
              )}
              {currentView === 'help' && (
                <HelpCenter articles={helpArticles} onRestartTour={() => api.setTourCompletedStatus(false).then(setTourCompleted)} />
              )}
              {currentView === 'sitebuilder' && (
                <MarketingSiteBuilder properties={properties} listings={listings} />
              )}
              {currentView === 'community' && (
                <ResidentCommunity 
                  posts={communityPosts}
                  events={communityEvents}
                  properties={properties}
                  currentUser={currentUser}
                  onNewPost={handleNewCommunityPost}
                  onDeletePost={handleDeletePost}
                />
              )}
              {currentView === 'parking' && (
                <ParkingManager properties={properties} spots={parkingSpots} vehicles={vehicles} />
              )}
              {currentView === 'properties' && (
                <PortfolioMapView 
                  properties={properties}
                  onManageProperty={handleManageProperty}
                  onAddProperty={() => setIsAddPropertyModalOpen(true)}
                />
              )}
              {currentView === 'assets' && (
                <AssetManager 
                  assets={MOCK_ASSETS} 
                  tickets={tickets} 
                  initialAssetId={highlightedAssetId}
                />
              )}
            </>
          )}

          {userRole === 'Owner' && (
            <>
              {currentView === 'dashboard' && (
                <OwnerDashboard 
                  properties={properties}
                  payments={payments}
                  expenses={expenses}
                />
              )}
              {currentView === 'financials' && (
                <Financials 
                   payments={payments} 
                   expenses={expenses} 
                   properties={properties} 
                />
              )}
              {currentView === 'capex' && (
                <CapexProjects properties={properties} projects={projects} />
              )}
              {currentView === 'market' && (
                <MarketAnalysis properties={properties} comps={marketComps} investments={investmentProperties} />
              )}
              {currentView === 'documents' && (
                <DocumentVault 
                  documents={MOCK_DOCUMENTS} 
                  properties={properties} 
                />
              )}
              {currentView === 'properties' && (
                 <PortfolioMapView 
                    properties={properties}
                    onManageProperty={() => {}}
                    onAddProperty={() => {}}
                    isOwnerView={true}
                 />
              )}
              {currentView === 'settings' && (
                <SettingsComponent teamMembers={MOCK_TEAM} auditLogs={auditLogs} isDemoMode={isDemoMode} />
              )}
            </>
          )}

          {userRole === 'Tenant' && (
            <>
              {currentView === 'dashboard' && (
                <TenantDashboard 
                  tickets={tickets} 
                  announcements={announcements}
                  renewalOffer={renewalOffers.find(r => r.tenantName === currentUser.name)}
                  onReportIssue={() => setIsTicketModalOpen(true)}
                  tenantName={currentUser.name}
                  onTicketClick={setSelectedTicket}
                  onPayRent={() => setIsPaymentModalOpen(true)}
                  onRateService={setSelectedTicketForRating}
                  onAcceptRenewal={handleAcceptRenewal}
                  onVisitorAccess={() => setIsVisitorModalOpen(true)}
                  packages={packages}
                  bookings={bookings}
                />
              )}
              {currentView === 'community' && (
                <ResidentCommunity 
                  posts={communityPosts}
                  events={communityEvents}
                  properties={properties}
                  currentUser={currentUser}
                  onNewPost={handleNewCommunityPost}
                />
              )}
              {currentView === 'payments' && (
                <div className="flex flex-col items-center justify-center h-full text-center text-gray-400">
                  <div className="bg-gray-100 p-4 rounded-full mb-4">
                     <CreditCard className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-600">Payment History</h3>
                  <p>No past payments found for this lease period.</p>
                </div>
              )}
              {currentView === 'messages' && (
                 <MessageCenter
                    conversations={conversations.filter(c => c.userId === currentUser.id || c.userRole === 'Manager')}
                    initialMessages={messages}
                    properties={properties}
                    tickets={tickets}
                    onSendMessage={handleSendMessage}
                    onCreateTicket={() => {}}
                 />
              )}
              {currentView === 'lease' && (
                <div className="flex flex-col items-center justify-center h-full text-center text-gray-400">
                  <div className="bg-gray-100 p-4 rounded-full mb-4">
                     <FileText className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-600">Lease Documents</h3>
                  <p>Your lease agreement is available for download.</p>
                </div>
              )}
              {currentView === 'settings' && (
                <SettingsComponent teamMembers={MOCK_TEAM} auditLogs={auditLogs} isDemoMode={isDemoMode} />
              )}
            </>
          )}

          {userRole === 'Contractor' && (
            <>
              {currentView === 'jobs' && (
                <ContractorDashboard 
                  tickets={tickets} 
                  onUpdateStatus={handleUpdateTicketStatus}
                  contractorName={currentUser.name}
                  onTicketClick={setSelectedTicket}
                  onInvoiceSubmit={handleInvoiceSubmit}
                />
              )}
              {currentView === 'messages' && (
                 <MessageCenter
                    conversations={conversations.filter(c => c.userId === currentUser.id || c.userRole === 'Manager')}
                    initialMessages={messages}
                    properties={properties}
                    tickets={tickets}
                    onSendMessage={handleSendMessage}
                    onCreateTicket={() => {}}
                 />
              )}
              {currentView === 'earnings' && (
                <div className="flex flex-col items-center justify-center h-full text-center text-gray-400">
                  <div className="bg-gray-100 p-4 rounded-full mb-4">
                     <CreditCard className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-600">Earnings & Invoices</h3>
                  <p>Invoices are processed on the 1st and 15th of every month.</p>
                </div>
              )}
               {currentView === 'settings' && (
                <SettingsComponent teamMembers={MOCK_TEAM} auditLogs={auditLogs} isDemoMode={isDemoMode} />
              )}
            </>
          )}
          
        </div>

        <MobileNav 
          currentView={currentView} 
          userRole={userRole as any} 
          onNavigate={setCurrentView} 
        />

      </main>

      <PropBot contextData={botContext} />

      <CommandPalette 
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        actions={{
          onNavigate: (view) => { setCurrentView(view as any); },
          onCreateTicket: () => { setIsTicketModalOpen(true); },
          onAddProperty: () => { setIsAddPropertyModalOpen(true); },
          onAddVendor: () => { setCurrentView('vendors'); },
          onLogout: handleLogout
        }}
        data={{
          tickets,
          properties
        }}
      />

      <TicketModal 
        isOpen={isTicketModalOpen} 
        onClose={() => { setIsTicketModalOpen(false); setTicketModalPrefill(null); }} 
        onSubmit={handleCreateTicket}
        initialData={ticketModalPrefill}
      />

      <AddPropertyModal 
        isOpen={isAddPropertyModalOpen}
        onClose={() => setIsAddPropertyModalOpen(false)}
        onSubmit={handleAddProperty}
      />

      {selectedUnitForInvite && (
        <InviteTenantModal 
          isOpen={isInviteTenantModalOpen}
          onClose={() => setIsInviteTenantModalOpen(false)}
          propertyId={selectedUnitForInvite.propertyId}
          unitId={selectedUnitForInvite.unitId}
          onSubmit={handleInviteTenant}
        />
      )}

      {selectedUnitForInspection && (
        <InspectionModal 
           isOpen={isInspectionModalOpen}
           onClose={() => setIsInspectionModalOpen(false)}
           propertyId={selectedUnitForInspection.propertyId}
           unitId={selectedUnitForInspection.unitId}
           onSubmit={handleInspectionSubmit}
        />
      )}

      {renewalTarget && (
        <RenewLeaseModal
          isOpen={true}
          onClose={() => setRenewalTarget(null)}
          tenantName={renewalTarget.tenant}
          currentRent={renewalTarget.rent}
          propertyId={renewalTarget.propertyId}
          unitId={renewalTarget.unitId}
          onSubmit={handleCreateRenewalOffer}
        />
      )}

      <PaymentModal 
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        totalDue={2450} 
        tenantName={currentUser.name}
        onPaymentComplete={handleRecordPayment}
      />

      {selectedTicketForRating && (
         <RateServiceModal
            isOpen={true}
            onClose={() => setSelectedTicketForRating(null)}
            ticket={selectedTicketForRating}
            onSubmit={handleSubmitRating}
         />
      )}

      {selectedTicket && (
        <TicketDetail 
          ticket={selectedTicket}
          asset={MOCK_ASSETS.find(a => a.id === selectedTicket.assetId)}
          vendors={vendors}
          currentUser={currentUser}
          onClose={() => setSelectedTicket(null)}
          onUpdateStatus={handleUpdateTicketStatus}
          onAddComment={handleAddComment}
        />
      )}

      <VisitorAccessModal 
        isOpen={isVisitorModalOpen}
        onClose={() => setIsVisitorModalOpen(false)}
        tenantName={currentUser.name}
        unitId="402" 
        onGenerate={handleGenerateVisitorPass}
      />

    </div>
  );
}

export default App;
