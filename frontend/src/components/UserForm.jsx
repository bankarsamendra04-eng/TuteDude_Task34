import { useState } from 'react';
import { createUser } from '../services/api';

function UserForm({ onUserCreated }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSuccess('');

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !trimmedEmail) {
      setError('Please enter both name and email.');
      return;
    }

    try {
      setSubmitting(true);
      const newUser = await createUser({
        name: trimmedName,
        email: trimmedEmail,
      });

      setName('');
      setEmail('');
      setSuccess(`User "${newUser.name}" created.`);
      onUserCreated(newUser);
    } catch (err) {
      setError(err.message || 'Failed to create user.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="card shadow-sm border-0 h-100">
      <div className="card-header bg-white border-bottom py-3 px-4">
        <h2 className="h6 fw-semibold mb-0 d-flex align-items-center gap-2 text-dark">
          <i className="bi bi-person-plus text-primary" aria-hidden="true"></i>
          <span>Create User</span>
        </h2>
      </div>

      <div className="card-body p-4">
        {error && (
          <div className="alert alert-danger py-2 small" role="alert">
            <i className="bi bi-exclamation-triangle me-2" aria-hidden="true"></i>
            {error}
          </div>
        )}

        {success && (
          <div className="alert alert-success py-2 small" role="alert">
            <i className="bi bi-check-circle me-2" aria-hidden="true"></i>
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-3">
            <label htmlFor="user-name" className="form-label small fw-medium text-secondary">
              Name
            </label>
            <input
              id="user-name"
              type="text"
              className="form-control"
              placeholder="Enter full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={submitting}
              required
            />
          </div>

          <div className="mb-4">
            <label htmlFor="user-email" className="form-label small fw-medium text-secondary">
              Email
            </label>
            <input
              id="user-email"
              type="email"
              className="form-control"
              placeholder="name@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={submitting}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100 fw-medium"
            disabled={submitting}
          >
            {submitting ? (
              <>
                <span
                  className="spinner-border spinner-border-sm me-2"
                  role="status"
                  aria-hidden="true"
                ></span>
                Creating User...
              </>
            ) : (
              <>
                <i className="bi bi-plus-circle me-2" aria-hidden="true"></i>
                Create User
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

export default UserForm;
