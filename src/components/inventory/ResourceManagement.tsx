import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Boxes, Plus, AlertCircle, RefreshCw, MapPin } from 'lucide-react';

export const ResourceManagement: React.FC = () => {
  const { inventory, requestInventoryStock, updateInventoryStock, currentUser, t } = useApp();

  const [requestModalId, setRequestModalId] = useState<string | null>(null);
  const [requestQty, setRequestQty] = useState(10);

  const canEditStock = ['Admin', 'Super Admin', 'Coordinator'].includes(currentUser.role);

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!requestModalId || requestQty <= 0) return;
    requestInventoryStock(requestModalId, requestQty);
    setRequestModalId(null);
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Boxes className="w-6 h-6 text-sky-600 dark:text-sky-400" />
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">{t('inventory')}</h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Real-time tracking for Water, Food Packs, Medicines, Banners, Speakers, and Vehicles across warehouses.
          </p>
        </div>
      </div>

      {/* Inventory Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {inventory.map(item => {
          const isLowStock = item.availableQty <= 30;

          return (
            <div 
              key={item.id}
              className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 text-[10px] font-extrabold uppercase bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300 rounded">
                    {item.category}
                  </span>
                  {isLowStock && (
                    <span className="px-2 py-0.5 text-[9px] font-black uppercase bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 rounded flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> Low Stock
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">{item.itemName}</h3>
                  <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3" /> {item.location}
                  </p>
                </div>

                {/* Qty Display */}
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 grid grid-cols-2 gap-2 text-center">
                  <div>
                    <p className="text-[10px] uppercase font-bold text-slate-400">Available</p>
                    <p className="text-xl font-black text-emerald-600 dark:text-emerald-400 mt-0.5">
                      {item.availableQty} <span className="text-xs font-normal text-slate-400">{item.unit}</span>
                    </p>
                  </div>
                  <div className="border-l border-slate-200 dark:border-slate-700">
                    <p className="text-[10px] uppercase font-bold text-slate-400">Requested</p>
                    <p className="text-xl font-black text-amber-600 dark:text-amber-400 mt-0.5">
                      {item.requestedQty} <span className="text-xs font-normal text-slate-400">{item.unit}</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
                <button
                  onClick={() => setRequestModalId(item.id)}
                  className="flex-1 py-2 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all"
                >
                  Request Stock
                </button>

                {canEditStock && (
                  <button
                    onClick={() => {
                      const val = prompt('Enter new available quantity:', String(item.availableQty));
                      if (val !== null) updateInventoryStock(item.id, Number(val));
                    }}
                    className="p-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 rounded-xl"
                    title="Update Stock Qty"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                )}
              </div>

            </div>
          );
        })}
      </div>

      {/* Request Stock Modal */}
      {requestModalId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">Request Inventory Allocation</h2>
            <form onSubmit={handleRequestSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Quantity Required</label>
                <input
                  type="number"
                  min={1}
                  value={requestQty}
                  onChange={e => setRequestQty(Number(e.target.value))}
                  required
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setRequestModalId(null)}
                  className="flex-1 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 bg-sky-600 text-white font-bold text-xs rounded-xl"
                >
                  Submit Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
