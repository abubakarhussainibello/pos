class POSTerminal {
  constructor() {
    this.providerId = 2; // Fixed provider ID
    this.apiEndpoint = "https://arafatfootballacademy.com/tradepeep/backend/transaction";
    this.init();
  }

  init() {
    this.generateNewTransaction();
    this.bindEvents();
    this.updateDisplay();
  }

  bindEvents() {
    document.getElementById("generateBtn").addEventListener("click", () => {
      this.generateNewTransaction();
      this.updateDisplay();
    });

    document.getElementById("transactionForm").addEventListener("submit", (e) => {
      e.preventDefault();
      this.processTransaction();
    });

    document.getElementById("transactionForm").addEventListener("input", () => {
      this.updateDisplay();
    });
  }

  generateNewTransaction() {
    this.paymentReference = "REF" + Date.now() + Math.random().toString(36).substr(2, 5).toUpperCase();
    this.transactionReference = "TXN" + Date.now() + Math.random().toString(36).substr(2, 4).toUpperCase();
    this.transactionTime = new Date().toISOString().slice(0, 19).replace("T", " ");
  }

  updateDisplay() {
    document.getElementById("displayRef").textContent = this.transactionReference;
    document.getElementById("displayTime").textContent = this.transactionTime;
    document.getElementById("displayPaymentRef").textContent = this.paymentReference;
  }

  buildPayload() {
    return {
      marchant_number: document.getElementById("merchantNumber").value,
      provider_id: this.providerId,
      payment_reference: this.paymentReference,
      amount: parseFloat(document.getElementById("amount").value),
      status: document.getElementById("status").value,
      terminal_number: document.getElementById("terminalNumber").value,
      transaction_type: document.getElementById("transactionType").value,
      location: document.getElementById("location").value,
      transaction_time: this.transactionTime,
      issuing_bank: document.getElementById("issuingBank").value,
      ptsp_charge: 20.00,
    };
  }

  async processTransaction() {
    const processBtn = document.getElementById("processBtn");
    const payload = this.buildPayload();

    processBtn.disabled = true;
    processBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-1"></i>Processing...';

    document.getElementById("sentPayload").textContent = JSON.stringify(payload, null, 2);
    document.getElementById("responseStatus").className = "badge bg-warning";
    document.getElementById("responseStatus").textContent = "Processing...";
    document.getElementById("apiResponse").textContent = "Waiting for response...";

    const modal = new window.bootstrap.Modal(document.getElementById("responseModal"));
    modal.show();

    try {
      const response = await fetch(this.apiEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const text = await response.text();
      let parsedResponse = text;
      try { parsedResponse = JSON.parse(text); } catch (_) {}

      if (response.ok) {
        document.getElementById("responseStatus").className = "badge bg-success";
        document.getElementById("responseStatus").textContent = "Success";
      } else {
        document.getElementById("responseStatus").className = "badge bg-danger";
        document.getElementById("responseStatus").textContent = "Error";
      }

      document.getElementById("apiResponse").textContent =
        typeof parsedResponse === "object" ? JSON.stringify(parsedResponse, null, 2) : parsedResponse;
    } catch (err) {
      document.getElementById("responseStatus").className = "badge bg-danger";
      document.getElementById("responseStatus").textContent = "Network Error";
      document.getElementById("apiResponse").textContent = `Error: ${err.message}`;
    } finally {
      processBtn.disabled = false;
      processBtn.innerHTML = '<i class="fas fa-paper-plane me-1"></i>Process Transaction';
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  new POSTerminal();
});
