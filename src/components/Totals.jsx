function Totals({
  subtotal,
  totalGST,
  grandTotal,
}) {

  return (

    <div className="totals-box">

      <h2>Invoice Totals</h2>

      <div className="total-row">
        <span>Subtotal</span>

        <strong>
          ₹{subtotal.toFixed(2)}
        </strong>
      </div>

      <div className="total-row">
        <span>Total GST</span>

        <strong>
          ₹{totalGST.toFixed(2)}
        </strong>
      </div>

      <hr />

      <div className="total-row">

        <span>Grand Total</span>

        <strong>
          ₹{grandTotal.toFixed(2)}
        </strong>

      </div>

    </div>

  );
}

export default Totals;