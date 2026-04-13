"use client";

import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-routing-machine/dist/leaflet-routing-machine.css";

// Fix for default marker icons in Leaflet with Next.js
const DefaultIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

// Routing Component
function Routing({ userLocation, destination }: { userLocation: [number, number] | null, destination: [number, number] }) {
  const map = useMap();

  useEffect(() => {
    if (!map || !userLocation) return;

    // Dynamically import routing machine to avoid SSR issues
    import("leaflet-routing-machine").then(() => {
      // @ts-ignore - Leaflet Routing Machine adds itself to L
      const routingControl = L.Routing.control({
        waypoints: [
          L.latLng(userLocation[0], userLocation[1]),
          L.latLng(destination[0], destination[1])
        ],
        lineOptions: {
          styles: [{ color: "#38bdf8", weight: 6, opacity: 0.8 }],
          extendToWaypoints: true,
          missingRouteTolerance: 0
        },
        show: false, // Hide the text instructions panel
        addWaypoints: false,
        routeWhileDragging: false,
        fitSelectedRoutes: true,
      }).addTo(map);

      return () => map.removeControl(routingControl);
    });
  }, [map, userLocation, destination]);

  return null;
}

export default function InteractiveMap() {
  const destination: [number, number] = [11.590058, 37.383016]; // Bahir Dar Shop
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined" && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation([position.coords.latitude, position.coords.longitude]);
        },
        (error) => {
          console.error("Geolocation error:", error);
        }
      );
    }
  }, []);

  return (
    <div className="w-full h-full rounded-[40px] overflow-hidden border-4 border-white shadow-2xl relative">
      <MapContainer 
        center={destination} 
        zoom={15} 
        style={{ height: "100%", width: "100%" }}
        scrollWheelZoom={false}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        />
        
        {/* Shop Marker */}
        <Marker position={destination}>
          <Popup>
            <div className="font-heading">
              <p className="font-bold text-slate-900 text-sm">Ayermeda Laundry</p>
              <p className="text-xs text-slate-500">Bahir Dar, Ethiopia</p>
            </div>
          </Popup>
        </Marker>

        {/* User Marker if found */}
        {userLocation && (
          <Marker position={userLocation}>
            <Popup>You are here</Popup>
          </Marker>
        )}

        {/* Directions Logic */}
        <Routing userLocation={userLocation} destination={destination} />
      </MapContainer>

      {/* Static Overlay for aesthetic unification */}
      <div className="absolute top-4 left-4 z-[1000] bg-white/80 backdrop-blur-md p-3 rounded-2xl border border-white shadow-lg pointer-events-none">
         <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 mb-1">Status</p>
         <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-sky-400 rounded-full animate-pulse" />
            <span className="text-xs font-bold text-slate-900">Live Route Active</span>
         </div>
      </div>
    </div>
  );
}
