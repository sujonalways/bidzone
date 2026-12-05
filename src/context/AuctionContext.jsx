import { useEffect, useState } from "react";
import initialAuctions from "../data/auctions.js";
import { isAuctionEnded } from "../utils/auctionStatus.js";
import AuctionContextValue from "./AuctionContextValue.js";
const AUCTIONS_KEY = "bidzone-auctions";

function isValidAuction(auction) {
  return (
    auction &&
    typeof auction === "object" &&
    (typeof auction.id === "string" || typeof auction.id === "number") &&
    typeof auction.title === "string" &&
    typeof auction.description === "string" &&
    typeof auction.category === "string" &&
    typeof auction.imageUrl === "string" &&
    Number.isFinite(Number(auction.startingPrice)) &&
    Number.isFinite(Number(auction.currentBid)) &&
    typeof auction.endTime === "string" &&
    Number.isFinite(new Date(auction.endTime).getTime()) &&
    (typeof auction.sellerId === "string" || typeof auction.sellerId === "number")
  );
}

function getStoredAuctions() {
  try {
    const savedAuctions = localStorage.getItem(AUCTIONS_KEY);

    if (!savedAuctions) {
      return initialAuctions;
    }

    const parsedAuctions = JSON.parse(savedAuctions);
    if (!Array.isArray(parsedAuctions)) {
      return initialAuctions;
    }

    return parsedAuctions.filter(isValidAuction).map((auction) => ({
      ...auction,
      bids: (Array.isArray(auction.bids) ? auction.bids : []).filter(
        (bid) => bid && typeof bid === "object" && !Array.isArray(bid),
      ).map((bid) => ({
        ...bid,
        bidderName: typeof bid.bidderName === "string" ? bid.bidderName : "Unknown bidder",
        createdAt: typeof bid.createdAt === "string"
          ? bid.createdAt
          : typeof bid.placedAt === "string"
            ? bid.placedAt
            : new Date(0).toISOString(),
      })),
    }));
  } catch {
    return initialAuctions;
  }
}

export function AuctionProvider({ children }) {
  const [auctions, setAuctions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadingTimer = window.setTimeout(() => {
      setAuctions(getStoredAuctions());
      setIsLoading(false);
    }, 0);

    return () => window.clearTimeout(loadingTimer);
  }, []);

  useEffect(() => {
    if (isLoading) {
      return;
    }

    try {
      localStorage.setItem(AUCTIONS_KEY, JSON.stringify(auctions));
    } catch {
      // The app can still work if storage is unavailable or full.
    }
  }, [auctions, isLoading]);

  function addAuction(auction) {
    setAuctions((currentAuctions) => [auction, ...currentAuctions]);
  }

  function updateAuction(auctionId, changes) {
    setAuctions((currentAuctions) =>
      currentAuctions.map((auction) =>
        String(auction.id) === String(auctionId)
          ? { ...auction, ...changes, id: auction.id }
          : auction,
      ),
    );
  }

  function placeBid(auctionId, bidAmount, bidder) {
    const newBid = Number(bidAmount);

    if (!Number.isFinite(newBid) || newBid <= 0 || !bidder?.id) {
      return { success: false, reason: "invalid" };
    }

    const auctionToUpdate = auctions.find(
      (auction) => String(auction.id) === String(auctionId),
    );

    if (!auctionToUpdate) {
      return { success: false, reason: "not-found" };
    }

    if (isAuctionEnded(auctionToUpdate.endTime)) {
      return { success: false, reason: "ended" };
    }

    if (newBid <= Number(auctionToUpdate.currentBid)) {
      return { success: false, reason: "too-low" };
    }

    setAuctions((currentAuctions) =>
      currentAuctions.map((auction) =>
        String(auction.id) === String(auctionId)
          ? {
              ...auction,
              currentBid: newBid,
              bids: [
                ...(auction.bids || []),
                {
                  bidderId: bidder.id,
                  bidderName: bidder.fullName || "Bidder",
                  amount: newBid,
                  createdAt: new Date().toISOString(),
                },
              ],
            }
          : auction,
      ),
    );

    return { success: true };
  }

  const auctionContextValue = {
    auctions,
    isLoading,
    addAuction,
    updateAuction,
    placeBid,
  };

  return (
    <AuctionContextValue.Provider value={auctionContextValue}>
      {children}
    </AuctionContextValue.Provider>
  );
}

