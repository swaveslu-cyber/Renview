
import React, { useState, useEffect } from 'react';
import { 
  User, 
  Bell, 
  Building, 
  Shield, 
  CreditCard, 
  Mail, 
  Lock, 
  Plus, 
  MoreHorizontal,
  Palette,
  FileText,
  List,
  Upload,
  Save,
  Search,
  Database,
  Trash2,
  CheckCircle,
  Server,
  Activity
} from 'lucide-react';
import { TeamMember, AuditLog } from '../types';

interface SettingsProps {
  teamMembers: TeamMember[];
  onReset?: () => void;
  auditLogs: AuditLog[];
  isDemoMode?: boolean;
}

export const Settings: React.FC<SettingsProps> = ({ teamMembers, onReset, auditLogs, isDemoMode = false }) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'organization' | 'branding' | 'policies' | 'team' | 'notifications' | 'audit' | 'system'>('profile');
  
  // Policies State
  const [lateFee, setLateFee] = useState(5);
  const [gracePeriod, setGracePeriod] = useState(5);
  const [maintenanceLimit, setMaintenanceLimit] = useState(500);
  const [requireInsurance, setRequireInsurance] = useState(true);

  // Branding State
  const [primaryColor, setPrimaryColor] = useState('#4f46e5');
  const [logo, setLogo] = useState<string | null>(null);

  // Sidebar Nav Item
  const NavItem = ({ id, label, icon: Icon }: { id: typeof activeTab, label: string, icon: any }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition ${
        activeTab === id 
          ? 'bg-indigo-50 text-indigo-700' 
          : 'text-gray-600 hover:bg-gray-50'
      }`}
    >
      <Icon className="w-5 h-5" />
      {label}
    </button>
  );

  return (
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-8 animate-fadeIn h-full">
      
      {/* Sidebar */}
      <div className="w-full md:w-64 shrink-0 space-y-2">
        <h2 className="text-xl font-bold text-gray-800 px-4 mb-4">Settings</h2>
        <div className="space-y-1">
          <p className="px-4 text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 mt-4">Personal</p>
          <NavItem id="profile" label="My Profile" icon={User} />
          <NavItem id="notifications" label="Notifications" icon={Bell} />
          
          <p className="px-4 text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 mt-6">Organization</p>
          <NavItem id="organization" label="General" icon={Building} />
          <NavItem id="branding" label="Branding" icon={Palette} />
          <NavItem id="policies" label="Policies & Rules" icon={FileText} />
          <NavItem id="team" label="Team Members" icon={Shield} />
          
          <p className="px-4 text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 mt-6">Security & System</p>
          <NavItem id="audit" label="Audit Logs" icon={List} />
          <NavItem id="system" label="System" icon={Database} />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-100 min-h-[600px] p-8 overflow-y-auto">
        
        {activeTab === 'profile' && (
          <div className="max-w-2xl space-y-8 animate-fadeIn">
            <div>
              <h3 className="text-lg font-bold text-gray-800 mb-1">Profile Information</h3>
              <p className="text-gray-500 text-sm">Update your photo and personal details.</p>
            </div>

            <div className="flex items-center gap-6 pb-6 border-b border-gray-100">
               <img src="https://i.pravatar.cc/150?img=11" alt="Profile" className="w-20 h-20 rounded-full border-4 border-gray-50" />
               <div>
                 <button className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition mb-2">
                   Change Photo
                 </button>
                 <p className="text-xs text-gray-400">JPG, GIF or PNG. 1MB Max.</p>
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                 <input type="text" defaultValue="Alex" className="w-full border rounded-lg p-2.5 text-sm" />
               </div>
               <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                 <input type="text" defaultValue="Morgan" className="w-full border rounded-lg p-2.5 text-sm" />
               </div>
               <div className="md:col-span-2">
                 <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                 <div className="relative">
                   <Mail className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
                   <input type="email" defaultValue="alex@propstream.com" className="w-full border rounded-lg pl-10 pr-3 py-2.5 text-sm" />
                 </div>
               </div>
            </div>

            <div className="pt-6 border-t border-gray-100">
               <h3 className="text-sm font-bold text-gray-800 mb-4">Security</h3>
               <button className="flex items-center gap-2 text-indigo-600 text-sm font-medium hover:text-indigo-800">
                 <Lock className="w-4 h-4" /> Change Password
               </button>
            </div>

            <div className="flex justify-end pt-4">
              <button className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-indigo-700 transition">
                Save Changes
              </button>
            </div>
          </div>
        )}

        {activeTab === 'organization' && (
          <div className="max-w-2xl space-y-8 animate-fadeIn">
            <div>
              <h3 className="text-lg font-bold text-gray-800 mb-1">Organization Details</h3>
              <p className="text-gray-500 text-sm">Manage your company details and billing.</p>
            </div>

            <div className="space-y-4">
               <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                 <input type="text" defaultValue="PropStream Management" className="w-full border rounded-lg p-2.5 text-sm" />
               </div>
               <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">Support Email</label>
                 <input type="email" defaultValue="support@propstream.com" className="w-full border rounded-lg p-2.5 text-sm" />
               </div>
            </div>

            <div className="pt-6 border-t border-gray-100">
               <h3 className="text-lg font-bold text-gray-800 mb-4">Billing Plan</h3>
               <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-5 flex justify-between items-center">
                  <div>
                    <h4 className="font-bold text-indigo-900">Professional Plan</h4>
                    <p className="text-sm text-indigo-700">$49/month • 50 Units Max</p>
                  </div>
                  <span className="bg-indigo-200 text-indigo-800 text-xs font-bold px-3 py-1 rounded-full uppercase">Active</span>
               </div>
               <button className="mt-4 flex items-center gap-2 text-gray-600 text-sm font-medium hover:text-gray-900">
                 <CreditCard className="w-4 h-4" /> Manage Payment Methods
               </button>
            </div>
          </div>
        )}

        {activeTab === 'branding' && (
          <div className="max-w-2xl space-y-8 animate-fadeIn">
             <div>
                <h3 className="text-lg font-bold text-gray-800 mb-1">Branding & White-Label</h3>
                <p className="text-gray-500 text-sm">Customize the portal to match your company's identity.</p>
             </div>

             <div className="p-6 bg-gray-50 rounded-xl border border-gray-100">
                <h4 className="font-bold text-gray-800 mb-4">Company Logo</h4>
                <div className="flex items-center gap-6">
                   <div className="w-24 h-24 bg-white border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center relative overflow-hidden group cursor-pointer hover:border-indigo-400 transition">
                      {logo ? (
                        <img src={logo} alt="Logo" className="w-full h-full object-contain p-2" />
                      ) : (
                        <Upload className="w-8 h-8 text-gray-300" />
                      )}
                   </div>
                   <div>
                      <button className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition mb-1">
                        Upload New Logo
                      </button>
                      <p className="text-xs text-gray-400">Recommended: 400x400 PNG with transparent background.</p>
                   </div>
                </div>
             </div>

             <div>
                <h4 className="font-bold text-gray-800 mb-4">Primary Brand Color</h4>
                <div className="flex gap-3">
                   {['#4f46e5', '#0891b2', '#059669', '#d97706', '#dc2626', '#db2777'].map(color => (
                     <button
                       key={color}
                       onClick={() => setPrimaryColor(color)}
                       className={`w-10 h-10 rounded-full border-2 transition ${primaryColor === color ? 'border-gray-800 scale-110' : 'border-transparent'}`}
                       style={{ backgroundColor: color }}
                     ></button>
                   ))}
                   <div className="relative ml-2">
                      <input 
                        type="color" 
                        value={primaryColor}
                        onChange={(e) => setPrimaryColor(e.target.value)}
                        className="w-10 h-10 opacity-0 absolute cursor-pointer"
                      />
                      <div className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center bg-white">
                        <Plus className="w-4 h-4 text-gray-400" />
                      </div>
                   </div>
                </div>
             </div>

             <div className="flex justify-end pt-4">
                <button className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-indigo-700 transition">
                  <Save className="w-4 h-4" /> Save Branding
                </button>
             </div>
          </div>
        )}

        {activeTab === 'policies' && (
          <div className="max-w-2xl space-y-8 animate-fadeIn">
             <div>
                <h3 className="text-lg font-bold text-gray-800 mb-1">Global Policies</h3>
                <p className="text-gray-500 text-sm">Configure system-wide rules for payments and maintenance.</p>
             </div>

             <div className="space-y-6">
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                   <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                     <CreditCard className="w-5 h-5 text-green-600" /> Financial Rules
                   </h4>
                   <div className="grid grid-cols-2 gap-4">
                      <div>
                         <label className="block text-sm font-medium text-gray-700 mb-1">Late Fee (%)</label>
                         <input 
                           type="number" 
                           value={lateFee}
                           onChange={(e) => setLateFee(Number(e.target.value))}
                           className="w-full border rounded-lg p-2.5 text-sm"
                         />
                      </div>
                      <div>
                         <label className="block text-sm font-medium text-gray-700 mb-1">Grace Period (Days)</label>
                         <input 
                           type="number" 
                           value={gracePeriod}
                           onChange={(e) => setGracePeriod(Number(e.target.value))}
                           className="w-full border rounded-lg p-2.5 text-sm"
                         />
                      </div>
                   </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl p-6">
                   <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                     <Shield className="w-5 h-5 text-blue-600" /> Maintenance Rules
                   </h4>
                   <div className="space-y-4">
                      <div>
                         <label className="block text-sm font-medium text-gray-700 mb-1">Auto-Approval Threshold ($)</label>
                         <p className="text-xs text-gray-500 mb-2">Work orders below this amount do not require manager approval.</p>
                         <input 
                           type="number" 
                           value={maintenanceLimit}
                           onChange={(e) => setMaintenanceLimit(Number(e.target.value))}
                           className="w-full border rounded-lg p-2.5 text-sm"
                         />
                      </div>
                      <div className="flex items-center gap-3">
                         <input 
                           type="checkbox" 
                           checked={requireInsurance}
                           onChange={(e) => setRequireInsurance(e.target.checked)}
                           className="w-4 h-4 text-indigo-600 rounded"
                         />
                         <label className="text-sm font-medium text-gray-700">Require vendor insurance validation</label>
                      </div>
                   </div>
                </div>
             </div>

             <div className="flex justify-end pt-4">
                <button className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-indigo-700 transition">
                  <Save className="w-4 h-4" /> Save Policies
                </button>
             </div>
          </div>
        )}

        {activeTab === 'team' && (
          <div className="animate-fadeIn">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-1">Team Members</h3>
                <p className="text-gray-500 text-sm">Manage access and roles.</p>
              </div>
              <button className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition">
                <Plus className="w-4 h-4" /> Invite Member
              </button>
            </div>

            <div className="border rounded-xl overflow-hidden">
               <table className="w-full text-left">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase">User</th>
                      <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase">Role</th>
                      <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase">Status</th>
                      <th className="px-6 py-3"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {teamMembers.map(member => (
                      <tr key={member.id} className="hover:bg-gray-50 transition">
                         <td className="px-6 py-4">
                           <div className="flex items-center gap-3">
                             <img src={member.avatar} alt={member.name} className="w-8 h-8 rounded-full" />
                             <div>
                               <p className="text-sm font-bold text-gray-900">{member.name}</p>
                               <p className="text-xs text-gray-500">{member.email}</p>
                             </div>
                           </div>
                         </td>
                         <td className="px-6 py-4">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                              {member.role}
                            </span>
                         </td>
                         <td className="px-6 py-4">
                            {member.status === 'Active' ? (
                              <span className="flex items-center gap-1.5 text-xs font-medium text-green-600">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-600"></span> Active
                              </span>
                            ) : (
                              <span className="flex items-center gap-1.5 text-xs font-medium text-orange-500">
                                <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span> Invited
                              </span>
                            )}
                         </td>
                         <td className="px-6 py-4 text-right">
                           <button className="text-gray-400 hover:text-gray-600">
                             <MoreHorizontal className="w-4 h-4" />
                           </button>
                         </td>
                      </tr>
                    ))}
                  </tbody>
               </table>
            </div>
          </div>
        )}

        {activeTab === 'notifications' && (
          <div className="max-w-2xl space-y-8 animate-fadeIn">
            <div>
              <h3 className="text-lg font-bold text-gray-800 mb-1">Notifications</h3>
              <p className="text-gray-500 text-sm">Choose how you want to be updated.</p>
            </div>

            <div className="space-y-6">
              {[
                { title: 'New Maintenance Request', desc: 'When a tenant submits a new ticket.', email: true, push: true },
                { title: 'Rent Payment Received', desc: 'When a tenant pays their rent.', email: true, push: true },
                { title: 'Lease Expiration Alert', desc: 'Alerts 90, 60, and 30 days before expiry.', email: true, push: false },
                { title: 'Weekly Performance Report', desc: 'Summary of occupancy and revenue.', email: false, push: false }
              ].map((setting, i) => (
                <div key={i} className="flex items-center justify-between py-4 border-b border-gray-50 last:border-0">
                   <div>
                     <h4 className="text-sm font-bold text-gray-800">{setting.title}</h4>
                     <p className="text-xs text-gray-500">{setting.desc}</p>
                   </div>
                   <div className="flex items-center gap-4">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <div className={`w-10 h-6 rounded-full p-1 transition ${setting.email ? 'bg-indigo-600' : 'bg-gray-200'}`}>
                          <div className={`bg-white w-4 h-4 rounded-full shadow-sm transition transform ${setting.email ? 'translate-x-4' : ''}`}></div>
                        </div>
                        <span className="text-xs font-medium text-gray-600">Email</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <div className={`w-10 h-6 rounded-full p-1 transition ${setting.push ? 'bg-indigo-600' : 'bg-gray-200'}`}>
                          <div className={`bg-white w-4 h-4 rounded-full shadow-sm transition transform ${setting.push ? 'translate-x-4' : ''}`}></div>
                        </div>
                        <span className="text-xs font-medium text-gray-600">Push</span>
                      </label>
                   </div>
                </div>
              ))}
            </div>

            <div className="flex justify-end pt-4">
              <button className="bg-white border border-gray-300 text-gray-700 px-6 py-2 rounded-lg font-medium hover:bg-gray-50 transition">
                Reset to Default
              </button>
            </div>
          </div>
        )}

        {activeTab === 'audit' && (
           <div className="animate-fadeIn">
              <div className="flex justify-between items-center mb-6">
                 <div>
                   <h3 className="text-lg font-bold text-gray-800 mb-1">Audit Logs</h3>
                   <p className="text-gray-500 text-sm">Track system activity and changes.</p>
                 </div>
                 <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input 
                      type="text" 
                      placeholder="Search logs..." 
                      className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                 </div>
              </div>

              <div className="border rounded-xl overflow-hidden">
                 <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b border-gray-200">
                       <tr>
                          <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase">User</th>
                          <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase">Action</th>
                          <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase">Resource</th>
                          <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase">Date/Time</th>
                          <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase">IP Address</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                       {auditLogs.map(log => (
                          <tr key={log.id} className="hover:bg-gray-50 transition">
                             <td className="px-6 py-4 text-sm font-medium text-gray-900">{log.userName}</td>
                             <td className="px-6 py-4">
                                <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${
                                   log.action.includes('Deleted') ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
                                }`}>
                                   {log.action}
                                </span>
                             </td>
                             <td className="px-6 py-4 text-sm text-gray-600 font-mono">{log.target}</td>
                             <td className="px-6 py-4 text-sm text-gray-600">
                                {new Date(log.timestamp).toLocaleString()}
                             </td>
                             <td className="px-6 py-4 text-sm text-gray-500">{log.ipAddress}</td>
                          </tr>
                       ))}
                    </tbody>
                 </table>
              </div>
           </div>
        )}

        {activeTab === 'system' && (
           <div className="max-w-2xl space-y-8 animate-fadeIn">
              
              <div className={`rounded-xl p-6 border ${isDemoMode ? 'bg-gray-50 border-gray-100' : 'bg-green-50 border-green-200'}`}>
                 <h3 className={`text-lg font-bold mb-2 flex items-center gap-2 ${isDemoMode ? 'text-gray-800' : 'text-green-900'}`}>
                   {isDemoMode ? <Database className="w-5 h-5" /> : <Server className="w-5 h-5" />}
                   {isDemoMode ? 'Data Storage' : 'Database Connection'}
                 </h3>
                 <p className={`text-sm mb-4 ${isDemoMode ? 'text-gray-600' : 'text-green-800'}`}>
                   {isDemoMode 
                     ? "You are currently running in Demo Mode. Data is stored in your browser's Local Storage." 
                     : "You are successfully connected to your Supabase PostgreSQL database."
                   }
                 </p>
                 <div className={`flex items-center gap-2 text-xs font-mono p-2 rounded w-fit ${isDemoMode ? 'bg-gray-200' : 'bg-green-100 text-green-700'}`}>
                   Status: {isDemoMode ? 'Local Only' : 'Active & Syncing'}
                   {!isDemoMode && <Activity className="w-3 h-3 animate-pulse" />}
                 </div>
              </div>

              {isDemoMode && (
                <div className="bg-red-50 border border-red-100 rounded-xl p-6">
                   <h3 className="text-lg font-bold text-red-900 mb-2 flex items-center gap-2">
                     <Trash2 className="w-5 h-5" /> Danger Zone
                   </h3>
                   <p className="text-sm text-red-800 mb-6">
                     Resetting the application will clear all local data (Tickets, Properties, Payments) and restore the original demo state. This action cannot be undone.
                   </p>
                   <button 
                     onClick={() => {
                       if(window.confirm('Are you sure you want to wipe all local data and reset the demo?')) {
                         onReset && onReset();
                       }
                     }}
                     className="bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-lg font-bold shadow-sm transition"
                   >
                     Factory Reset Application
                   </button>
                </div>
              )}
           </div>
        )}

      </div>
    </div>
  );
};
