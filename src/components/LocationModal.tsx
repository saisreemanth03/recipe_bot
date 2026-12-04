"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Navigation, X, Search, Check, Building2, Compass } from "lucide-react";

export interface UserLocation {
  city: string;
  locality: string;
}

interface LocationModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLocation: UserLocation | null;
  onSelectLocation: (loc: UserLocation) => void;
  isFirstVisitPrompt?: boolean;
  onSkip?: () => void;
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
  { city: "Surat", locality: "Vesu", state: "Gujarat" },
  { city: "Jaipur", locality: "C-Scheme", state: "Rajasthan" },
  { city: "Udaipur", locality: "Fateh Sagar", state: "Rajasthan" },
  { city: "Chandigarh", locality: "Sector 17", state: "Punjab" },
  { city: "Amritsar", locality: "Ranjit Avenue", state: "Punjab" },
  { city: "Kochi", locality: "Fort Kochi", state: "Kerala" },
  { city: "Thiruvananthapuram", locality: "Kowdiar", state: "Kerala" },
  { city: "Panaji", locality: "Miramar", state: "Goa" },
  { city: "Lucknow", locality: "Hazratganj", state: "Uttar Pradesh" },
  { city: "Patna", locality: "Boring Road", state: "Bihar" },
  { city: "Bhubaneswar", locality: "Saheed Nagar", state: "Odisha" },
  { city: "Indore", locality: "Vijay Nagar", state: "Madhya Pradesh" },
  { city: "Bhopal", locality: "Arera Colony", state: "Madhya Pradesh" },
  { city: "Guwahati", locality: "GS Road", state: "Assam" },
  { city: "Shillong", locality: "Police Bazar", state: "Meghalaya" },
];

export const LocationModal: React.FC<LocationModalProps> = ({
  isOpen,
  onClose,
  currentLocation,
  onSelectLocation,
  isFirstVisitPrompt = false,
  onSkip,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isDetecting, setIsDetecting] = useState(false);
  const [detectError, setDetectError] = useState("");

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const filteredLocations = POPULAR_CITIES.filter(
    (loc) =>
      loc.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      loc.locality.toLowerCase().includes(searchQuery.toLowerCase()) ||
      loc.state.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleUseCurrentLocation = () => {
    setIsDetecting(true);
    setDetectError("");
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          try {
            const url = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${pos.coords.latitude}&longitude=${pos.coords.longitude}&localityLanguage=en`;
            const res = await fetch(url);
            if (res.ok) {
              const data = (await res.json()) as {
                city?: string;
                locality?: string;
                principalSubdivision?: string;
              };
              const city = data.city || data.principalSubdivision || "India";
              const locality =
                data.locality ||
                data.principalSubdivision ||
                `Lat ${pos.coords.latitude.toFixed(2)}, Lon ${pos.coords.longitude.toFixed(2)}`;
              onSelectLocation({ city, locality });
              setIsDetecting(false);
              onClose();
              return;
            }
          } catch {
            // Fall through to coordinates fallback
          }
          setIsDetecting(false);
          onSelectLocation({
            city: "Your Area",
            locality: `Lat ${pos.coords.latitude.toFixed(2)}, Lon ${pos.coords.longitude.toFixed(2)}`,
          });
          onClose();
        },
        () => {
          setIsDetecting(false);
          setDetectError(
            "Location access was denied or unavailable. Pick a city below or browse openly."
          );
        },
        { timeout: 6000 }
      );
    } else {
      setIsDetecting(false);
      setDetectError("Browser geolocation is unavailable. Pick a city below or browse openly.");
    }
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    const parts = searchQuery.split(",");
    const city = parts[parts.length - 1]?.trim() || searchQuery.trim();
    const locality = parts.length > 1 ? parts[0].trim() : "City Center";
    onSelectLocation({ city, locality });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="location-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 15 }}
            className="relative w-full max-w-xl bg-white dark:bg-neutral-900 rounded-3xl shadow-2xl overflow-hidden z-10 border border-slate-100 dark:border-neutral-800 flex flex-col max-h-[85vh]"
          >
            <div className="p-6 pb-4 border-b border-slate-100 dark:border-neutral-800 bg-gradient-to-b from-slate-50 to-white dark:from-neutral-900 dark:to-neutral-900 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold">
                  <MapPin className="w-5 h-5 text-zomato-red" />
                </div>
                <div>
                  <h3 id="location-modal-title" className="text-xl font-bold text-slate-900 dark:text-neutral-100">
                    {isFirstVisitPrompt ? "Where Are You Cooking From?" : "Choose Your Location"}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-neutral-400 font-medium">
                    Auto-detect or choose your city for local dish names—or skip to browse all of India freely
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close location modal"
                className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-neutral-800 text-slate-400 hover:text-slate-700 dark:hover:text-neutral-200 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 pb-3 space-y-4">
              <form onSubmit={handleCustomSubmit} className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search city, area, locality, or landmark (e.g. Bandra, Mumbai)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-28 py-3.5 bg-slate-50 dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 rounded-2xl text-sm font-medium text-slate-800 dark:text-neutral-100 placeholder-slate-400 dark:placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-zomato-red/20 focus:border-zomato-red transition"
                />
                {searchQuery.trim() && (
                  <button
                    type="submit"
                    className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 bg-slate-900 hover:bg-black dark:bg-rose-500 dark:hover:bg-rose-600 text-white text-xs font-bold rounded-xl transition shadow-sm"
                  >
                    Set City
                  </button>
                )}
              </form>

              <button
                type="button"
                onClick={handleUseCurrentLocation}
                disabled={isDetecting}
                className="w-full flex items-center justify-between p-4 bg-red-50/60 hover:bg-red-50 dark:bg-rose-950/20 dark:hover:bg-rose-950/30 border border-red-100 dark:border-rose-950/40 rounded-2xl transition group text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white dark:bg-neutral-800 text-zomato-red flex items-center justify-center shadow-xs group-hover:scale-105 transition">
                    <Navigation className={`w-4 h-4 ${isDetecting ? "animate-spin text-zomato-red" : ""}`} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800 dark:text-neutral-100 flex items-center gap-1.5">
                      {isDetecting ? "Detecting GPS location..." : "Use Current Location"}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-neutral-400">
                      Auto-detect using GPS & reverse geocoding
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-zomato-red group-hover:translate-x-1 transition flex items-center gap-0.5">
                  Detect &rarr;
                </span>
              </button>

              {detectError && (
                <p className="text-xs font-semibold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 rounded-xl px-3.5 py-2">
                  {detectError}
                </p>
              )}
            </div>

            <div className="p-6 pt-2 overflow-y-auto flex-1 divide-y divide-slate-100 dark:divide-neutral-800">
              <div className="py-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-neutral-500 flex items-center gap-1.5 mb-3">
                  <Building2 className="w-3.5 h-3.5" />
                  Popular Cities & Localities
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {filteredLocations.map((item, idx) => {
                    const isSelected = Boolean(
                      currentLocation &&
                        currentLocation.city.toLowerCase() === item.city.toLowerCase() &&
                        currentLocation.locality.toLowerCase().includes(item.locality.toLowerCase())
                    );

                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          onSelectLocation({ city: item.city, locality: item.locality });
                          onClose();
                        }}
                        className={`flex items-start justify-between p-3 rounded-2xl text-left border transition ${
                          isSelected
                            ? "bg-zomato-red/5 dark:bg-rose-950/20 border-zomato-red/30 shadow-xs"
                            : "bg-white dark:bg-neutral-800/60 hover:bg-slate-50 dark:hover:bg-neutral-800 border-slate-100 dark:border-neutral-800"
                        }`}
                      >
                        <div className="min-w-0 pr-2">
                          <div className="flex items-center gap-1.5">
                            <p className="text-sm font-bold text-slate-800 dark:text-neutral-100 truncate">
                              {item.locality}
                            </p>
                          </div>
                          <p className="text-xs text-slate-400 dark:text-neutral-500 font-medium truncate">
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

            <div className="p-4 bg-slate-50 dark:bg-neutral-900/80 border-t border-slate-100 dark:border-neutral-800 flex items-center justify-between text-xs text-slate-500 dark:text-neutral-400 gap-2 flex-wrap">
              <span className="flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-slate-400" />
                {currentLocation ? (
                  <>
                    Current:{" "}
                    <strong className="text-slate-800 dark:text-neutral-200">
                      {currentLocation.locality}, {currentLocation.city}
                    </strong>
                  </>
                ) : (
                  <span>Browsing openly across Pan-India</span>
                )}
              </span>
              <button
                type="button"
                onClick={onSkip ?? onClose}
                className="text-xs font-bold text-slate-600 dark:text-neutral-300 hover:text-slate-900 dark:hover:text-white underline cursor-pointer"
              >
                {currentLocation ? "Done" : "Skip & Browse Openly"}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
