function paymentCallback(response) {
  console.log("Payment Response:", response);

  if (response && response.desc) {
    alert("Payment Status: " + response.desc);
  } else {
    alert("Payment completed. Check console for details.");
  }
}

document.getElementById('payButton').addEventListener('click', function () {
  // Sample split payment request
  var samplePaymentRequest = {
    amount: "30000", // amount in kobo (₦300.00)
    currency: 566, // NGN
    merchant_code: "MX166578",
    pay_item_id: "Default_Payable_MX166578",
    split_account: JSON.stringify([
      {
        alias: "C-KMTNL-KIN-COM",
        amount: "10000",
        description: "Registration fee",
        isPrimary: "true"
      },
      {
        alias: "C-FMCL-POR-CHA",
        amount: "20000",
        description: "Registration"
      }
    ]),
    txn_ref: Date.now().toString(),
    site_redirect_url: "https://google.com",
    mode: "LIVE", // Change to "TEST" if testing
    onComplete: paymentCallback
  };

  console.log("Split Accounts:", samplePaymentRequest.split_account);

  // Initiate Interswitch Webpay checkout
  if (window.webpayCheckout) {
    window.webpayCheckout(samplePaymentRequest);
  } else {
    console.error("Interswitch SDK not loaded. Check your script link.");
  }
});
