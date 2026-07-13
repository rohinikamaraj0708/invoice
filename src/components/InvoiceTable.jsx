function InvoiceTable({
  invoiceItems,
  setInvoiceItems,
  taxRates,
}) {

  const calculateItemTotal = (qty, price) => {
    return Number(qty) * Number(price);
  };
const autoDetectCategory = (description) => {
  const text = description.toLowerCase();

  if (
    text.includes("cement") ||
    text.includes("steel")
  ) {
    return "materials";
  }

  if (
    text.includes("consulting") ||
    text.includes("service")
  ) {
    return "services";
  }

  return "general";
};
  const handleChange = (id, field, value) => {

  setInvoiceItems(
    invoiceItems.map((item) => {

      if (item.id !== id) return item;

      if (field === "description") {

        const detectedCategory = autoDetectCategory(value);

        return {
          ...item,
          description: value,
          category: detectedCategory,
          autoDetected: true,
        };
      }

      return {
        ...item,
        [field]:
          field === "category"
            ? value
            : Number(value),
      };

    })
  );
};

  const addNewItem = () => {

    setInvoiceItems([
      ...invoiceItems,
      {
        id: Date.now(),
        description: "",
        quantity: 1,
        price: 0,
        category: "general",
        autoDetected: false,
      },
    ]);

  };

  const removeItem = (id) => {

    setInvoiceItems(
      invoiceItems.filter((item) => item.id !== id)
    );

  };

  return (
    <div className="invoice-table">

      <h2>Invoice Items</h2>

      <table>

        <thead>

          <tr>
            <th>Description</th>
            <th>Category</th>
            <th>Qty</th>
            <th>Price</th>
            <th>Total</th>
            <th>Action</th>
          </tr>

        </thead>

        <tbody>

          {invoiceItems.map((item) => (

            <tr key={item.id}>

              <td>
                <input
                  type="text"
                  value={item.description}
                  onChange={(e) =>
                    handleChange(
                      item.id,
                      "description",
                      e.target.value
                    )
                  }
                />
              </td>

              <td>

                <select
                  value={item.category}
                  onChange={(e) =>
                    handleChange(
                      item.id,
                      "category",
                      e.target.value
                    )
                  }
                >

                  {Object.keys(taxRates).map((category) => (

                    <option
                      key={category}
                      value={category}
                    >
                      {category}
                    </option>

                  ))}

                </select>
                {item.autoDetected && (
            <small
                style={{
                color: "green",
                display: "block",
                marginTop: "5px",
                }}
            >
                Auto Detected
            </small>
            )}

              </td>

              <td>

                <input
                  type="number"
                  value={item.quantity}
                  onChange={(e) =>
                    handleChange(
                      item.id,
                      "quantity",
                      e.target.value
                    )
                  }
                />

              </td>

              <td>

                <input
                  type="number"
                  value={item.price}
                  onChange={(e) =>
                    handleChange(
                      item.id,
                      "price",
                      e.target.value
                    )
                  }
                />

              </td>

              <td>
                ₹
                {calculateItemTotal(
                  item.quantity,
                  item.price
                ).toFixed(2)}
              </td>

              <td>

                <button
                  className="remove-btn"
                  onClick={() => removeItem(item.id)}
                >
                  Remove
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

      <button
        className="add-btn"
        onClick={addNewItem}
      >
        Add New Item
      </button>

    </div>
  );
}

export default InvoiceTable;