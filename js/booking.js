// Booking form rules, kept free of the DOM so `node --test tests/` can check them.
(function (root) {
  "use strict";

  // Returns { fieldName: "what to fix" }; empty when the booking is valid.
  function validate(b, today) {
    var digits = b.phone.replace(/\D/g, "").length;
    var errors = {};
    if (!b.name.trim()) errors.name = "Enter your name.";
    if (!b.phone.trim()) errors.phone = "Enter your phone number.";
    else if (!/^[+\d\s().-]+$/.test(b.phone) || digits < 10 || digits > 15) {
      errors.phone = "Check the phone number. It should have at least 10 digits, for example 98765 43210.";
    }
    if (b.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email.trim())) {
      errors.email = "Check the email address. It should look like you@example.com.";
    }
    if (b.date && b.date < today) errors.date = "Choose today or a later date.";
    return errors;
  }

  function message(b) {
    return [
      ["Name", b.name],
      ["Phone", b.phone],
      ["Email", b.email],
      ["Preferred date", b.date],
      ["Service", b.service],
      ["Message", b.note],
    ]
      .filter(function (row) { return row[1].trim(); })
      .reduce(function (text, row) {
        return text + "\n" + row[0] + ": " + row[1].trim();
      }, "New consultation request from the Daily.Diet website:");
  }

  var api = { validate: validate, message: message };
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.Booking = api;
})(this);
