
import {
  getAssetStatus,
  getAssignedUsername,
  getCategoryName,
} from "../utils/assetUtils";

function AssetTable({
  assets,
  categories,
  isAdmin,
  onViewDetails,
  onReturn,
  onDelete,
}) {
  if (assets.length === 0) {
    return (
      <div className="empty-state">
        <strong>No assets found</strong>
        <p>There are no assets matching your search or filters.</p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="assets-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Asset Name</th>
            <th>Serial Number</th>
            <th>Category</th>
            <th>Status</th>
            <th>Assigned To</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {assets.map((asset) => {
            const status = getAssetStatus(asset);

            return (
              <tr key={asset.id}>
                <td>{asset.id}</td>
                <td>{asset.name}</td>
                <td>{asset.serialNumber}</td>

                <td>
                  {getCategoryName(asset, categories)}
                </td>

                <td>
                  <span
                    className={`status-badge status-${status.toLowerCase()}`}
                  >
                    {status}
                  </span>
                </td>

                <td>{getAssignedUsername(asset)}</td>

                <td>
                  <div className="asset-row-actions">
                    <button
                      type="button"
                      className="small-button"
                      onClick={() => onViewDetails(asset)}
                    >
                      Details
                    </button>

                    {isAdmin && status === "ASSIGNED" && (
                      <button
                        type="button"
                        className="small-button return-button"
                        onClick={() => onReturn(asset.id)}
                      >
                        Return
                      </button>
                    )}

                    {isAdmin && (
                      <button
                        type="button"
                        className="small-button delete-button"
                        onClick={() => onDelete(asset.id)}
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default AssetTable;
