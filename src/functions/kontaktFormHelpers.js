export function validateName(name) {
  return String(name || "").trim().length >= 2;
}

export function validateEmail(email, isValidEmailFn) {
  return isValidEmailFn(String(email || "").trim());
}

export function validateMessage(message) {
  return String(message || "").trim().length >= 10;
}

export function validateAll({ name, email, message }, isValidEmailFn) {
  const nameOk = validateName(name);
  const emailOk = validateEmail(email, isValidEmailFn);
  const messageOk = validateMessage(message);

  return {
    ok: nameOk && emailOk && messageOk,
    errors: {
      name: !nameOk,
      email: !emailOk,
      message: !messageOk
    }
  };
}
