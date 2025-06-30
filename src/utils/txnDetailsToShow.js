export const txnDetailsToShow = (txnData = {}) => {
  const {
    _id,
    message,
    status,
    createdAt,
    merchantId,
    orderId,
    firstName,
    lastName,
    generatedLink,
    fromAmount,
    type,
    provider,
    email,
    phone,
    street1,
    city,
    country,
    postal_code,
  } = txnData;

  const fullName = [firstName, lastName].filter(Boolean).join(" ") || "N/A";
  const address =
    [street1, city, country, postal_code].filter(Boolean).join(", ") || "N/A";
  const formattedDate = createdAt
    ? new Date(createdAt).toLocaleString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "numeric",
        minute: "numeric",
        second: "numeric",
      })
    : "N/A";

  return {
    "Transaction ID": _id ?? "N/A",
    Message: message ?? "N/A",
    Status: status ?? "N/A",
    Date: formattedDate,
    MerchantId: merchantId ?? "N/A",
    OrderId: orderId ?? "N/A",
    "Full Name": fullName,
    "Is Generated Link": generatedLink ? "Yes" : "No",
    Amount: fromAmount ?? "N/A",
    Type: type ?? "N/A",
    Provider: provider ?? "N/A",
    Email: email ?? "N/A",
    Phone: phone ?? "N/A",
    Address: address,
  };
};


export const extraTxnDetailsToShow = (extra) => {
    const parsed = extra?.transactionError ? JSON.parse(extra.transactionError) : {};
  
    return {
      "Type": extra.type,
    //   "Transaction ID": extra.transactionId,
    //   "Customer ID": extra.customerId,
      "Webhook Error": extra.webhookError ?? "N/A",
      "Transaction Success": extra.transactionSuccess ?? "N/A",
      "Request Mode": parsed?.request_mode,
      "Success": parsed?.success ? "Yes" : "No",
      "Error Code": parsed?.error_result?.[0]?.error_code,
      "Error Message": parsed?.error_result?.[0]?.error_message,
      "Payment Method": parsed?.response_payload?.request_payment_method,
      "Currency": parsed?.response_payload?.payment_result?.currency,
    //   "Amount": parsed?.response_payload?.payment_result?.payment_amount,
      "Reference ID": parsed?.response_payload?.payment_result?.payment_ref_id,
    };
  };
  