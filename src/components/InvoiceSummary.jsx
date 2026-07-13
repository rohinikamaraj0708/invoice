function InvoiceSummary({
  invoiceNumber,
  invoiceDate,
  clientName,
  clientAddress,
  subtotal,
  totalGST,
  grandTotal,
}) {
  return (
    <div className="invoice-summary">
      <h2>Invoice Summary</h2>

      <div className="summary-row">
        <strong>Invoice Number</strong>
        <span>{invoiceNumber}</span>
      </div>

      <div className="summary-row">
        <strong>Invoice Date</strong>
        <span>{invoiceDate}</span>
      </div>

      <div className="summary-row">
        <strong>Client Name</strong>
        <span>{clientName}</span>
      </div>

      <div className="summary-row">
        <strong>Client Address</strong>
        <span>{clientAddress}</span>
      </div>

      <hr />

      <div className="summary-row">
        <strong>Subtotal</strong>
        <span>₹{subtotal.toFixed(2)}</span>
      </div>

      <div className="summary-row">
        <strong>Total GST</strong>
        <span>₹{totalGST.toFixed(2)}</span>
      </div>

      <div className="summary-row">
        <strong>Grand Total</strong>
        <span>₹{grandTotal.toFixed(2)}</span>
      </div>
    </div>
  );
}

export default InvoiceSummary;