import { useState } from "react";
import { useAuth } from "../context/useAuth.js";
import { useAuctions } from "../context/useAuctions.js";

const categories = ["Electronics", "Art", "Fashion", "Sports"];

const emptyForm = {
  title: "",
  description: "",
  category: "",
  imageUrl: "",
  startingPrice: "",
  endTime: "",
};

function createAuctionId(auctions) {
  let id;
  do {
    id = `auction-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  } while (auctions.some((auction) => auction.id === id));
  return id;
}

function PostAuction() {
  const [formValues, setFormValues] = useState(emptyForm);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const { currentUser } = useAuth();
  const { auctions, addAuction } = useAuctions();

  function handleChange(event) {
    const { name, value } = event.target;
    setErrorMessage("");
    setSuccessMessage("");
    setFormValues((currentValues) => ({
      ...currentValues,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    const title = formValues.title.trim();
    const description = formValues.description.trim();
    const imageUrl = formValues.imageUrl.trim();
    const startingPrice = Number(formValues.startingPrice);
    const endTimestamp = new Date(formValues.endTime).getTime();

    if (!title || !description || !formValues.category || !imageUrl || !formValues.startingPrice || !formValues.endTime) {
      setErrorMessage("Please complete every field before posting your auction.");
      return;
    }

    let imageUrlIsValid;
    try {
      const parsedImageUrl = new URL(imageUrl);
      imageUrlIsValid = ["http:", "https:"].includes(parsedImageUrl.protocol);
    } catch {
      imageUrlIsValid = false;
    }

    if (!imageUrlIsValid) {
      setErrorMessage("Please enter a valid image URL starting with http:// or https://.");
      return;
    }

    if (!Number.isFinite(startingPrice) || startingPrice <= 0) {
      setErrorMessage("Starting price must be a number greater than zero.");
      return;
    }

    if (!Number.isFinite(endTimestamp) || endTimestamp <= Date.now()) {
      setErrorMessage("Choose an auction end date and time in the future.");
      return;
    }

    const newAuction = {
      id: createAuctionId(auctions),
      title,
      description,
      category: formValues.category,
      imageUrl,
      startingPrice,
      currentBid: startingPrice,
      endTime: new Date(endTimestamp).toISOString(),
      sellerId: currentUser.id,
      bids: [],
    };

    addAuction(newAuction);
    setFormValues(emptyForm);
    setSuccessMessage(`"${title}" was posted successfully and is now live.`);
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 sm:py-14">
      <section className="mx-auto w-full max-w-3xl rounded-2xl bg-white p-6 shadow-sm sm:p-9">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-indigo-600">
            Sell on BidZone
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Post an auction
          </h1>
          <p className="mt-3 text-slate-600">
            Add a few details about your item to list it for bidders.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div>
            <label htmlFor="title" className="mb-2 block text-sm font-medium text-slate-700">
              Product Title
            </label>
            <input
              id="title"
              name="title"
              type="text"
              value={formValues.title}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              placeholder="For example, Vintage film camera"
            />
          </div>

          <div>
            <label htmlFor="description" className="mb-2 block text-sm font-medium text-slate-700">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              rows="4"
              value={formValues.description}
              onChange={handleChange}
              className="w-full resize-y rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              placeholder="Describe the item's condition and details"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="category" className="mb-2 block text-sm font-medium text-slate-700">
                Category
              </label>
              <select
                id="category"
                name="category"
                value={formValues.category}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              >
                <option value="">Choose a category</option>
                {categories.map((category) => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="imageUrl" className="mb-2 block text-sm font-medium text-slate-700">
                Image URL
              </label>
              <input
                id="imageUrl"
                name="imageUrl"
                type="url"
                value={formValues.imageUrl}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                placeholder="https://example.com/item.jpg"
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="startingPrice" className="mb-2 block text-sm font-medium text-slate-700">
                Starting Price
              </label>
              <input
                id="startingPrice"
                name="startingPrice"
                type="number"
                min="0.01"
                step="0.01"
                value={formValues.startingPrice}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                placeholder="100"
              />
            </div>

            <div>
              <label htmlFor="endTime" className="mb-2 block text-sm font-medium text-slate-700">
                Auction End Date and Time
              </label>
              <input
                id="endTime"
                name="endTime"
                type="datetime-local"
                value={formValues.endTime}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>
          </div>

          {errorMessage && (
            <p role="alert" className="rounded-lg bg-rose-50 px-4 py-3 text-sm text-rose-700">
              {errorMessage}
            </p>
          )}
          {successMessage && (
            <p role="status" className="rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
              {successMessage}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 sm:w-auto"
          >
            Post Auction
          </button>
        </form>
      </section>
    </main>
  );
}

export default PostAuction;
