import React from "react";
import { NavLink } from "react-router-dom";

const Footer = ({ footer }) => {
  if (!footer) {
    return null;
  }

  return (
    <footer className="drive-footer bg-[#07435C] py-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 drive-footer-inner items-start">
          {/* Left: Logo + Socials */}
          <div className="footer-left flex flex-col items-start">
            {footer.logo && (
              <img
                src={footer.logo}
                alt="DriveRP"
                className="footer-logo w-[320px] md:w-[400px] h-auto mb-10 mt-10"
              />
            )}

            <div className="get-in-touch-row">
              <span className="block font-bold text-lg text-white mb-4">
                Get in touch
              </span>
              <span className="flex space-x-5 social-row">
                {footer.whatsapp_icon && (
                  <a href="#" aria-label="WhatsApp">
                    <img
                      src={footer.whatsapp_icon}
                      alt="whatsapp"
                      className="w-8 h-8"
                    />
                  </a>
                )}
                {footer.youtube_icon && (
                  <a href="#" aria-label="YouTube">
                    <img
                      src={footer.youtube_icon}
                      alt="youtube"
                      className="w-8 h-8"
                    />
                  </a>
                )}
                {footer.instagram_icon && (
                  <a href="#" aria-label="Instagram">
                    <img
                      src={footer.instagram_icon}
                      alt="instagram"
                      className="w-8 h-8"
                    />
                  </a>
                )}
                {footer.facebook_icon && (
                  <a href="#" aria-label="Facebook">
                    <img
                      src={footer.facebook_icon}
                      alt="facebook"
                      className="w-8 h-8"
                    />
                  </a>
                )}
              </span>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="footer-nav font-bold text-lg">
            <ul className="space-y-4">
              <li className="nav-blank h-6"></li>
              <li>
                <NavLink to="/" className="nav-link-footer text-white hover:underline">
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/about" className="nav-link-footer text-white hover:underline">
                  About Us
                </NavLink>
              </li>
              <li>
                <NavLink to="/contact" className="nav-link-footer text-white hover:underline">
                  Contact Us
                </NavLink>
              </li>
              <li>
                <NavLink to="/buy" className="nav-link-footer text-white hover:underline">
                  Buy Bike
                </NavLink>
              </li>
              <li>
                <NavLink to="/sell" className="nav-link-footer text-white hover:underline">
                  Sell Bike
                </NavLink>
              </li>
            </ul>
          </nav>

          {/* Categories */}
          <div className="footer-cats font-bold">
            <ul className="space-y-4">
              <li className="cats-heading font-bold text-white">
                Electric Two-Wheelers
              </li>
              <li className="cat-item text-white">Motorcycles</li>
              <li className="cat-item text-white">Scooters</li>
              <li className="cat-item text-white">Mopeds</li>
              <li className="cat-item text-white">ATV</li>
              <li className="cat-item text-white">Custom Bikes</li>
            </ul>
          </div>

          {/* Bike Image */}
          <div className="footer-bike-wrap flex justify-center items-center">
            {footer.bike_image && (
              <img
                src={footer.bike_image}
                alt="bike"
                className="footer-bike w-[300px] md:w-100 lg:h-[60%] object-cover"
              />
            )}
          </div>

          {/* Address */}
          <div className="footer-right text-white">
            <div className="address-title font-bold mb-3">Address:</div>
            <div className="address-lines space-y-3">
              <div className="addr-row flex items-center space-x-2">
                {footer.map_icon && (
                  <span className="addr-icon">
                    <img src={footer.map_icon} alt="map" className="w-5 h-5" />
                  </span>
                )}
                <span>{footer.address_line1}</span>
              </div>

              <div className="addr-row1">{footer.address_line2}</div>
              <div className="addr-row2">{footer.address_line3}</div>

              <div className="addr-row addr-site flex items-center space-x-2">
                {footer.internet_icon && (
                  <span className="addr-icon">
                    <img src={footer.internet_icon} alt="website" className="w-5 h-5" />
                  </span>
                )}
                <a
                  href={footer.website}
                  className="website-link text-white hover:underline"
                >
                  {footer.website}
                </a>
              </div>

              <div className="addr-row flex items-center space-x-2">
                {footer.phone_icon && (
                  <span className="addr-icon">
                    <img src={footer.phone_icon} alt="phone" className="w-5 h-5" />
                  </span>
                )}
                <span>{footer.phone}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
