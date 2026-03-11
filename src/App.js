import React, { useState, useEffect } from 'react';


const styles = {
  appContainer: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem 1rem',
    fontFamily: '"Segoe UI", Roboto, system-ui, sans-serif',
    backgroundColor: '#f8fafc',
    minHeight: '100vh',
  },
  header: {
    fontSize: '2.5rem',
    fontWeight: 600,
    color: '#0b3b5c',
    marginBottom: '2rem',
    letterSpacing: '-0.5px',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: '16px',
    boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.02)',
    padding: '2rem',
    marginBottom: '2rem',
  },
  formRow: {
    marginBottom: '1.25rem',
    display: 'flex',
    flexDirection: 'column',
  },
  label: {
    fontSize: '0.9rem',
    fontWeight: 500,
    color: '#334155',
    marginBottom: '0.4rem',
  },
  input: {
    padding: '0.75rem 1rem',
    fontSize: '1rem',
    border: '1px solid #cbd5e1',
    borderRadius: '12px',
    transition: 'border-color 0.2s, box-shadow 0.2s',
    outline: 'none',
    width: '100%',
    boxSizing: 'border-box',
  },
  inputFocus: {
    borderColor: '#3b82f6',
    boxShadow: '0 0 0 3px rgba(59, 130, 246, 0.15)',
  },
  errorText: {
    color: '#ef4444',
    fontSize: '0.85rem',
    marginTop: '0.3rem',
    fontWeight: 500,
  },
  buttonGroup: {
    display: 'flex',
    gap: '1rem',
    marginTop: '1rem',
  },
  primaryButton: {
    backgroundColor: '#3b82f6',
    color: 'white',
    border: 'none',
    padding: '0.75rem 2rem',
    fontSize: '1rem',
    fontWeight: 600,
    borderRadius: '40px',
    cursor: 'pointer',
    transition: 'background-color 0.2s, transform 0.1s, box-shadow 0.2s',
    boxShadow: '0 4px 6px -1px rgba(59, 130, 246, 0.3)',
  },
  secondaryButton: {
    backgroundColor: '#e2e8f0',
    color: '#1e293b',
    border: 'none',
    padding: '0.75rem 2rem',
    fontSize: '1rem',
    fontWeight: 600,
    borderRadius: '40px',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  },
  dangerButton: {
    backgroundColor: '#ef4444',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    fontSize: '0.9rem',
    fontWeight: 500,
    borderRadius: '30px',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  },
  editButton: {
    backgroundColor: '#10b981',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    fontSize: '0.9rem',
    fontWeight: 500,
    borderRadius: '30px',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
    marginRight: '0.5rem',
  },
  searchContainer: {
    display: 'flex',
    gap: '1rem',
    marginBottom: '2rem',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  searchInput: {
    flex: 1,
    minWidth: '250px',
    padding: '0.75rem 1rem',
    fontSize: '1rem',
    border: '1px solid #cbd5e1',
    borderRadius: '40px',
    outline: 'none',
    transition: 'box-shadow 0.2s',
  },
  downloadButton: {
    backgroundColor: '#475569',
    color: 'white',
    border: 'none',
    padding: '0.75rem 1.5rem',
    fontSize: '0.9rem',
    fontWeight: 500,
    borderRadius: '40px',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    backgroundColor: 'white',
    borderRadius: '16px',
    overflow: 'hidden',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
  },
  th: {
    backgroundColor: '#f1f5f9',
    color: '#0f172a',
    fontWeight: 600,
    fontSize: '0.9rem',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    padding: '1rem 1.5rem',
    textAlign: 'left',
    borderBottom: '2px solid #e2e8f0',
  },
  td: {
    padding: '1rem 1.5rem',
    borderBottom: '1px solid #e2e8f0',
    color: '#334155',
  },
  tableRowHover: {
    backgroundColor: '#f8fafc',
    transition: 'background-color 0.15s',
  },
  emptyMessage: {
    textAlign: 'center',
    padding: '3rem',
    color: '#64748b',
    fontSize: '1.1rem',
  },
  loadingOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    backdropFilter: 'blur(4px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    flexDirection: 'column',
    gap: '1rem',
  },
  spinner: {
    width: '50px',
    height: '50px',
    border: '5px solid #e2e8f0',
    borderTopColor: '#3b82f6',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
  loadingText: {
    color: '#1e293b',
    fontSize: '1.2rem',
    fontWeight: 500,
  },
};

// Add keyframes 
const spinnerKeyframes = `
@keyframes spin {
  to { transform: rotate(360deg); }
}
`;

const initialStudents = [
  { id: 1, name: 'John Doe', email: 'john@example.com', age: 20 },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', age: 22 },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', age: 19 },
];

function App() {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({ name: '', email: '', age: '' });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [formErrors, setFormErrors] = useState({});
  const [focusedInput, setFocusedInput] = useState(null); // for focus styling

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setStudents(initialStudents);
      setLoading(false);
    }, 1000);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (formErrors[name]) {
      setFormErrors({ ...formErrors, [name]: '' });
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Name is required';
    if (!formData.email.trim()) errors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Invalid email format';
    }
    if (!formData.age) errors.age = 'Age is required';
    else if (isNaN(formData.age) || formData.age <= 0) {
      errors.age = 'Age must be a positive number';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setTimeout(() => {
      if (editingId) {
        setStudents(students.map(s =>
          s.id === editingId ? { ...formData, id: editingId, age: parseInt(formData.age) } : s
        ));
        setEditingId(null);
      } else {
        const newId = Math.max(...students.map(s => s.id), 0) + 1;
        setStudents([...students, { ...formData, id: newId, age: parseInt(formData.age) }]);
      }
      setFormData({ name: '', email: '', age: '' });
      setFormErrors({});
      setLoading(false);
    }, 800);
  };

  const handleEdit = (student) => {
    setFormData({ name: student.name, email: student.email, age: student.age });
    setEditingId(student.id);
    setFormErrors({});
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      setLoading(true);
      setTimeout(() => {
        setStudents(students.filter(s => s.id !== id));
        if (editingId === id) {
          setFormData({ name: '', email: '', age: '' });
          setEditingId(null);
        }
        setLoading(false);
      }, 500);
    }
  };

  const handleCancelEdit = () => {
    setFormData({ name: '', email: '', age: '' });
    setEditingId(null);
    setFormErrors({});
  };

  const filteredStudents = students.filter(s =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Fixed download function
  const downloadCSV = (data, filename) => {
    const headers = ['Name', 'Email', 'Age'];
    const rows = data.length > 0 
      ? data.map(s => [s.name, s.email, s.age])
      : []; // still include headers even if no data

    const csvContent = [headers, ...rows]
      .map(row => row.map(cell => `"${cell}"`).join(','))
      .join('\n');

    // Add BOM for UTF-8 to help Excel recognize special characters
    const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleDownloadAll = () => {
    downloadCSV(students, 'all_students.csv');
  };

  const handleDownloadFiltered = () => {
    downloadCSV(filteredStudents, 'filtered_students.csv');
  };

  return (
    <div style={styles.appContainer}>
      {/* Inject keyframes for spinner */}
      <style>{spinnerKeyframes}</style>

      <h1 style={styles.header}>🎓 Student Management</h1>

      {/* Loading Overlay */}
      {loading && (
        <div style={styles.loadingOverlay}>
          <div style={styles.spinner}></div>
          <div style={styles.loadingText}>Please wait...</div>
        </div>
      )}

      {/* Form Card */}
      <div style={styles.card}>
        <h2 style={{ marginTop: 0, marginBottom: '1.5rem', color: '#0b3b5c' }}>
          {editingId ? '✏️ Edit Student' : '➕ Add New Student'}
        </h2>
        <form onSubmit={handleSubmit}>
          <div style={styles.formRow}>
            <label style={styles.label}>Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              onFocus={() => setFocusedInput('name')}
              onBlur={() => setFocusedInput(null)}
              style={{
                ...styles.input,
                ...(focusedInput === 'name' ? styles.inputFocus : {}),
              }}
              placeholder="e.g., John Doe"
            />
            {formErrors.name && <div style={styles.errorText}>{formErrors.name}</div>}
          </div>

          <div style={styles.formRow}>
            <label style={styles.label}>Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              onFocus={() => setFocusedInput('email')}
              onBlur={() => setFocusedInput(null)}
              style={{
                ...styles.input,
                ...(focusedInput === 'email' ? styles.inputFocus : {}),
              }}
              placeholder="john@example.com"
            />
            {formErrors.email && <div style={styles.errorText}>{formErrors.email}</div>}
          </div>

          <div style={styles.formRow}>
            <label style={styles.label}>Age</label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleInputChange}
              onFocus={() => setFocusedInput('age')}
              onBlur={() => setFocusedInput(null)}
              style={{
                ...styles.input,
                ...(focusedInput === 'age' ? styles.inputFocus : {}),
              }}
              placeholder="18"
              min="1"
            />
            {formErrors.age && <div style={styles.errorText}>{formErrors.age}</div>}
          </div>

          <div style={styles.buttonGroup}>
            <button
              type="submit"
              disabled={loading}
              style={{
                ...styles.primaryButton,
                opacity: loading ? 0.7 : 1,
                cursor: loading ? 'not-allowed' : 'pointer',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#2563eb')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#3b82f6')}
            >
              {editingId ? 'Update Student' : 'Add Student'}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={handleCancelEdit}
                style={styles.secondaryButton}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#cbd5e1')}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#e2e8f0')}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Search and Download */}
      <div style={styles.searchContainer}>
        <input
          type="text"
          placeholder="🔍 Search by name or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={styles.searchInput}
        />
        <button
          style={styles.downloadButton}
          onClick={handleDownloadAll}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#1e293b')}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#475569')}
        >
          📥 Download All
        </button>
        <button
          style={styles.downloadButton}
          onClick={handleDownloadFiltered}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#1e293b')}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#475569')}
        >
          📥 Download Filtered
        </button>
      </div>

      {/* Student Table */}
      <div style={{ overflowX: 'auto', borderRadius: '16px' }}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Name</th>
              <th style={styles.th}>Email</th>
              <th style={styles.th}>Age</th>
              <th style={styles.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map((student, index) => (
              <tr
                key={student.id}
                style={index % 2 === 0 ? { backgroundColor: '#ffffff' } : { backgroundColor: '#fafafa' }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#f1f5f9')}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = index % 2 === 0 ? '#ffffff' : '#fafafa')}
              >
                <td style={styles.td}>{student.name}</td>
                <td style={styles.td}>{student.email}</td>
                <td style={styles.td}>{student.age}</td>
                <td style={styles.td}>
                  <button
                    style={styles.editButton}
                    onClick={() => handleEdit(student)}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#059669')}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#10b981')}
                  >
                    Edit
                  </button>
                  <button
                    style={styles.dangerButton}
                    onClick={() => handleDelete(student.id)}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#dc2626')}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#ef4444')}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {filteredStudents.length === 0 && (
              <tr>
                <td colSpan="4" style={styles.emptyMessage}>
                  
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;