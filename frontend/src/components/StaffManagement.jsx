
import { useCallback, useEffect, useState } from "react";
import { apiRequest } from "../api/api";

function PageHeading({ title, description }) {
  return (
    <div className="section-heading">
      <div>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    </div>
  );
}

function StaffManagement({
  mode,
  staff,
  staffForm,
  setStaffForm,
  onSubmit,
  error,
  onNavigate,
}) {
  const [staffList, setStaffList] = useState(staff || []);
  const [selectedStaff, setSelectedStaff] = useState(null);
  const [editUsername, setEditUsername] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [actionError, setActionError] = useState("");
  const [actionSuccess, setActionSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [detailsLoading, setDetailsLoading] = useState(false);

  const loadStaff = useCallback(async () => {
    setLoading(true);
    setActionError("");

    try {
      const data = await apiRequest("/api/users");
      setStaffList(Array.isArray(data) ? data : []);
    } catch (err) {
      setActionError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Load staff when the list or account-status page is opened.
  useEffect(() => {
    if (mode !== "staff-list" && mode !== "staff-status") {
      return undefined;
    }

    let cancelled = false;

    async function fetchStaff() {
      try {
        const data = await apiRequest("/api/users");

        if (!cancelled) {
          setStaffList(Array.isArray(data) ? data : []);
          setActionError("");
        }
      } catch (err) {
        if (!cancelled) {
          setActionError(err.message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchStaff();

    return () => {
      cancelled = true;
    };
  }, [mode]);

  function handleCreateChange(event) {
    const { name, value } = event.target;

    setStaffForm((previousForm) => ({
      ...previousForm,
      [name]: value,
    }));
  }

  async function handleViewDetails(member) {
    setDetailsLoading(true);
    setActionError("");
    setActionSuccess("");

    try {
      const data = await apiRequest(`/api/users/${member.id}`);

      setSelectedStaff(data);
      setEditUsername(data.username || "");
      setNewPassword("");

      onNavigate("staff-details");
    } catch (err) {
      setActionError(err.message);
    } finally {
      setDetailsLoading(false);
    }
  }

  function openStaffPage(page) {
    if (!selectedStaff) return;

    setEditUsername(selectedStaff.username || "");
    setNewPassword("");
    setActionError("");
    setActionSuccess("");

    onNavigate(page);
  }

  async function handleEdit(event) {
    event.preventDefault();

    if (!selectedStaff) return;

    setActionError("");
    setActionSuccess("");

    try {
      const updated = await apiRequest(
        `/api/users/${selectedStaff.id}`,
        {
          method: "PUT",
          body: JSON.stringify({
            username: editUsername.trim(),
          }),
        }
      );

      const updatedStaff = {
        ...selectedStaff,
        ...(updated || {}),
        username: editUsername.trim(),
      };

      setSelectedStaff(updatedStaff);
      setActionSuccess("Staff account updated successfully.");

      await loadStaff();
    } catch (err) {
      setActionError(err.message);
    }
  }

  async function handleResetPassword(event) {
    event.preventDefault();

    if (!selectedStaff) return;

    setActionError("");
    setActionSuccess("");

    try {
      await apiRequest(
        `/api/users/${selectedStaff.id}/password`,
        {
          method: "PUT",
          body: JSON.stringify({
            newPassword,
          }),
        }
      );

      setNewPassword("");
      setActionSuccess("Staff password reset successfully.");
    } catch (err) {
      setActionError(err.message);
    }
  }

  async function handleToggleStatus(member) {
    const nextStatus = !member.active;

    const confirmed = window.confirm(
      `Are you sure you want to ${
        nextStatus ? "activate" : "deactivate"
      } ${member.username}?`
    );

    if (!confirmed) return;

    setActionError("");
    setActionSuccess("");

    try {
      await apiRequest(
        `/api/users/${member.id}/status?active=${nextStatus}`,
        {
          method: "PATCH",
        }
      );

      setActionSuccess(
        `${member.username} has been ${
          nextStatus ? "activated" : "deactivated"
        } successfully.`
      );

      if (selectedStaff?.id === member.id) {
        setSelectedStaff((previous) => ({
          ...previous,
          active: nextStatus,
        }));
      }

      await loadStaff();
    } catch (err) {
      setActionError(err.message);
    }
  }

  function renderStaffList() {
    return (
      <div className="table-wrapper">
        <table className="assets-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Username</th>
              <th>Role</th>
              <th>Account Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {staffList.map((member) => (
              <tr key={member.id}>
                <td>{member.id}</td>
                <td>{member.username}</td>
                <td>{member.role}</td>
                <td>
                  <span
                    className={
                      member.active === false
                        ? "status-badge status-maintenance"
                        : "status-badge status-available"
                    }
                  >
                    {member.active === false ? "Inactive" : "Active"}
                  </span>
                </td>
                <td>
                  <button
                    type="button"
                    className="secondary-button"
                    onClick={() => handleViewDetails(member)}
                    disabled={detailsLoading}
                  >
                    View Details
                  </button>
                </td>
              </tr>
            ))}

            {staffList.length === 0 && (
              <tr>
                <td colSpan="5">
                  {loading
                    ? "Loading staff accounts..."
                    : "No staff members found."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    );
  }

  function renderBackButton() {
    return (
      <button
        type="button"
        className="secondary-button"
        onClick={() => onNavigate("staff-details")}
      >
        Back to Staff Details
      </button>
    );
  }

  return (
    <section id="staff" className="panel">
      {actionError && (
        <div className="alert alert-error">{actionError}</div>
      )}

      {error && mode === "staff-create" && (
        <div className="alert alert-error">{error}</div>
      )}

      {actionSuccess && (
        <div className="alert alert-success">{actionSuccess}</div>
      )}

      {/* DISPLAY ALL STAFF */}
      {mode === "staff-list" && (
        <>
          <PageHeading
            title="All Staff Members"
            description="View all registered staff accounts. Select a username to view account details."
          />

          <div className="section-heading">
            <p>{staffList.length} staff account(s)</p>

            <button
              type="button"
              className="secondary-button"
              onClick={loadStaff}
              disabled={loading}
            >
              {loading ? "Loading..." : "Refresh"}
            </button>
          </div>

          {renderStaffList()}

          {detailsLoading && (
            <p className="muted">Loading staff account details...</p>
          )}
        </>
      )}

      {/* CREATE STAFF ACCOUNT */}
      {mode === "staff-create" && (
        <>
          <PageHeading
            title="Create Staff Account"
            description="Register a new staff member in the system."
          />

          <form className="form-grid" onSubmit={onSubmit}>
            <div className="form-group">
              <label htmlFor="staff-username">Username</label>
              <input
                id="staff-username"
                type="text"
                name="username"
                value={staffForm.username || ""}
                onChange={handleCreateChange}
                placeholder="Enter username"
                minLength={3}
                maxLength={50}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="staff-password">Password</label>
              <input
                id="staff-password"
                type="password"
                name="password"
                value={staffForm.password || ""}
                onChange={handleCreateChange}
                placeholder="Enter password"
                minLength={12}
                maxLength={72}
                required
              />
            </div>

            <button type="submit" className="primary-button">
              Create Staff Account
            </button>
          </form>
        </>
      )}

      {/* STAFF ACCOUNT DETAILS */}
      {mode === "staff-details" && (
        <>
          <PageHeading
            title="Staff Account Details"
            description="Review the selected staff member's account information and manage their account."
          />

          {!selectedStaff ? (
            <div className="alert alert-error">
              Please select a staff member from Display All Staff first.

              <button
                type="button"
                className="secondary-button"
                onClick={() => onNavigate("staff-list")}
              >
                Go to Staff List
              </button>
            </div>
          ) : (
            <div className="staff-details">
              <div className="section-heading">
                <div>
                  <h3>Account Information</h3>
                  <p>Staff account ID: {selectedStaff.id}</p>
                </div>
              </div>

              <div className="table-wrapper staff-details-table">
                <table className="assets-table">
                  <tbody>
                    <tr>
                      <th>Staff ID</th>
                      <td>{selectedStaff.id}</td>
                    </tr>
                    <tr>
                      <th>Username</th>
                      <td>{selectedStaff.username}</td>
                    </tr>
                    <tr>
                      <th>Role</th>
                      <td>{selectedStaff.role}</td>
                    </tr>
                    <tr>
                      <th>Account Status</th>
                      <td>
                        <span
                          className={
                            selectedStaff.active === false
                              ? "status-badge status-maintenance"
                              : "status-badge status-available"
                          }
                        >
                          {selectedStaff.active === false
                            ? "Inactive"
                            : "Active"}
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="staff-actions">
                <button
                  type="button"
                  className="primary-button"
                  onClick={() => openStaffPage("staff-edit")}
                >
                  Edit Account
                </button>

                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => openStaffPage("staff-password")}
                >
                  Reset Password
                </button>

                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => onNavigate("staff-list")}
                >
                  Back to Staff List
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {/* EDIT STAFF ACCOUNT */}
      {mode === "staff-edit" && (
        <>
          <PageHeading
            title="Edit Staff Account"
            description="Update the username of the selected staff member."
          />

          {!selectedStaff ? (
            <div className="alert alert-error">
              Select a staff member from Display All Staff first.

              <button
                type="button"
                className="secondary-button"
                onClick={() => onNavigate("staff-list")}
              >
                Go to Staff List
              </button>
            </div>
          ) : (
            <>
              <p>
                Editing account for:{" "}
                <strong>{selectedStaff.username}</strong>
              </p>

              <form className="form-grid" onSubmit={handleEdit}>
                <div className="form-group">
                  <label htmlFor="edit-staff-username">
                    Username
                  </label>

                  <input
                    id="edit-staff-username"
                    type="text"
                    value={editUsername}
                    onChange={(event) =>
                      setEditUsername(event.target.value)
                    }
                    minLength={3}
                    maxLength={50}
                    required
                  />
                </div>

                <div className="staff-actions">
                  <button type="submit" className="primary-button">
                    Save Changes
                  </button>

                  {renderBackButton()}
                </div>
              </form>
            </>
          )}
        </>
      )}

      {/* RESET STAFF PASSWORD */}
      {mode === "staff-password" && (
        <>
          <PageHeading
            title="Reset Staff Password"
            description="Set a new password for the selected staff account."
          />

          {!selectedStaff ? (
            <div className="alert alert-error">
              Select a staff member from Display All Staff first.

              <button
                type="button"
                className="secondary-button"
                onClick={() => onNavigate("staff-list")}
              >
                Go to Staff List
              </button>
            </div>
          ) : (
            <>
              <p>
                Resetting password for:{" "}
                <strong>{selectedStaff.username}</strong>
              </p>

              <form
                className="form-grid"
                onSubmit={handleResetPassword}
              >
                <div className="form-group">
                  <label htmlFor="reset-staff-password">
                    New Password
                  </label>

                  <input
                    id="reset-staff-password"
                    type="password"
                    value={newPassword}
                    onChange={(event) =>
                      setNewPassword(event.target.value)
                    }
                    placeholder="Enter new password"
                    minLength={12}
                    maxLength={72}
                    required
                  />
                </div>

                <div className="staff-actions">
                  <button type="submit" className="primary-button">
                    Reset Password
                  </button>

                  {renderBackButton()}
                </div>
              </form>
            </>
          )}
        </>
      )}

      {/* ACTIVATE / DEACTIVATE STAFF */}
      {mode === "staff-status" && (
        <>
          <PageHeading
            title="Staff Account Status"
            description="Manage staff access by activating or deactivating accounts."
          />

          <div className="section-heading">
            <p>{staffList.length} staff account(s)</p>

            <button
              type="button"
              className="secondary-button"
              onClick={loadStaff}
              disabled={loading}
            >
              {loading ? "Loading..." : "Refresh"}
            </button>
          </div>

          <div className="table-wrapper">
            <table className="assets-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Username</th>
                  <th>Role</th>
                  <th>Account Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {staffList.map((member) => (
                  <tr key={member.id}>
                    <td>{member.id}</td>
                    <td>{member.username}</td>
                    <td>{member.role}</td>
                    <td>
                      <span
                        className={
                          member.active === false
                            ? "status-badge status-maintenance"
                            : "status-badge status-available"
                        }
                      >
                        {member.active === false
                          ? "Inactive"
                          : "Active"}
                      </span>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="secondary-button"
                        onClick={() => handleToggleStatus(member)}
                      >
                        {member.active === false
                          ? "Activate"
                          : "Deactivate"}
                      </button>
                    </td>
                  </tr>
                ))}

                {staffList.length === 0 && (
                  <tr>
                    <td colSpan="5">
                      {loading
                        ? "Loading staff accounts..."
                        : "No staff members found."}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  );
}

export default StaffManagement;
