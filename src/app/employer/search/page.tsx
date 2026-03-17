"use client";

import { useState } from "react";
import Link from "next/link";
import EmployerLayout from "@/components/employer/EmployerLayout";
import { Card, Button, Select, Badge, StatCard } from "@/components/ui";
import { employerAPI } from "@/lib/api";
import { formatCurrency, getSkillIcon, getSkillLabel } from "@/lib/utils";
import { SKILL_OPTIONS, SURAT_LOCALITIES } from "@/data/dummy";
import type { MatchResult } from "@/types";

export default function EmployerSearchPage() {
  const [searchParams, setSearchParams] = useState({
    skill: "",
    locality: "",
    city: "Surat",
    max_budget: 10000,
    max_distance_km: 5,
  });
  const [results, setResults] = useState<MatchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  function set(key: string, val: string | number) {
    setSearchParams((p) => ({ ...p, [key]: val }));
  }

  async function handleSearch() {
    if (!searchParams.skill) return;
    setIsSearching(true);
    setHasSearched(false);
    try {
      /**
       * BACKEND: POST /api/match
       * AI matching using Sentence Transformers
       * Returns workers ranked by semantic similarity score
       */
      const data = await employerAPI.searchWorkers(searchParams);
      setResults(data);
      setHasSearched(true);
    } finally {
      setIsSearching(false);
    }
  }

  return (
    <EmployerLayout>
      <div className="max-w-4xl space-y-6 animate-fade-in">
        <div>
          <h1 className="font-display text-3xl font-bold text-warm-900">Find Workers</h1>
          <p className="text-warm-500 mt-1">AI-powered matching finds the best fit for your home</p>
        </div>

        {/* Search Form */}
        <Card className="space-y-4">
          <h2 className="font-semibold text-warm-800">Search Criteria</h2>

          <div className="grid md:grid-cols-2 gap-4">
            <Select
              label="Skill Required"
              value={searchParams.skill}
              onChange={(e) => set("skill", e.target.value)}
              placeholder="Select skill"
              options={SKILL_OPTIONS.map((s) => ({ value: s.value, label: `${s.icon} ${s.label}` }))}
            />
            <Select
              label="Your Locality"
              value={searchParams.locality}
              onChange={(e) => set("locality", e.target.value)}
              placeholder="Select locality"
              options={SURAT_LOCALITIES.map((l) => ({ value: l, label: l }))}
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-warm-700 mb-1.5">
                Max Budget: <span className="text-saffron-600">{formatCurrency(searchParams.max_budget)}/month</span>
              </label>
              <input
                type="range"
                min={3000}
                max={20000}
                step={500}
                value={searchParams.max_budget}
                onChange={(e) => set("max_budget", Number(e.target.value))}
                className="w-full accent-saffron-500"
              />
              <div className="flex justify-between text-xs text-warm-400 mt-1">
                <span>₹3,000</span>
                <span>₹20,000</span>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-warm-700 mb-1.5">
                Max Distance: <span className="text-saffron-600">{searchParams.max_distance_km} km</span>
              </label>
              <input
                type="range"
                min={1}
                max={20}
                step={1}
                value={searchParams.max_distance_km}
                onChange={(e) => set("max_distance_km", Number(e.target.value))}
                className="w-full accent-saffron-500"
              />
              <div className="flex justify-between text-xs text-warm-400 mt-1">
                <span>1 km</span>
                <span>20 km</span>
              </div>
            </div>
          </div>

          <Button
            onClick={handleSearch}
            loading={isSearching}
            variant="secondary"
            size="lg"
            className="w-full"
          >
            {isSearching ? "AI Matching…" : "🔍 Find Matching Workers"}
          </Button>

          {/* AI note */}
          <p className="text-warm-400 text-xs text-center">
            {/* BACKEND: Sentence Transformers semantic matching on Flask backend */}
            Powered by AI semantic matching • Only verified workers shown
          </p>
        </Card>

        {/* Loading state */}
        {isSearching && (
          <Card className="text-center py-12">
            <div className="text-4xl mb-4 animate-pulse">🤖</div>
            <p className="font-semibold text-warm-800">Finding the best matches…</p>
            <p className="text-warm-500 text-sm mt-1">AI is ranking workers by compatibility</p>
          </Card>
        )}

        {/* Results */}
        {hasSearched && !isSearching && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-xl font-bold text-warm-900">
                {results.length} matches found
              </h2>
              <p className="text-warm-500 text-sm">Sorted by AI match score</p>
            </div>

            {results.length === 0 ? (
              <Card className="text-center py-10">
                <div className="text-4xl mb-3">🔍</div>
                <p className="text-warm-600 font-medium">No workers found</p>
                <p className="text-warm-400 text-sm mt-1">Try expanding your search criteria</p>
              </Card>
            ) : (
              <div className="space-y-4">
                {results.map(({ worker, match_score, distance_km }, idx) => (
                  <Card key={worker._id} className="hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-4">
                      {/* Rank badge */}
                      <div className="flex-shrink-0 text-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                          idx === 0 ? "bg-saffron-100 text-saffron-700" : "bg-warm-100 text-warm-600"
                        }`}>
                          #{idx + 1}
                        </div>
                      </div>

                      {/* Photo */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={worker.photo_url}
                        alt={worker.name}
                        className="w-16 h-16 rounded-2xl object-cover bg-warm-100 flex-shrink-0"
                      />

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-semibold text-warm-900">{worker.name}</h3>
                            <p className="text-warm-500 text-sm">{worker.locality}, {worker.city}</p>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <div className="text-2xl font-bold text-teal-600">{match_score}%</div>
                            <div className="text-warm-400 text-xs">AI match</div>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2 mt-2">
                          {worker.skills.map((s) => (
                            <span key={s.skill} className="text-xs bg-warm-100 text-warm-700 px-2 py-0.5 rounded-full">
                              {getSkillIcon(s.skill)} {getSkillLabel(s.skill)} ({s.experience_years}y)
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center gap-3 mt-3">
                          <Badge status={worker.verification_status} />
                          <span className="text-warm-500 text-xs">★ {worker.avg_rating} ({worker.total_reviews})</span>
                          {distance_km && (
                            <span className="text-warm-400 text-xs">📍 {distance_km} km away</span>
                          )}
                          <span className="text-teal-600 text-xs font-medium">
                            Welfare: {worker.welfare_score}/100
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 mt-4 pt-4 border-t border-warm-100">
                      <Link href={`/employer/worker/${worker._id}`} className="flex-1">
                        <Button variant="outline" className="w-full" size="sm">View Profile</Button>
                      </Link>
                      <Link href={`/employer/worker/${worker._id}?hire=true`} className="flex-1">
                        <Button variant="secondary" className="w-full" size="sm">Hire Worker</Button>
                      </Link>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </EmployerLayout>
  );
}
