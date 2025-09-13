import React, { useEffect, useState } from "react";
import { getSellBikeData } from "../api/api"; 

export default function SellBike() {
  const [data, setData] = useState(null);

  useEffect(() => {
    getSellBikeData()
      .then((res) => {
        setData(res.data);
      })
      .catch(() => {
        setData(null); 
      });
  }, []);

  if (!data) return <p className="text-center mt-10 text-xl">Loading...</p>;

  const brandOptions = data.brand_options?.split(",") || [];
  const modelOptions = data.model_options?.split(",") || [];
  const variantOptions = data.variant_options?.split(",") || [];
  const kmsOptions = data.kms_options?.split(",") || [];
  const ownerOptions = data.owner_options?.split(",") || [];

  return (
    <div className="w-full">
      {/* Section 1 - Top Banner */}
      <div className="relative">
        <img
          src={data.top_banner_image}
          alt="Top Banner"
          className="w-full h-[150px] sm:h-[300px] md:h-[350px] lg:h-[400px] object-cover"
        />
        <div className="absolute inset-0 flex items-center justify-start bg-black/40">
          <p
            className="text-black mx-4 sm:mx-10 backdrop-blur-40 text-base sm:text-xl md:text-3xl lg:text-5xl max-w-xl p-4 sm:p-6 bg-[#D9D9D9]/30 rounded text-center md:text-left"
            style={{ textShadow: "2px 2px 4px #2794C2" }}
          >
            {data.top_banner_text}
          </p>
        </div>
      </div>

      {/* Section 2 - Middle Banner */}
      <div className="relative my-6 sm:my-8 border-4 sm:border-8 border-[#235A72] rounded-xl sm:rounded-2xl mx-2 sm:mx-4">
        <img
          src={data.second_banner_image}
          alt="Second Banner"
          className="w-full h-[220px] sm:h-[350px] md:h-[450px] lg:h-[500px] object-cover rounded-xl sm:rounded-2xl"
        />

        {/* Top Text */}
        <div className="absolute top-3 sm:top-6 left-1/2 transform -translate-x-1/2 text-center text-dark w-[90%]">
          <h2
            className="text-lg sm:text-2xl md:text-3xl font-bold"
            dangerouslySetInnerHTML={{ __html: data.second_banner_top_text }}
          />
        </div>

        {/* Dropdowns */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/30 px-2">
          <div className="bg-[#ffffff] shadow-lg rounded-lg lg:rounded-4xl px-3 sm:px-6 py-2 sm:py-4 flex flex-wrap gap-2 sm:gap-0 overflow-hidden w-full max-w-6xl justify-center">
            <select className="p-1 sm:p-2 text-sm sm:text-base border-r-2 border-black focus:outline-none">
              {brandOptions.map((b, i) => (
                <option key={i}>{b}</option>
              ))}
            </select>
            <select className="p-1 sm:p-2 text-sm sm:text-base border-r-2 border-black focus:outline-none">
              {modelOptions.map((m, i) => (
                <option key={i}>{m}</option>
              ))}
            </select>
            <select className="p-1 sm:p-2 text-sm sm:text-base border-r-2 border-black focus:outline-none">
              {variantOptions.map((v, i) => (
                <option key={i}>{v}</option>
              ))}
            </select>
            <input
              type="text"
              className="p-1 sm:p-2 text-sm sm:text-base border-r-2 border-black focus:outline-none"
              placeholder="Year"
            />
            <select className="p-1 sm:p-2 text-sm sm:text-base border-r-2 border-black focus:outline-none">
              {kmsOptions.map((k, i) => (
                <option key={i}>{k}</option>
              ))}
            </select>
            <select className="p-1 sm:p-2 text-sm sm:text-base  focus:outline-none">
              {ownerOptions.map((o, i) => (
                <option key={i}>{o}</option>
              ))}
            </select>
            <button className="bg-[#d9d9d9] text-black px-3 lg:px-8 py-4 text-sm sm:text-base rounded-lg">
              Get Price
            </button>
          </div>
        </div>

        {/* Bottom Text */}
        <div
          className="absolute bottom-3 sm:bottom-6 left-1/2 transform -translate-x-1/2 
                bg-white/40 backdrop-blur-xl rounded-lg p-2 
                text-sm sm:text-base md:text-lg"
        >
          <p className="text-center text-black font-medium">
            {data.second_banner_bottom_text}
          </p>
        </div>
      </div>

      {/* Section 3 - How It Works */}
      <div className="text-center py-8 sm:py-10">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6">
          {data.third_title}
        </h2>
        <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6">
          {data.how_it_works.map((item, index) => (
            <React.Fragment key={item.id}>
              <div className="flex flex-col items-center p-2 sm:p-4">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-32 sm:w-48 md:w-56 h-auto object-contain mb-3 sm:mb-4"
                />
                <p className="text-lg sm:text-xl md:text-2xl font-medium">
                  {item.title}
                </p>
              </div>

              {/* Show > only if not the last item */}
              {index < data.how_it_works.length - 1 && (
                <span className="text-3xl sm:text-4xl lg:text-9xl font-bold text-black mx-2">
                  &lt;
                </span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
