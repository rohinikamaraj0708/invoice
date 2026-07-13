import { useState, useEffect } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import InvoiceForm from "./components/InvoiceForm";
import InvoiceTable from "./components/InvoiceTable";
import Totals from "./components/Totals";
import InvoiceSummary from "./components/InvoiceSummary";
import "./App.css";

function App() {

  const taxRates = {
    general: 0.18,
    materials: 0.28,
    services: 0.12,
  };

  const [invoiceNumber, setInvoiceNumber] = useState("INV-001");
  const [invoiceDate, setInvoiceDate] = useState("");
  const [clientName, setClientName] = useState("");
  const [clientAddress, setClientAddress] = useState("");

  const [invoiceItems, setInvoiceItems] = useState([
    {
      id: 1,
      description: "",
      quantity: 1,
      price: 0,
      category: "general",
      autoDetected: false,
    },
  ]);

  const [subtotal, setSubtotal] = useState(0);
  const [totalGST, setTotalGST] = useState(0);
  const [grandTotal, setGrandTotal] = useState(0);
  useEffect(() => {
  let sub = 0;
  let gst = 0;

  invoiceItems.forEach((item) => {
    const itemTotal = Number(item.quantity) * Number(item.price);

    sub += itemTotal;

    gst += itemTotal * taxRates[item.category];
  });

  setSubtotal(sub);
  setTotalGST(gst);
  setGrandTotal(sub + gst);

}, [invoiceItems]);

const generatePDF = () => {

  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text("Invoice Generator", 14, 20);

  doc.setFontSize(12);

  doc.text(`Invoice No : ${invoiceNumber}`,14,35);
  doc.text(`Date : ${invoiceDate}`,14,45);

  doc.text(`Client : ${clientName}`,14,60);
  doc.text(`Address : ${clientAddress}`,14,70);

  autoTable(doc,{
    startY:80,

    head:[
      [
        "Description",
        "Category",
        "Qty",
        "Price",
        "Total"
      ]
    ],

    body:invoiceItems.map(item=>[
      item.description,
      item.category,
      item.quantity,
      item.price,
      (item.quantity*item.price).toFixed(2)
    ])
  });

  const finalY=doc.lastAutoTable.finalY+15;

  doc.text(
    `Subtotal : ₹${subtotal.toFixed(2)}`,
    14,
    finalY
  );

  doc.text(
    `GST : ₹${totalGST.toFixed(2)}`,
    14,
    finalY+10
  );

  doc.text(
    `Grand Total : ₹${grandTotal.toFixed(2)}`,
    14,
    finalY+20
  );

  doc.save("invoice.pdf");

};

  return (
    <div className="invoice-container">

      <h1>Invoice Generator</h1>

      
      <InvoiceForm
          invoiceNumber={invoiceNumber}
          setInvoiceNumber={setInvoiceNumber}
          invoiceDate={invoiceDate}
          setInvoiceDate={setInvoiceDate}
          clientName={clientName}
          setClientName={setClientName}
          clientAddress={clientAddress}
          setClientAddress={setClientAddress}
    />

      <InvoiceTable
        invoiceItems={invoiceItems}
        setInvoiceItems={setInvoiceItems}
        taxRates={taxRates}
/>

     <Totals
      subtotal={subtotal}
      totalGST={totalGST}
      grandTotal={grandTotal}
/>
<button
  className="pdf-btn"
  onClick={generatePDF}
>
  Export as PDF
</button>

      <InvoiceSummary
      invoiceNumber={invoiceNumber}
      invoiceDate={invoiceDate}
      clientName={clientName}
      clientAddress={clientAddress}
      subtotal={subtotal}
      totalGST={totalGST}
      grandTotal={grandTotal}
    />

    </div>
  );
}

export default App;