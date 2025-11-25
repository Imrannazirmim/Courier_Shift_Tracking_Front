import "leaflet/dist/leaflet.css";
import { useRef } from "react";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import { useLoaderData } from "react-router";

const Maps = () => {
      const centerData = useLoaderData();
      const mapRef = useRef(null);

      const handleSearchLocation = (e) => {
            e.preventDefault();
            const location = e.target.location.value;
            const district = centerData.find((c) => c.district.toLowerCase().includes(location.toLowerCase()));
            if (district) {
                  const cord = [district.latitude, district.longitude];
                  mapRef.current.flyTo(cord, 14);
            }
      };

      return (
            <>
                  <section className="container mx-auto rounded-2xl flex p-24 mt-24 bg-white flex-col">
                        <div className="flex flex-col gap-6">
                              <h2 className="text-3xl text-slate-800">We are available in 64 districts</h2>
                              <form onSubmit={handleSearchLocation} className="relative flex items-center">
                                    <input
                                          className="p-2 rounded-l-3xl  pl-6 w-[40vw] border rounded-r-3xl border-r-0 border-gray-400"
                                          type="text"
                                          name="location"
                                          ref={mapRef}
                                          placeholder="Search here"
                                    />
                                    <button
                                          type={"submit"}
                                          className="py-2 px-6 rounded-r-3xl text-slate-200 hover:bg-amber-800 bg-amber-600 -ms-26"
                                    >
                                          Search
                                    </button>
                              </form>
                              <hr className="mt-10 text-gray-300" />
                              <h4 className="mt-6 text-xl font-semibold">We deliver almost all over Bangladesh</h4>
                        </div>
                        <div className="w-full border border-gray-500 mt-16">
                              <MapContainer
                                    ref={mapRef}
                                    className="w-full h-[70vh]"
                                    center={[23.8103, 90.4125]}
                                    zoom={8}
                                    scrollWheelZoom={true}
                              >
                                    <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                                    {centerData?.map((center, index) => (
                                          <Marker key={index} position={[center.latitude, center.longitude]}>
                                                <Popup>
                                                      <strong>{center.district}</strong>
                                                      <br />
                                                      <p>
                                                            <strong>Service Area</strong>:{" "}
                                                            {center.covered_area.join(",")}
                                                      </p>
                                                </Popup>
                                          </Marker>
                                    ))}
                              </MapContainer>
                        </div>
                  </section>
            </>
      );
};
export default Maps;
