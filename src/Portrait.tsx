import { useState } from "react";
import photo from "../me.jpeg";

export { photo };
export function Portrait() {
  const [enlarged, setEnlarged] = useState(false);
  return (
    <button
      className="photo-print"
      aria-label={enlarged ? "Reduce portrait" : "Enlarge portrait"}
      aria-pressed={enlarged}
      onClick={() => setEnlarged((v) => !v)}
    >
      <img
        src={photo}
        width="460"
        height="460"
        alt="Ansh Shrestha outdoors in Nepal"
      />
    </button>
  );
}
