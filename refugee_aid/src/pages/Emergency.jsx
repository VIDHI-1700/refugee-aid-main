
import React from "react";
const Emergency = () => {
  const contacts = [
    { name: "Police", number: "100" },
    { name: "Ambulance", number: "108" },
    { name: "Fire Services", number: "101" },
  ];

  // 📍 Demo location sharing
  const shareLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const lat = pos.coords.latitude;
          const lon = pos.coords.longitude;
          alert(`Your Location:\nLatitude: ${lat}\nLongitude: ${lon}`);
        },
        () => {
          alert("Unable to fetch location. Please allow location access.");
        }
      );
    } else {
      alert("Geolocation is not supported by your browser.");
    }
  };

  return (
    <div className="py-20 bg-red-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-6 text-red-600">Emergency Contacts</h2>
        <p className="text-gray-700 mb-8">
          In case of urgent need, reach out immediately using the following contacts:
        </p>

        {/* Emergency Contact Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {contacts.map((contact, index) => (
            <div key={index} className="p-6 bg-white rounded-lg shadow-md">
              <h3 className="text-xl font-semibold">{contact.name}</h3>
              <p className="text-gray-600">
                <a
                  href={`tel:${contact.number}`}
                  className="text-blue-600 hover:underline"
                >
                  Dial {contact.number}
                </a>
              </p>
            </div>
          ))}
        </div>

        {/* Extra Emergency Actions */}
        <div className="flex justify-center gap-6">
          {/* SMS Alert (demo) */}
          <a
            href="sms:108?body=Need urgent help"
            className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
          >
            Send SMS Alert
          </a>

          {/* Location Sharing (demo) */}
          <button
            onClick={shareLocation}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Share Location
          </button>
        </div>
      </div>
    </div>
  );
};

export default Emergency;