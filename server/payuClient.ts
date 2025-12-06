import crypto from "crypto";

export function getPayUConfig() {
  const merchantKey = process.env.PAYU_MERCHANT_KEY;
  const merchantSalt = process.env.PAYU_MERCHANT_SALT;

  if (!merchantKey || !merchantSalt) {
    throw new Error("PayU credentials not configured. Please set PAYU_MERCHANT_KEY and PAYU_MERCHANT_SALT.");
  }

  const isProduction = process.env.NODE_ENV === "production";
  const baseUrl = isProduction 
    ? "https://secure.payu.in/_payment"
    : "https://test.payu.in/_payment";

  return {
    merchantKey,
    merchantSalt,
    baseUrl,
    isProduction,
  };
}

export function generatePayUHash(params: {
  txnid: string;
  amount: string;
  productinfo: string;
  firstname: string;
  email: string;
  udf1?: string;
  udf2?: string;
  udf3?: string;
  udf4?: string;
  udf5?: string;
}): string {
  const config = getPayUConfig();
  
  const hashString = `${config.merchantKey}|${params.txnid}|${params.amount}|${params.productinfo}|${params.firstname}|${params.email}|${params.udf1 || ""}|${params.udf2 || ""}|${params.udf3 || ""}|${params.udf4 || ""}|${params.udf5 || ""}||||||${config.merchantSalt}`;
  
  return crypto.createHash("sha512").update(hashString).digest("hex");
}

export function verifyPayUResponse(params: {
  txnid: string;
  amount: string;
  productinfo: string;
  firstname: string;
  email: string;
  status: string;
  hash: string;
  udf1?: string;
  udf2?: string;
  udf3?: string;
  udf4?: string;
  udf5?: string;
  additionalCharges?: string;
}): boolean {
  const config = getPayUConfig();
  
  let hashString = `${config.merchantSalt}|${params.status}||||||${params.udf5 || ""}|${params.udf4 || ""}|${params.udf3 || ""}|${params.udf2 || ""}|${params.udf1 || ""}|${params.email}|${params.firstname}|${params.productinfo}|${params.amount}|${params.txnid}|${config.merchantKey}`;
  
  if (params.additionalCharges) {
    hashString = `${params.additionalCharges}|${hashString}`;
  }
  
  const calculatedHash = crypto.createHash("sha512").update(hashString).digest("hex");
  
  return calculatedHash === params.hash;
}
