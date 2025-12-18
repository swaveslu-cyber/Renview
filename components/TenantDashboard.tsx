import React from 'react';
import { Ticket, Announcement, RenewalOffer, Package as PackageType, AmenityBooking } from '../types';
import { CreditCard, Plus, Clock, CheckCircle, AlertCircle, FileText, Home, ChevronRight, Calendar, Megaphone, Star, TrendingUp, Check, Package, MapPin, Users } from 'lucide-react';
import { MOCK_PACKAGES, MOCK_BOOKINGS } from '../constants';

interface TenantDashboardProps {
  tickets: Ticket[];
  announcements?: Announcement[];
  renewalOffer?: RenewalOffer | null;
  onReportIssue: () => void;
  tenantName: string;
  onTicketClick?: (ticket: Ticket) => void;
  onPayRent: () => void;
  onRateService?: (ticket: Ticket) => void;
  onAcceptRenewal?: (offerId: string) => void;
  onVisitorAccess?: () => void;
  packages: PackageType[]; // Added packages
  bookings: AmenityBooking[]; // Added bookings
}

export const TenantDashboard: React.FC<TenantDashboardProps> = ({ 
  tickets, 
  announcements = [], 
  renewalOffer,
  onReportIssue, 
  tenantName, 
  onTicketClick, 
  onPayRent,
  onRateService,
  onAcceptRenewal,
  onVisitorAccess,
  packages,
  bookings
}) => {
  const myTickets = tickets.filter(t => t.tenantName === tenantName);
  
  // Filter mock packages for "Sarah Jenkins" for demo purposes
  const myPackages = packages.filter(p => p.recipientName === tenantName && p.status === 'Pending Pickup');
  
  // Filter mock bookings
  const myBookings = bookings.filter(b => b.tenantName === tenantName);

  return (
    <div className="space-y-6 animate-fadeIn max-w-5xl mx-auto">
      
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Welcome home, Sarah</h2>
          <p className="text-gray-500">Unit 402 • Sunset Heights</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={onVisitorAccess}
            className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-4 py-2.5 rounded-xl font-medium shadow-sm hover:bg-gray-50 transition transform hover:-translate-y-0.5"
          >
            <Users className="w-5 h-5" />
            Guest Access
          </button>
          <button 
            onClick={onReportIssue}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-medium shadow-lg shadow-indigo-200 transition transform hover:-translate-y-0.5"
          >
            <Plus className="w-5 h-5" />
            Report Issue
          </button>
        </div>
      </div>

      {/* Package Alert */}
      {myPackages.length > 0 && (
         <div className="bg-indigo-900 text-white rounded-xl p-4 flex items-center justify-between shadow-lg relative overflow-hidden animate-slideInRight">
            <div className="absolute inset-0 bg-indigo-800/50 transform -skew-x-12 translate-x-32"></div>
            <div className="flex items-center gap-4 relative z-10">
               <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                  <Package className="w-6 h-6 text-white" />
               </div>
               <div>
                  <h3 className="font-bold text-lg">You have {myPackages.length} package(s)</h3>
                  <p className="text-indigo-200 text-sm">Waiting at the front desk.</p>
               </div>
            </div>
            <div className="text-right relative z-10">
               <span className="block text-xs text-indigo-300 uppercase font-bold">Pickup Code</span>
               <span className="block text-2xl font-mono font-bold tracking-widest">{myPackages[0].pickupCode}</span>
            </div>
         </div>
      )}

      {/* Renewal Offer Banner */}
      {renewalOffer && renewalOffer.status === 'Pending' && (
        <div className="bg-gradient-to-r from-indigo-900 to-indigo-800 rounded-xl p-6 shadow-xl relative overflow-hidden animate-slideInRight text-white">
           <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-y-32 translate-x-16 blur-2xl"></div>
           <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                 <div className="p-3 bg-white/10 rounded-lg">
                    <FileText className="w-8 h-8 text-indigo-300" />
                 </div>
                 <div>
                    <h3 className="text-xl font-bold mb-1">Lease Renewal Offer</h3>
                    <p className="text-indigo-200 text-sm max-w-lg">
                       We'd love to have you stay! Your lease is expiring soon, and we've prepared a renewal offer starting {new Date(renewalOffer.leaseStart).toLocaleDateString()}.
                    </p>
                    <div className="flex items-center gap-4 mt-3">
                       <div>
                          <p className="text-xs text-indigo-300 uppercase">New Rate</p>
                          <p className="font-bold text-lg">${renewalOffer.newRent.toLocaleString()}/mo</p>
                       </div>
                       <div>
                          <p className="text-xs text-indigo-300 uppercase">Term</p>
                          <p className="font-bold text-lg">12 Months</p>
                       </div>
                    </div>
                 </div>
              </div>
              <button 
                onClick={() => onAcceptRenewal && onAcceptRenewal(renewalOffer.id)}
                className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-bold shadow-lg transition transform hover:scale-105 flex items-center gap-2 whitespace-nowrap"
              >
                <Check className="w-5 h-5" /> Accept & Sign Renewal
              </button>
           </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Rent & Lease */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Rent Card */}
          <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-y-32 translate-x-16 blur-2xl"></div>
            
            <div className="relative z-10 flex justify-between items-start mb-8">
              <div>
                <span className="text-indigo-200 text-sm font-medium uppercase tracking-wider">Current Balance</span>
                <h3 className="text-4xl font-bold mt-1">$2,450.00</h3>
              </div>
              <div className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-lg text-sm font-medium">
                Due Nov 1st
              </div>
            </div>

            <div className="relative z-10 flex gap-3">
              <button 
                onClick={onPayRent}
                className="flex-1 bg-white text-indigo-600 py-3 rounded-xl font-bold hover:bg-indigo-50 transition shadow-sm flex items-center justify-center gap-2"
              >
                <CreditCard className="w-5 h-5" />
                Pay Rent Now
              </button>
              <button className="px-4 py-3 bg-indigo-800/50 hover:bg-indigo-800/70 text-white rounded-xl font-medium transition backdrop-blur-sm">
                History
              </button>
            </div>
          </div>

          {/* Community Announcements */}
          {announcements.length > 0 && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
               <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-2">
                 <Megaphone className="w-5 h-5 text-indigo-600" />
                 <h3 className="font-bold text-gray-800">Community Board</h3>
               </div>
               <div className="p-4 space-y-3">
                  {announcements.map(ann => (
                    <div key={ann.id} className={`p-4 rounded-lg border flex gap-4 ${
                      ann.priority === 'Urgent' ? 'bg-red-50 border-red-100' : 'bg-gray-50 border-gray-100'
                    }`}>
                       <div className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                          ann.priority === 'Urgent' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
                       }`}>
                          {ann.priority === 'Urgent' ? <AlertCircle className="w-5 h-5" /> : <Megaphone className="w-5 h-5" />}
                       </div>
                       <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className={`font-bold text-sm ${ann.priority === 'Urgent' ? 'text-red-900' : 'text-gray-900'}`}>{ann.title}</h4>
                            <span className="text-xs text-gray-400">• {new Date(ann.date).toLocaleDateString()}</span>
                          </div>
                          <p className={`text-sm ${ann.priority === 'Urgent' ? 'text-red-800' : 'text-gray-600'}`}>
                            {ann.message}
                          </p>
                       </div>
                    </div>
                  ))}
               </div>
            </div>
          )}

          {/* Active Maintenance */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
              <h3 className="font-bold text-gray-800 flex items-center gap-2">
                <Home className="w-5 h-5 text-gray-400" />
                My Maintenance Requests
              </h3>
            </div>
            
            <div className="divide-y divide-gray-100">
              {myTickets.length > 0 ? (
                myTickets.map(ticket => {
                  // Check if action required
                  const actionRequired = !ticket.scheduledDate && ticket.proposedTimes && ticket.proposedTimes.length > 0;
                  const needsRating = ticket.status === 'Completed' && !ticket.rating;

                  return (
                    <div 
                      key={ticket.id} 
                      onClick={() => onTicketClick && onTicketClick(ticket)}
                      className="p-4 hover:bg-gray-50 transition flex items-center justify-center group cursor-pointer"
                    >
                      <div className="flex-1 flex items-start gap-4">
                        <div className={`mt-1 p-2 rounded-full ${
                          ticket.status === 'Completed' ? 'bg-green-100 text-green-600' :
                          ticket.status === 'In Progress' ? 'bg-purple-100 text-purple-600' :
                          'bg-blue-100 text-blue-600'
                        }`}>
                          {ticket.status === 'Completed' ? <CheckCircle className="w-5 h-5" /> :
                           ticket.status === 'In Progress' ? <Clock className="w-5 h-5" /> :
                           <AlertCircle className="w-5 h-5" />}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-semibold text-gray-800">{ticket.title}</h4>
                            {actionRequired && (
                              <span className="text-[10px] bg-red-100 text-red-600 px-2 py-0.5 rounded-full font-bold flex items-center gap-1">
                                <Calendar className="w-3 h-3" /> Confirm Time
                              </span>
                            )}
                            {ticket.rating && (
                              <div className="flex items-center gap-0.5 text-[10px] text-orange-500 bg-orange-50 px-1.5 py-0.5 rounded font-bold">
                                {ticket.rating} <Star className="w-2.5 h-2.5 fill-orange-500" />
                              </div>
                            )}
                          </div>
                          <p className="text-sm text-gray-500 mb-1">{ticket.description}</p>
                          <span className={`text-xs px-2 py-0.5 rounded font-medium ${
                            ticket.status === 'Completed' ? 'bg-green-100 text-green-700' :
                            'bg-gray-100 text-gray-600'
                          }`}>
                            {ticket.status}
                          </span>
                        </div>
                      </div>
                      
                      {needsRating ? (
                        <button 
                          onClick={(e) => { e.stopPropagation(); onRateService && onRateService(ticket); }}
                          className="bg-indigo-50 hover:bg-indigo-100 text-indigo-600 px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1 border border-indigo-200"
                        >
                           <Star className="w-3 h-3" /> Rate
                        </button>
                      ) : (
                        <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-gray-500" />
                      )}
                    </div>
                  );
                })
              ) : (
                <div className="p-8 text-center text-gray-500">
                  No active maintenance requests.
                </div>
              )}
            </div>
          </div>

        </div>

        {/* Right Column: Quick Info */}
        <div className="space-y-6">
          
          {/* Amenities & Bookings */}
          {myBookings.length > 0 && (
             <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
               <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                 <Calendar className="w-5 h-5 text-gray-400" />
                 My Reservations
               </h3>
               <div className="space-y-3">
                  {myBookings.map(booking => (
                     <div key={booking.id} className="bg-gray-50 rounded-lg p-3 border border-gray-100">
                        <div className="flex justify-between items-start mb-1">
                           <span className="font-bold text-gray-800 text-sm">{booking.amenity}</span>
                           <span className="text-[10px] bg-green-100 text-green-700 px-1.5 py-0.5 rounded font-bold uppercase">{booking.status}</span>
                        </div>
                        <p className="text-xs text-gray-500">
                           {new Date(booking.date).toLocaleDateString(undefined, {weekday: 'short', month: 'short', day: 'numeric'})}
                        </p>
                        <p className="text-xs text-gray-500">
                           {booking.startTime} - {booking.endTime}
                        </p>
                     </div>
                  ))}
               </div>
               <button className="w-full mt-4 text-indigo-600 text-sm font-semibold hover:text-indigo-800">
                 Book New Amenity
               </button>
             </div>
          )}

          {/* Lease Info */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-gray-400" />
              Lease Details
            </h3>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-gray-50">
                <span className="text-sm text-gray-500">Status</span>
                {renewalOffer?.status === 'Accepted' ? (
                   <span className="text-sm font-medium text-green-600 bg-green-50 px-2 py-1 rounded">Renewed</span>
                ) : (
                   <span className="text-sm font-medium text-green-600 bg-green-50 px-2 py-1 rounded">Active</span>
                )}
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-50">
                <span className="text-sm text-gray-500">Start Date</span>
                <span className="text-sm font-medium text-gray-800">Aug 01, 2023</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-50">
                <span className="text-sm text-gray-500">End Date</span>
                <span className="text-sm font-medium text-gray-800">
                   {renewalOffer?.status === 'Accepted' ? new Date(renewalOffer.leaseEnd).toLocaleDateString() : 'Jul 31, 2024'}
                </span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-sm text-gray-500">Monthly Rent</span>
                <span className="text-sm font-medium text-gray-800">${renewalOffer?.status === 'Accepted' ? renewalOffer.newRent.toLocaleString() : '2,450.00'}</span>
              </div>
            </div>
            
            <button className="w-full mt-4 text-indigo-600 text-sm font-semibold hover:text-indigo-800">
              View Signed Lease
            </button>
          </div>

          {/* Property Manager Contact */}
          <div className="bg-indigo-50 rounded-xl p-6 border border-indigo-100">
            <h3 className="font-bold text-indigo-900 mb-2">Property Manager</h3>
            <div className="flex items-center gap-3 mb-4">
              <img src="https://i.pravatar.cc/150?img=11" alt="Manager" className="w-10 h-10 rounded-full border border-indigo-200" />
              <div>
                <p className="text-sm font-bold text-indigo-900">Alex Morgan</p>
                <p className="text-xs text-indigo-600">Available 9am - 5pm</p>
              </div>
            </div>
            <button className="w-full bg-white text-indigo-600 py-2 rounded-lg text-sm font-medium border border-indigo-200 hover:bg-indigo-100 transition">
              Message Manager
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};