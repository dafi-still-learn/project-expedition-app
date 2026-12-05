// SEBUAH KOMPONEN YANG DIGUNAKAN UNTUK MENANDAKAN MARK DI PETA DARI ASAL DAN TUJUAN
import React, { memo, useMemo, useEffect, useRef, useState } from "react";

import { useGetDataLocation } from "../hooks/useGetDataLocation";
=import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
// import "leaflet-routing-machine";
// import "leaflet-routing-machine/dist/leaflet-routing-machine.css";

delete L.Icon.Default.prototype._getIconUrl;


L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const mitraIcons = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-green.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

export default memo(function PackageMapLocation() {
  //   const [mode, setMode] = useState("origin");
  //   const [saving, setSaving] = useState(false);
  const mapRef = useRef(null);

  const { dataLocation, loadingLocation } = useGetDataLocation();

  const safeMarkers = React.useMemo(() => {
    if (loadingLocation || !Array.isArray(dataLocation)) return [];

    return dataLocation
      .filter(
        (mitra) =>
          mitra.id !== null &&
          Number.isFinite(mitra.latitude_mitra) &&
          Number.isFinite(mitra.longitude_mitra),
      )
      .map((mitra) => (
        <React.Fragment key={mitra.id}>
          <Marker
            position={[mitra.latitude_mitra, mitra.longitude_mitra]}
            icon={mitraIcons}
          >
            <Popup>{mitra.nama_wilayah_mitra}</Popup>
          </Marker>
        </React.Fragment>
      ));
  }, [dataLocation, loadingLocation, mitraIcons]);
  const setMapRef = useRef((el: any) => {
    mapRef.current = el;
  }).current;

  return (
    <>
      {/* INFO PETA */}
      <MapContainer
        ref={setMapRef}
        center={[-2.5, 118]}
        zoom={5}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {safeMarkers.length > 0 && safeMarkers}

        {loadingLocation && <div className="loading-overlay">loading...</div>}
      </MapContainer>
    </>
  );
});
