import { useContext } from "react";

import { MedTwinContext } from "../contexts/medTwinContextCore";

export function useMedTwin() {
  const context = useContext(MedTwinContext);
  if (!context) {
    throw new Error("useMedTwin must be used within MedTwinProvider");
  }
  return context;
}

