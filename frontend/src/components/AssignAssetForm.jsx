
import { getAssetStatus } from "../utils/assetUtils";

function AssignAssetForm({
  assets,
  staff,
  assignForm,
  setAssignForm,
  onSubmit,
}) {
  const availableAssets = assets.filter(
    (asset) => getAssetStatus(asset) === "AVAILABLE"
  );

  const availableStaff = staff.filter(
    (member) => member.role === "STAFF"
  );

  function handleChange(event) {
    const { name, value } = event.target;

    setAssignForm((previousForm) => ({
      ...previousForm,
      [name]: value,
    }));
  }

  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <h2>Assign Asset</h2>
          <p>Assign an available asset to a staff member.</p>
        </div>
      </div>

      <form className="form-grid" onSubmit={onSubmit}>
        <div className="form-group">
          <label htmlFor="assign-asset">Available Asset</label>

          <select
            id="assign-asset"
            name="assetId"
            value={assignForm.assetId}
            onChange={handleChange}
            required
          >
            <option value="">Select asset</option>

            {availableAssets.map((asset) => (
              <option key={asset.id} value={asset.id}>
                {asset.name} — {asset.serialNumber}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="assign-staff">Staff Member</label>

          <select
            id="assign-staff"
            name="userId"
            value={assignForm.userId}
            onChange={handleChange}
            required
          >
            <option value="">Select staff</option>

            {availableStaff.map((member) => (
              <option key={member.id} value={member.id}>
                {member.username}
              </option>
            ))}
          </select>
        </div>

        <div className="form-actions">
          <button
            type="submit"
            className="primary-button"
            disabled={
              availableAssets.length === 0 ||
              availableStaff.length === 0
            }
          >
            Assign Asset
          </button>
        </div>

        {availableAssets.length === 0 && (
          <p className="muted">
            No available assets to assign.
          </p>
        )}

        {availableStaff.length === 0 && (
          <p className="muted">
            No staff members are available.
          </p>
        )}
      </form>
    </section>
  );
}

export default AssignAssetForm;
