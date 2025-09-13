import React, { useState } from "react";
import { MapPin, Globe, Phone } from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { submitContactForm } from "../api/api"; 

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    reason: "",
    find_us: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    let newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    else if (!/^[A-Za-z\s]+$/.test(formData.name))
      newErrors.name = "Name must contain only letters";

    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (
      !/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(formData.email)
    )
      newErrors.email = "Invalid email format";

    if (!formData.phone.trim()) newErrors.phone = "Phone is required";
    else if (!/^[0-9]{10}$/.test(formData.phone))
      newErrors.phone = "Phone number must be 10 digits";

    if (!formData.reason) newErrors.reason = "Select a reason";
    if (!formData.find_us) newErrors.find_us = "Select how you found us";
    if (!formData.message.trim()) newErrors.message = "Message is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    submitContactForm(formData)
      .then(() => {
        toast.success(
          `Thank you for contacting us! We will reach you soon at ${formData.email}.`,
          { position: "top-center" }
        );
        setFormData({
          name: "",
          email: "",
          phone: "",
          reason: "",
          find_us: "",
          message: "",
        });
      })
      .catch(() =>
        toast.error("Something went wrong! Please try again.", {
          position: "top-center",
        })
      );
  };
  return (
    <div className="p-6 md:p-12">
      <ToastContainer />
      {/* Common Title */}
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-sky-900">
        Contact Us
      </h2>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Left: Contact Form */}
        <form
          className="w-full md:w-1/2 flex flex-col gap-4 bg-white p-6 rounded-xl"
          onSubmit={handleSubmit}
        >
          <div>
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              className={`border p-3 placeholder:text-black placeholder:font-bold rounded-lg w-full focus:ring-2 ${errors.name ? "border-red-500" : "focus:ring-sky-400"
                }`}
              required
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name}</p>
            )}
          </div>

          <div>
            <input
              type="email"
              name="email"
              placeholder="E-mail Address"
              value={formData.email}
              onChange={handleChange}
              className={`border p-3 placeholder:text-black placeholder:font-bold rounded-lg w-full focus:ring-2 ${errors.email ? "border-red-500" : "focus:ring-sky-400"
                }`}
              required
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          <div>
            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              className={`border p-3 rounded-lg placeholder:text-black placeholder:font-bold w-full focus:ring-2 ${errors.phone ? "border-red-500" : "focus:ring-sky-400"
                }`}
              required
            />
            {errors.phone && (
              <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
            )}
          </div>

          <div>
            <select
              name="reason"
              value={formData.reason}
              onChange={handleChange}
              className={`border p-3 font-bold rounded-lg w-full focus:ring-2 ${errors.reason ? "border-red-500" : "focus:ring-sky-400"
                }`}
              required
            >
              <option value="" disabled>
                Reason to Contact
              </option>
              <option value="General Enquiry">General Enquiry</option>
              <option value="Buy a Bike">Buy a Bike</option>
              <option value="Sell a Bike">Sell a Bike</option>
              <option value="Exchange a Bike">Exchange a Bike</option>
              <option value="RTO Service">RTO Service</option>
              <option value="Other">Other</option>
            </select>
            {errors.reason && (
              <p className="text-red-500 text-sm mt-1">{errors.reason}</p>
            )}
          </div>

          <div>
            <select
              name="find_us"
              value={formData.find_us}
              onChange={handleChange}
              className={`border p-3 rounded-lg font-bold w-full focus:ring-2 ${errors.find_us ? "border-red-500" : "focus:ring-sky-400"
                }`}
              required
            >
              <option value="" disabled>
                How did you find out about us?
              </option>
              <option value="google">Google</option>
              <option value="instagram">Instagram</option>
              <option value="youtube">YouTube</option>
              <option value="website">Website</option>
              <option value="facebook">Facebook</option>
              <option value="olx">OLX</option>
              <option value="walk-in">Walk-in</option>
            </select>
            {errors.find_us && (
              <p className="text-red-500 text-sm mt-1">{errors.find_us}</p>
            )}
          </div>

          <div>
            <textarea
              name="message"
              placeholder="Message"
              rows="4"
              value={formData.message}
              onChange={handleChange}
              className={`border p-3 placeholder:text-black placeholder:font-bold rounded-lg w-full focus:ring-2 ${errors.message ? "border-red-500" : "focus:ring-sky-400"
                }`}
              required
            />
            {errors.message && (
              <p className="text-red-500 text-sm mt-1">{errors.message}</p>
            )}
          </div>

          <button
            type="submit"
            className="bg-[#07435C] w-25 cursor-pointer text-white py-3 rounded-lg font-bold hover:bg-sky-800"
          >
            Send
          </button>
        </form>

        {/* Right: Map + Address */}
        <div className="w-full md:w-1/2 flex mt-6 flex-col items-center">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3952.7193898828787!2d79.9754!3d12.6885!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52fbbf8f0!2sDrive%20RP!5e0!3m2!1sen!2sin!4v1694280000"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            title="Drive RP Map"
            className="rounded-lg shadow-lg"
          ></iframe>

          {/* Address Section */}
          <div className="mt-6 w-full px-6">
            <div className="flex items-start gap-2 mb-2">
              <MapPin className="text-sky-900 w-5 h-5 mt-1" />
              <p className="text-xl font-medium">
                51, Rajaji Street, <br />
                GST Road, <br />
                Chengalpattu - 603104, <br />
                Tamil Nadu, India.
              </p>
            </div>

            <div className="flex items-center text-xl font-medium gap-2 mb-2">
              <Globe className="text-sky-900 w-5 h-5" />
              <p>www.DriveRp.in</p>
            </div>

            <div className="flex items-center text-xl font-medium gap-2">
              <Phone className="text-sky-900 w-5 h-5" />
              <p>+91 987 952 1234</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
