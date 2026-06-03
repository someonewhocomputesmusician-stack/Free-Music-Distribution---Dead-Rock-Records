import React, { useState } from 'react';
import { 
  Coins, 
  ArrowUpRight, 
  ArrowDownLeft, 
  DollarSign, 
  CreditCard, 
  History, 
  HelpCircle, 
  ShieldCheck, 
  CheckCircle,
  Plus,
  QrCode,
  Users
} from 'lucide-react';
import { PayoutRequest, MetricSummary } from '../types';

interface FinanceViewProps {
  summary: MetricSummary;
  payouts: PayoutRequest[];
  onRequestPayout: (amount: number, method: 'PayPal' | 'Bank Transfer' | 'Wire', recipient: string) => void;
}

export function FinanceView({ summary, payouts, onRequestPayout }: FinanceViewProps) {
  // Modal toggle state
  const [showPayoutModal, setShowPayoutModal] = useState(false);
  const [payoutAmount, setPayoutAmount] = useState('');
  const [payoutMethod, setPayoutMethod] = useState<'PayPal' | 'Bank Transfer' | 'Wire'>('PayPal');
  const [recipientDetails, setRecipientDetails] = useState('');
  const [payoutError, setPayoutError] = useState('');
  const [payoutSuccess, setPayoutSuccess] = useState(false);

  const handleOpenPayoutModal = () => {
    setPayoutError('');
    setPayoutSuccess(false);
    setPayoutAmount(summary.balanceAvailable.toString());
    setShowPayoutModal(true);
  };

  const handleProcessSubmitPayout = (e: React.FormEvent) => {
    e.preventDefault();
    setPayoutError('');

    const parsedAmount = parseFloat(payoutAmount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      setPayoutError('Must submit a positive valid cash amount.');
      return;
    }

    if (parsedAmount > summary.balanceAvailable) {
      setPayoutError(`Your balance lacks sufficient funds. Maximum available is $${summary.balanceAvailable}.`);
      return;
    }

    if (parsedAmount < 10.00) {
      setPayoutError(`The minimum allowed payout cashout on Dead Rock Records is $10.00.`);
      return;
    }

    if (!recipientDetails.trim()) {
      setPayoutError('Recipient transfer accounts details must be specified.');
      return;
    }

    // Call upstream action
    onRequestPayout(parsedAmount, payoutMethod, recipientDetails);
    setPayoutSuccess(true);
    setTimeout(() => {
      setShowPayoutModal(false);
      setPayoutSuccess(false);
    }, 1800);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 text-zinc-100 font-sans">
      
      {/* Upper Grid - Financial Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        
        {/* Available Balance Card */}
        <div className="p-6 rounded-2xl border border-red-500/20 bg-gradient-to-b from-red-950/20 to-zinc-950 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-[50%] h-[50%] rounded-full bg-red-950/10 blur-[50px] pointer-events-none" />
          
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-red-500">Available Balance</span>
            <Coins className="w-5 h-5 text-red-500" />
          </div>

          <h2 className="text-3xl sm:text-4xl font-black text-neutral-50 tracking-tight font-mono">
            ${summary.balanceAvailable.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </h2>

          <div className="mt-6 flex gap-3">
            <button
              onClick={handleOpenPayoutModal}
              id="btn-trigger-payout"
              disabled={summary.balanceAvailable < 10.00}
              className="px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider bg-red-650 hover:bg-red-500 text-white transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed flex-1 text-center"
            >
              Request Payout
            </button>
            <span className="text-[10px] text-zinc-500 font-mono flex items-center shrink-0">
              * $10 Min threshold
            </span>
          </div>
        </div>

        {/* Total Cumulative Earnings */}
        <div className="p-6 rounded-2xl border border-zinc-900 bg-zinc-950/75 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-500 font-bold">Lifetime Revenue</span>
            <DollarSign className="w-5 h-5 text-zinc-400" />
          </div>

          <div>
            <h2 className="text-3xl font-black text-neutral-50 tracking-tight font-mono">
              ${summary.totalEarnings.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </h2>
            <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-tighter mt-1">100% Artist Splits & Mergers</p>
          </div>
        </div>

        {/* Global Stores Active split contracts */}
        <div className="p-6 rounded-2xl border border-zinc-900 bg-zinc-950/75 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-500 font-bold">Active Co-Artist Contracts</span>
            <Users className="w-5 h-5 text-zinc-400" />
          </div>

          <div>
            <h2 className="text-3xl font-black text-neutral-50 tracking-tight font-mono">
              6 Splits
            </h2>
            <p className="text-[10px] font-mono text-zinc-400 mt-1 uppercase">Automating publishing shares</p>
          </div>
        </div>

      </div>

      {/* Financial Details Blocks */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Side: Ledger History */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
              <History className="w-4 h-4 text-zinc-400" />
              <span>Payout & Royaltys Ledger</span>
            </h3>
            <span className="text-[9px] font-mono text-zinc-600 bg-zinc-900 px-2 py-0.5 border border-zinc-850 rounded uppercase">
              Simulated Ledger Secure
            </span>
          </div>

          <div className="overflow-x-auto rounded-xl border border-zinc-900 bg-zinc-950">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-zinc-800 bg-zinc-900/40 text-zinc-500 font-mono uppercase font-bold text-[10px] tracking-tight">
                  <th className="p-4">Transaction Code</th>
                  <th className="p-4">Requested Date</th>
                  <th className="p-4">Payer Channel</th>
                  <th className="p-4 text-right">Transfer Sum</th>
                  <th className="p-4 text-center">Audit Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-900/60 font-medium font-sans text-zinc-300">
                {payouts.map(pay => (
                  <tr key={pay.id} className="hover:bg-zinc-900/20 transition-colors">
                    <td className="p-4 font-mono text-zinc-400 truncate max-w-[124px]">{pay.id}</td>
                    <td className="p-4 font-mono text-zinc-500">{pay.date}</td>
                    <td className="p-4">
                      <div className="flex flex-col">
                        <span className="text-zinc-200">{pay.paymentMethod}</span>
                        <span className="text-[9px] text-zinc-500 font-mono truncate max-w-[150px]">{pay.details}</span>
                      </div>
                    </td>
                    <td className="p-4 text-right font-mono font-bold text-neutral-150">
                      -${pay.amount.toFixed(2)}
                    </td>
                    <td className="p-4 text-center">
                      {pay.status === 'Completed' ? (
                        <span className="inline-block text-[9px] bg-emerald-950/40 text-emerald-400 border border-emerald-900/30 px-2 py-0.5 rounded font-mono uppercase font-bold">
                          Settled
                        </span>
                      ) : pay.status === 'Pending' ? (
                        <span className="inline-block text-[9px] bg-amber-950/40 text-amber-400 border border-amber-900/30 px-2 py-0.5 rounded font-mono uppercase font-bold animate-pulse">
                          Verifying
                        </span>
                      ) : (
                        <span className="inline-block text-[9px] bg-red-950/40 text-red-00 border border-red-900/30 px-2 py-0.5 rounded font-mono uppercase font-black">
                          Rejected
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Side: Compliance & Splits Rules Info */}
        <div className="lg:col-span-1 space-y-6">
          <div className="p-5 rounded-xl border border-zinc-900 bg-zinc-950/50 space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-red-500">Distribution billing guide</h4>
            
            <div className="space-y-3.5 text-xs text-zinc-400 leading-relaxed">
              <div className="flex gap-2 items-start">
                <ShieldCheck className="w-4.5 h-4.5 text-emerald-500 shrink-0" />
                <p>
                  <strong>100% Core Splits</strong>: Our standard distribution plan takes zero split percentages on standard stores. All direct allocations accrue in full to your wallet.
                </p>
              </div>

              <div className="flex gap-2 items-start">
                <CheckCircle className="w-4.5 h-4.5 text-red-500 shrink-0" />
                <p>
                  <strong>Store Reporting Intervals</strong>: Streaming statistics and royalty allocations arrive in major stores periodically every 45 to 60 days following plays (e.g. Spotify streams processed quarterly).
                </p>
              </div>

              <div className="flex gap-2 items-start">
                <QrCode className="w-4.5 h-4.5 text-zinc-500 shrink-0" />
                <p>
                  <strong>Payout Settle Period</strong>: Accepted withdrawal operations hit PayPal or bank wire conduits within 48-72 business hours after passing anti-fraud streaming audit clearances.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Payout Request Modal drawer */}
      {showPayoutModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 animate-fadeIn font-sans">
          <div className="bg-zinc-950 rounded-2xl border border-zinc-800 p-6 sm:p-8 max-w-md w-full relative space-y-6">
            
            <div>
              <h3 className="text-xl font-black text-neutral-50">Settle Revenue Request</h3>
              <p className="text-zinc-400 text-xs mt-1">Initiating direct money transfer clearance for accumulated streams.</p>
            </div>

            {payoutSuccess ? (
              <div className="p-6 bg-emerald-950/30 border border-emerald-900/50 rounded-xl text-center space-y-3">
                <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto animate-bounce" />
                <h4 className="text-sm font-bold text-neutral-50 uppercase text-emerald-400">Request Dispatched!</h4>
                <p className="text-zinc-400 text-xs">
                  Your payout has been added to our pending ledger and sent for QC security inspection. Deducted from available wallet sums.
                </p>
              </div>
            ) : (
              <form onSubmit={handleProcessSubmitPayout} className="space-y-4">
                
                {/* Method selector */}
                <div>
                  <label className="block text-xs font-mono font-bold uppercase text-zinc-400 mb-2">Conduit Type</label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['PayPal', 'Bank Transfer', 'Wire'] as const).map(style => (
                      <button
                        key={style}
                        type="button"
                        onClick={() => setPayoutMethod(style)}
                        className={`py-2 px-3 rounded-lg border text-xs font-semibold uppercase font-mono text-center cursor-pointer transition-all ${
                          payoutMethod === style 
                            ? 'border-red-500 bg-red-950/10 text-white' 
                            : 'border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-zinc-200'
                        }`}
                      >
                        {style}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Amount input */}
                <div>
                  <label className="block text-xs font-mono font-bold uppercase text-zinc-400 mb-2">Clearance Amount ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    min="10"
                    max={summary.balanceAvailable}
                    value={payoutAmount}
                    onChange={(e) => setPayoutAmount(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-zinc-850 bg-zinc-900 text-zinc-100 focus:outline-none focus:border-red-600 text-sm font-mono text-center font-bold"
                  />
                  <span className="text-[10px] text-zinc-500 font-mono mt-1.5 block text-center uppercase">
                    Available: ${summary.balanceAvailable.toFixed(2)}
                  </span>
                </div>

                {/* Recipient Coordinates */}
                <div>
                  <label className="block text-xs font-mono font-bold uppercase text-zinc-400 mb-2">
                    {payoutMethod === 'PayPal' ? 'PayPal Email Address' : payoutMethod === 'Bank Transfer' ? 'Bank Routing & Account Numbers' : 'SWIFT/BIC Details'}
                  </label>
                  <input
                    type="text"
                    value={recipientDetails}
                    onChange={(e) => setRecipientDetails(e.target.value)}
                    placeholder={payoutMethod === 'PayPal' ? 'e.g. transfers@bandpayment.com' : 'e.g. Chase Bank Routing 021000021 Acc 482910482'}
                    className="w-full px-4 py-3 rounded-lg border border-zinc-850 bg-zinc-900 text-zinc-100 placeholder-zinc-650 focus:outline-none focus:border-red-650 text-xs"
                  />
                </div>

                {/* Error handling */}
                {payoutError && (
                  <div className="p-3 bg-red-950/40 border border-red-900/50 rounded-lg text-xs text-red-400">
                    {payoutError}
                  </div>
                )}

                {/* Buttons block */}
                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowPayoutModal(false)}
                    className="flex-1 px-4 py-3 bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-200 rounded-lg text-xs uppercase font-mono font-bold transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-3 bg-red-600 hover:bg-red-500 text-white rounded-lg text-xs uppercase font-mono font-bold transition-all hover:scale-[1.01] cursor-pointer"
                  >
                    Confirm Payout
                  </button>
                </div>

              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
export default FinanceView;
