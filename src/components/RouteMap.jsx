import { MapContainer, TileLayer, Marker, Popup, Polyline } from "react-leaflet";
import L from "leaflet";

// Fix default Leaflet marker icon issue in Vite/React
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

const DefaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

export default function RouteMap({ kitchen, routes }) {
  const center = [kitchen.latitude, kitchen.longitude];

  return (
    <div style={{ height: "420px", width: "100%", borderRadius: "8px", overflow: "hidden", border: "1px solid #cbd5e1" }}>
      <MapContainer center={center} zoom={12} style={{ height: "100%", width: "100%" }}>
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Cloud Kitchen Depot Marker */}
        <Marker position={center}>
          <Popup>
            <strong>Kitchen Depot:</strong> {kitchen.name}
          </Popup>
        </Marker>

        {/* Render each driver's route line and stop markers */}
        {routes.map((route) => {
          const pathCoords = [
            center,
            ...route.stops.map((s) => [s.latitude, s.longitude]),
            center, // Return to kitchen
          ];

          return (
            <div key={route.route_id}>
              <Polyline positions={pathCoords} color={route.color} weight={4} />
              {route.stops.map((stop) => (
                <Marker key={stop.order_id} position={[stop.latitude, stop.longitude]}>
                  <Popup>
                    <strong>Stop #{stop.stop_number}</strong> ({route.driver_name})<br />
                    {stop.customer_name} — {stop.delivery_address}<br />
                    Window: {stop.time_window}
                  </Popup>
                </Marker>
              ))}
            </div>
          );
        })}
      </MapContainer>
    </div>
  );
}