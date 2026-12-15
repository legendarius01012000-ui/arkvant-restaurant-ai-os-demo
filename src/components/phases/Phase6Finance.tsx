import { FileText, ShieldAlert, CheckCircle2, ScanSearch, BadgeDollarSign } from 'lucide-react';
import { useArkvant } from '../../context/ArkvantContext';

export default function Phase6Finance() {
  const { invoices, invoiceAudited, runAudit, resetAudit } = useArkvant();
  const totalLeakage = invoices.reduce((sum, inv) => sum + Math.max(0, (inv.invoiced - inv.contract) * inv.qty), 0);
  const flagged = invoices.filter((inv) => inv.invoiced > inv.contract).length;

  return (
    <div className="space-y-5 max-w-[1600px]">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <p className="text-yellow-400 text-xs font-semibold tracking-widest uppercase mb-1">Phase 6</p>
          <h1 className="text-2xl font-bold text-white">Enterprise Finance, Procurement & Supply Chain Intelligence</h1>
          <p className="text-zinc-400 text-sm mt-1">AI audits every vendor invoice against contract rates to recover hidden leakage.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={runAudit} className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-black font-semibold px-4 py-2.5 rounded-lg text-sm">
            <ScanSearch size={16} /> Run AI Invoice Audit
          </button>
          {invoiceAudited && <button onClick={resetAudit} className="px-4 py-2.5 rounded-lg text-sm bg-[#18181b] border border-[#3f3f46] text-zinc-200 hover:bg-[#27272a]">Reset</button>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#111113] border border-[#27272a] rounded-xl p-4">
          <div className="text-[11px] text-zinc-500 uppercase tracking-wider">Invoices Scanned</div>
          <div className="text-3xl font-bold text-white mt-1">{invoiceAudited ? invoices.length : '—'}</div>
          <p className="text-xs text-zinc-500 mt-1">Vendor bills this batch</p>
        </div>
        <div className="bg-[#111113] border border-[#27272a] rounded-xl p-4">
          <div className="text-[11px] text-zinc-500 uppercase tracking-wider">Overcharges Flagged</div>
          <div className={`text-3xl font-bold mt-1 ${invoiceAudited ? 'text-red-400' : 'text-zinc-500'}`}>{invoiceAudited ? flagged : '—'}</div>
          <p className="text-xs text-zinc-500 mt-1">Price mismatches vs. contract</p>
        </div>
        <div className="bg-[#111113] border border-[#27272a] rounded-xl p-4">
          <div className="text-[11px] text-zinc-500 uppercase tracking-wider">Recoverable Leakage</div>
          <div className={`text-3xl font-bold mt-1 ${invoiceAudited ? 'text-green-400' : 'text-zinc-500'}`}>{invoiceAudited ? `Rs ${totalLeakage.toLocaleString()}` : '—'}</div>
          <p className="text-xs text-zinc-500 mt-1">Recoverable this batch</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <div className="bg-[#111113] border border-[#27272a] rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <FileText size={16} className="text-yellow-400" />
            <h2 className="font-semibold text-white">Invoice OCR Extraction</h2>
            <span className="ml-auto text-[10px] text-zinc-500 font-mono">AI-OCR + LINE-ITEM PARSE</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-[11px] text-zinc-500 uppercase tracking-wider border-b border-[#27272a]">
                  <th className="py-2 pr-3">Invoice</th>
                  <th className="py-2 pr-3">Vendor / Item</th>
                  <th className="py-2 pr-3">Qty</th>
                  <th className="py-2 pr-3">Invoiced</th>
                  <th className="py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((inv) => {
                  const over = inv.invoiced > inv.contract;
                  const show = invoiceAudited;
                  return (
                    <tr key={inv.id} className={`border-b border-[#1c1c1f] ${show && over ? 'bg-red-500/5' : ''}`}>
                      <td className="py-3 pr-3 font-mono text-zinc-300">{inv.id}</td>
                      <td className="py-3 pr-3">
                        <div className="text-zinc-200">{inv.vendor}</div>
                        <div className="text-[11px] text-zinc-500">{inv.item}</div>
                      </td>
                      <td className="py-3 pr-3 text-zinc-300">{inv.qty}</td>
                      <td className={`py-3 pr-3 font-semibold ${show && over ? 'text-red-400' : 'text-zinc-200'}`}>
                        {inv.unit} {inv.invoiced.toLocaleString()}
                        {show && over && <span className="ml-2 text-[10px] bg-red-500/15 text-red-400 px-1.5 py-0.5 rounded">OVERCHARGED</span>}
                      </td>
                      <td className="py-3">
                        {!show ? <span className="text-zinc-600 text-xs">Pending</span> : over
                          ? <span className="inline-flex items-center gap-1 text-red-400 text-xs"><ShieldAlert size={13}/> Flagged</span>
                          : <span className="inline-flex items-center gap-1 text-green-400 text-xs"><CheckCircle2 size={13}/> Match</span>}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-[#111113] border border-[#27272a] rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <BadgeDollarSign size={16} className="text-yellow-400" />
            <h2 className="font-semibold text-white">Contract Rate Comparison</h2>
            <span className="ml-auto text-[10px] text-zinc-500 font-mono">VENDOR CONTRACTS</span>
          </div>
          <div className="space-y-3">
            {invoices.map((inv) => {
              const over = inv.invoiced > inv.contract;
              const delta = (inv.invoiced - inv.contract) * inv.qty;
              const show = invoiceAudited;
              return (
                <div key={inv.id} className={`rounded-lg border p-3 ${show && over ? 'border-red-500/40 bg-red-500/5' : 'border-[#27272a] bg-[#18181b]'}`}>
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="text-sm text-white font-medium">{inv.item}</div>
                      <div className="text-[11px] text-zinc-500">{inv.vendor} · {inv.id}</div>
                    </div>
                    {show && over ? <span className="text-red-400 text-xs font-semibold">+Rs {delta.toLocaleString()} leakage</span>
                      : show ? <span className="text-green-400 text-xs font-semibold">No leakage</span>
                      : <span className="text-zinc-600 text-xs">Awaiting audit</span>}
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                    <div><div className="text-zinc-500">Contract</div><div className="text-zinc-200 font-mono mt-0.5">{inv.unit} {inv.contract.toLocaleString()}</div></div>
                    <div><div className="text-zinc-500">Invoiced</div><div className={`font-mono mt-0.5 ${show && over ? 'text-red-400 font-semibold' : 'text-zinc-200'}`}>{inv.unit} {inv.invoiced.toLocaleString()}</div></div>
                    <div><div className="text-zinc-500">Delta / unit</div><div className={`font-mono mt-0.5 ${show && over ? 'text-red-400' : show ? 'text-green-400' : 'text-zinc-500'}`}>{show ? `${over ? '+' : ''}${inv.unit} ${(inv.invoiced - inv.contract).toLocaleString()}` : '—'}</div></div>
                  </div>
                </div>
              );
            })}
          </div>
          {invoiceAudited && (
            <div className="mt-4 p-3 rounded-lg bg-green-400/10 border border-green-400/30 flex items-center justify-between">
              <span className="text-sm text-green-200">Total recoverable from this batch</span>
              <span className="text-lg font-bold text-green-400">Rs {totalLeakage.toLocaleString()}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
