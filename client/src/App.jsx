
import { useEffect, useMemo, useState } from 'react';
import {
  BriefcaseBusiness, LayoutDashboard, List,
  Plus, Search, Bell, UserRound, Pencil,
  Trash2, Eye, X, CalendarDays, Building2,
  MapPin, Link as LinkIcon, FileText,
  TrendingUp, Menu, Save
} from 'lucide-react';
import './App.css';

const emptyForm = {
  companyName: '',
  jobRole: '',
  location: '',
  dateApplied: new Date().toISOString().slice(0, 10),
  jobLink: '',
  notes: '',
  status: 'Applied'
};

const API = '/api/applications';

function App() {
  const [applications, setApplications] = useState([]);
  const [page, setPage] = useState('Dashboard');
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [selected, setSelected] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Fetch applications from backend
  async function fetchApplications() {
    try {
      setLoading(true);
      setError('');

      const response = await fetch(API);

      if (!response.ok) {
        throw new Error('Unable to fetch applications');
      }

      const data = await response.json();
      setApplications(Array.isArray(data) ? data : data.applications || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchApplications();
  }, []);

  // Dashboard statistics
  const stats = useMemo(() => ({
    total: applications.length,
    applied: applications.filter(a => a.status === 'Applied').length,
    interview: applications.filter(a => a.status === 'Interview').length,
    offer: applications.filter(a => a.status === 'Offer').length,
    rejected: applications.filter(a => a.status === 'Rejected').length
  }), [applications]);

  // Search and filter
  const filteredApplications = applications.filter(app => {
    const term = search.toLowerCase();

    const matchesSearch =
      (app.companyName || '').toLowerCase().includes(term) ||
      (app.jobRole || '').toLowerCase().includes(term);

    const matchesStatus =
      filter === 'All' || app.status === filter;

    return matchesSearch && matchesStatus;
  });

  function changePage(newPage) {
    setPage(newPage);
    setSidebarOpen(false);
    setError('');
    setSuccess('');
  }

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  function openAddForm() {
    setForm(emptyForm);
    setEditingId(null);
    changePage('Add Application');
  }

  function openEditForm(app) {
    setForm({
      companyName: app.companyName || '',
      jobRole: app.jobRole || '',
      location: app.location || '',
      dateApplied: app.dateApplied
        ? new Date(app.dateApplied).toISOString().slice(0, 10)
        : '',
      jobLink: app.jobLink || '',
      notes: app.notes || '',
      status: app.status || 'Applied'
    });

    setEditingId(app._id);
    changePage('Add Application');
  }

  // Add or update application
  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const url = editingId
        ? `${API}/${editingId}`
        : API;

      const response = await fetch(url, {
        method: editingId ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(form)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Unable to save application');
      }

      setSuccess(editingId
        ? 'Application updated successfully!'
        : 'Application added successfully!');

      setForm(emptyForm);
      setEditingId(null);

      await fetchApplications();
      setPage('Applications');

    } catch (err) {
      setError(err.message);
    }
  }

  // Delete application
  async function deleteApplication(id) {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this application?'
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(`${API}/${id}`, {
        method: 'DELETE'
      });

      if (!response.ok) {
        throw new Error('Unable to delete application');
      }

      setApplications(prev => prev.filter(app => app._id !== id));
      setSuccess('Application deleted successfully!');
      setSelected(null);
    } catch (err) {
      setError(err.message);
    }
  }

  const statusClass = status => {
    return (status || 'Applied').toLowerCase();
  };

  return (
    <div className="app-layout">

      {/* Top Navbar */}
      <header className="topbar">
        <button
          className="menu-toggle"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          <Menu size={23} />
        </button>

        <div className="brand">
          <BriefcaseBusiness size={29} />
          <span>JobTrack</span>
        </div>

        <div className="top-right">
          <Bell size={21} />
          <button
    className="profile"
    type="button"
    onClick={() => setPage("Account")}
>
    <UserRound size={20} />
    <span>My Account</span>
</button>
        </div>
      </header>

      <div className="main-layout">

        {/* Sidebar */}
        <aside className={`sidebar ${sidebarOpen ? 'show' : ''}`}>
          <p className="side-heading">MENU</p>

          <button
            className={`side-link ${page === 'Dashboard' ? 'active' : ''}`}
            onClick={() => changePage('Dashboard')}
          >
            <LayoutDashboard size={19} />
            Dashboard
          </button>

          <button
            className={`side-link ${page === 'Applications' ? 'active' : ''}`}
            onClick={() => changePage('Applications')}
          >
            <List size={19} />
            All Applications
          </button>

          <button
            className={`side-link ${page === 'Add Application' ? 'active' : ''}`}
            onClick={openAddForm}
          >
            <Plus size={19} />
            Add Application
          </button>

          <div className="sidebar-note">
            <BriefcaseBusiness size={35} />
            <p>Keep your career journey organized.</p>
          </div>
        </aside>

        {/* Main Content */}
        <main className="content">

          <div className="page-heading">
            <div>
              <h1>
                {page === 'Dashboard'
                  ? 'Welcome back!'
                  : page === 'Add Application'
                    ? editingId ? 'Edit Application' : 'Add Application'
                    : 'My Applications'}
              </h1>
              <p>Manage your job applications in one place.</p>
            </div>

            <button className="primary-btn" onClick={openAddForm}>
              <Plus size={19} />
              Add New Application
            </button>
          </div>

          {error && (
            <div className="alert error">
              {error}
              <button onClick={() => setError('')}><X size={17}/></button>
            </div>
          )}

          {success && (
            <div className="alert success">
              {success}
              <button onClick={() => setSuccess('')}><X size={17}/></button>
            </div>
          )}

          {loading ? (
            <div className="empty-state">Loading applications...</div>
          ) : (
            <>

              {/* Dashboard */}
              {page === 'Dashboard' && (
                <>
                  <section className="stats-grid">
                    <StatCard
                      icon={<BriefcaseBusiness />}
                      title="Total Applications"
                      count={stats.total}
                      color="blue"
                    />
                    <StatCard
                      icon={<CalendarDays />}
                      title="Applied"
                      count={stats.applied}
                      color="orange"
                    />
                    <StatCard
                      icon={<TrendingUp />}
                      title="Interviews"
                      count={stats.interview}
                      color="purple"
                    />
                    <StatCard
                      icon={<Building2 />}
                      title="Offers"
                      count={stats.offer}
                      color="green"
                    />
                    <StatCard
                      icon={<X />}
                      title="Rejected"
                      count={stats.rejected}
                      color="red"
                    />
                  </section>

                  <ApplicationTable
                    applications={applications.slice(0, 5)}
                    onEdit={openEditForm}
                    onDelete={deleteApplication}
                    onView={setSelected}
                    statusClass={statusClass}
                    title="Recent Applications"
                    onViewAll={() => changePage('Applications')}
                  />
                </>
              )}

              {/* Applications Page */}
              {page === 'Applications' && (
                <>
                  <div className="filter-bar">
                    <div className="search-box">
                      <Search size={19}/>
                      <input
                        type="text"
                        placeholder="Search company or job role..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                      />
                    </div>

                    <select
                      value={filter}
                      onChange={e => setFilter(e.target.value)}
                    >
                      <option value="All">All Status</option>
                      <option value="Applied">Applied</option>
                      <option value="Interview">Interview</option>
                      <option value="Offer">Offer</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </div>

                  <ApplicationTable
                    applications={filteredApplications}
                    onEdit={openEditForm}
                    onDelete={deleteApplication}
                    onView={setSelected}
                    statusClass={statusClass}
                    title="All Applications"
                  />
                </>
              )}

              {/* Add / Edit Form */}
              {page === 'Add Application' && (
                <section className="form-card">
                  <div className="form-title">
                    <BriefcaseBusiness size={30}/>
                    <div>
                      <h2>{editingId ? 'Edit Job Application' : 'New Job Application'}</h2>
                      <p>Enter the details of the job you applied for.</p>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit}>
                    <div className="form-grid">

                      <FormField label="Company Name" icon={<Building2/>}>
                        <input
                          name="companyName"
                          value={form.companyName}
                          onChange={handleChange}
                          placeholder="e.g. TCS"
                          required
                        />
                      </FormField>

                      <FormField label="Job Role" icon={<BriefcaseBusiness/>}>
                        <input
                          name="jobRole"
                          value={form.jobRole}
                          onChange={handleChange}
                          placeholder="e.g. Software Developer"
                          required
                        />
                      </FormField>

                      <FormField label="Location" icon={<MapPin/>}>
                        <input
                          name="location"
                          value={form.location}
                          onChange={handleChange}
                          placeholder="e.g. Pune"
                        />
                      </FormField>

                      <FormField label="Date Applied" icon={<CalendarDays size={18} />}>
                        <input
                          type="date"
                          name="dateApplied"
                          value={form.dateApplied || ""}
                          max={new Date().toISOString().split("T")[0]}
                          onChange={handleChange}
                          required
                        />
                      </FormField>

                      <FormField label="Application Status">
                        <select
                          name="status"
                          value={form.status}
                          onChange={handleChange}
                        >
                          <option>Applied</option>
                          <option>Interview</option>
                          <option>Offer</option>
                          <option>Rejected</option>
                        </select>
                      </FormField>

                      <FormField label="Job Link" icon={<LinkIcon/>}>
                        <input
                          type="url"
                          name="jobLink"
                          value={form.jobLink}
                          onChange={handleChange}
                          placeholder="https://..."
                        />
                      </FormField>

                      <div className="full-width">
                        <FormField label="Notes" icon={<FileText/>}>
                          <textarea
                            name="notes"
                            value={form.notes}
                            onChange={handleChange}
                            placeholder="Add interview details, reminders or other notes..."
                            rows="4"
                          />
                        </FormField>
                      </div>

                    </div>

                    <div className="form-actions">
                      <button
                        type="button"
                        className="secondary-btn"
                        onClick={() => changePage('Applications')}
                      >
                        Cancel
                      </button>

                      <button type="submit" className="primary-btn">
                        <Save size={18}/>
                        {editingId ? 'Update Application' : 'Save Application'}
                      </button>
                    </div>
                  </form>
                </section>
              )}
            </>
          )}
        </main>
      </div>

      {/* Application Details */}
      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <button className="close-modal" onClick={() => setSelected(null)}>
              <X/>
            </button>

            <h2>{selected.companyName}</h2>
            <p>{selected.jobRole}</p>
            <hr/>
            <p><strong>Location:</strong> {selected.location || 'Not provided'}</p>
            <p><strong>Date Applied:</strong> {new Date(selected.dateApplied).toLocaleDateString()}</p>
            <p><strong>Status:</strong> {selected.status}</p>
            <p><strong>Notes:</strong> {selected.notes || 'No notes'}</p>

            {selected.jobLink && (
              <a href={selected.jobLink} target="_blank" rel="noreferrer">
                Open Job Link
              </a>
            )}

            <div className="form-actions">
              <button className="secondary-btn" onClick={() => setSelected(null)}>
                Close
              </button>
              <button
                className="primary-btn"
                onClick={() => {
                  openEditForm(selected);
                  setSelected(null);
                }}
              >
                <Pencil size={16}/> Edit
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

// Reusable statistics card
function StatCard({ icon, title, count, color }) {
  return (
    <div className={`stat-card ${color}`}>
      <div className="stat-icon">{icon}</div>
      <div>
        <p>{title}</p>
        <h2>{count}</h2>
      </div>
    </div>
  );
}

// Reusable form field
function FormField({ label, icon, children }) {
  return (
    <div className="form-field">
      <label>{label}</label>
      <div className="input-wrapper">
        {icon}
        {children}
      </div>
    </div>
  );
}

// Reusable application table
function ApplicationTable({
  applications,
  onEdit,
  onDelete,
  onView,
  statusClass,
  title,
  onViewAll
}) {
  return (
    <section className="table-card">
      <div className="table-heading">
        <h2>{title}</h2>
        {onViewAll && (
          <button className="text-btn" onClick={onViewAll}>
            View All
          </button>
        )}
      </div>

      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Company</th>
              <th>Job Role</th>
              <th>Date Applied</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {applications.length === 0 ? (
              <tr>
                <td colSpan="5" className="no-data">
                  No applications found. Add your first application!
                </td>
              </tr>
            ) : (
              applications.map(app => (
                <tr key={app._id}>
                  <td className="company-cell">{app.companyName}</td>
                  <td>{app.jobRole}</td>
                  <td>
                    {app.dateApplied
                      ? new Date(app.dateApplied).toLocaleDateString()
                      : '-'}
                  </td>
                  <td>
                    <span className={`status ${statusClass(app.status)}`}>
                      {app.status}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button title="View" onClick={() => onView(app)}>
                        <Eye size={17}/>
                      </button>
                      <button title="Edit" onClick={() => onEdit(app)}>
                        <Pencil size={17}/>
                      </button>
                      <button
                        className="delete-btn"
                        title="Delete"
                        onClick={() => onDelete(app._id)}
                      >
                        <Trash2 size={17}/>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default App;
