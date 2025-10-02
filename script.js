// Initialize jsPDF
const { jsPDF } = window.jspdf;

// DOM Elements
const darkModeToggle = document.getElementById('darkModeToggle');
const resetAllBtn = document.getElementById('resetAll');
const saveBrandingBtn = document.getElementById('saveBranding');
const companyLogoInput = document.getElementById('companyLogo');
const companyNameInput = document.getElementById('companyName');
const companyBusinessInput = document.getElementById('companyBusiness');
const companyAddressInput = document.getElementById('companyAddress');
const companyPhoneInput = document.getElementById('companyPhone');
const companyEmailInput = document.getElementById('companyEmail');
const invoiceNumberInput = document.getElementById('invoiceNumber');
const invoiceDateInput = document.getElementById('invoiceDate');
const dueDateInput = document.getElementById('dueDate');
const customerNameInput = document.getElementById('customerName');
const customerAddressInput = document.getElementById('customerAddress');
const customerPhoneInput = document.getElementById('customerPhone');
const customerEmailInput = document.getElementById('customerEmail');
const addItemBtn = document.getElementById('addItem');
const itemsContainer = document.querySelector('.items-container');
const discountInput = document.getElementById('discount');
const paymentLinkInput = document.getElementById('paymentLink');
const signatureInput = document.getElementById('signature');
const languageTopSelect = document.getElementById('languageTop');
const currencyTopSelect = document.getElementById('currencyTop');
const templateOptions = document.querySelectorAll('.template-option');
const colorOptions = document.querySelectorAll('.color-option');
const fontSelector = document.getElementById('fontSelector');
const downloadPDFBtn = document.getElementById('downloadPDF');
const printInvoiceBtn = document.getElementById('printInvoice');
const exportImageBtn = document.getElementById('exportImage');
const clearFormBtn = document.getElementById('clearForm');

// Preview Elements
const previewLogo = document.getElementById('previewLogo');
const previewCompanyName = document.getElementById('previewCompanyName');
const previewCompanyBusiness = document.getElementById('previewCompanyBusiness');
const previewCompanyAddress = document.getElementById('previewCompanyAddress');
const previewCompanyPhone = document.getElementById('previewCompanyPhone');
const previewCompanyEmail = document.getElementById('previewCompanyEmail');
const previewInvoiceTitle = document.getElementById('previewInvoiceTitle');
const previewCustomerName = document.getElementById('previewCustomerName');
const previewCustomerAddress = document.getElementById('previewCustomerAddress');
const previewCustomerPhone = document.getElementById('previewCustomerPhone');
const previewCustomerEmail = document.getElementById('previewCustomerEmail');
const previewInvoiceNumber = document.getElementById('previewInvoiceNumber');
const previewInvoiceDate = document.getElementById('previewInvoiceDate');
const previewDueDate = document.getElementById('previewDueDate');
const previewItems = document.getElementById('previewItems');
const previewSubtotal = document.getElementById('previewSubtotal');
const previewTax = document.getElementById('previewTax');
const previewDiscount = document.getElementById('previewDiscount');
const previewTotal = document.getElementById('previewTotal');
const previewPaymentLink = document.getElementById('previewPaymentLink');
const previewSignature = document.getElementById('previewSignature');
const qrcodeContainer = document.getElementById('qrcode');

// Labels for translation
const labels = {
    en: {
        invoice: "INVOICE",
        billTo: "Bill To:",
        invoiceNo: "Invoice No:",
        invoiceDate: "Invoice Date:",
        dueDate: "Due Date:",
        itemNo: "#",
        item: "Item",
        qty: "Qty",
        price: "Price",
        tax: "Tax",
        itemTotal: "Item Total",
        amount: "Amount",
        subtotal: "Subtotal:",
        taxTotal: "Tax:",
        discount: "Discount:",
        total: "Total:",
        paymentDetails: "Payment Details:",
        signature: "Signature:"
    },
    hi: {
        invoice: "चालान",
        billTo: "बिल प्राप्तकर्ता:",
        invoiceNo: "चालान संख्या:",
        invoiceDate: "चालान तारीख:",
        dueDate: "नियत तारीख:",
        itemNo: "क्र.",
        item: "वस्तु",
        qty: "मात्रा",
        price: "मूल्य",
        tax: "कर",
        itemTotal: "वस्तु कुल",
        amount: "राशि",
        subtotal: "उप-योग:",
        taxTotal: "कर:",
        discount: "छूट:",
        total: "कुल योग:",
        paymentDetails: "भुगतान विवरण:",
        signature: "हस्ताक्षर:"
    },
    fr: {
        invoice: "FACTURE",
        billTo: "Facturer à:",
        invoiceNo: "Numéro de facture:",
        invoiceDate: "Date de facture:",
        dueDate: "Date d'échéance:",
        itemNo: "N°",
        item: "Article",
        qty: "Qté",
        price: "Prix",
        tax: "Taxe",
        itemTotal: "Total Article",
        amount: "Montant",
        subtotal: "Sous-total:",
        taxTotal: "Taxe:",
        discount: "Remise:",
        total: "Total:",
        paymentDetails: "Détails de paiement:",
        signature: "Signature:"
    },
    ar: {
        invoice: "فاتورة",
        billTo: "فاتورة إلى:",
        invoiceNo: "رقم الفاتورة:",
        invoiceDate: "تاريخ الفاتورة:",
        dueDate: "تاريخ الاستحقاق:",
        itemNo: "م",
        item: "البند",
        qty: "الكمية",
        price: "السعر",
        tax: "الضريبة",
        itemTotal: "المجموع",
        amount: "المبلغ",
        subtotal: "المجموع الفرعي:",
        taxTotal: "الضريبة:",
        discount: "الخصم:",
        total: "المجموع:",
        paymentDetails: "تفاصيل الدفع:",
        signature: "التوقيع:"
    },
    kn: {
        invoice: "ಸರಕುಪಟ್ಟಿ",
        billTo: "ಬಿಲ್ ಪಡೆಯುವವರು:",
        invoiceNo: "ಸರಕುಪಟ್ಟಿ ಸಂಖ್ಯೆ:",
        invoiceDate: "ಸರಕುಪಟ್ಟಿ ದಿನಾಂಕ:",
        dueDate: "ಕೊನೆಯ ದಿನಾಂಕ:",
        itemNo: "ಕ್ರ.",
        item: "ವಸ್ತು",
        qty: "ಪ್ರಮಾಣ",
        price: "ಬೆಲೆ",
        tax: "ತೆರಿಗೆ",
        itemTotal: "ವಸ್ತು ಒಟ್ಟು",
        amount: "ಮೊತ್ತ",
        subtotal: "ಉಪಒಟ್ಟು:",
        taxTotal: "ತೆರಿಗೆ:",
        discount: "ರಿಯಾಯಿತಿ:",
        total: "ಒಟ್ಟು:",
        paymentDetails: "ಪಾವತಿ ವಿವರಗಳು:",
        signature: "ಸಹಿ:"
    },
    ml: {
        invoice: "ഇൻവോയ്സ്",
        billTo: "ബിൽ ലഭിക്കുന്നയാൾ:",
        invoiceNo: "ഇൻവോയ്സ് നമ്പർ:",
        invoiceDate: "ഇൻവോയ്സ് തീയതി:",
        dueDate: "അവസാന തീയതി:",
        itemNo: "ക്ര.",
        item: "ഇനം",
        qty: "എണ്ണം",
        price: "വില",
        tax: "നികുതി",
        itemTotal: "ഇനം ആകെ",
        amount: "തുക",
        subtotal: "ഉപആകെ:",
        taxTotal: "നികുതി:",
        discount: "കിഴിവ്:",
        total: "മൊത്തം:",
        paymentDetails: "പേയ്മെന്റ് വിശദാംശങ്ങൾ:",
        signature: "സ്വകാര്യ ഒപ്പ്:"
    },
    ta: {
        invoice: "விலைப்பட்டியல்",
        billTo: "பில் பெறுபவர்:",
        invoiceNo: "விலைப்பட்டியல் எண்:",
        invoiceDate: "விலைப்பட்டியல் தேதி:",
        dueDate: "கடைசி தேதி:",
        itemNo: "எண்.",
        item: "பொருள்",
        qty: "அளவு",
        price: "விலை",
        tax: "வரி",
        itemTotal: "பொருள் மொத்தம்",
        amount: "தொகை",
        subtotal: "உபமொத்தம்:",
        taxTotal: "வரி:",
        discount: "தள்ளுபடி:",
        total: "மொத்தம்:",
        paymentDetails: "கட்டண விவரங்கள்:",
        signature: "கையெழுத்து:"
    },
    te: {
        invoice: "ఇన్వాయిస్",
        billTo: "బిల్ పొందేవారు:",
        invoiceNo: "ఇన్వాయిస్ నంబర్:",
        invoiceDate: "ఇన్వాయిస్ తేదీ:",
        dueDate: "చివరి తేదీ:",
        itemNo: "క్ర.",
        item: "ఐటెమ్",
        qty: "పరిమాణం",
        price: "ధర",
        tax: "పన్ను",
        itemTotal: "ఐటెమ్ మొత్తం",
        amount: "మొత్తం",
        subtotal: "ఉపమొత్తం:",
        taxTotal: "పన్ను:",
        discount: "డిస్కౌంట్:",
        total: "మొత్తం:",
        paymentDetails: "చెల్లింపు వివరాలు:",
        signature: "సంతకం:"
    },
    ur: {
        invoice: "انوائس",
        billTo: "بل وصول کنندہ:",
        invoiceNo: "انوائس نمبر:",
        invoiceDate: "انوائس کی تاریخ:",
        dueDate: "آخری تاریخ:",
        itemNo: "نمبر",
        item: "شے",
        qty: "مقدار",
        price: "قیمت",
        tax: "ٹیکس",
        itemTotal: "شے کل",
        amount: "رقم",
        subtotal: "ذیلی کل:",
        taxTotal: "ٹیکس:",
        discount: "چھوٹ:",
        total: "کل:",
        paymentDetails: "ادائیگی کی تفصیلات:",
        signature: "دستخط:"
    },
    tr: {
        invoice: "FATURA",
        billTo: "Fatura Edilen:",
        invoiceNo: "Fatura No:",
        invoiceDate: "Fatura Tarihi:",
        dueDate: "Son Ödeme Tarihi:",
        itemNo: "Sıra",
        item: "Kalem",
        qty: "Miktar",
        price: "Fiyat",
        tax: "Vergi",
        itemTotal: "Kalem Toplam",
        amount: "Tutar",
        subtotal: "Ara Toplam:",
        taxTotal: "Vergi:",
        discount: "İndirim:",
        total: "Toplam:",
        paymentDetails: "Ödeme Detayları:",
        signature: "İmza:"
    },
    zh: {
        invoice: "发票",
        billTo: "账单接收人:",
        invoiceNo: "发票号码:",
        invoiceDate: "发票日期:",
        dueDate: "到期日期:",
        itemNo: "序号",
        item: "项目",
        qty: "数量",
        price: "价格",
        tax: "税",
        itemTotal: "项目总计",
        amount: "金额",
        subtotal: "小计:",
        taxTotal: "税:",
        discount: "折扣:",
        total: "总计:",
        paymentDetails: "付款详情:",
        signature: "签名:"
    }
};

// Currency symbols
const currencySymbols = {
    USD: "$",
    INR: "₹",
    EUR: "€",
    GBP: "£",
    JPY: "¥",
    TRY: "₺",
    CNY: "¥",
    AED: "د.إ",
    SAR: "﷼",
    CAD: "C$",
    AUD: "A$"
};

// Initialize with current date
const today = new Date();
const dueDate = new Date();
dueDate.setDate(today.getDate() + 15);

invoiceDateInput.valueAsDate = today;
dueDateInput.valueAsDate = dueDate;
invoiceNumberInput.value = `INV-${today.getFullYear()}${String(today.getMonth() + 1).padStart(2, '0')}${String(today.getDate()).padStart(2, '0')}`;

// Load saved data from localStorage
function loadSavedData() {
    const savedData = localStorage.getItem('invoiceData');
    if (savedData) {
        const data = JSON.parse(savedData);
        
        if (data.companyName) companyNameInput.value = data.companyName;
        if (data.companyBusiness) companyBusinessInput.value = data.companyBusiness;
        if (data.companyAddress) companyAddressInput.value = data.companyAddress;
        if (data.companyPhone) companyPhoneInput.value = data.companyPhone;
        if (data.companyEmail) companyEmailInput.value = data.companyEmail;
        if (data.invoiceNumber) invoiceNumberInput.value = data.invoiceNumber;
        if (data.invoiceDate) invoiceDateInput.value = data.invoiceDate;
        if (data.dueDate) dueDateInput.value = data.dueDate;
        if (data.customerName) customerNameInput.value = data.customerName;
        if (data.customerAddress) customerAddressInput.value = data.customerAddress;
        if (data.customerPhone) customerPhoneInput.value = data.customerPhone;
        if (data.customerEmail) customerEmailInput.value = data.customerEmail;
        if (data.discount) discountInput.value = data.discount;
        if (data.paymentLink) paymentLinkInput.value = data.paymentLink;
        if (data.language) {
            languageTopSelect.value = data.language;
        }
        if (data.currency) {
            currencyTopSelect.value = data.currency;
        }
        if (data.template) setTemplate(data.template);
        if (data.primaryColor) setPrimaryColor(data.primaryColor);
        if (data.font) fontSelector.value = data.font;
        
        // Load items
        if (data.items && data.items.length > 0) {
            // Clear default item
            itemsContainer.innerHTML = '';
            
            data.items.forEach((item, index) => {
                addItemRow(item.name, item.quantity, item.price, item.tax, index + 1);
            });
        }
        
        // Load logo and signature if available
        if (data.logo) previewLogo.src = data.logo;
        if (data.signature) previewSignature.src = data.signature;
        
        updatePreview();
    }
}

// Save data to localStorage
function saveData() {
    const items = [];
    document.querySelectorAll('.item-row').forEach(row => {
        const name = row.querySelector('.item-name').value;
        const quantity = row.querySelector('.item-quantity').value;
        const price = row.querySelector('.item-price').value;
        const tax = row.querySelector('.item-tax').value;
        
        if (name || quantity || price || tax) {
            items.push({
                name,
                quantity: parseFloat(quantity) || 0,
                price: parseFloat(price) || 0,
                tax: parseFloat(tax) || 0
            });
        }
    });
    
    const data = {
        companyName: companyNameInput.value,
        companyBusiness: companyBusinessInput.value,
        companyAddress: companyAddressInput.value,
        companyPhone: companyPhoneInput.value,
        companyEmail: companyEmailInput.value,
        invoiceNumber: invoiceNumberInput.value,
        invoiceDate: invoiceDateInput.value,
        dueDate: dueDateInput.value,
        customerName: customerNameInput.value,
        customerAddress: customerAddressInput.value,
        customerPhone: customerPhoneInput.value,
        customerEmail: customerEmailInput.value,
        discount: discountInput.value,
        paymentLink: paymentLinkInput.value,
        language: languageTopSelect.value,
        currency: currencyTopSelect.value,
        template: document.querySelector('.template-option.active').dataset.template,
        primaryColor: document.querySelector('.color-option.active').dataset.color,
        font: fontSelector.value,
        items,
        logo: previewLogo.src,
        signature: previewSignature.src
    };
    
    localStorage.setItem('invoiceData', JSON.stringify(data));
}

// Reset all data
function resetAllData() {
    if (confirm('Are you sure you want to reset everything? This will clear all data and cannot be undone.')) {
        // Clear all form fields
        companyNameInput.value = '';
        companyBusinessInput.value = '';
        companyAddressInput.value = '';
        companyPhoneInput.value = '';
        companyEmailInput.value = '';
        invoiceNumberInput.value = `INV-${today.getFullYear()}${String(today.getMonth() + 1).padStart(2, '0')}${String(today.getDate()).padStart(2, '0')}`;
        invoiceDateInput.valueAsDate = today;
        dueDateInput.valueAsDate = dueDate;
        customerNameInput.value = '';
        customerAddressInput.value = '';
        customerPhoneInput.value = '';
        customerEmailInput.value = '';
        discountInput.value = '0';
        paymentLinkInput.value = '';
        
        // Clear items
        itemsContainer.innerHTML = '';
        addItemRow(); // Add one default item
        
        // Clear logo and signature
        previewLogo.src = '';
        previewSignature.src = '';
        
        // Reset to default settings
        languageTopSelect.value = 'en';
        currencyTopSelect.value = 'USD';
        setTemplate('simple');
        setPrimaryColor('#4361ee');
        fontSelector.value = 'Poppins';
        document.body.classList.remove('dark-mode');
        darkModeToggle.checked = false;
        
        // Clear localStorage
        localStorage.removeItem('invoiceData');
        
        updatePreview();
        
        alert('All data has been reset successfully!');
    }
}

// Add item row
function addItemRow(name = '', quantity = 1, price = 0, tax = 0, itemNumber = null) {
    const itemCount = document.querySelectorAll('.item-row').length;
    const newItemNumber = itemNumber !== null ? itemNumber : itemCount + 1;
    
    const itemRow = document.createElement('div');
    itemRow.className = 'item-row';
    itemRow.innerHTML = `
        <div>
            <input type="text" class="item-number" value="${newItemNumber}" readonly>
        </div>
        <div>
            <input type="text" class="item-name" placeholder="Item Name" value="${name}">
        </div>
        <div>
            <input type="number" class="item-quantity" placeholder="Qty" min="1" value="${quantity}">
        </div>
        <div>
            <input type="number" class="item-price" placeholder="Price" min="0" step="0.01" value="${price}">
        </div>
        <div>
            <input type="number" class="item-tax" placeholder="Tax %" min="0" step="0.1" value="${tax}">
        </div>
        <div>
            <input type="text" class="item-total" placeholder="0.00" readonly>
        </div>
        <div>
            <button class="remove-item">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `;
    
    itemsContainer.appendChild(itemRow);
    
    // Add event listeners to new inputs
    const inputs = itemRow.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            if (input.classList.contains('item-quantity') || 
                input.classList.contains('item-price') || 
                input.classList.contains('item-tax')) {
                calculateItemTotal(itemRow);
            }
            updatePreview();
        });
    });
    
    // Calculate initial item total
    calculateItemTotal(itemRow);
    
    // Add event listener to remove button
    const removeBtn = itemRow.querySelector('.remove-item');
    removeBtn.addEventListener('click', function() {
        itemRow.remove();
        updateItemNumbers();
        updatePreview();
    });
    
    // Enable remove button if there's more than one item
    updateRemoveButtons();
}

// Calculate item total
function calculateItemTotal(itemRow) {
    const quantity = parseFloat(itemRow.querySelector('.item-quantity').value) || 0;
    const price = parseFloat(itemRow.querySelector('.item-price').value) || 0;
    const tax = parseFloat(itemRow.querySelector('.item-tax').value) || 0;
    
    const itemTotal = quantity * price;
    const itemTax = itemTotal * (tax / 100);
    const totalAmount = itemTotal + itemTax;
    
    const currency = currencyTopSelect.value;
    const symbol = currencySymbols[currency] || '$';
    
    itemRow.querySelector('.item-total').value = `${symbol}${totalAmount.toFixed(2)}`;
}

// Update item numbers
function updateItemNumbers() {
    const itemRows = document.querySelectorAll('.item-row');
    itemRows.forEach((row, index) => {
        row.querySelector('.item-number').value = index + 1;
    });
}

// Update remove buttons state
function updateRemoveButtons() {
    const removeButtons = document.querySelectorAll('.remove-item');
    removeButtons.forEach(btn => {
        if (removeButtons.length > 1) {
            btn.disabled = false;
        } else {
            btn.disabled = true;
        }
    });
}

// Calculate totals
function calculateTotals() {
    let subtotal = 0;
    let taxTotal = 0;
    
    document.querySelectorAll('.item-row').forEach(row => {
        const quantity = parseFloat(row.querySelector('.item-quantity').value) || 0;
        const price = parseFloat(row.querySelector('.item-price').value) || 0;
        const tax = parseFloat(row.querySelector('.item-tax').value) || 0;
        
        const itemTotal = quantity * price;
        const itemTax = itemTotal * (tax / 100);
        
        subtotal += itemTotal;
        taxTotal += itemTax;
    });
    
    const discountInputValue = discountInput.value.trim();
    let discount = 0;
    
    // Check if input contains percentage
    if (discountInputValue.includes('%')) {
        // Remove % sign and calculate percentage
        const discountPercent = parseFloat(discountInputValue.replace('%', '')) || 0;
        discount = subtotal * (discountPercent / 100);
    } else {
        // Fixed amount discount
        discount = parseFloat(discountInputValue) || 0;
    }
    
    const grandTotal = subtotal + taxTotal - discount;
    
    return {
        subtotal,
        taxTotal,
        discount,
        grandTotal
    };
}

// Format currency
function formatCurrency(amount, currency) {
    const symbol = currencySymbols[currency] || '$';
    return `${symbol}${amount.toFixed(2)}`;
}

// Update preview
function updatePreview() {
    // Update company details
    previewCompanyName.textContent = companyNameInput.value || 'Your Company Name';
    previewCompanyBusiness.textContent = companyBusinessInput.value || 'Business Field';
    previewCompanyAddress.textContent = companyAddressInput.value || 'Company Address';
    previewCompanyPhone.textContent = companyPhoneInput.value ? `Phone: ${companyPhoneInput.value}` : 'Phone: ';
    previewCompanyEmail.textContent = companyEmailInput.value ? `Email: ${companyEmailInput.value}` : 'Email: ';
    
    // Update customer details
    previewCustomerName.textContent = customerNameInput.value || 'Customer Name';
    previewCustomerAddress.textContent = customerAddressInput.value || 'Customer Address';
    previewCustomerPhone.textContent = customerPhoneInput.value ? `Phone: ${customerPhoneInput.value}` : 'Phone: ';
    previewCustomerEmail.textContent = customerEmailInput.value ? `Email: ${customerEmailInput.value}` : 'Email: ';
    
    // Update invoice details
    previewInvoiceNumber.textContent = invoiceNumberInput.value || 'INV-001';
    
    const invoiceDate = new Date(invoiceDateInput.value);
    previewInvoiceDate.textContent = invoiceDate.toLocaleDateString();
    
    const dueDate = new Date(dueDateInput.value);
    previewDueDate.textContent = dueDate.toLocaleDateString();
    
    // Update items
    previewItems.innerHTML = '';
    const totals = calculateTotals();
    const currency = currencyTopSelect.value;
    
    // Discount label ko dynamic update karo
    const discountLabel = document.querySelector('label[for="discount"]');
    const currencySymbol = currencySymbols[currency] || '$';
    if (discountLabel) {
        discountLabel.textContent = `Discount (${currencySymbol})`;
    }
    
    document.querySelectorAll('.item-row').forEach(row => {
        const number = row.querySelector('.item-number').value;
        const name = row.querySelector('.item-name').value;
        const quantity = parseFloat(row.querySelector('.item-quantity').value) || 0;
        const price = parseFloat(row.querySelector('.item-price').value) || 0;
        const tax = parseFloat(row.querySelector('.item-tax').value) || 0;
        
        const itemTotal = quantity * price;
        const itemTax = itemTotal * (tax / 100);
        const itemAmount = itemTotal + itemTax;
        
        if (name || quantity || price || tax) {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${number}</td>
                <td>${name}</td>
                <td>${quantity}</td>
                <td>${formatCurrency(price, currency)}</td>
                <td>${tax}%</td>
                <td>${formatCurrency(itemTotal, currency)}</td>
                <td>${formatCurrency(itemAmount, currency)}</td>
            `;
            previewItems.appendChild(tr);
        }
    });
    
    // Update totals
    previewSubtotal.textContent = formatCurrency(totals.subtotal, currency);
    previewTax.textContent = formatCurrency(totals.taxTotal, currency);
    previewDiscount.textContent = formatCurrency(totals.discount, currency);
    previewTotal.textContent = formatCurrency(totals.grandTotal, currency);
    
    // Update payment link
    previewPaymentLink.textContent = paymentLinkInput.value || 'Payment link or UPI ID';
    
    // Update QR code
    if (paymentLinkInput.value) {
        qrcodeContainer.innerHTML = '';
        new QRCode(qrcodeContainer, {
            text: paymentLinkInput.value,
            width: 80,
            height: 80
        });
    } else {
        qrcodeContainer.innerHTML = '';
    }
    
    // Update form totals
    document.getElementById('subtotal').textContent = formatCurrency(totals.subtotal, currency);
    document.getElementById('taxTotal').textContent = formatCurrency(totals.taxTotal, currency);
    document.getElementById('discountTotal').textContent = formatCurrency(totals.discount, currency);
    document.getElementById('grandTotal').textContent = formatCurrency(totals.grandTotal, currency);
    
    // Update labels based on language
    updateLabels();
    
    // Save data
    saveData();
}

// Update labels based on selected language
function updateLabels() {
    const lang = languageTopSelect.value;
    const currentLabels = labels[lang] || labels.en;
    
    document.getElementById('previewInvoiceTitle').textContent = currentLabels.invoice;
    document.getElementById('previewBillToLabel').textContent = currentLabels.billTo;
    document.getElementById('previewInvoiceNoLabel').textContent = currentLabels.invoiceNo;
    document.getElementById('previewInvoiceDateLabel').textContent = currentLabels.invoiceDate;
    document.getElementById('previewDueDateLabel').textContent = currentLabels.dueDate;
    document.getElementById('previewItemNoHeader').textContent = currentLabels.itemNo;
    document.getElementById('previewItemHeader').textContent = currentLabels.item;
    document.getElementById('previewQtyHeader').textContent = currentLabels.qty;
    document.getElementById('previewPriceHeader').textContent = currentLabels.price;
    document.getElementById('previewTaxHeader').textContent = currentLabels.tax;
    document.getElementById('previewItemTotalHeader').textContent = currentLabels.itemTotal;
    document.getElementById('previewAmountHeader').textContent = currentLabels.amount;
    document.getElementById('previewSubtotalLabel').textContent = currentLabels.subtotal;
    document.getElementById('previewTaxLabel').textContent = currentLabels.taxTotal;
    document.getElementById('previewDiscountLabel').textContent = currentLabels.discount;
    document.getElementById('previewTotalLabel').textContent = currentLabels.total;
    document.getElementById('previewPaymentLabel').textContent = currentLabels.paymentDetails;
    document.getElementById('previewSignatureLabel').textContent = currentLabels.signature;
}

// Set template
function setTemplate(template) {
    templateOptions.forEach(option => {
        option.classList.remove('active');
        if (option.dataset.template === template) {
            option.classList.add('active');
        }
    });
    
    const invoicePreview = document.getElementById('invoicePreview');
    invoicePreview.className = 'invoice-preview';
    invoicePreview.classList.add(`template-${template}`);
    
    // Apply template-specific styles
    if (template === 'modern') {
        invoicePreview.style.borderLeft = `5px solid var(--primary-color)`;
    } else if (template === 'professional') {
        invoicePreview.style.borderTop = `5px solid var(--primary-color)`;
    } else if (template === 'minimal') {
        invoicePreview.style.border = `1px solid #ddd`;
    }
}

// Set primary color
function setPrimaryColor(color) {
    document.documentElement.style.setProperty('--primary-color', color);
    
    // Update secondary color (darker version)
    const darkerColor = shadeColor(color, -20);
    document.documentElement.style.setProperty('--secondary-color', darkerColor);
    
    // Update accent color (lighter version)
    const lighterColor = shadeColor(color, 20);
    document.documentElement.style.setProperty('--accent-color', lighterColor);
}

// Helper function to shade colors
function shadeColor(color, percent) {
    let R = parseInt(color.substring(1, 3), 16);
    let G = parseInt(color.substring(3, 5), 16);
    let B = parseInt(color.substring(5, 7), 16);

    R = parseInt(R * (100 + percent) / 100);
    G = parseInt(G * (100 + percent) / 100);
    B = parseInt(B * (100 + percent) / 100);

    R = (R < 255) ? R : 255;
    G = (G < 255) ? G : 255;
    B = (B < 255) ? B : 255;

    const RR = ((R.toString(16).length === 1) ? "0" + R.toString(16) : R.toString(16));
    const GG = ((G.toString(16).length === 1) ? "0" + G.toString(16) : G.toString(16));
    const BB = ((B.toString(16).length === 1) ? "0" + B.toString(16) : B.toString(16));

    return "#" + RR + GG + BB;
}

// Download PDF with optimized layout - SIGNATURE FIX
function downloadPDF() {
    const invoiceElement = document.getElementById('invoicePreview');
    
    // Create a clone for PDF generation to avoid affecting display
    const clone = invoiceElement.cloneNode(true);
    clone.style.width = '794px'; // A4 width in pixels
    clone.style.margin = '0 auto';
    clone.style.padding = '20px'; // Reduced padding from 40px to 20px
    
    // Header aur footer ke margins ko adjust karo
    const header = clone.querySelector('.invoice-header');
    const footer = clone.querySelector('.invoice-footer');
    
    if (header) {
        header.style.marginBottom = '15px'; // Reduced from 25px
    }
    
    if (footer) {
        footer.style.marginTop = '10px'; // Reduced from 20px
        footer.style.paddingTop = '10px'; // Reduced padding
    }
    
    // Table spacing reduce karo
    const table = clone.querySelector('.invoice-table');
    if (table) {
        table.style.marginBottom = '15px'; // Reduced from 25px
    }
    
    // Invoice details spacing reduce karo
    const invoiceDetails = clone.querySelector('.invoice-details');
    if (invoiceDetails) {
        invoiceDetails.style.marginBottom = '15px'; // Reduced from 25px
    }
    
    document.body.appendChild(clone);
    
    html2canvas(clone, {
        scale: 3, // Increased scale for better quality
        useCORS: true,
        logging: false,
        width: 794,
        height: clone.scrollHeight,
        windowHeight: clone.scrollHeight
    }).then(canvas => {
        document.body.removeChild(clone);
        
        const imgData = canvas.toDataURL('image/jpeg', 1.0); // Highest quality
        const pdf = new jsPDF('p', 'mm', 'a4');
        const imgWidth = 210; // A4 width in mm
        const pageHeight = 297; // A4 height in mm
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        
        let heightLeft = imgHeight;
        let position = 0;
        
        // Add first page
        pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
        
        // Add additional pages if content is longer than one page
        while (heightLeft >= 0) {
            position = heightLeft - imgHeight;
            pdf.addPage();
            pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;
        }
        
        pdf.save(`invoice-${invoiceNumberInput.value || 'unknown'}.pdf`);
    });
}

// Export as image
function exportImage() {
    const invoiceElement = document.getElementById('invoicePreview');
    const clone = invoiceElement.cloneNode(true);
    clone.style.width = '794px';
    clone.style.margin = '0 auto';
    clone.style.padding = '40px';
    document.body.appendChild(clone);
    
    html2canvas(clone, {
        scale: 3, // Increased scale for better quality
        useCORS: true,
        logging: false,
        width: 794,
        height: clone.scrollHeight,
        windowWidth: 794,
        windowHeight: clone.scrollHeight
    }).then(canvas => {
        document.body.removeChild(clone);
        const link = document.createElement('a');
        link.download = `invoice-${invoiceNumberInput.value || 'unknown'}.png`;
        link.href = canvas.toDataURL('image/png', 1.0); // Highest quality
        link.click();
    });
}

// Print invoice
function printInvoice() {
    const invoiceElement = document.getElementById('invoicePreview');
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <html>
            <head>
                <title>Print Invoice</title>
                <style>
                    body { font-family: Arial, sans-serif; margin: 0; padding: 15px; font-size: 12px; }
                    .invoice-preview { width: 100%; max-width: 800px; margin: 0 auto; }
                    .invoice-table { font-size: 11px; }
                    .invoice-table th, .invoice-table td { padding: 8px 6px; }
                    @media print {
                        body { margin: 0; padding: 0; }
                        .invoice-preview { box-shadow: none; border: none; }
                    }
                </style>
            </head>
            <body>
                ${invoiceElement.outerHTML}
            </body>
        </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
}

// Clear form
function clearForm() {
    if (confirm('Are you sure you want to clear all data?')) {
        localStorage.removeItem('invoiceData');
        location.reload();
    }
}

// Event Listeners
darkModeToggle.addEventListener('change', function() {
    document.body.classList.toggle('dark-mode', this.checked);
    saveData();
});

resetAllBtn.addEventListener('click', resetAllData);

saveBrandingBtn.addEventListener('click', function() {
    saveData();
    alert('Branding details saved!');
});

companyLogoInput.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            previewLogo.src = e.target.result;
            updatePreview();
        };
        reader.readAsDataURL(file);
    }
});

signatureInput.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            previewSignature.src = e.target.result;
            updatePreview();
        };
        reader.readAsDataURL(file);
    }
});

addItemBtn.addEventListener('click', function() {
    addItemRow();
    updatePreview();
});

// Discount input ko percentage accept karne ke liye update karo
discountInput.addEventListener('input', function() {
    updatePreview();
});

// Add event listeners to all inputs
const allInputs = document.querySelectorAll('input, select, textarea');
allInputs.forEach(input => {
    input.addEventListener('input', updatePreview);
});

// Template selection
templateOptions.forEach(option => {
    option.addEventListener('click', function() {
        setTemplate(this.dataset.template);
        updatePreview();
    });
});

// Color selection
colorOptions.forEach(option => {
    option.addEventListener('click', function() {
        colorOptions.forEach(opt => opt.classList.remove('active'));
        this.classList.add('active');
        setPrimaryColor(this.dataset.color);
        updatePreview();
    });
});

// Font selection
fontSelector.addEventListener('change', function() {
    document.body.style.fontFamily = this.value;
    updatePreview();
});

// Action buttons
downloadPDFBtn.addEventListener('click', downloadPDF);
printInvoiceBtn.addEventListener('click', printInvoice);
exportImageBtn.addEventListener('click', exportImage);
clearFormBtn.addEventListener('click', clearForm);

// Initialize
loadSavedData();
updatePreview();