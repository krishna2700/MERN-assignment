export const maskName = (name) => {
  if (!name) return "";
  return name.charAt(0) + "***";
};

export const maskMobile = (mobile) => {
  if (!mobile) return "";
  return mobile.slice(0, 2) + "******";
};

export const maskEmail = (email) => {
  if (!email) return "";
  const [user, domain] = email.split("@");
  return user[0] + "***@" + domain;
};
