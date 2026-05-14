"use client";

import { useState } from "react";
import { Copy, Trash2, Plus, Webhook, UserPlus, Shield, Smartphone, Laptop, Key, MoreHorizontal } from "lucide-react";

export default function Settings() {
  const [activeTab, setActiveTab] = useState('general');
  const [sysNotifications, setSysNotifications] = useState(true);
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [force2fa, setForce2fa] = useState(false);

  return (
    <div className="flex flex-col gap-6 lg:gap-8 pb-12 w-full max-w-6xl">
      {/* Page Title */}
      <div>
        <h2 className="text-3xl lg:text-[32px] font-display font-semibold text-on-surface tracking-tight leading-tight">
          Paramètres
        </h2>
        <p className="text-on-surface-variant mt-1 text-sm lg:text-base">
          Gérez les configurations du système, les intégrations API et les accès utilisateurs.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-6 lg:gap-8 mt-2 items-start">
        {/* Settings Navigation */}
        <div className="w-full md:w-64 flex-shrink-0 bg-surface-container-lowest border border-outline-variant/30 md:rounded-xl md:p-2 shadow-sm md:sticky md:top-24 -mx-4 px-4 py-2 md:mx-0 md:px-2 border-l-0 border-r-0 md:border-l md:border-r">
          <ul className="flex flex-row md:flex-col gap-1 overflow-x-auto scrollbar-none pb-1 md:pb-0">
            {[
              { id: 'general', label: 'Général' },
              { id: 'api', label: 'API & Intégrations' },
              { id: 'users', label: 'Utilisateurs' },
              { id: 'security', label: 'Sécurité' },
            ].map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <li key={tab.id} className="flex-shrink-0">
                  <button
                    onClick={() => setActiveTab(tab.id)}
                    className={`text-left px-4 py-2 md:py-3 rounded-lg text-sm font-medium transition-colors flex items-center gap-3 whitespace-nowrap ${
                      isActive 
                        ? 'bg-secondary-container/50 text-on-surface' 
                        : 'text-on-surface-variant hover:bg-surface-variant/40 hover:text-on-surface'
                    }`}
                  >
                    <div className={`w-4 h-4 rounded-sm ${isActive ? 'bg-secondary/20' : 'bg-outline-variant/30'}`} />
                    {tab.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Settings Content Area */}
        <div className="flex-1 flex flex-col gap-6 min-w-0">
          
          {/* TAB: GENERAL */}
          {activeTab === 'general' && (
            <>
              {/* Section: Configuration Système */}
              <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-6 lg:p-8 shadow-sm">
                <h3 className="text-xl font-display font-semibold text-on-surface">Configuration Système</h3>
                <p className="text-sm text-on-surface-variant mt-1 mb-8">
                  Paramètres globaux de l'environnement JVN Lab.
                </p>

                <div className="flex flex-col gap-6">
                  {/* Field 1 */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 md:gap-8 border-b border-outline-variant/20 pb-6">
                    <label className="text-[14px] font-medium text-on-surface flex-shrink-0 w-full md:w-1/3">
                      Nom du système
                    </label>
                    <input 
                      type="text" 
                      defaultValue="JVN Lab"
                      className="w-full bg-transparent border border-outline-variant/50 rounded-lg px-4 py-2.5 text-[14px] text-on-surface focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary/20 transition-all"
                    />
                  </div>

                  {/* Field 2 */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 md:gap-8 border-b border-outline-variant/20 pb-6">
                    <label className="text-[14px] font-medium text-on-surface flex-shrink-0 w-full md:w-1/3">
                      Statut d'environnement
                    </label>
                    <select className="w-full bg-transparent border border-outline-variant/50 rounded-lg px-4 py-2.5 text-[14px] text-on-surface focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary/20 transition-all appearance-none cursor-pointer bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M7%2010L12%2015L17%2010%22%20stroke%3D%22%2374777d%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3C%2Fsvg%3E')] bg-[length:24px_24px] bg-[position:right_8px_center] bg-no-repeat pr-10">
                      <option value="production">Production</option>
                      <option value="staging">Staging</option>
                      <option value="development">Development</option>
                    </select>
                  </div>

                  {/* Field 3 */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 md:gap-8 pb-2">
                    <label className="text-[14px] font-medium text-on-surface flex-shrink-0 w-full md:w-1/3">
                      Fuseau horaire par défaut
                    </label>
                    <select className="w-full bg-transparent border border-outline-variant/50 rounded-lg px-4 py-2.5 text-[14px] text-on-surface focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary/20 transition-all appearance-none cursor-pointer bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M7%2010L12%2015L17%2010%22%20stroke%3D%22%2374777d%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3C%2Fsvg%3E')] bg-[length:24px_24px] bg-[position:right_8px_center] bg-no-repeat pr-10">
                      <option value="utc1">Europe/Paris (UTC+1)</option>
                      <option value="utc">UTC</option>
                    </select>
                  </div>

                  <div className="flex justify-end mt-4">
                    <button className="bg-primary text-on-primary px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-primary/90 transition-colors">
                      Enregistrer les modifications
                    </button>
                  </div>
                </div>
              </div>

              {/* Section: Préférences */}
              <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-6 lg:p-8 shadow-sm">
                <h3 className="text-xl font-display font-semibold text-on-surface mb-6">Préférences</h3>

                <div className="flex flex-col gap-4">
                  {/* Toggle 1 */}
                  <div className="flex items-center justify-between p-4 bg-surface rounded-lg border border-outline-variant/20 hover:border-outline-variant/40 transition-colors">
                    <div>
                      <h4 className="text-[14px] font-medium text-on-surface">Notifications Système</h4>
                      <p className="text-[14px] text-on-surface-variant mt-0.5">
                        Recevoir des alertes pour les événements critiques du pipeline.
                      </p>
                    </div>
                    <button 
                      onClick={() => setSysNotifications(!sysNotifications)}
                      className={`w-12 h-6 rounded-full flex items-center shrink-0 p-1 transition-colors ${sysNotifications ? 'bg-primary-container' : 'bg-outline-variant'}`}
                    >
                      <div className={`w-4 h-4 bg-white rounded-full shadow-sm transform transition-transform ${sysNotifications ? 'translate-x-6' : 'translate-x-0'}`} />
                    </button>
                  </div>

                  {/* Toggle 2 */}
                  <div className="flex items-center justify-between p-4 bg-surface rounded-lg border border-outline-variant/20 hover:border-outline-variant/40 transition-colors">
                    <div>
                      <h4 className="text-[14px] font-medium text-on-surface">Mode Maintenance</h4>
                      <p className="text-[14px] text-on-surface-variant mt-0.5">
                        Suspendre temporairement l'exécution des workflows automatisés.
                      </p>
                    </div>
                    <button 
                      onClick={() => setMaintenanceMode(!maintenanceMode)}
                      className={`w-12 h-6 rounded-full flex items-center shrink-0 p-1 transition-colors ${maintenanceMode ? 'bg-primary-container' : 'bg-outline-variant'}`}
                    >
                      <div className={`w-4 h-4 bg-white rounded-full shadow-sm transform transition-transform ${maintenanceMode ? 'translate-x-6' : 'translate-x-0'}`} />
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* TAB: API */}
          {activeTab === 'api' && (
            <>
              {/* Clés API */}
              <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-6 lg:p-8 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-display font-semibold text-on-surface flex items-center gap-2"><Key className="w-5 h-5"/> Clés API</h3>
                    <p className="text-sm text-on-surface-variant mt-1">Gérez vos jetons d'accès pour les connexions externes.</p>
                  </div>
                  <button className="bg-primary text-on-primary px-4 py-2 rounded-lg text-sm font-semibold hover:bg-primary/90 transition-colors flex items-center gap-2">
                    <Plus className="w-4 h-4"/> Nouvelle Clé
                  </button>
                </div>

                <div className="flex flex-col gap-4">
                  {[
                    { name: 'Production Scraper API', keyStr: 'sk_live_...9f2a', date: 'Créée le 12 Oct 2023', lastUsed: 'Aujourd\'hui' },
                    { name: 'Dev Environment Access', keyStr: 'sk_test_...3b1x', date: 'Créée le 05 Nov 2023', lastUsed: 'Il y a 3 jours' },
                  ].map((k, i) => (
                    <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-surface rounded-lg border border-outline-variant/20 gap-4 hover:border-outline-variant/40 transition-colors">
                      <div>
                        <p className="text-[14px] font-semibold text-on-surface">{k.name}</p>
                        <div className="flex items-center gap-4 mt-1 text-[12px] text-on-surface-variant">
                          <code className="font-mono bg-outline-variant/10 px-1.5 py-0.5 rounded">{k.keyStr}</code>
                          <span>{k.date}</span>
                          <span>Dernière util.: {k.lastUsed}</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button className="p-2 text-on-surface-variant hover:text-primary bg-surface-container-lowest border border-outline-variant/30 rounded hover:bg-surface-variant/50 transition-colors" title="Copier">
                          <Copy className="w-4 h-4"/>
                        </button>
                        <button className="p-2 text-error hover:text-on-error-container bg-surface-container-lowest border border-outline-variant/30 rounded hover:bg-error-container transition-colors" title="Révoquer">
                          <Trash2 className="w-4 h-4"/>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Webhooks */}
              <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-6 lg:p-8 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-display font-semibold text-on-surface flex items-center gap-2"><Webhook className="w-5 h-5"/> Webhooks</h3>
                    <p className="text-sm text-on-surface-variant mt-1">Endpoints pour recevoir des événements asynchrones.</p>
                  </div>
                  <button className="border border-outline-variant/40 bg-surface text-on-surface px-4 py-2 rounded-lg text-sm font-semibold hover:bg-surface-variant transition-colors flex items-center gap-2">
                    <Plus className="w-4 h-4"/> Ajouter
                  </button>
                </div>
                
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-surface rounded-lg border border-outline-variant/20 gap-4">
                    <div>
                      <p className="text-[14px] font-semibold text-on-surface">Data Sync Completed Hook</p>
                      <p className="text-[12px] text-on-surface-variant font-mono mt-1">https://api.jvn.lab/v1/hooks/sync-ok</p>
                    </div>
                    <span className="inline-flex items-center px-2 py-1 bg-surface-container text-surface-tint text-[12px] font-semibold rounded w-fit uppercase tracking-wider">Actif</span>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* TAB: USERS */}
          {activeTab === 'users' && (
            <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl shadow-sm overflow-hidden">
               <div className="p-6 lg:p-8 border-b border-outline-variant/20 flex items-center justify-between bg-surface-bright">
                <div>
                  <h3 className="text-xl font-display font-semibold text-on-surface">Comptes Administrateurs</h3>
                  <p className="text-sm text-on-surface-variant mt-1">Admins ayant accès au tableau de bord.</p>
                </div>
                <button className="bg-primary text-on-primary px-4 py-2 rounded-lg text-sm font-semibold hover:bg-primary/90 transition-colors flex items-center gap-2">
                  <UserPlus className="w-4 h-4"/> Inviter
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-surface-container-lowest border-b border-outline-variant/20">
                      <th className="py-4 px-6 lg:px-8 text-[12px] font-semibold text-on-surface-variant uppercase tracking-wider">Utilisateur</th>
                      <th className="py-4 px-6 lg:px-8 text-[12px] font-semibold text-on-surface-variant uppercase tracking-wider">Rôle</th>
                      <th className="py-4 px-6 lg:px-8 text-[12px] font-semibold text-on-surface-variant uppercase tracking-wider text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="text-[14px] text-on-surface divide-y divide-outline-variant/10">
                    {[
                      { name: "Admin Principal", email: "admin@jvn.lab", role: "Super Admin", initial: "AP" },
                      { name: "Jean-Victor Dev", email: "jv@jvn.lab", role: "Développeur", initial: "JV" },
                    ].map((user, i) => (
                      <tr key={i} className="hover:bg-surface-variant/30 transition-colors">
                        <td className="py-4 px-6 lg:px-8 flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-secondary-container/80 flex items-center justify-center text-[12px] font-bold text-secondary-fixed">
                            {user.initial}
                          </div>
                          <div>
                            <span className="font-semibold text-on-surface block">{user.name}</span>
                            <span className="text-[12px] text-on-surface-variant">{user.email}</span>
                          </div>
                        </td>
                        <td className="py-4 px-6 lg:px-8">
                          <span className={`inline-flex items-center px-2 py-1 rounded text-[12px] font-semibold ${
                            user.role === 'Super Admin' ? 'bg-primary-fixed-dim text-on-primary-fixed' : 'bg-surface-container text-surface-tint'
                          }`}>
                            {user.role}
                          </span>
                        </td>
                        <td className="py-4 px-6 lg:px-8 text-right">
                          <button className="text-on-surface-variant hover:text-primary transition-colors p-2">
                            <MoreHorizontal className="w-5 h-5"/>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB: SECURITY */}
          {activeTab === 'security' && (
            <>
              {/* 2FA Section */}
              <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-6 lg:p-8 shadow-sm">
                <h3 className="text-xl font-display font-semibold text-on-surface mb-6 flex items-center gap-2">
                  <Shield className="w-5 h-5"/> Double Authentification (MFA)
                </h3>
                <div className="flex items-center justify-between p-4 bg-surface rounded-lg border border-outline-variant/20 hover:border-outline-variant/40 transition-colors">
                  <div>
                    <h4 className="text-[14px] font-medium text-on-surface">MFA Obligatoire</h4>
                    <p className="text-[14px] text-on-surface-variant mt-0.5">
                      Tous les administrateurs devront configurer TOTP pour se connecter.
                    </p>
                  </div>
                  <button 
                    onClick={() => setForce2fa(!force2fa)}
                    className={`w-12 h-6 rounded-full flex items-center shrink-0 p-1 transition-colors ${force2fa ? 'bg-primary-container' : 'bg-outline-variant'}`}
                  >
                    <div className={`w-4 h-4 bg-white rounded-full shadow-sm transform transition-transform ${force2fa ? 'translate-x-6' : 'translate-x-0'}`} />
                  </button>
                </div>
              </div>

               {/* Active Sessions */}
               <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-6 lg:p-8 shadow-sm">
                <h3 className="text-xl font-display font-semibold text-on-surface mb-6 flex items-center gap-2">
                  <Laptop className="w-5 h-5"/> Sessions Actives
                </h3>
                
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-surface rounded-lg border border-outline-variant/20 gap-4">
                    <div className="flex gap-4 items-center">
                      <div className="w-10 h-10 rounded bg-secondary-fixed/20 flex items-center justify-center text-secondary-fixed">
                        <Laptop className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-[14px] font-semibold text-on-surface">Mac OS • Safari</p>
                        <p className="text-[12px] text-on-surface-variant">Paris, FR • 192.168.1.42</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-[12px] text-surface-tint font-semibold uppercase tracking-wider bg-surface-container px-2 py-1 rounded">Session actuelle</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-surface rounded-lg border border-outline-variant/20 gap-4">
                    <div className="flex gap-4 items-center">
                      <div className="w-10 h-10 rounded bg-outline-variant/20 flex items-center justify-center text-on-surface-variant">
                        <Smartphone className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-[14px] font-semibold text-on-surface">iOS • JVN App</p>
                        <p className="text-[12px] text-on-surface-variant">London, UK • 10.0.0.5</p>
                      </div>
                    </div>
                    <div>
                      <button className="text-[13px] font-semibold text-error hover:underline transition-colors">Déconnecter</button>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

        </div>
      </div>
    </div>
  );
}
