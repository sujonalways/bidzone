export function isAuctionEnded(endTime, currentTime = Date.now()) {
  return new Date(endTime).getTime() <= currentTime;
}

export function getWinningBid(bids = []) {
  if (!Array.isArray(bids)) {
    return null;
  }

  const validBids = bids.filter((bid) => {
    if (!bid || typeof bid !== "object" || Array.isArray(bid)) {
      return false;
    }

    const amount = Number(bid.amount);
    return Number.isFinite(amount) && amount > 0;
  });

  if (validBids.length === 0) {
    return null;
  }

  const highestAmount = Math.max(...validBids.map((bid) => Number(bid.amount)));
  return validBids.find((bid) => Number(bid.amount) === highestAmount) || null;
}
