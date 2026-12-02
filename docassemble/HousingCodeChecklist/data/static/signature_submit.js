// docassemble clears daRequestPending after a response or transport error.
window.uptocodeGuardSignatureSubmit ??= function (event) {
  const question = window.daQuestionID?.id;
  if (event.target.id === "daform" && window.daRequestPending &&
      (question === "signature choice no complaint" || question === "signature choice with complaint")) {
    event.preventDefault();
    event.stopImmediatePropagation();
  }
};

// The interview may load this script again after a page change.
document.addEventListener("submit", window.uptocodeGuardSignatureSubmit, true);
