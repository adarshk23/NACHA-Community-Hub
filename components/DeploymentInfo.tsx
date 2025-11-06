
import React from 'react';
import Layout from './Layout';
import { Cloud, Server, Database, Globe } from 'lucide-react';

const DeploymentInfo: React.FC = () => {
  return (
    <Layout>
      <div className="p-4">
        <h2 className="text-2xl font-bold mb-4 text-gray-100 flex items-center gap-2">
          <Cloud className="text-orange-600"/> Deployment Guide
        </h2>
        <p className="text-gray-400 mb-6">
          Based on your requirements for a low-cost, efficient, and scalable solution, here is a recommended cloud architecture.
        </p>

        <div className="space-y-6">
          <div className="bg-gray-800 p-5 rounded-lg shadow border border-gray-700">
            <h3 className="font-semibold text-lg text-orange-500">Recommended Provider: Google Firebase</h3>
            <p className="text-gray-300 text-sm mt-2">
              Firebase (part of Google Cloud) is an excellent choice for this app. It offers a generous free tier, seamless integration between services, and is incredibly developer-friendly, which reduces development and maintenance costs.
            </p>
          </div>

          <div className="bg-gray-800 p-5 rounded-lg shadow border border-gray-700">
            <h3 className="font-semibold text-lg mb-3 text-gray-100">Core Services</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-start gap-3">
                <Server className="w-5 h-5 text-orange-500 mt-1 flex-shrink-0" />
                <div>
                  <span className="font-semibold text-gray-100">Authentication:</span> Firebase Authentication provides ready-to-use sign-in with Google, Passkeys, and more. It's secure and easy to implement.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Database className="w-5 h-5 text-orange-500 mt-1 flex-shrink-0" />
                <div>
                  <span className="font-semibold text-gray-100">Storage:</span> Cloud Storage for Firebase is perfect for user-uploaded photos and videos. It's scalable and cost-effective.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Globe className="w-5 h-5 text-orange-500 mt-1 flex-shrink-0" />
                <div>
                  <span className="font-semibold text-gray-100">Hosting:</span> Firebase Hosting offers a global CDN to serve your React app quickly and securely with one-command deployments.
                </div>
              </li>
               <li className="flex items-start gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-orange-500 mt-1 flex-shrink-0"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
                <div>
                  <span className="font-semibold text-gray-100">Backend Logic:</span> Cloud Functions for Firebase can handle backend tasks like sending WhatsApp notifications via a service like Twilio when a new file is uploaded to Storage.
                </div>
              </li>
            </ul>
          </div>
          
          <div className="bg-gray-800 p-5 rounded-lg shadow border border-gray-700">
            <h3 className="font-semibold text-lg text-gray-100">Deployment Regions</h3>
            <p className="text-gray-300 text-sm mt-2">
              You can deploy your Firebase project in regions like <span className="font-semibold text-gray-100">`asia-south1` (Mumbai, India)</span> or <span className="font-semibold text-gray-100">`australia-southeast1` (Sydney)</span> to ensure low latency for your target users.
            </p>
          </div>
          
           <div className="bg-gray-800 p-5 rounded-lg shadow border border-gray-700">
            <h3 className="font-semibold text-lg text-gray-100">Testing & Deployment (Vibe Coding)</h3>
            <p className="text-gray-300 text-sm mt-2">
              The "vibe coding" approach fits well with Firebase. You can quickly build, test locally with the Firebase Emulator Suite, and deploy features incrementally. This agile process ensures your app is always modern and functional.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default DeploymentInfo;