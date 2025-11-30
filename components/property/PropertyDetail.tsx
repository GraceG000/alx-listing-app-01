import { PropertyProps } from "@/interfaces/index";
import { useState } from "react";

const PropertyDetail: React.FC<{ property: PropertyProps }> = ({ property }) => {
  const [activeTab, setActiveTab] = useState("offer");

  return (
    <div>
      {/* TITLE */}
      <h1 className="text-4xl font-bold">{property.name}</h1>

      <div className="flex items-center space-x-3 mt-2 text-gray-600">
        <span className="text-yellow-500 font-semibold">⭐ {property.rating}</span>
        <span>
          {property.address.city}, {property.address.country}
        </span>
      </div>

      {/* MAIN IMAGE — since your interface has only ONE image */}
      <div className="mt-6">
        <img
          src={property.image}
          alt={property.name}
          className="w-full h-80 object-cover rounded-lg"
        />
      </div>

      {/* TABS */}
      <div className="mt-8 border-b flex space-x-6">
        <button
          className={`pb-2 ${
            activeTab === "offer" ? "border-b-2 border-black font-medium" : ""
          }`}
          onClick={() => setActiveTab("offer")}
        >
          What we offer
        </button>

        <button
          className={`pb-2 ${
            activeTab === "desc" ? "border-b-2 border-black font-medium" : ""
          }`}
          onClick={() => setActiveTab("desc")}
        >
          Description
        </button>

        <button
          className={`pb-2 ${
            activeTab === "host" ? "border-b-2 border-black font-medium" : ""
          }`}
          onClick={() => setActiveTab("host")}
        >
          About host
        </button>
      </div>

      {/* TAB CONTENT */}
      <div className="mt-4">
        {activeTab === "offer" && (
          <div>
            <h2 className="text-2xl font-semibold mb-3">Amenities</h2>

            <ul className="flex flex-wrap gap-3">
              {property.category.map((item, i) => (
                <li key={i} className="bg-gray-200 px-3 py-1 rounded-md">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === "desc" && (
          <p className="text-gray-700">{property.description}</p>
        )}

        {activeTab === "host" && (
          <p className="text-gray-700">
            Host information not provided in interface.
          </p>
        )}
      </div>

      {/* OFFERS */}
      <div className="mt-8">
        <h2 className="text-2xl font-semibold mb-3">Included Offers</h2>

        <ul className="space-y-2">
          {Object.entries(property.offers).map(([key, value], i) => (
            <li key={i} className="flex justify-between">
              <span className="capitalize">{key}</span>
              <span>{value ? "✔ Available" : "✖ Not available"}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* DISCOUNT (optional) */}
      {property.discount && (
        <p className="mt-4 text-green-600 font-semibold">
          Discount: {property.discount}
        </p>
      )}
    </div>
  );
};

export default PropertyDetail;
