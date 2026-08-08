return (
  <>
    <div className="complaint-form-grid">

      <div className="form-group">
        <label>Complaint Source</label>
        <input value={complaintData?.source || ""} readOnly />
      </div>

      <div className="form-group">
        <label>Customer Name</label>
        <input value={complaintData?.customer || ""} readOnly />
      </div>

      <div className="form-group">
        <label>Product Name</label>
        <input value={complaintData?.product || ""} readOnly />
      </div>

      <div className="form-group">
        <label>Product Strength / Grade</label>
        <input value={complaintData?.strength || ""} readOnly />
      </div>

      <div className="form-group">
        <label>Batch / Lot Number</label>
        <input value={complaintData?.batch || ""} readOnly />
      </div>

      <div className="form-group">
        <label>Quantity Affected</label>
        <input value={complaintData?.quantity || ""} readOnly />
      </div>

      <div className="form-group">
        <label>Manufacturing Date</label>
        <input
          type="date"
          value={complaintData?.manufacturing_date || ""}
          readOnly
        />
      </div>

      <div className="form-group">
        <label>Expiry Date</label>
        <input
          type="date"
          value={complaintData?.expiry_date || ""}
          readOnly
        />
      </div>

      <div className="form-group">
        <label>Complaint Type</label>
        <input value={complaintData?.type || ""} readOnly />
      </div>

      <div className="form-group">
        <label>Complaint Date</label>
        <input
          type="date"
          value={complaintData?.date || ""}
          readOnly
        />
      </div>

    </div>

    <div className="description-section">
      <label>Complaint Description</label>

      <textarea
        rows="5"
        value={complaintData?.description || ""}
        readOnly
      />
    </div>

    <div className="decision-grid">

      <div className="form-group">
        <label>Initial Severity</label>

        <select value={complaintData?.severity || "Low"} readOnly>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
      </div>

      <div className="form-group">
        <label>Priority</label>

        <select value={complaintData?.priority || "Low"} readOnly>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
      </div>

    </div>

    <div className="form-actions">
      <button className="reset-btn">
        Reset Form
      </button>

      <button className="save-btn">
        Save Complaint
      </button>
    </div>
  </>
);