
import Detail from "./Detail";

import {
  formatDate,
  getAssignedUsername,
  getAssetStatus,
  getCategoryName,
} from "../utils/assetUtils";

function AssetDetails({ asset, categories, onClose }) {
  if (!asset) {
    return null;
  }

  return (
    <section className="panel asset-details">
      <div className="section-heading">
        <div>
          <h2>Asset Details</h2>
          <p>Complete information about the selected asset.</p>
        </div>

        <button
          type="button"
          className="secondary-button"
          onClick={onClose}
        >
          Close
        </button>
      </div>

      <dl className="details-grid">
        <Detail
          label="Asset ID"
          value={asset.id}
        />

        <Detail
          label="Asset Name"
          value={asset.name}
        />

        <Detail
          label="Serial Number"
          value={asset.serialNumber}
        />

        <Detail
          label="Category"
          value={getCategoryName(asset, categories)}
        />

        <Detail
          label="Status"
          value={getAssetStatus(asset)}
        />

        <Detail
          label="Assigned To"
          value={getAssignedUsername(asset)}
        />

        <Detail
          label="Description"
          value={asset.description}
        />

        <Detail
          label="Created At"
          value={formatDate(asset.createdAt)}
        />
      </dl>
    </section>
  );
}

export default AssetDetails;
