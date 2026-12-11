const getActivationUrl = (token, userType = "user") => {
  const frontendUrl = process.env.FRONTEND_URL;

  if (!frontendUrl) {
    throw new Error("FRONTEND_URL is not configured");
  }

  const activationPath =
    userType === "shop" ? "seller/activation" : "activation";

  return new URL(
    `/${activationPath}/${encodeURIComponent(token)}`,
    frontendUrl
  ).toString();
};

module.exports = getActivationUrl;
