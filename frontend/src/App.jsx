
import { useCallback, useEffect, useState } from "react";

import { apiRequest } from "./api/api";
import { getErrorMessage } from "./utils/assetUtils";

import useAuth from "./hooks/useAuth";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";

import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";

function App() {
  const {
    user,
    isAdmin,
    isAuthenticated,
    loginLoading,
    error: loginError,
    setError: setLoginError,
    login,
    logout,
  } = useAuth();

  const [loginForm, setLoginForm] = useState({
    username: "",
    password: "",
  });

  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const [activeSection, setActiveSection] = useState("dashboard");

  const [assets, setAssets] = useState([]);
  const [categories, setCategories] = useState([]);
  const [staff, setStaff] = useState([]);

  const [loading, setLoading] = useState(false);
  const [staffError, setStaffError] = useState("");

  const [assetForm, setAssetForm] = useState({
    name: "",
    serialNumber: "",
    categoryId: "",
    description: "",
  });

  const [staffForm, setStaffForm] = useState({
    username: "",
    password: "",
  });

  const [assignForm, setAssignForm] = useState({
    assetId: "",
    userId: "",
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [categoryFilter, setCategoryFilter] = useState("ALL");

  const [selectedAsset, setSelectedAsset] = useState(null);

  // Login
  async function handleLogin(event) {
    event.preventDefault();

    setSuccess("");
    setError("");
    setLoginError("");

    const loggedIn = await login(loginForm);

    if (loggedIn) {
      setLoginForm({
        username: "",
        password: "",
      });

      setActiveSection("dashboard");
      setSuccess("Login successful.");
    }
  }

  // Logout
  async function handleLogout() {
    await logout();

    setAssets([]);
    setCategories([]);
    setStaff([]);
    setSelectedAsset(null);
    setActiveSection("dashboard");

    setError("");
    setSuccess("");
    setStaffError("");
  }

  // Load assets
  const loadAssets = useCallback(async () => {
    try {
      const data = await apiRequest("/api/assets");

      setAssets(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }, []);

  // Load staff
  const loadStaff = useCallback(async () => {
    if (!isAdmin) return;

    try {
      const data = await apiRequest("/api/users");

      setStaff(Array.isArray(data) ? data : []);
      setStaffError("");
    } catch (err) {
      setStaffError(getErrorMessage(err));
    }
  }, [isAdmin]);

  // Load dashboard data after login
  useEffect(() => {
    if (!isAuthenticated) return;

    let cancelled = false;

    async function loadDashboard() {
      setLoading(true);
      setError("");

      try {
        const assetData = await apiRequest("/api/assets");

        if (cancelled) return;

        setAssets(Array.isArray(assetData) ? assetData : []);

        const categoryData = await apiRequest("/api/categories");

        if (cancelled) return;

        setCategories(
          Array.isArray(categoryData) ? categoryData : []
        );

        if (isAdmin) {
          try {
            const staffData = await apiRequest("/api/users");

            if (cancelled) return;

            setStaff(
              Array.isArray(staffData) ? staffData : []
            );

            setStaffError("");
          } catch (err) {
            if (!cancelled) {
              setStaffError(getErrorMessage(err));
            }
          }
        } else {
          setStaff([]);
        }
      } catch (err) {
        if (!cancelled) {
          setError(getErrorMessage(err));
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadDashboard();

    return () => {
      cancelled = true;
    };
  }, [isAuthenticated, isAdmin]);

  // Create asset
  async function handleCreateAsset(event) {
    event.preventDefault();

    setError("");
    setSuccess("");

    try {
      const payload = {
        name: assetForm.name,
        serialNumber: assetForm.serialNumber,
        categoryId: Number(assetForm.categoryId),
        description: assetForm.description,
      };

      await apiRequest("/api/assets", {
        method: "POST",
        body: JSON.stringify(payload),
      });

      setAssetForm({
        name: "",
        serialNumber: "",
        categoryId: "",
        description: "",
      });

      setSuccess("Asset created successfully.");

      await loadAssets();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  // Create staff
  async function handleCreateStaff(event) {
    event.preventDefault();

    setStaffError("");
    setSuccess("");

    try {
      await apiRequest("/api/users", {
        method: "POST",
        body: JSON.stringify(staffForm),
      });

      setStaffForm({
        username: "",
        password: "",
      });

      setSuccess("Staff member created successfully.");

      await loadStaff();
    } catch (err) {
      setStaffError(getErrorMessage(err));
    }
  }

  // Assign asset
  async function handleAssignAsset(event) {
    event.preventDefault();

    setError("");
    setSuccess("");

    try {
      await apiRequest(
        `/api/assets/${assignForm.assetId}/assign/${assignForm.userId}`,
        {
          method: "PATCH",
        }
      );

      setAssignForm({
        assetId: "",
        userId: "",
      });

      setSuccess("Asset assigned successfully.");

      await loadAssets();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  // Return asset
  async function handleReturnAsset(assetId) {
    setError("");
    setSuccess("");

    try {
      await apiRequest(`/api/assets/${assetId}/return`, {
        method: "PATCH",
      });

      setSuccess("Asset returned successfully.");
      setSelectedAsset(null);

      await loadAssets();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  // Delete asset
  async function handleDeleteAsset(assetId) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this asset?"
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    try {
      await apiRequest(`/api/assets/${assetId}`, {
        method: "DELETE",
      });

      setSuccess("Asset deleted successfully.");
      setSelectedAsset(null);

      await loadAssets();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  // Login screen
  if (!isAuthenticated) {
    return (
      <LoginPage
        loginForm={loginForm}
        setLoginForm={setLoginForm}
        handleLogin={handleLogin}
        loginLoading={loginLoading}
        error={loginError || error}
        success={success}
      />
    );
  }

  // Main application layout
  return (
    <div className="app-layout">
      <Sidebar
        activeSection={activeSection}
        onNavigate={setActiveSection}
        isAdmin={isAdmin}
      />

      <div className="main-layout">
        <Header
          user={user}
          handleLogout={handleLogout}
        />

        <DashboardPage
          activeSection={activeSection}
          onNavigate={setActiveSection}
          user={user}
          assets={assets}
          categories={categories}
          staff={staff}
          isAdmin={isAdmin}
          loading={loading}
          error={error}
          success={success}
          staffError={staffError}
          assetForm={assetForm}
          setAssetForm={setAssetForm}
          handleCreateAsset={handleCreateAsset}
          staffForm={staffForm}
          setStaffForm={setStaffForm}
          handleCreateStaff={handleCreateStaff}
          assignForm={assignForm}
          setAssignForm={setAssignForm}
          handleAssignAsset={handleAssignAsset}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          categoryFilter={categoryFilter}
          setCategoryFilter={setCategoryFilter}
          clearFilters={() => {
            setSearchTerm("");
            setStatusFilter("ALL");
            setCategoryFilter("ALL");
          }}
          selectedAsset={selectedAsset}
          setSelectedAsset={setSelectedAsset}
          handleReturnAsset={handleReturnAsset}
          handleDeleteAsset={handleDeleteAsset}
        />

        <Footer />
      </div>
    </div>
  );
}

export default App;
