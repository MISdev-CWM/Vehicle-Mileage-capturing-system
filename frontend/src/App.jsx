import { useEffect, useState } from 'react';
import api from './api';
import AdminDashboard from './components/AdminDashboard';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import BrandLogo from './components/BrandLogo';
import CompanyDriverManagement from './components/CompanyDriverManagement';
import DivisionManagement from './components/DivisionManagement';
import EmployeeManagement from './components/EmployeeManagement';
import FuelUsageDashboard from './components/FuelUsageDashboard';
import LoginPage from './components/LoginPage';
import MeterCapture from './components/MeterCapture';
import ReadingHistory from './components/ReadingHistory';
import ReadingsAdmin from './components/ReadingsAdmin';
import VehicleManagement from './components/VehicleManagement';
import PoolVehicleUsage from './components/PoolVehicleUsage';

const adminNavItems = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    path: '/admin/dashboard',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 13h6V4H4v9zm10 7h6V4h-6v16zM4 20h6v-5H4v5z" />
      </svg>
    )
  },
  {
    id: 'analytics',
    label: 'Analytics',
    path: '/admin/analytics',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3v18h18M7 15l3-3 3 2 5-7" />
      </svg>
    )
  },
  {
    id: 'employees',
    label: 'Users',
    path: '/admin/users',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a4 4 0 00-4-4h-1M9 20H4v-2a4 4 0 014-4h1m4-4a4 4 0 100-8 4 4 0 000 8zm6 2a3 3 0 100-6" />
      </svg>
    )
  },
  {
    id: 'vehicles',
    label: 'Vehicles',
    path: '/admin/vehicles',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1" />
      </svg>
    )
  },
  {
    id: 'companyDrivers',
    label: 'Company Drivers',
    path: '/admin/company-drivers',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 10-8 0v4M5 11h14l-1 9H6l-1-9z" />
      </svg>
    )
  },
  {
    id: 'readings',
    label: 'Readings',
    path: '/admin/readings',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
      </svg>
    )
  },
  {
    id: 'poolVehicles',
    label: 'Pool Vehicles',
    path: '/admin/pool-vehicles',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><title>car</title><g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></g></svg>
    )
  },
  {
    id: 'fuelUsage',
    label: 'Fuel Usage',
    path: '/admin/fuel-usage',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 21V5a2 2 0 012-2h7a2 2 0 012 2v16M3 21h15M8 7h5v5H8zM16 8h2l2 2v7a2 2 0 01-2 2h-1" />
      </svg>
    )
  },
  {
    id: 'divisions',
    label: 'Division Management',
    path: '/admin/divisions',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7h18M3 12h18M3 17h18" />
      </svg>
    )
  }
];

const divisionPaths = ['/admin/division', '/admin/divisions', '/admin/division-management', '/admin/divisionManagement'];
const superAdminNavItems = adminNavItems.map(item => ({
  ...item,
  path: item.path.replace('/admin/', '/superadmin/')
}));
const superAdminDivisionPaths = [
  '/superadmin/division',
  '/superadmin/divisions',
  '/superadmin/division-management',
  '/superadmin/divisionManagement'
];

const getAdminPageFromPath = (pathname) => {
  if (divisionPaths.includes(pathname) || superAdminDivisionPaths.includes(pathname)) {
    return 'divisions';
  }

  return [...adminNavItems, ...superAdminNavItems].find(item => item.path === pathname)?.id || 'dashboard';
};

const isSuperAdminRole = (role) => ['superadmin', 'super_admin', 'super admin', 'super-admin'].includes(role);

const hasAdminAccess = (role) => role === 'admin' || isSuperAdminRole(role);

const getAllowedAdminPaths = (role) => {
  if (isSuperAdminRole(role)) {
    return superAdminNavItems.map(item => item.path).concat(superAdminDivisionPaths, adminNavItems.map(item => item.path), divisionPaths);
  }

  return adminNavItems
    .filter(item => item.id !== 'dashboard' && item.id !== 'divisions')
    .map(item => item.path);
};

const getAdminPathForPage = (page, role) => {
  const navItems = isSuperAdminRole(role) ? superAdminNavItems : adminNavItems;
  return navItems.find(item => item.id === page)?.path || (isSuperAdminRole(role) ? '/superadmin/divisions' : '/admin/divisions');
};

const getDefaultAdminPath = (role) => (isSuperAdminRole(role) ? '/superadmin/dashboard' : '/admin/analytics');

const isAllowedAdminPath = (pathname, role) => getAllowedAdminPaths(role).includes(pathname);

const getUserVehicleOptions = (user) => {
  if (!user || hasAdminAccess(user.role)) {
    return [];
  }

  const assignedVehicles = Array.isArray(user.assignedVehicles)
    ? user.assignedVehicles.filter(vehicle => vehicle?.vehicleNumber)
    : [];

  if (assignedVehicles.length > 0) {
    return assignedVehicles;
  }

  if (user.vehicleId) {
    return [{
      id: user.vehicleId,
      vehicleNumber: user.vehicleId,
      make: '',
      name: '',
      model: '',
      ownership: ''
    }];
  }

  return [];
};

const getVehicleLabel = (vehicle) => {
  const details = [vehicle.make, vehicle.name, vehicle.model].filter(Boolean).join(' ');
  return details ? `${vehicle.vehicleNumber} - ${details}` : vehicle.vehicleNumber;
};

const SPECIAL_USER_OPTION = '__special_user__';

function App() {
  const [user, setUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [adminPage, setAdminPage] = useState(() => getAdminPageFromPath(window.location.pathname));
  const [selectedVehicleNumber, setSelectedVehicleNumber] = useState('');

  // Driver login: vehicle, driver name & division (for pool vehicles) dropdowns
  const [driverOptions, setDriverOptions] = useState({ vehicles: [], companyDrivers: [], divisions: [], users: [], openTrips: [] });
  const [driverOptionsLoaded, setDriverOptionsLoaded] = useState(false);
  const [driverOptionsRetry, setDriverOptionsRetry] = useState(0);
  const [selectedDriverVehicle, setSelectedDriverVehicle] = useState('');
  const [selectedDriverName, setSelectedDriverName] = useState('');
  const [selectedSpecialUser, setSelectedSpecialUser] = useState('');
  const [selectedDivision, setSelectedDivision] = useState('');
  const [poolVehicleReason, setPoolVehicleReason] = useState('');
  const [driverSelectionConfirmed, setDriverSelectionConfirmed] = useState(false);
  const [returnTrip, setReturnTrip] = useState(null);
  const [savedDriverReading, setSavedDriverReading] = useState(null);
  const [driverOptionsError, setDriverOptionsError] = useState(null);
  const [historyRefreshKey, setHistoryRefreshKey] = useState(0);

  useEffect(() => {
    const loadSession = async () => {
      const token = localStorage.getItem('authToken');

      if (!token) {
        setAuthChecked(true);
        return;
      }

      try {
        const res = await api.get('/auth/me');
        setUser(res.data.user);
      } catch {
        localStorage.removeItem('authToken');
      } finally {
        setAuthChecked(true);
      }
    };

    loadSession();
  }, []);

  useEffect(() => {
    const handleBrowserNavigation = () => {
      setAdminPage(getAdminPageFromPath(window.location.pathname));
    };

    window.addEventListener('popstate', handleBrowserNavigation);
    return () => window.removeEventListener('popstate', handleBrowserNavigation);
  }, []);

  useEffect(() => {
    if (!authChecked || !user) {
      return;
    }

    if (hasAdminAccess(user.role)) {
      const currentPath = window.location.pathname;
      if (!isAllowedAdminPath(currentPath, user.role)) {
        const defaultPath = getDefaultAdminPath(user.role);
        window.history.replaceState({}, '', defaultPath);
        setAdminPage(getAdminPageFromPath(defaultPath));
      } else {
        const page = getAdminPageFromPath(currentPath);
        const canonicalPath = getAdminPathForPage(page, user.role);
        if (currentPath !== canonicalPath) {
          window.history.replaceState({}, '', canonicalPath);
        }
        setAdminPage(page);
      }
    }

    if (!hasAdminAccess(user.role) && window.location.pathname.startsWith('/admin')) {
      window.history.replaceState({}, '', '/');
    }
  }, [authChecked, user]);

  // Refresh availability while the driver workspace is open.
  useEffect(() => {
    if (user?.role !== 'driver' || driverSelectionConfirmed) return;

    const controller = new AbortController();
    let loadingOptions = false;
    const loadOptions = async () => {
      if (loadingOptions) return;
      loadingOptions = true;
      try {
        const res = await api.get('/readings/options', { signal: controller.signal, timeout: 10000 });
        if (controller.signal.aborted) return;
        setDriverOptions(res.data);
        const { vehicles, companyDrivers, users } = res.data;
        setSelectedDriverVehicle(value => vehicles.some(vehicle => vehicle.vehicleNumber === value) ? value : '');
        setSelectedDriverName(value => {
          if (value === SPECIAL_USER_OPTION) return value;
          return companyDrivers.some(driver => driver.employeeName === value) ? value : '';
        });
        setSelectedSpecialUser(value => users.some(person => person.name === value) ? value : '');
        setDriverOptionsLoaded(true);
        setDriverOptionsError(null);
      } catch {
        if (!controller.signal.aborted) {
          setDriverOptionsError('Could not refresh trip availability. Please retry.');
        }
      } finally {
        loadingOptions = false;
      }
    };
    loadOptions();
    const timer = window.setInterval(loadOptions, 15000);

    return () => {
      controller.abort();
      window.clearInterval(timer);
    };
  }, [user, driverSelectionConfirmed, driverOptionsRetry]);

  const resetDriverCheckout = () => {
    setSelectedDriverVehicle('');
    setSelectedDriverName('');
    setSelectedSpecialUser('');
    setSelectedDivision('');
    setPoolVehicleReason('');
  };

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    window.history.replaceState({}, '', '/');
    setUser(null);
    setAdminPage('dashboard');
    setSelectedVehicleNumber('');
    resetDriverCheckout();
    setReturnTrip(null);
    setSavedDriverReading(null);
    setDriverSelectionConfirmed(false);
    setDriverOptionsLoaded(false);
    setDriverOptionsError(null);
  };

  const navigateToAdminPage = (path) => {
    if (window.location.pathname === path) {
      return;
    }

    window.history.pushState({}, '', path);
    setAdminPage(getAdminPageFromPath(path));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-sm font-medium text-slate-500">Loading session...</div>
      </div>
    );
  }

  if (!user) {
    return <LoginPage onLogin={setUser} />;
  }

  const isAdmin = hasAdminAccess(user.role);
  const isSuperAdmin = isSuperAdminRole(user.role);
  const isDriver = user.role === 'driver';
  const isDriverVehicleAvailable = driverOptions.vehicles.some(vehicle => vehicle.vehicleNumber === selectedDriverVehicle);
  const isSpecialUserSelected = selectedDriverName === SPECIAL_USER_OPTION;
  const isDriverNameAvailable = isSpecialUserSelected
    ? driverOptions.users.some(person => person.name === selectedSpecialUser)
    : driverOptions.companyDrivers.some(driver => driver.employeeName === selectedDriverName);
  const availableDriverSelection = isSpecialUserSelected || isDriverNameAvailable ? selectedDriverName : '';
  const checkoutDriverName = isSpecialUserSelected ? selectedSpecialUser : selectedDriverName;
  const checkoutDivision = driverOptions.divisions.find(division => division._id === selectedDivision);
  const isDriverSelectionComplete = !driverOptionsError && isDriverVehicleAvailable
    && isDriverNameAvailable && checkoutDivision && poolVehicleReason.trim();
  const driverVehicleNumber = returnTrip ? returnTrip.vehicleId : selectedDriverVehicle;
  const driverDisplayName = returnTrip ? returnTrip.driverName : checkoutDriverName;
  const driverDivisionName = returnTrip ? returnTrip.divisionName : checkoutDivision?.name;
  const driverTripReason = returnTrip ? returnTrip.reason : poolVehicleReason.trim();
  const openTrips = driverOptions.openTrips || [];
  const userVehicleOptions = getUserVehicleOptions(user);
  const selectedVehicleIsAssigned = userVehicleOptions.some(vehicle => vehicle.vehicleNumber === selectedVehicleNumber);
  const assignedVehicle = selectedVehicleIsAssigned
    ? selectedVehicleNumber
    : userVehicleOptions[0]?.vehicleNumber || '';
  const selectedVehicle = userVehicleOptions.find(vehicle => vehicle.vehicleNumber === assignedVehicle);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BrandLogo className="h-10 w-10 shrink-0 drop-shadow-sm" />
            <div>
              <h1 className="text-lg font-bold leading-tight tracking-tight"><span className="text-slate-950">CWM Auto</span><span className="text-brand-600">Insights</span></h1>
              <p className="text-xs text-slate-500">{'Vehicle Mileage & Usage Intelligence'}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {!isAdmin && (!isDriver || driverSelectionConfirmed) && (
              <div className="hidden sm:flex items-center gap-2 bg-slate-100 rounded-lg px-3 py-1.5">
                <span className="text-xs text-slate-500 font-medium">Vehicle</span>
                <span className="text-sm font-bold text-slate-900 font-mono">{isDriver ? driverVehicleNumber : (assignedVehicle || 'Unassigned')}</span>
              </div>
            )}
            <div className="hidden sm:block text-right">
              <p className="text-sm font-semibold text-slate-900">{user.name}</p>
              <p className="text-xs text-slate-500 capitalize">{user.role}</p>
            </div>
            <button onClick={handleLogout} className="btn-secondary px-3 py-1.5 text-sm">
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className={isAdmin ? 'w-full flex-1' : 'max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 flex-1'}>
        {isAdmin ? (
          <div className="lg:flex lg:min-h-[calc(100vh-4rem)]">
            <aside className="bg-white border-b border-slate-200 lg:w-64 lg:border-b-0 lg:border-r lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)]">
              <div className="px-4 sm:px-6 lg:px-4 py-4 lg:py-6">
                <div className="hidden lg:block mb-6">
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{isSuperAdmin ? 'Super Admin Menu' : 'Admin Menu'}</p>
                </div>
                <nav className="flex lg:flex-col gap-2 overflow-x-auto">
                  {(isSuperAdmin
                    ? superAdminNavItems
                    : adminNavItems.filter(item => item.id !== 'dashboard' && item.id !== 'divisions')
                  ).map(item => {
                    const isActive = adminPage === item.id;

                    return (
                      <a
                        key={item.id}
                        href={item.path}
                        onClick={(event) => {
                          event.preventDefault();
                          navigateToAdminPage(item.path);
                        }}
                        className={`shrink-0 flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                          isActive
                            ? 'bg-brand-600 text-white shadow-sm'
                            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                        }`}
                      >
                        {item.icon}
                        {item.label}
                      </a>
                    );
                  })}
                </nav>
              </div>
            </aside>

            <section className="flex-1 min-w-0 px-4 sm:px-6 lg:px-8 py-8">
              <div className="max-w-6xl mx-auto">
                {adminPage === 'vehicles' ? (
                  <VehicleManagement />
                ) : adminPage === 'companyDrivers' ? (
                  <CompanyDriverManagement />
                ) : adminPage === 'divisions' || adminPage === 'division' || adminPage === 'divisionManagement' ? (
                  <DivisionManagement />
                ) : adminPage === 'employees' ? (
                  <EmployeeManagement />
                ) : adminPage === 'analytics' ? (
                  <AnalyticsDashboard />
                ) : adminPage === 'readings' ? (
                  <ReadingsAdmin />
                 ) : adminPage === 'poolVehicles' ? (
                  <PoolVehicleUsage />
                ) : adminPage === 'fuelUsage' ? (
                  <FuelUsageDashboard />
                ) : (
                  <AdminDashboard />
                )}
              </div>
            </section>
          </div>
        ) : isDriver ? (
          // ── Driver login workspace 
          <div className="space-y-6">
            {/* Step 1: Vehicle + Driver Name selection */}
            {!driverSelectionConfirmed ? (
              <div className="max-w-xl mx-auto mt-8">
                <div className="card space-y-6">
                  <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Driver Workspace</p>
                    <h2 className="text-xl font-bold text-slate-900">For Vehicles Going OUT</h2>
                    <p className="text-sm text-slate-500 mt-1">
                      Choose an available vehicle and driver, then enter the division and reason for the trip.
                    </p>
                  </div>

                  {/* Loading state */}
                  {!driverOptionsLoaded && !driverOptionsError && (
                    <div className="flex items-center gap-3 py-2 text-slate-500">
                      <svg className="animate-spin h-5 w-5 text-brand-500" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      <span className="text-sm">Loading options...</span>
                    </div>
                  )}

                  {driverOptionsError && (
                    <div className="space-y-2">
                      <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3">{driverOptionsError}</p>
                      <button
                        onClick={() => {
                          setDriverOptionsLoaded(false);
                          setDriverOptionsError(null);
                          setDriverOptionsRetry(retry => retry + 1);
                        }}
                        className="btn-secondary w-full text-sm"
                      >
                        ↺ Retry
                      </button>
                    </div>
                  )}

                  {driverOptionsLoaded && !driverOptionsError && (
                    <>
                      {/* Vehicle dropdown */}
                      <div>
                        <label htmlFor="driverVehicleSelect" className="block text-sm font-semibold text-slate-700 mb-1.5">
                          Vehicle <span className="text-red-500">*</span>
                        </label>
                        <select
                          id="driverVehicleSelect"
                          value={isDriverVehicleAvailable ? selectedDriverVehicle : ''}
                          onChange={e => setSelectedDriverVehicle(e.target.value)}
                          disabled={driverOptions.vehicles.length === 0}
                          className="input"
                        >
                          <option value="">{driverOptions.vehicles.length ? 'Select an available vehicle' : 'No vehicles available'}</option>
                          {driverOptions.vehicles.map(v => (
                            <option key={v._id} value={v.vehicleNumber}>
                              {v.vehicleNumber}{v.make || v.name ? ` — ${[v.make, v.name, v.model].filter(Boolean).join(' ')}` : ''}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Driver Name dropdown */}
                      <div>
                        <label htmlFor="driverNameSelect" className="block text-sm font-semibold text-slate-700 mb-1.5">
                          Driver Name <span className="text-red-500">*</span>
                        </label>
                        <select
                          id="driverNameSelect"
                          value={availableDriverSelection}
                          onChange={e => {
                            setSelectedDriverName(e.target.value);
                            setSelectedSpecialUser('');
                          }}
                          className="input"
                        >
                          <option value="">Select an available person</option>
                          {driverOptions.companyDrivers.map(d => (
                            <option key={d._id} value={d.employeeName}>
                              {d.employeeId} — {d.employeeName}
                            </option>
                          ))}
                          <option value={SPECIAL_USER_OPTION}>Special User</option>
                        </select>
                      </div>

                      {/* User dropdown (Special User only) */}
                      {isSpecialUserSelected && (
                        <div>
                          <label htmlFor="specialUserSelect" className="block text-sm font-semibold text-slate-700 mb-1.5">
                            User: <span className="text-red-500">*</span>
                          </label>
                          <select
                            id="specialUserSelect"
                            value={isDriverNameAvailable ? selectedSpecialUser : ''}
                            onChange={e => setSelectedSpecialUser(e.target.value)}
                            disabled={driverOptions.users.length === 0}
                            className="input"
                          >
                            <option value="">{driverOptions.users.length ? 'Select the user' : 'No eligible users available'}</option>
                            {driverOptions.users.map(u => (
                              <option key={u._id} value={u.name}>
                                {u.name}
                              </option>
                            ))}
                          </select>
                        </div>
                      )}

                      {/* Division dropdown */}
                      <div>
                        <label htmlFor="divisionSelect" className="block text-sm font-semibold text-slate-700 mb-1.5">
                          Division <span className="text-red-500">*</span>
                        </label>
                        <select
                          id="divisionSelect"
                          value={selectedDivision}
                          onChange={e => setSelectedDivision(e.target.value)}
                          className="input"
                        >
                          <option value="">— Select the division —</option>
                          {driverOptions.divisions.map(d => (
                            <option key={d._id} value={d._id}>
                              {d.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Reason text box */}
                      <div>
                        <label htmlFor="poolVehicleReason" className="block text-sm font-semibold text-slate-700 mb-1.5">
                          Reason <span className="text-red-500">*</span>
                        </label>
                        <textarea
                          id="poolVehicleReason"
                          rows={2}
                          maxLength={120}
                          value={poolVehicleReason}
                          onChange={e => setPoolVehicleReason(e.target.value)}
                          placeholder="Enter your reason for using this vehicle"
                          className="input"
                        />
                      </div>

                      <button
                        onClick={() => {
                          if (!isDriverSelectionComplete) return;
                          setDriverSelectionConfirmed(true);
                        }}
                        disabled={!isDriverSelectionComplete}
                        className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        ✓ Confirm &amp; Proceed
                      </button>
                    </>
                  )}
                </div>
                {driverOptionsLoaded && !driverOptionsError && (
                  <section className="card mt-4" aria-labelledby="vehicles-in-heading">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Driver Workspace</p>
                    <h2 className="text-xl font-bold text-slate-900">For Vehicles Coming IN</h2>
                    {openTrips.length === 0 ? (
                      <p className="mt-2 text-sm text-slate-500">No vehicles are currently checked out.</p>
                    ) : (
                      <>
                        <p className="mt-1 text-sm text-slate-500">Select the pool vehicle to record its IN mileage.</p>
                        <ul className="mt-4 divide-y divide-slate-100 rounded-lg border border-slate-200">
                          {openTrips.map(trip => (
                            <li key={trip._id}>
                              <button
                                type="button"
                                className="group flex w-full items-center justify-between gap-3 rounded-lg px-4 py-3 text-left hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-500"
                                onClick={() => {
                                  setReturnTrip(trip);
                                  setDriverSelectionConfirmed(true);
                                  window.scrollTo(0, 0);
                                }}
                              >
                                <span className="min-w-0 break-words">
                                  <span className="block font-mono text-sm font-semibold text-slate-900">{trip.vehicleId}</span>
                                  <span className="mt-0.5 block text-sm text-slate-600">{trip.driverName || 'Driver or user unspecified'}</span>
                                </span>
                                <span className="flex shrink-0 items-center gap-2 sm:gap-3">
                                  <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-900">OUT</span>
                                  <span className="text-sm font-semibold text-brand-700 group-hover:underline">Record IN</span>
                                </span>
                              </button>
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                  </section>
                )}
              </div>
            ) : (
              // Step 2: Odometer scan
              <div className="space-y-6">
                <div className="card flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Driver Workspace</p>
                    <h2 className="text-xl font-bold text-slate-900 mt-1">{driverVehicleNumber}</h2>
                    <p className="text-sm text-slate-500 mt-1">Driver / user: {driverDisplayName || 'Unspecified'}</p>
                    {driverDivisionName && <p className="text-sm text-slate-500 mt-1">Division: {driverDivisionName}</p>}
                    {driverTripReason && <p className="text-sm text-slate-500 mt-1 break-words">Reason: {driverTripReason}</p>}
                  </div>
                  <button
                    onClick={() => {
                      if (savedDriverReading && !returnTrip) resetDriverCheckout();
                      setSavedDriverReading(null);
                      setReturnTrip(null);
                      setDriverOptionsLoaded(false);
                      setDriverSelectionConfirmed(false);
                    }}
                    className="btn-secondary text-sm px-3 py-1.5"
                  >
                    Back to driver workspace
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-2 h-2 bg-brand-500 rounded-full animate-pulse" />
                      <h2 className="text-lg font-semibold text-slate-900">{returnTrip ? 'Return reading (IN)' : 'Checkout reading (OUT)'}</h2>
                    </div>
                    {savedDriverReading ? (
                      <div role="status" className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                        <p className="font-semibold">{returnTrip ? 'IN reading saved. The trip is complete.' : 'OUT reading saved. The vehicle is checked out.'}</p>
                        {savedDriverReading.warning && <p className="mt-2 text-amber-800">{savedDriverReading.warning}</p>}
                      </div>
                    ) : (
                      <MeterCapture
                        vehicleId={driverVehicleNumber}
                        driverName={driverDisplayName}
                        divisionId={returnTrip ? returnTrip.division : selectedDivision}
                        divisionName={driverDivisionName}
                        reason={driverTripReason}
                        poolTripAction={returnTrip ? 'in' : 'out'}
                        checkoutId={returnTrip?._id}
                        onSaved={result => {
                          setSavedDriverReading(result);
                          setHistoryRefreshKey(key => key + 1);
                        }}
                      />
                    )}
                  </div>

                  <div>
                    <h2 className="text-lg font-semibold text-slate-900 mb-4">History &amp; Stats</h2>
                    <ReadingHistory
                      key={`history-driver-${driverVehicleNumber}`}
                      vehicleId={driverVehicleNumber}
                      showTrips
                      refreshKey={historyRefreshKey}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : assignedVehicle ? (
          <div className="space-y-6">
            <div className="card flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  {user.role === 'driver' ? 'Driver Workspace' : 'User Workspace'}
                </p>
                <h2 className="text-xl font-bold text-slate-900 mt-1">{assignedVehicle}</h2>
                {selectedVehicle && (
                  <p className="text-sm text-slate-500 mt-1">
                    {[selectedVehicle.make, selectedVehicle.name, selectedVehicle.model].filter(Boolean).join(' ') || 'Assigned vehicle'}
                  </p>
                )}
              </div>

              {userVehicleOptions.length > 1 ? (
                <div className="w-full sm:w-80">
                  <label htmlFor="vehicleSelector" className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Assigned Vehicle
                  </label>
                  <select
                    id="vehicleSelector"
                    value={assignedVehicle}
                    onChange={(event) => setSelectedVehicleNumber(event.target.value)}
                    className="input"
                  >
                    {userVehicleOptions.map(vehicle => (
                      <option key={vehicle.id || vehicle.vehicleNumber} value={vehicle.vehicleNumber}>
                        {getVehicleLabel(vehicle)}
                      </option>
                    ))}
                  </select>
                </div>
              ) : (
                <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Vehicle</span>
                  <span className="text-sm font-bold text-slate-900 font-mono">{assignedVehicle}</span>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2 h-2 bg-brand-500 rounded-full animate-pulse" />
                  <h2 className="text-lg font-semibold text-slate-900">New Reading</h2>
                </div>
                <MeterCapture
                  key={`capture-${assignedVehicle}`}
                  vehicleId={assignedVehicle}
                  allowRental={user.role === 'user'}
                  onSaved={() => setHistoryRefreshKey(key => key + 1)}
                />
              </div>

              <div>
                <h2 className="text-lg font-semibold text-slate-900 mb-4">History & Stats</h2>
                <ReadingHistory key={`history-${assignedVehicle}`} vehicleId={assignedVehicle} refreshKey={historyRefreshKey} />
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-xl mx-auto mt-16">
            <div className="card text-center">
              <h2 className="text-xl font-bold text-slate-900 mb-2">No Vehicle Assigned</h2>
              <p className="text-slate-500">Please contact an admin to assign a vehicle before recording mileage.</p>
            </div>
          </div>
        )}
      </main>

      <footer className="border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 text-center text-sm text-slate-400">
          Meter photos are captured with your camera and saved with each reading.
        </div>
      </footer>
    </div>
  );
}

export default App;
