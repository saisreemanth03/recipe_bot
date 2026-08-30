"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Navigation, X, Search, Check, Building2, Compass } from "lucide-react";

export interface UserLocation {
  city: string;
  locality: string;
}

interface LocationModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLocation: UserLocation;
  onSelectLocation: (loc: UserLocation) => void;
}

const POPULAR_CITIES = [
  { city: "Bengaluru", locality: "Indiranagar", state: "Karnataka" },
  { city: "Bengaluru", locality: "Koramangala", state: "Karnataka" },
  { city: "Bengaluru", locality: "HSR Layout", state: "Karnataka" },
  { city: "Mumbai", locality: "Bandra West", state: "Maharashtra" },
  { city: "Mumbai", locality: "Andheri East", state: "Maharashtra" },
  { city: "Delhi NCR", locality: "Connaught Place", state: "Delhi" },
  { city: "Delhi NCR", locality: "Cyber City, Gurgaon", state: "Haryana" },
  { city: "Hyderabad", locality: "Hitech City", state: "Telangana" },
  { city: "Hyderabad", locality: "Banjara Hills", state: "Telangana" },
  { city: "Chennai", locality: "T. Nagar", state: "Tamil Nadu" },
  { city: "Chennai", locality: "Adyar", state: "Tamil Nadu" },
  { city: "Kolkata", locality: "Park Street", state: "West Bengal" },
  { city: "Pune", locality: "Koregaon Park", state: "Maharashtra" },
  { city: "Ahmedabad", locality: "SG Highway", state: "Gujarat" },
  { city: "Jaipur", locality: "C-Scheme", state: "Rajasthan" },
  { city: "Chandigarh", locality: "Sector 17", state: "Punjab/Haryana" },
  { city: "Kochi", locality: "Fort Kochi", state: "Kerala" },
  { city: "Lucknow", locality: "Hazratganj", state: "Uttar Pradesh" },
];

export const LocationModal: React.FC<LocationModalProps> = ({
  isOpen,
  onClose,
  currentLocation,
  onSelectLocation,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isDetecting, setIsDetecting] = useState(false);
  const [customLocality, setCustomLocality] = useState("");

  if (!isOpen) return null;

  const filteredLocations = POPULAR_CITIES.filter(
    (loc) =>
      loc.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      loc.locality.toLowerCase().includes(searchQuery.toLowerCase()) ||
      loc.state.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleUseCurrentLocation = () => {
    setIsDetecting(true);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setIsDetecting(false);
          const detectedLoc = {
            city: "Detected Location",
            locality: `Lat: ${pos.coords.latitude.toFixed(2)}, Long: ${pos.coords.longitude.toFixed(2)}`,
          };
          onSelectLocation(detectedLoc);
          onClose();
        },
        () => {
          setIsDetecting(false);
          // Fallback if permission denied
          onSelectLocation({ city: "Bengaluru", locality: "Indiranagar (Default)" });
          onClose();
        },
        { timeout: 6000 }
      );
    } else {
      setIsDetecting(false);
      onSelectLocation({ city: "Bengaluru", locality: "Indiranagar" });
      onClose();
    }
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    const parts = searchQuery.split(",");
    const city = parts[parts.length - 1]?.trim() || searchQuery.trim();
    const locality = parts.length > 1 ? parts[0].trim() : "Downtown";
    onSelectLocation({ city, locality });
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 15 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 15 }}
          className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl overflow-hidden z-10 border border-slate-100 flex flex-col max-h-[85vh]"
        >
          {/* Header */}
          <div className="p-6 pb-4 border-b border-slate-100 bg-gradient-to-b from-slate-50 to-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold">
                <MapPin className="w-5 h-5 text-zomato-red" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">Choose Your Location</h3>
                <p className="text-xs text-slate-500 font-medium">
                  Tailors quick grocery routing and trending regional dishes
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Search Box */}
          <div className="p-6 pb-3 space-y-4">
            <form onSubmit={handleCustomSubmit} className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search city, area, locality, or landmark (e.g. Bandra, Mumbai)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-28 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-zomato-red/20 focus:border-zomato-red transition"
              />
              {searchQuery.trim() && (
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 bg-slate-900 hover:bg-black text-white text-xs font-bold rounded-xl transition shadow-sm"
                >
                  Set City
                </button>
              )}
            </form>

            {/* GPS Detection Button */}
            <button
              onClick={handleUseCurrentLocation}
              disabled={isDetecting}
              className="w-full flex items-center justify-between p-4 bg-red-50/60 hover:bg-red-50 border border-red-100 rounded-2xl transition group text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-white text-zomato-red flex items-center justify-center shadow-xs group-hover:scale-105 transition">
                  <Navigation className={`w-4 h-4 ${isDetecting ? "animate-spin text-zomato-red" : ""}`} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                    {isDetecting ? "Detecting GPS location..." : "Use Current Location"}
                  </h4>
                  <p className="text-xs text-slate-500">Auto-detect using GPS / Browser Geolocation</p>
                </div>
              </div>
              <span className="text-xs font-semibold text-zomato-red group-hover:translate-x-1 transition flex items-center gap-0.5">
                Detect &rarr;
              </span>
            </button>
          </div>

          {/* Cities List */}
          <div className="p-6 pt-2 overflow-y-auto flex-1 divide-y divide-slate-100">
            <div className="py-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mb-3">
                <Building2 className="w-3.5 h-3.5" />
                Popular Cities & Localities
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {filteredLocations.map((item, idx) => {
                  const isSelected =
                    currentLocation.city.toLowerCase() === item.city.toLowerCase() &&
                    currentLocation.locality.toLowerCase().includes(item.locality.toLowerCase());

                  return (
                    <button
                      key={idx}
                      onClick={() => {
                        onSelectLocation({ city: item.city, locality: item.locality });
                        onClose();
                      }}
                      className={`flex items-start justify-between p-3 rounded-2xl text-left border transition ${
                        isSelected
                          ? "bg-zomato-red/5 border-zomato-red/30 shadow-xs"
                          : "bg-white hover:bg-slate-50 border-slate-100"
                      }`}
                    >
                      <div className="min-w-0 pr-2">
                        <div className="flex items-center gap-1.5">
                          <p className="text-sm font-bold text-slate-800 truncate">{item.locality}</p>
                        </div>
                        <p className="text-xs text-slate-400 font-medium truncate">
                          {item.city}, {item.state}
                        </p>
                      </div>
                      {isSelected && (
                        <div className="w-5 h-5 rounded-full bg-zomato-red text-white flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span className="flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-slate-400" />
              Current: <strong className="text-slate-800">{currentLocation.locality}, {currentLocation.city}</strong>
            </span>
            <button
              onClick={onClose}
              className="text-xs font-bold text-slate-600 hover:text-slate-900 underline"
            >
              Done
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
