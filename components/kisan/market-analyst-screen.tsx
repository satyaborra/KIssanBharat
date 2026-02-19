"use client"

import { useState, useRef, useEffect } from "react"
import { Search, Mic, MapPin, ArrowUpDown, Filter, TrendingUp, TrendingDown, Minus } from "lucide-react"
import { useLanguage } from "@/lib/i18n/language-context"
import { useVoice } from "@/lib/voice/voice-context"
import { MarketResponse, MarketPrice, SortOption } from "@/lib/market/types"
import { useToast } from "@/components/ui/use-toast"

export function MarketAnalystScreen() {
  const [query, setQuery] = useState("")
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState<MarketResponse | null>(null)
  const [sort, setSort] = useState<SortOption>("highest")

  const { isListening, transcript, speak } = useVoice()
  const { toast } = useToast()

  // Auto-search when voice transcript updates
  useEffect(() => {
    if (!isListening && transcript && transcript.length > 2) {
      setQuery(transcript)
      handleSearch(transcript)
    }
  }, [isListening, transcript])

  const handleSearch = async (term: string) => {
    if (!term) return
    setLoading(true)
    setData(null)

    try {
      const res = await fetch('/api/market', {
        method: 'POST',
        body: JSON.stringify({ crop: term }),
      })

      if (!res.ok) throw new Error("Failed to fetch")

      const result: MarketResponse = await res.json()
      setData(result)

      // Voice Summary
      if (result.markets.length > 0) {
        const best = result.markets.reduce((prev, current) => (prev.max_price > current.max_price) ? prev : current)
        speak(`Found prices for ${term}. Highest is ${best.max_price} rupees in ${best.market}.`)
      } else {
        speak(`Sorry, no prices found for ${term}.`)
      }

    } catch (e) {
      toast({ title: "Error", description: "Could not fetch market prices.", variant: "destructive" })
    } finally {
      setLoading(false)
    }
  }

  const sortedMarkets = data?.markets.sort((a, b) => {
    if (sort === 'highest') return b.max_price - a.max_price
    if (sort === 'lowest') return a.min_price - b.min_price
    if (sort === 'nearest') return (a.distance || 0) - (b.distance || 0)
    return 0
  })

  return (
    <div className="flex flex-col h-full bg-background relative">
      {/* Sticky Header */}
      <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-md px-4 py-4 border-b border-border/50">
        <h2 className="text-2xl font-bold text-foreground mb-4">Market Prices</h2>

        <div className="relative">
          <input
            type="text"
            placeholder="Search crop (e.g. Tomato)"
            className="w-full pl-12 pr-12 py-4 rounded-2xl bg-secondary text-lg font-medium shadow-inner focus:ring-2 focus:ring-primary outline-none transition-all"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch(query)}
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-6 h-6" />

          <button
            onClick={() => handleSearch(query)}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-primary text-primary-foreground rounded-xl shadow-lg active:scale-95 transition-transform"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <TrendingUp className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 py-4 pb-24 space-y-4">

        {/* Empty State */}
        {!data && !loading && (
          <div className="flex flex-col items-center justify-center py-12 opacity-60">
            <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mb-4">
              <Search className="w-10 h-10 text-muted-foreground" />
            </div>
            <p className="text-lg font-medium">Search for a crop to see prices</p>
            <p className="text-sm">Try "Onion", "Wheat", or "Cotton"</p>
          </div>
        )}

        {/* Results */}
        {data && (
          <>
            <div className="flex items-center justify-between">
              <p className="font-bold text-muted-foreground">{data.markets.length} Mandis Found</p>
              <div className="flex gap-2">
                <button
                  onClick={() => setSort('highest')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${sort === 'highest' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-foreground'}`}
                >
                  Highest Price
                </button>
                <button
                  onClick={() => setSort('nearest')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${sort === 'nearest' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-foreground'}`}
                >
                  Nearest
                </button>
              </div>
            </div>

            {sortedMarkets?.map((m, i) => (
              <div key={i} className="bg-card w-full rounded-2xl p-5 border border-border shadow-card animate-enter" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-foreground">{m.market}</h3>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{m.state} • {m.distance}km</span>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-secondary text-xs font-bold text-foreground uppercase tracking-wide">
                    {m.updated}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 mb-4">
                  <div className="p-2 rounded-xl bg-orange-50 dark:bg-orange-950/20 text-center">
                    <p className="text-[10px] uppercase font-bold text-orange-600/70 mb-0.5">Min</p>
                    <p className="font-bold text-orange-700 dark:text-orange-400">₹{m.min_price}</p>
                  </div>
                  <div className="p-2 rounded-xl bg-green-50 dark:bg-green-950/20 text-center border border-green-100 dark:border-green-900/50 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-green-500" />
                    <p className="text-[10px] uppercase font-bold text-green-600/70 mb-0.5">Max</p>
                    <p className="font-bold text-lg text-green-700 dark:text-green-400">₹{m.max_price}</p>
                  </div>
                  <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-950/20 text-center">
                    <p className="text-[10px] uppercase font-bold text-blue-600/70 mb-0.5">Avg</p>
                    <p className="font-bold text-blue-700 dark:text-blue-400">₹{m.avg_price}</p>
                  </div>
                </div>

                {i === 0 && sort === 'highest' && (
                  <div className="w-full py-2 bg-green-100 dark:bg-green-900/40 rounded-xl flex items-center justify-center gap-2 text-green-800 dark:text-green-200 text-sm font-bold">
                    <TrendingUp className="w-4 h-4" />
                    Best Regular Price
                  </div>
                )}
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  )
}

