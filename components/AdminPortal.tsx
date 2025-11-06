
import React from 'react';
import { Users, Bell, MessageSquare, Settings } from 'lucide-react';
import Layout from './Layout';

const AdminPortal: React.FC = () => {
  return (
    <Layout>
      <div className="p-4">
        <h2 className="text-2xl font-bold mb-6 text-gray-100">Admin Portal</h2>
        
        <div className="space-y-4">
          <div className="bg-gray-800 p-4 rounded-lg shadow border border-gray-700">
            <h3 className="font-semibold text-lg flex items-center gap-2 text-gray-100"><Users size={20}/> User Management</h3>
            <p className="text-gray-400 text-sm mt-1">View and manage community members.</p>
            <button className="mt-3 text-sm font-semibold text-white bg-orange-600 px-4 py-2 rounded-lg hover:bg-orange-700 transition">Manage Users</button>
          </div>

          <div className="bg-gray-800 p-4 rounded-lg shadow border border-gray-700">
            <h3 className="font-semibold text-lg flex items-center gap-2 text-gray-100"><Bell size={20}/> Notifications</h3>
            <p className="text-gray-400 text-sm mt-1">Send announcements to all members.</p>
            <button className="mt-3 text-sm font-semibold text-white bg-orange-600 px-4 py-2 rounded-lg hover:bg-orange-700 transition">Send Notification</button>
          </div>

          <div className="bg-gray-800 p-4 rounded-lg shadow border border-gray-700">
            <h3 className="font-semibold text-lg flex items-center gap-2 text-gray-100"><MessageSquare size={20}/> WhatsApp Groups</h3>
            <p className="text-gray-400 text-sm mt-1">Configure WhatsApp integration settings.</p>
             <div className="mt-3">
                <input type="text" placeholder="Enter WhatsApp Group ID" className="w-full p-2 border border-gray-600 bg-gray-700 text-gray-100 rounded-lg text-sm" />
                <button className="mt-2 text-sm font-semibold text-white bg-green-600 px-4 py-2 rounded-lg hover:bg-green-700 transition">Save Configuration</button>
            </div>
          </div>
          
          <div className="bg-gray-800 p-4 rounded-lg shadow border border-gray-700">
            <h3 className="font-semibold text-lg flex items-center gap-2 text-gray-100"><Settings size={20}/> App Settings</h3>
            <p className="text-gray-400 text-sm mt-1">General application settings and configurations.</p>
            <button className="mt-3 text-sm font-semibold text-gray-200 bg-gray-600 px-4 py-2 rounded-lg hover:bg-gray-500 transition">Go to Settings</button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AdminPortal;