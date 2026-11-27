import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

function NavigationProgress() {
  const location = useLocation();
  const [active, setActive] = useState(true);

  useEffect(() => {
    setActive(true);
    const completeTimer = window.setTimeout(() => setActive(false), 620);

    return () => window.clearTimeout(completeTimer);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handleInternalNavigation = () => setActive(true);
    window.addEventListener("popstate", handleInternalNavigation);
    return () => window.removeEventListener("popstate", handleInternalNavigation);
  }, []);

  return (
    <div
      className={`navigation-progress${active ? " active" : ""}`}
      aria-hidden="true"
    />
  );
}

export default NavigationProgress;
