import React, { useState } from "react";

const COIN_PACKAGES = [
  { id: 1, coins: 70, bonus: 0, price: 290, popular: false },
  { id: 2, coins: 350, bonus: 15, price: 1450, popular: true },
  { id: 3, coins: 700, bonus: 35, price: 2850, popular: false },
  { id: 4, coins: 1400, bonus: 80, price: 5600, popular: false },
  { id: 5, coins: 3500, bonus: 250, price: 13800, popular: false },
  { id: 6, coins: 7000, bonus: 600, price: 27200, popular: false },
];

const PAYMENT_METHODS = [
  { id: "easypaisa", name: "EasyPaisa", icon: "📱" },
  { id: "jazzcash", name: "JazzCash", icon: "💳" },
  { id: "card", name: "Debit / Credit Card", icon: "🏦" },
];

function CoinIcon({ className = "w-4 h-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" fill="#FBBF24" />
      <circle cx="12" cy="12" r="7.5" fill="#F59E0B" />
      <text
        x="12"
        y="16"
        textAnchor="middle"
        fill="#78350F"
        fontSize="11"
        fontWeight="bold"
        fontFamily="sans-serif"
      >
        P
      </text>
    </svg>
  );
}

export default function App() {
  const [username, setUsername] = useState("@saad_creator");
  const [selectedPkg, setSelectedPkg] = useState(COIN_PACKAGES[1]);
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_METHODS[0].id);
  const [isProcessing, setIsProcessing] = useState(false);
  const [receipt, setReceipt] = useState(null);
  const [error, setError] = useState("");

  const handlePurchase = (e) => {
    e.preventDefault();
    const cleanName = username.trim();

    if (!cleanName || cleanName === "@") {
      setError("Please enter a valid creator username.");
      return;
    }

    setError("");
    setIsProcessing(true);

    setTimeout(() => {
      const now = new Date();
      const formattedDate = now.toLocaleDateString("en-PK", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
      const formattedTime = now.toLocaleTimeString("en-PK", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      });

      const methodObj = PAYMENT_METHODS.find((m) => m.id === paymentMethod);

      setReceipt({
        txId: "TXN-" + Math.floor(10000000 + Math.random() * 90000000),
        username: cleanName.startsWith("@") ? cleanName : `@${cleanName}`,
        coins: selectedPkg.coins,
        bonus: selectedPkg.bonus,
        totalCoins: selectedPkg.coins + selectedPkg.bonus,
        amount: selectedPkg.price,
        paymentMethod: methodObj?.name || "Card",
        date: formattedDate,
        time: formattedTime,
      });

      setIsProcessing(false);
    }, 900);
  };

  return (
    <div className="min-h-screen bg-[#0f0f13] text-white font-sans selection:bg-pink-500/30">
      {/* Navbar */}
      <header className="sticky top-0 z-20 backdrop-blur-md bg-[#0f0f13]/80 border-b border-white/10">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#fe2c55] to-[#25f4ee] flex items-center justify-center shadow-lg shadow-pink-500/20">
              <span className="text-lg font-black text-black">P</span>
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight leading-none">
                Pulse<span className="text-[#25f4ee]">Coin</span>
              </h1>
              <p className="text-[11px] text-zinc-400">Creator Coin Store</p>
            </div>
          </div>

          {/* Subtle Demo Badge */}
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-[11px] font-medium tracking-wider uppercase text-zinc-300">
              Demo Project
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Form Section */}
        <form
          onSubmit={handlePurchase}
          className="lg:col-span-2 space-y-6 bg-[#18181f] border border-white/10 rounded-2xl p-6 shadow-xl"
        >
          {/* TikTok ID Input */}
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">
              Creator Username (TikTok ID)
            </label>
            <div className="relative">
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="@username"
                className="w-full bg-[#0f0f13] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:border-[#25f4ee] transition"
              />
              {username.trim() && (
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded-md">
                  Active ID
                </span>
              )}
            </div>
            {error && <p className="text-xs text-rose-400 mt-1.5">{error}</p>}
          </div>

          {/* Coin Packages Grid */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-medium text-zinc-300">
                Select Recharge Package
              </label>
              <span className="text-xs text-zinc-500">Prices in PKR</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {COIN_PACKAGES.map((pkg) => {
                const isSelected = selectedPkg.id === pkg.id;
                return (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => setSelectedPkg(pkg)}
                    className={`relative p-4 rounded-xl border text-left transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? "bg-gradient-to-b from-[#25f4ee]/10 to-[#fe2c55]/10 border-[#25f4ee] shadow-md shadow-cyan-500/10 scale-[1.02]"
                        : "bg-[#0f0f13] border-white/10 hover:border-white/25"
                    }`}
                  >
                    {pkg.popular && (
                      <span className="absolute -top-2.5 right-3 text-[10px] font-semibold bg-[#fe2c55] text-white px-2 py-0.5 rounded-full">
                        POPULAR
                      </span>
                    )}

                    <div className="flex items-center gap-1.5 text-amber-400 font-bold text-lg">
                      <CoinIcon className="w-5 h-5" />
                      <span>{pkg.coins.toLocaleString()}</span>
                    </div>

                    {pkg.bonus > 0 ? (
                      <p className="text-[11px] text-emerald-400 mt-0.5">
                        +{pkg.bonus} Bonus Coins
                      </p>
                    ) : (
                      <p className="text-[11px] text-zinc-500 mt-0.5">
                        Standard Pack
                      </p>
                    )}

                    <p className="text-sm font-semibold text-white mt-3">
                      Rs. {pkg.price.toLocaleString()}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Payment Method */}
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">
              Payment Method (Simulated)
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {PAYMENT_METHODS.map((method) => {
                const active = paymentMethod === method.id;
                return (
                  <label
                    key={method.id}
                    className={`flex items-center gap-2.5 p-3 rounded-xl border cursor-pointer transition ${
                      active
                        ? "border-[#fe2c55] bg-[#fe2c55]/10"
                        : "border-white/10 bg-[#0f0f13] hover:border-white/25"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={method.id}
                      checked={active}
                      onChange={() => setPaymentMethod(method.id)}
                      className="accent-[#fe2c55]"
                    />
                    <span className="text-sm">{method.icon}</span>
                    <span className="text-xs font-medium text-zinc-200">
                      {method.name}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isProcessing}
            className="w-full py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-[#fe2c55] to-[#e01e48] hover:opacity-95 active:scale-[0.99] transition shadow-lg shadow-pink-500/20 disabled:opacity-60 cursor-pointer"
          >
            {isProcessing
              ? "Processing Mock Payment..."
              : `Recharge Rs. ${selectedPkg.price.toLocaleString()}`}
          </button>
        </form>

        {/* Right: Order Summary */}
        <aside className="space-y-4">
          <div className="bg-[#18181f] border border-white/10 rounded-2xl p-6 sticky top-24">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400 mb-4">
              Order Summary
            </h2>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-zinc-400">Account ID</span>
                <span className="font-medium text-[#25f4ee] truncate max-w-[140px]">
                  {username.trim()
                    ? username.startsWith("@")
                      ? username
                      : `@${username}`
                    : "—"}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-zinc-400">Base Coins</span>
                <span className="font-medium flex items-center gap-1.5">
                  <CoinIcon className="w-4 h-4" />
                  {selectedPkg.coins.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Bonus Coins</span>
                <span className="text-emerald-400 font-medium">
                  +{selectedPkg.bonus}
                </span>
              </div>
              <div className="border-t border-white/10 pt-3 flex justify-between items-center">
                <span className="font-medium text-zinc-300">Total Payable</span>
                <span className="text-xl font-bold text-white">
                  Rs. {selectedPkg.price.toLocaleString()}
                </span>
              </div>
            </div>

            <p className="mt-5 text-[11px] text-zinc-500 leading-relaxed bg-black/20 p-3 rounded-lg border border-white/5">
              This is a simulated educational interface. No real money is
              charged and no actual TikTok coins are transferred.
            </p>
          </div>
        </aside>
      </main>

      {/* Receipt Modal (Bill) */}
      {receipt && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#18181f] border border-white/15 rounded-2xl overflow-hidden shadow-2xl">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-[#fe2c55]/20 to-[#25f4ee]/20 p-5 text-center border-b border-white/10">
              <div className="w-12 h-12 mx-auto rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-2xl mb-2">
                ✓
              </div>
              <h3 className="text-lg font-bold">Recharge Successful</h3>
              <p className="text-xs text-zinc-400">PulseCoin • Payment Receipt</p>
            </div>

            {/* Bill Details */}
            <div className="p-6 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-zinc-400">Transaction ID</span>
                <span className="font-mono text-xs text-zinc-200">
                  {receipt.txId}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">TikTok ID</span>
                <span className="font-semibold text-[#25f4ee]">
                  {receipt.username}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Date</span>
                <span>{receipt.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Time</span>
                <span>{receipt.time}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Payment Method</span>
                <span>{receipt.paymentMethod}</span>
              </div>

              <div className="border-t border-dashed border-white/15 my-3 pt-3 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-zinc-400">Coins Purchased</span>
                  <span className="flex items-center gap-1.5">
                    <CoinIcon className="w-4 h-4" />
                    {receipt.coins.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Bonus Coins</span>
                  <span className="text-emerald-400">+{receipt.bonus}</span>
                </div>
                <div className="flex justify-between items-center font-bold text-base pt-2 border-t border-white/10">
                  <span>Total Coins</span>
                  <span className="text-amber-400 flex items-center gap-1.5">
                    <CoinIcon className="w-4 h-4" />
                    {receipt.totalCoins.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between font-bold text-base">
                  <span>Amount Paid</span>
                  <span>Rs. {receipt.amount.toLocaleString()}</span>
                </div>
              </div>

              <div className="flex gap-3 pt-3">
                <button
                  onClick={() => window.print()}
                  className="flex-1 py-2.5 rounded-xl text-xs font-semibold border border-white/15 hover:bg-white/5 transition cursor-pointer"
                >
                  Print Bill
                </button>
                <button
                  onClick={() => setReceipt(null)}
                  className="flex-1 py-2.5 rounded-xl text-xs font-semibold bg-[#fe2c55] hover:opacity-90 transition cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}