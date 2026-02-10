import html2pdf from 'html2pdf.js';

export const downloadInvoice = (invoiceData) => {
  const {
    id,
    date,
    billTo,
    shipTo,
    items,
    subtotal,
    tax,
    total,
    storeName = "ShopKart",
    storeAddress = "123 E-Commerce St, Tech City, IN 560001",
    storeEmail = "support@shopkart.com",
    storePhone = "+91 98765 43210"
  } = invoiceData;

  const invoiceHTML = `
    <div id="invoice-template" style="width: 800px; padding: 40px; background: white; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; color: #333;">
      <div style="display: flex; justify-content: space-between; margin-bottom: 40px; border-bottom: 2px solid #f3f4f6; padding-bottom: 20px;">
        <div class="company-details">
          <h1 style="color: #2563eb; margin: 0; font-size: 28px;">${storeName}</h1>
          <div style="font-size: 13px; color: #6b7280; margin-top: 5px;">
            ${storeAddress}<br>
            ${storeEmail} | ${storePhone}
          </div>
        </div>
        <div class="invoice-meta" style="text-align: right;">
          <h2 style="margin: 0; color: #374151; font-size: 24px;">INVOICE</h2>
          <div style="margin-top: 5px; font-size: 14px; color: #6b7280;"><strong>#${id}</strong></div>
          <div style="margin-top: 5px; font-size: 14px; color: #6b7280;">Date: ${date}</div>
        </div>
      </div>

      <div style="display: flex; justify-content: space-between; margin-bottom: 40px; gap: 40px;">
        <div style="flex: 1;">
          <h3 style="font-size: 14px; text-transform: uppercase; color: #6b7280; margin-bottom: 10px; border-bottom: 1px solid #eee; padding-bottom: 5px;">Bill To</h3>
          <p style="margin: 0; font-size: 14px;">${billTo.name}</p>
          <p style="margin: 0; font-size: 14px;">${billTo.address}</p>
          <p style="margin: 0; font-size: 14px;">${billTo.email || ''}</p>
        </div>
        <div style="flex: 1;">
          <h3 style="font-size: 14px; text-transform: uppercase; color: #6b7280; margin-bottom: 10px; border-bottom: 1px solid #eee; padding-bottom: 5px;">Ship To</h3>
          <p style="margin: 0; font-size: 14px;">${shipTo.name}</p>
          <p style="margin: 0; font-size: 14px;">${shipTo.address}</p>
        </div>
      </div>

      <table style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
        <thead>
          <tr>
            <th style="text-align: left; padding: 12px; background-color: #f9fafb; font-size: 12px; text-transform: uppercase; color: #4b5563; border-bottom: 1px solid #e5e7eb; width: 50%;">Item Description</th>
            <th style="text-align: right; padding: 12px; background-color: #f9fafb; font-size: 12px; text-transform: uppercase; color: #4b5563; border-bottom: 1px solid #e5e7eb;">Price</th>
            <th style="text-align: right; padding: 12px; background-color: #f9fafb; font-size: 12px; text-transform: uppercase; color: #4b5563; border-bottom: 1px solid #e5e7eb;">Qty</th>
            <th style="text-align: right; padding: 12px; background-color: #f9fafb; font-size: 12px; text-transform: uppercase; color: #4b5563; border-bottom: 1px solid #e5e7eb;">Total</th>
          </tr>
        </thead>
        <tbody>
          ${items.map(item => `
            <tr>
              <td style="padding: 12px; border-bottom: 1px solid #f3f4f6; font-size: 14px;">
                <strong>${item.name}</strong>
                ${item.sku ? `<br><small style="color: #9ca3af">SKU: ${item.sku}</small>` : ''}
              </td>
              <td style="text-align: right; padding: 12px; border-bottom: 1px solid #f3f4f6; font-size: 14px;">₹${item.price.toLocaleString()}</td>
              <td style="text-align: right; padding: 12px; border-bottom: 1px solid #f3f4f6; font-size: 14px;">${item.quantity}</td>
              <td style="text-align: right; padding: 12px; border-bottom: 1px solid #f3f4f6; font-size: 14px;">₹${item.total.toLocaleString()}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>

      <div style="margin-left: auto; width: 300px;">
        <div style="display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #eee; font-size: 14px;">
          <span>Subtotal</span>
          <span>₹${subtotal.toLocaleString()}</span>
        </div>
        <div style="display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #eee; font-size: 14px;">
          <span>Tax (GST 18%)</span>
          <span>₹${tax.toLocaleString()}</span>
        </div>
        <div style="display: flex; justify-content: space-between; border-bottom: none; font-weight: bold; font-size: 18px; color: #111; border-top: 2px solid #e5e7eb; margin-top: 5px; padding-top: 10px;">
          <span>Total</span>
          <span>₹${total.toLocaleString()}</span>
        </div>
      </div>

      <div style="margin-top: 60px; text-align: center; font-size: 12px; color: #9ca3af; border-top: 1px solid #f3f4f6; padding-top: 20px;">
        <p>Thank you for your business!</p>
        <p>This is a computer-generated invoice and does not require a signature.</p>
      </div>
    </div>
  `;

  // Create a temporary container
  const element = document.createElement('div');
  element.innerHTML = invoiceHTML;
  document.body.appendChild(element);

  const opt = {
    margin: 10,
    filename: `Invoice-${id}.pdf`,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
  };

  // Generate PDF
  html2pdf().from(element.firstChild).set(opt).save().then(() => {
    document.body.removeChild(element);
  });
};
