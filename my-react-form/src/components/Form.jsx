import { useState } from "react";
import "../App.css";

function Form() {
  const [formData, setFormData] = useState({
    name: "",
    lastName: "",
    email: "",
    contact: "",
    gender: "",
    interests: [],
    resume: null,
    website: "",
    country: "usa",
    about: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;

    if (type === "checkbox") {
      setFormData({
        ...formData,
        interests: checked
          ? [...formData.interests, value]
          : formData.interests.filter((item) => item !== value),
      });
    } else if (type === "file") {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data Submitted:", formData);
    alert("Form submitted successfully!");
  };

  return (
    <div className="form-container">
      <div className="form-card">
        <div className="form-header">
          <h1 className="form-title">
            <span className="emoji">📝</span> Registration Form
          </h1>
          <p className="form-subtitle">
            Fill in all the required fields to complete your application
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name" className="form-label required">
                First Name
              </label>
              <input
                value={formData.name}
                onChange={handleChange}
                type="text"
                id="name"
                name="name"
                className="form-input"
                placeholder="Enter your first name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="lastName" className="form-label required">
                Last Name
              </label>
              <input
                value={formData.lastName}
                onChange={handleChange}
                type="text"
                id="lastName"
                name="lastName"
                className="form-input"
                placeholder="Enter your last name"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="email" className="form-label required">
                Email Address
              </label>
              <input
                value={formData.email}
                onChange={handleChange}
                type="email"
                id="email"
                name="email"
                className="form-input"
                placeholder="example@email.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact" className="form-label required">
                Contact Number
              </label>
              <input
                value={formData.contact}
                onChange={handleChange}
                type="tel"
                id="contact"
                name="contact"
                className="form-input"
                placeholder="+20 123 456 7890"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label required">Gender</label>
            <div className="radio-group">
              <label className="radio-label">
                <input
                  type="radio"
                  name="gender"
                  value="male"
                  checked={formData.gender === "male"}
                  onChange={handleChange}
                  className="radio-input"
                />
                <span className="radio-text">👨 Male</span>
              </label>

              <label className="radio-label">
                <input
                  type="radio"
                  name="gender"
                  value="female"
                  checked={formData.gender === "female"}
                  onChange={handleChange}
                  className="radio-input"
                />
                <span className="radio-text">👩 Female</span>
              </label>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Interests</label>
            <div className="checkbox-group">
              {["sports", "traveling", "programming"].map((interest) => (
                <label key={interest} className="checkbox-label">
                  <input
                    type="checkbox"
                    name="interests"
                    value={interest}
                    checked={formData.interests.includes(interest)}
                    onChange={handleChange}
                    className="checkbox-input"
                  />
                  <span className="checkbox-text">
                    {interest === "sports" && "⚽ "}
                    {interest === "traveling" && "✈️ "}
                    {interest === "programming" && "💻 "}
                    {interest.charAt(0).toUpperCase() + interest.slice(1)}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Upload Resume</label>
            <div className={`file-upload ${formData.resume ? "has-file" : ""}`}>
              <label htmlFor="resume" className="file-label">
                📎 Choose File
              </label>
              <input
                onChange={handleChange}
                type="file"
                id="resume"
                name="resume"
                className="file-input"
                accept=".pdf,.doc,.docx"
              />
              {formData.resume && (
                <span className="file-name">{formData.resume.name}</span>
              )}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="website" className="form-label">
              Website URL
            </label>
            <input
              value={formData.website}
              onChange={handleChange}
              type="url"
              id="website"
              name="website"
              className="form-input"
              placeholder="https://example.com"
            />
          </div>

          <div className="form-group">
            <label htmlFor="country" className="form-label">
              Country
            </label>
            <select
              value={formData.country}
              onChange={handleChange}
              id="country"
              name="country"
              className="form-select"
            >
              <option value="usa">🇺🇸 United States</option>
              <option value="canada">🇨🇦 Canada</option>
              <option value="uk">🇬🇧 United Kingdom</option>
              <option value="australia">🇦🇺 Australia</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="about" className="form-label">
              About Me
            </label>
            <textarea
              value={formData.about}
              onChange={handleChange}
              id="about"
              name="about"
              className="form-textarea"
              rows="4"
              placeholder="Tell us something about yourself..."
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="submit-btn">
              📤 Submit Application
            </button>

            <button
              type="button"
              className="reset-btn"
              onClick={() => {
                setFormData({
                  name: "",
                  lastName: "",
                  email: "",
                  contact: "",
                  gender: "",
                  interests: [],
                  resume: null,
                  website: "",
                  country: "usa",
                  about: "",
                });
              }}
            >
              🔄 Reset Form
            </button>
          </div>

          <div className="form-footer">
            <p className="footer-text">
              * Fields marked with an asterisk are required
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Form;
