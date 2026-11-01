
function AssetForm({
  assetForm,
  setAssetForm,
  categories,
  onSubmit,
}) {
  function handleChange(event) {
    const { name, value } = event.target;

    setAssetForm((previousForm) => ({
      ...previousForm,
      [name]: value,
    }));
  }

  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <h2>Add New Asset</h2>
          <p>Register a new organizational asset.</p>
        </div>
      </div>

      <form className="form-grid" onSubmit={onSubmit}>
        <div className="form-group">
          <label htmlFor="asset-name">Asset Name</label>
          <input
            id="asset-name"
            name="name"
            type="text"
            value={assetForm.name}
            onChange={handleChange}
            placeholder="Enter asset name"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="asset-serial">Serial Number</label>
          <input
            id="asset-serial"
            name="serialNumber"
            type="text"
            value={assetForm.serialNumber}
            onChange={handleChange}
            placeholder="Enter serial number"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="asset-category">Category</label>
          <select
            id="asset-category"
            name="categoryId"
            value={assetForm.categoryId}
            onChange={handleChange}
            required
          >
            <option value="">Select category</option>

            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="asset-description">Description</label>
          <textarea
            id="asset-description"
            name="description"
            value={assetForm.description}
            onChange={handleChange}
            placeholder="Enter asset description (optional)"
            rows="3"
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="primary-button">
            Create Asset
          </button>
        </div>
      </form>
    </section>
  );
}

export default AssetForm;
