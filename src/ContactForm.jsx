import { useState } from "react";
import "./index.css";
import toastCheck from "./assets/icon-success-check.svg";

function ContactForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    queryType: "",
    message: "",
    consent: false,
  });

  const [errors, setErrors] = useState({});
  const [showToast, setShowToast] = useState(false);

  const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

  const validate = () => {
    let newErrors = {};

    if (!formData.firstName.trim())
      newErrors.firstName = "This field is required";

    if (!formData.lastName.trim())
      newErrors.lastName = "This field is required";

    if (!formData.email.trim())
      newErrors.emailEmpty = "This field is required";
    else if (!emailPattern.test(formData.email))
      newErrors.emailValid = "Please enter a valid email address";

    if (!formData.queryType)
      newErrors.queryType = "Please select a query type";

    if (!formData.message.trim())
      newErrors.message = "This field is required";

    if (!formData.consent)
      newErrors.consent =
        "To submit this form, please consent to being contacted";

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length === 0) {
      setShowToast(true);
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        queryType: "",
        message: "",
        consent: false,
      });

      setTimeout(() => setShowToast(false), 4000);
    } else {
      setErrors(validationErrors);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });

    setErrors({ ...errors, [name]: null });
  };

  return (
    <>
      <div className={`toast ${showToast ? "" : "hidden"}`}>
        <div>
          <img src={toastCheck} alt="toast check" />
          <span>Message Sent!</span>
        </div>
        <p>Thanks for completing the form. We'll be in touch soon!</p>
      </div>

      <div className="form-container">
        <h1>Contact Us</h1>

        <form className="form" onSubmit={handleSubmit} noValidate>
          <div className="name-inputs">
            <div className="form-group">
              <label>
                First Name <span className="star">*</span>
              </label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
              />
              {errors.firstName && (
                <span className="error">{errors.firstName}</span>
              )}
            </div>

            <div className="form-group">
              <label>
                Last Name <span className="star">*</span>
              </label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
              />
              {errors.lastName && (
                <span className="error">{errors.lastName}</span>
              )}
            </div>
          </div>

          <div className="form-group">
            <label>
              Email Address <span className="star">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.emailEmpty && (
              <span className="error">{errors.emailEmpty}</span>
            )}
            {errors.emailValid && (
              <span className="error">{errors.emailValid}</span>
            )}
          </div>

          <div className="form-group radio">
            <label>
              Query Type <span className="star">*</span>
            </label>

            <div id="query">
              <div
                className={`query-type ${
                  formData.queryType === "General Enquiry"
                    ? "radio-selected"
                    : ""
                }`}
              >
                <input
                  type="radio"
                  name="queryType"
                  value="General Enquiry"
                  checked={formData.queryType === "General Enquiry"}
                  onChange={handleChange}
                />
                <label>General Enquiry</label>
              </div>

              <div
                className={`query-type ${
                  formData.queryType === "Support Request"
                    ? "radio-selected"
                    : ""
                }`}
              >
                <input
                  type="radio"
                  name="queryType"
                  value="Support Request"
                  checked={formData.queryType === "Support Request"}
                  onChange={handleChange}
                />
                <label>Support Request</label>
              </div>
            </div>

            {errors.queryType && (
              <span className="error">{errors.queryType}</span>
            )}
          </div>

          <div className="form-group">
            <label>
              Message <span className="star">*</span>
            </label>
            <textarea
              rows="4"
              name="message"
              value={formData.message}
              onChange={handleChange}
            />
            {errors.message && (
              <span className="error">{errors.message}</span>
            )}
          </div>

          <div className="form-group checkbox">
            <div>
              <input
                type="checkbox"
                name="consent"
                checked={formData.consent}
                onChange={handleChange}
              />
              <label>
                I consent to being contacted by the team{" "}
                <span className="star">*</span>
              </label>
            </div>

            {errors.consent && (
              <span className="error">{errors.consent}</span>
            )}
          </div>

          <button type="submit">Submit</button>
        </form>
      </div>
    </>
  );
}

export default ContactForm;