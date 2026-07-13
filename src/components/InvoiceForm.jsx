function InvoiceForm({
  invoiceNumber,
  setInvoiceNumber,
  invoiceDate,
  setInvoiceDate,
  clientName,
  setClientName,
  clientAddress,
  setClientAddress,
}) {
  return (
    <div className="invoice-form">

      <h2>Invoice Details</h2>

      <div className="row">

        <div className="form-group">
          <label>Invoice Number</label>

          <input
            type="text"
            value={invoiceNumber}
            onChange={(e) => setInvoiceNumber(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Invoice Date</label>

          <input
            type="date"
            value={invoiceDate}
            onChange={(e) => setInvoiceDate(e.target.value)}
          />
        </div>

      </div>

      <div className="form-group">
        <label>Client Name</label>

        <input
          type="text"
          placeholder="Enter Client Name"
          value={clientName}
          onChange={(e) => setClientName(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Client Address</label>

        <textarea
          rows="4"
          placeholder="Enter Client Address"
          value={clientAddress}
          onChange={(e) => setClientAddress(e.target.value)}
        ></textarea>
      </div>

    </div>
  );
}

export default InvoiceForm;