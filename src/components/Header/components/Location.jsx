import { MapPin, ChevronDown } from "lucide-react";
import { useHeader } from "../../../context/HeaderContext";

function Location() {
  const { location } = useHeader();

  return (
    <button className="location-button" type="button">
      <MapPin size={15} color="#075bff" />

      <span>{location}</span>

      <ChevronDown size={14} />
    </button>
  );
}

export default Location;
