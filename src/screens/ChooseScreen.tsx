import { useEffect, useState } from 'react'
import { Check, Loader2, Recycle, Scale, Star } from 'lucide-react'
import { supabase } from '../lib/supabase'
import type { Tables } from '../types/database.types'

type Product = Tables<'menstrual_products'>

const CATEGORIES = ['all', 'pad', 'tampon', 'cup', 'disc', 'period_underwear']

export function ChooseScreen() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [category, setCategory] = useState('all')
  const [reusableOnly, setReusableOnly] = useState(false)
  const [compareIds, setCompareIds] = useState<string[]>([])

  useEffect(() => {
    let active = true
    async function load() {
      setLoading(true)
      const { data } = await supabase
        .from('menstrual_products')
        .select('*')
        .order('rating', { ascending: false })
      if (!active) return
      setProducts(data ?? [])
      setLoading(false)
    }
    void load()
    return () => {
      active = false
    }
  }, [])

  const filtered = products.filter((p) => {
    if (category !== 'all' && p.category !== category) return false
    if (reusableOnly && !p.reusable) return false
    return true
  })

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id)
      if (prev.length >= 3) return [...prev.slice(1), id]
      return [...prev, id]
    })
  }

  const comparedProducts = products.filter((p) => compareIds.includes(p.id))

  return (
    <div className="space-y-6">
      <section className="card-shadow rounded-[22px] border border-white/80 bg-gradient-to-r from-[#FFEDD5] via-[#FFF7EE] to-[#FCE7F3] p-6">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-2.5 py-0.5 text-[11px] font-bold text-orange-700">
          <Scale className="h-3.5 w-3.5" />
          Product Comparison
        </span>
        <h2 className="mt-2 text-xl font-extrabold text-plum-dark sm:text-2xl">
          Compare menstrual products
        </h2>
        <p className="mt-1 max-w-xl text-xs text-muted-plum sm:text-sm">
          Fetched live from <code className="font-semibold">menstrual_products</code> in
          Supabase. Select up to 3 items to compare side by side.
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize transition ${
                category === cat
                  ? 'bg-plum-primary text-white'
                  : 'bg-white/85 text-plum-dark hover:bg-white'
              }`}
            >
              {cat.replace('_', ' ')}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setReusableOnly((prev) => !prev)}
            className={`ml-auto inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              reusableOnly
                ? 'bg-emerald-600 text-white'
                : 'bg-white/85 text-emerald-700 hover:bg-white'
            }`}
          >
            <Recycle className="h-3.5 w-3.5" />
            Reusable only
          </button>
        </div>
      </section>

      {comparedProducts.length > 0 && (
        <section className="card-shadow overflow-x-auto rounded-[20px] border border-plum-primary/20 bg-white p-5">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-bold text-plum-dark">
              Side-by-Side Comparison ({comparedProducts.length}/3)
            </h3>
            <button
              type="button"
              onClick={() => setCompareIds([])}
              className="text-xs font-semibold text-plum-primary hover:underline"
            >
              Clear
            </button>
          </div>
          <table className="w-full min-w-[480px] text-left text-xs">
            <thead>
              <tr className="border-b border-line-soft text-muted-plum">
                <th className="py-2 pr-4 font-semibold">Feature</th>
                {comparedProducts.map((p) => (
                  <th key={p.id} className="py-2 pr-4 font-bold text-plum-dark">
                    {p.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line-soft">
              <tr>
                <td className="py-2 pr-4 font-semibold text-muted-plum">Brand</td>
                {comparedProducts.map((p) => (
                  <td key={p.id} className="py-2 pr-4">{p.brand}</td>
                ))}
              </tr>
              <tr>
                <td className="py-2 pr-4 font-semibold text-muted-plum">Price</td>
                {comparedProducts.map((p) => (
                  <td key={p.id} className="py-2 pr-4 font-semibold">
                    {p.price != null ? `₹${p.price}` : '—'}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-2 pr-4 font-semibold text-muted-plum">Absorbency</td>
                {comparedProducts.map((p) => (
                  <td key={p.id} className="py-2 pr-4 capitalize">
                    {p.absorbency ?? '—'}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-2 pr-4 font-semibold text-muted-plum">Reusable</td>
                {comparedProducts.map((p) => (
                  <td key={p.id} className="py-2 pr-4">
                    {p.reusable ? 'Yes' : 'No'}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-2 pr-4 font-semibold text-muted-plum">Materials</td>
                {comparedProducts.map((p) => (
                  <td key={p.id} className="py-2 pr-4">{p.materials ?? '—'}</td>
                ))}
              </tr>
            </tbody>
          </table>
        </section>
      )}

      {loading ? (
        <div className="flex items-center justify-center gap-2 py-12 text-sm text-muted-plum">
          <Loader2 className="h-5 w-5 animate-spin text-plum-primary" />
          Loading products...
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => {
            const isSelected = compareIds.includes(product.id)
            return (
              <article
                key={product.id}
                className={`card-shadow flex flex-col justify-between rounded-[20px] border bg-white p-5 transition ${
                  isSelected ? 'border-plum-primary ring-2 ring-plum-primary/15' : 'border-line-soft'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-card-peach px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-orange-700">
                      {product.category.replace('_', ' ')}
                    </span>
                    {product.rating != null && (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-plum-dark">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                        {product.rating}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-3 text-base font-bold text-plum-dark">
                    {product.name}
                  </h3>
                  <p className="text-xs font-medium text-muted-plum">
                    {product.brand}
                    {product.reusable ? ' · Reusable' : ''}
                  </p>
                  {product.description && (
                    <p className="mt-2 text-xs leading-relaxed text-plum-dark/75">
                      {product.description}
                    </p>
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-line-soft pt-3">
                  <span className="text-sm font-extrabold text-plum-dark">
                    {product.price != null ? `₹${product.price}` : 'Price N/A'}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleCompare(product.id)}
                    className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                      isSelected
                        ? 'bg-plum-primary text-white'
                        : 'bg-card-lavender text-plum-primary hover:bg-plum-primary hover:text-white'
                    }`}
                  >
                    {isSelected && <Check className="h-3.5 w-3.5" />}
                    {isSelected ? 'Selected' : 'Compare'}
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}
