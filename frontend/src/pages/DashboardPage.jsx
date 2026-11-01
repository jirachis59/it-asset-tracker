
import StatCard from "../components/StatCard";
import AssetTable from "../components/AssetTable";
import AssetForm from "../components/AssetForm";
import AssignAssetForm from "../components/AssignAssetForm";
import StaffManagement from "../components/StaffManagement";
import AssetDetails from "../components/AssetDetails";

import { getAssetStatus } from "../utils/assetUtils";

function DashboardPage({
  activeSection,
  onNavigate,
  user,
  assets,
  categories,
  staff,
  isAdmin,
  loading,
  error,
  success,
  staffError,

  assetForm,
  setAssetForm,
  handleCreateAsset,

  staffForm,
  setStaffForm,
  handleCreateStaff,

  assignForm,
  setAssignForm,
  handleAssignAsset,

  searchTerm,
  setSearchTerm,
  statusFilter,
  setStatusFilter,
  categoryFilter,
  setCategoryFilter,
  clearFilters,

  selectedAsset,
  setSelectedAsset,
  handleReturnAsset,
  handleDeleteAsset,
}) {
  const totalAssets = assets.length;

  const availableAssets = assets.filter(
    (asset) => getAssetStatus(asset) === "AVAILABLE"
  ).length;

  const assignedAssets = assets.filter(
    (asset) => getAssetStatus(asset) === "ASSIGNED"
  ).length;

  const maintenanceAssets = assets.filter(
    (asset) => getAssetStatus(asset) === "MAINTENANCE"
  ).length;

  const filteredAssets = assets.filter((asset) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      (asset.name || "").toLowerCase().includes(search) ||
      (asset.serialNumber || "").toLowerCase().includes(search) ||
      (asset.assignedToUsername || "").toLowerCase().includes(search);

    const matchesStatus =
      statusFilter === "ALL" ||
      getAssetStatus(asset) === statusFilter;

    const matchesCategory =
      categoryFilter === "ALL" ||
      String(asset.categoryId ?? asset.category?.id) ===
        String(categoryFilter);

    return matchesSearch && matchesStatus && matchesCategory;
  });

  return (
    <main className="main-content">

      {/* GLOBAL MESSAGES */}

      {error && (
        <div className="alert alert-error">
          {error}
        </div>
      )}

      {success && (
        <div className="alert alert-success">
          {success}
        </div>
      )}

      {loading && (
        <p className="muted">Loading dashboard data...</p>
      )}

      {/* DASHBOARD */}

      {activeSection === "dashboard" && (
        <>
          <section id="dashboard" className="page-heading">
            <div>
              <h2>Dashboard</h2>
              <p>
                Welcome, {user.username}. Here is your asset overview.
              </p>
            </div>
          </section>

          <section className="stats-grid">
            <StatCard
              title="Total Assets"
              value={totalAssets}
              tone="blue"
            />

            <StatCard
              title="Available"
              value={availableAssets}
              tone="green"
            />

            <StatCard
              title="Assigned"
              value={assignedAssets}
              tone="purple"
            />

            <StatCard
              title="Maintenance"
              value={maintenanceAssets}
              tone="orange"
            />
          </section>
        </>
      )}

      {/* ASSET MANAGEMENT */}

      {activeSection === "assets" && (
        <>
          <section className="page-heading">
            <div>
              <h2>Asset Management</h2>
              <p>Create, search and manage your IT assets.</p>
            </div>
          </section>

          {isAdmin && (
            <AssetForm
              assetForm={assetForm}
              setAssetForm={setAssetForm}
              categories={categories}
              onSubmit={handleCreateAsset}
            />
          )}

          <section id="assets" className="panel">
            <div className="panel-heading">
              <div>
                <h2>Asset Inventory</h2>
                <p>
                  Showing {filteredAssets.length} of {totalAssets} assets.
                </p>
              </div>
            </div>

            <div className="asset-filters">
              <div className="form-group">
                <label htmlFor="asset-search">Search</label>
                <input
                  id="asset-search"
                  type="search"
                  placeholder="Search assets..."
                  value={searchTerm}
                  onChange={(event) =>
                    setSearchTerm(event.target.value)
                  }
                />
              </div>

              <div className="form-group">
                <label htmlFor="status-filter">Status</label>
                <select
                  id="status-filter"
                  value={statusFilter}
                  onChange={(event) =>
                    setStatusFilter(event.target.value)
                  }
                >
                  <option value="ALL">All statuses</option>
                  <option value="AVAILABLE">Available</option>
                  <option value="ASSIGNED">Assigned</option>
                  <option value="MAINTENANCE">Maintenance</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="category-filter">Category</label>
                <select
                  id="category-filter"
                  value={categoryFilter}
                  onChange={(event) =>
                    setCategoryFilter(event.target.value)
                  }
                >
                  <option value="ALL">All categories</option>

                  {categories.map((category) => (
                    <option
                      key={category.id}
                      value={category.id}
                    >
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                className="secondary-button"
                onClick={clearFilters}
              >
                Clear Filters
              </button>
            </div>

            <AssetTable
              assets={filteredAssets}
              categories={categories}
              isAdmin={isAdmin}
              onViewDetails={setSelectedAsset}
              onReturn={handleReturnAsset}
              onDelete={handleDeleteAsset}
            />
          </section>

          <AssetDetails
            asset={selectedAsset}
            categories={categories}
            onClose={() => setSelectedAsset(null)}
          />
        </>
      )}

      {/* STAFF MANAGEMENT - SEVEN SEPARATE VIEWS */}

      {activeSection?.startsWith("staff") && isAdmin && (
        <section className="staff-page">
          <StaffManagement
            mode={activeSection}
            onNavigate={onNavigate}
            staff={staff}
            staffForm={staffForm}
            setStaffForm={setStaffForm}
            onSubmit={handleCreateStaff}
            error={staffError}
          />
        </section>
      )}

      {/* ASSIGN ASSET */}

      {activeSection === "assign" && isAdmin && (
        <>
          <section className="page-heading">
            <div>
              <h2>Assign Asset</h2>
              <p>
                Assign available IT assets to staff members.
              </p>
            </div>
          </section>

          <AssignAssetForm
            assets={assets}
            staff={staff}
            assignForm={assignForm}
            setAssignForm={setAssignForm}
            onSubmit={handleAssignAsset}
          />
        </>
      )}

    </main>
  );
}

export default DashboardPage;
