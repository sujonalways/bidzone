import { useContext } from "react";
import AuctionContextValue from "./AuctionContextValue.js";

export function useAuctions() {
  return useContext(AuctionContextValue);
}
