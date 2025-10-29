"use client";

import { Plus, MoreVertical, Menu } from "lucide-react";
import Sidebar from "@/components/admin-layout/rental-sidebar/sidebar";
import { useState } from "react";
import FeesDialog from "@/components/admin-layout/fees-dialog";
import TaxDialog from "@/components/admin-layout/tax-dialog";

export default function SeasonRatesPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showTaxDialog, setShowTaxDialog] = useState(false);
  const [showFeesDialog, setShowFeesDialog] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-white">
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      <div className="flex-1 overflow-y-auto p-6">
        <div className="flex items-center justify-between mb-6 md:hidden">
          <button
            onClick={() => setSidebarOpen(true)}
            className="text-gray-700 hover:text-gray-900"
          >
            <Menu size={24} />
          </button>
        </div>

        <h1 className="text-xl font-semibold text-gray-900 mb-8">Season Rates</h1>

        {/* Pricing Options */}
        <section className="space-y-4 mb-8">
          <SeasonRatesCard
            title="Length of stay prices"
            description="Reduce prices for extended stays, ranging from a week to any other specified length."
          />
          <SeasonRatesCard
            title="Fees"
            description="Establish fees for additional services not included in the base price."
            onAdd={() => setShowFeesDialog(true)}
          />
          <SeasonRatesCard
            title="Taxes"
            description="Apply sales tax/VAT to prices and configure other additional taxes."
            onAdd={() => setShowTaxDialog(true)}
          />
          <SeasonRatesCard
            title="Promotions"
            description="Create special promotions for specific periods or offer discounts to particular guests."
          />
        </section>

        {/* Promotions */}
        <section className="space-y-4">
          <PromotionCard title="Minimum stay promotion" condition="10% with conditions" />
          <PromotionCard title="Minimum stay promotion" condition="20% with conditions" />
        </section>
      </div>

      {showTaxDialog && <TaxDialog onClose={() => setShowTaxDialog(false)} />}
      {showFeesDialog && <FeesDialog onClose={() => setShowFeesDialog(false)} />}
    </div>
  );
}

/* Components */
function SeasonRatesCard({ title, description, onAdd }: any) {
  return (
    <div className="border rounded-lg p-4 flex justify-between items-center hover:bg-gray-50 transition">
      <div>
        <h3 className="text-sm font-medium text-gray-900">{title}</h3>
        <p className="text-xs text-gray-500 mt-1">{description}</p>
      </div>
      {onAdd && (
        <button
          onClick={onAdd}
          className="flex items-center text-gray-700 text-sm font-medium hover:text-gray-900"
        >
          <Plus className="w-4 h-4 mr-1" /> Add
        </button>
      )}
    </div>
  );
}

function PromotionCard({ title, condition }: any) {
  return (
    <div className="border rounded-lg p-4 flex justify-between items-center hover:bg-gray-50 transition">
      <div>
        <h3 className="text-sm font-medium text-gray-900 mb-2">{title}</h3>
        <p className="text-sm text-gray-800 font-semibold mt-1 bg-gray-100 p-2 rounded-md">
          {condition}
        </p>
      </div>
      <MoreVertical className="w-4 h-4 text-gray-600" />
    </div>
  );
}
