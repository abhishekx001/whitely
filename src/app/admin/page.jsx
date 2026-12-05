'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  ShieldCheck,
  Upload,
  Trash2,
  ArrowLeft,
  ArrowRight,
  Save,
  RotateCcw,
  Plus,
  LogOut,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react'
import { products as baseProducts } from '../../data/products'
import { useAuth } from '../../context/AuthContext'
import { mergeProductOverride, useProductOverrides } from '../../lib/productOverrides'

const ADMIN_EMAILS = (process.env.NEXT_PUBLIC_ADMIN_EMAILS || 'abishek96335451@gmail.com')
  .split(',')
  .map((e) => e.trim().toLowerCase())
  .filter(Boolean)

export default function AdminPage() {
  const { user, loading, supabase } = useAuth()
  const overrides = useProductOverrides()

  const [selectedSlug, setSelectedSlug] = useState(baseProducts[0]?.slug || '')
  const [form, setForm] = useState(null)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [status, setStatus] = useState(null)

  const userEmail = user?.email?.toLowerCase() || ''
  const isAuthorized = Boolean(
    user && (ADMIN_EMAILS.length === 0 || ADMIN_EMAILS.includes(userEmail))
  )

  useEffect(() => {
    const base = baseProducts.find((p) => p.slug === selectedSlug)
    if (!base) return
    const merged = mergeProductOverride(base, overrides[selectedSlug])
    setForm({
      name: merged.name || '',
      category: merged.category || '',
      description: merged.description || '',
      price: merged.price || '',
      mrp: merged.mrp || '',
      discountPercent: merged.discountPercent || '',
      rating: String(merged.rating ?? ''),
      reviewCount: merged.reviewCount || '',
      benefits: [...(merged.benefits || [])],
      ingredients: Array.isArray(merged.ingredients)
        ? merged.ingredients.join(', ')
        : merged.ingredients || '',
      keyIngredients: (merged.keyIngredients || []).map((k) => ({ ...k })),
      images: [...(merged.images || [])],
      image: merged.image || merged.images?.[0] || '',
    })
    setStatus(null)
  }, [selectedSlug, overrides])

  const handleGoogleSignIn = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/auth/callback?next=/admin`,
      },
    })
  }

  const handleSignOut = async () => {
    await supabase.auth.signOut()
  }

  const handleUploadImages = async (e) => {
    const files = Array.from(e.target.files || [])
    if (!files.length || !form) return

    setUploading(true)
    setStatus(null)
    const uploadedUrls = []

    try {
      for (const file of files) {
        const ext = file.name.split('.').pop() || 'jpg'
        const fileName = `${selectedSlug}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`
        const { error: uploadError } = await supabase.storage
          .from('product-images')
          .upload(fileName, file, { upsert: false })

        if (uploadError) throw uploadError

        const { data: urlData } = supabase.storage
          .from('product-images')
          .getPublicUrl(fileName)

        if (urlData?.publicUrl) {
          uploadedUrls.push(urlData.publicUrl)
        }
      }

      setForm((prev) => {
        const nextImages = [...prev.images, ...uploadedUrls]
        return {
          ...prev,
          images: nextImages,
          image: prev.image || nextImages[0] || '',
        }
      })
      setStatus({
        type: 'success',
        message: `Uploaded ${uploadedUrls.length} new image(s) to Supabase Storage. Click "Save Changes" to publish.`,
      })
    } catch (err) {
      setStatus({
        type: 'error',
        message: `Upload failed: ${err.message || 'Check Supabase storage bucket "product-images" & RLS policies.'}`,
      })
    } finally {
      setUploading(false)
      e.target.value = ''
    }
  }

  const moveImage = (idx, dir) => {
    setForm((prev) => {
      const next = [...prev.images]
      const target = idx + dir
      if (target < 0 || target >= next.length) return prev
      ;[next[idx], next[target]] = [next[target], next[idx]]
      return { ...prev, images: next, image: next[0] || prev.image }
    })
  }

  const removeImage = (idx) => {
    setForm((prev) => {
      const next = prev.images.filter((_, i) => i !== idx)
      return { ...prev, images: next, image: next[0] || '' }
    })
  }

  const handleSave = async () => {
    if (!form) return
    setSaving(true)
    setStatus(null)
    try {
      const payload = {
        ...form,
        rating: Number(form.rating) || 4.8,
        image: form.images[0] || form.image,
      }

      const { error } = await supabase
        .from('product_overrides')
        .upsert(
          {
            slug: selectedSlug,
            data: payload,
            updated_at: new Date().toISOString(),
            updated_by: userEmail,
          },
          { onConflict: 'slug' }
        )

      if (error) throw error
      setStatus({ type: 'success', message: 'Product saved to Supabase! Live pages will reflect your changes.' })
    } catch (err) {
      setStatus({
        type: 'error',
        message: `Save failed: ${err.message || 'Run supabase_admin_setup.sql in Supabase SQL Editor first.'}`,
      })
    } finally {
      setSaving(false)
    }
  }

  const handleReset = async () => {
    setSaving(true)
    setStatus(null)
    try {
      await supabase.from('product_overrides').delete().eq('slug', selectedSlug)
      const base = baseProducts.find((p) => p.slug === selectedSlug)
      if (base) {
        setForm({
          name: base.name,
          category: base.category,
          description: base.description,
          price: base.price,
          mrp: base.mrp,
          discountPercent: base.discountPercent,
          rating: String(base.rating),
          reviewCount: base.reviewCount,
          benefits: [...base.benefits],
          ingredients: base.ingredients,
          keyIngredients: base.keyIngredients.map((k) => ({ ...k })),
          images: [...base.images],
          image: base.image,
        })
      }
      setStatus({ type: 'success', message: 'Reset to default product data.' })
    } catch (err) {
      setStatus({ type: 'error', message: err.message })
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF8FC] flex items-center justify-center font-sans text-brand-ink">
        Loading admin session...
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#FAF8FC] flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-3xl border border-brand-ink/10 shadow-sm p-8 text-center">
          <div className="w-12 h-12 rounded-2xl bg-[#6B4E9E] text-white flex items-center justify-center mx-auto mb-4">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-semibold font-serif text-brand-ink mb-2">Whitely Admin</h1>
          <p className="text-sm text-brand-muted font-sans mb-6">
            Sign in with your authorized Google account to manage product photos and details.
          </p>
          <button
            onClick={handleGoogleSignIn}
            className="w-full py-3.5 px-5 rounded-xl bg-black hover:bg-[#6B4E9E] text-white font-semibold text-sm transition-colors cursor-pointer"
          >
            Sign in with Google
          </button>
        </div>
      </div>
    )
  }

  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-[#FAF8FC] flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-3xl border border-red-200 shadow-sm p-8 text-center">
          <AlertCircle className="w-10 h-10 text-red-500 mx-auto mb-3" />
          <h1 className="text-xl font-semibold font-serif text-brand-ink mb-2">Access Denied</h1>
          <p className="text-sm text-brand-muted font-sans mb-6">
            Signed in as <strong>{user.email}</strong>, which is not listed in{' '}
            <code className="text-xs bg-gray-100 px-1.5 py-0.5 rounded">NEXT_PUBLIC_ADMIN_EMAILS</code>.
          </p>
          <button
            onClick={handleSignOut}
            className="w-full py-3 px-4 rounded-xl border border-gray-200 text-sm font-semibold text-brand-ink hover:bg-gray-50 cursor-pointer"
          >
            Sign Out
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#FAF8FC] font-sans text-brand-ink pb-16">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-brand-ink/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-xl font-serif font-semibold text-brand-ink">
              Whitely
            </Link>
            <span className="px-2.5 py-0.5 rounded-full bg-[#EDE7F6] text-[#6B4E9E] text-[10px] font-bold uppercase tracking-wider">
              Admin
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-xs text-brand-muted">{user.email}</span>
            <button
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-gray-200 text-xs font-semibold hover:bg-gray-50 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {ADMIN_EMAILS.length === 0 && (
          <div className="mb-6 p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs sm:text-sm">
            Tip: Set <code className="font-mono bg-amber-100 px-1.5 py-0.5 rounded">NEXT_PUBLIC_ADMIN_EMAILS=your@gmail.com</code> in{' '}
            <code className="font-mono bg-amber-100 px-1.5 py-0.5 rounded">.env.local</code> and Vercel to lock admin access to your specific Google account.
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Product Selector */}
          <aside className="lg:col-span-4 bg-white rounded-2xl border border-brand-ink/10 p-4 space-y-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-brand-muted px-2 mb-3">
              Products ({baseProducts.length})
            </h2>
            {baseProducts.map((p) => {
              const active = p.slug === selectedSlug
              return (
                <button
                  key={p.slug}
                  onClick={() => setSelectedSlug(p.slug)}
                  className={`w-full flex items-center gap-3 p-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#6B4E9E] text-white'
                      : 'hover:bg-[#FAF8FC] text-brand-ink'
                  }`}
                >
                  <div className="relative w-11 h-11 rounded-lg overflow-hidden bg-white shrink-0 border border-black/5">
                    <Image src={p.image} alt={p.name} fill sizes="44px" className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold truncate">{p.name}</p>
                    <p className={`text-xs ${active ? 'text-white/80' : 'text-brand-muted'}`}>
                      ₹{p.price}
                    </p>
                  </div>
                </button>
              )
            })}
          </aside>

          {/* Editor Panel */}
          {form && (
            <main className="lg:col-span-8 space-y-6">
              {status && (
                <div
                  className={`p-4 rounded-2xl border flex items-center gap-2.5 text-sm ${
                    status.type === 'success'
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : 'bg-red-50 border-red-200 text-red-900'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0" />
                  )}
                  <span>{status.message}</span>
                </div>
              )}

              {/* Action Bar */}
              <div className="bg-white rounded-2xl border border-brand-ink/10 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
                <Link
                  href={`/products/${selectedSlug}`}
                  target="_blank"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6B4E9E] hover:underline"
                >
                  <span>View Live Product</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleReset}
                    disabled={saving}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold hover:bg-gray-50 cursor-pointer disabled:opacity-50"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleSave}
                    disabled={saving}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-black hover:bg-[#6B4E9E] text-white text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>{saving ? 'Saving...' : 'Save Changes'}</span>
                  </button>
                </div>
              </div>

              {/* Photos Manager (Supabase Storage for New Uploads) */}
              <section className="bg-white rounded-2xl border border-brand-ink/10 p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div>
                    <h3 className="text-lg font-semibold font-serif text-brand-ink">Product Photos</h3>
                    <p className="text-xs text-brand-muted">
                      Existing photos remain local; newly uploaded photos are stored in Supabase Storage.
                    </p>
                  </div>
                  <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#6B4E9E] hover:bg-[#563B82] text-white text-xs font-semibold cursor-pointer transition-colors">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{uploading ? 'Uploading...' : 'Upload New Image'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleUploadImages}
                      disabled={uploading}
                      className="hidden"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {form.images.map((img, idx) => (
                    <div
                      key={`${img}-${idx}`}
                      className="rounded-xl border border-brand-ink/10 bg-[#FAF8FC] p-2 flex flex-col gap-2"
                    >
                      <div className="relative w-full aspect-square rounded-lg overflow-hidden bg-white">
                        <Image src={img} alt={`Product ${idx + 1}`} fill sizes="160px" className="object-contain p-1" />
                        {idx === 0 && (
                          <span className="absolute top-1.5 left-1.5 px-2 py-0.5 rounded-full bg-[#6B4E9E] text-white text-[9px] font-bold">
                            Main
                          </span>
                        )}
                      </div>
                      <div className="flex items-center justify-between gap-1">
                        <button
                          type="button"
                          onClick={() => moveImage(idx, -1)}
                          disabled={idx === 0}
                          className="p-1.5 rounded-lg bg-white border border-gray-200 disabled:opacity-30 cursor-pointer"
                          aria-label="Move left"
                        >
                          <ArrowLeft className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveImage(idx, 1)}
                          disabled={idx === form.images.length - 1}
                          className="p-1.5 rounded-lg bg-white border border-gray-200 disabled:opacity-30 cursor-pointer"
                          aria-label="Move right"
                        >
                          <ArrowRight className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeImage(idx)}
                          className="p-1.5 rounded-lg bg-white border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                          aria-label="Remove image"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Product Details Editor */}
              <section className="bg-white rounded-2xl border border-brand-ink/10 p-5 sm:p-6 space-y-4">
                <h3 className="text-lg font-semibold font-serif text-brand-ink">Product Details</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-brand-muted mb-1">Product Name</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#6B4E9E]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-brand-muted mb-1">Category</label>
                    <input
                      type="text"
                      value={form.category}
                      onChange={(e) => setForm({ ...form, category: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#6B4E9E]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-brand-muted mb-1">Price (₹)</label>
                    <input
                      type="text"
                      value={form.price}
                      onChange={(e) => setForm({ ...form, price: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#6B4E9E]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-brand-muted mb-1">MRP (₹)</label>
                    <input
                      type="text"
                      value={form.mrp}
                      onChange={(e) => setForm({ ...form, mrp: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#6B4E9E]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-brand-muted mb-1">Discount Badge</label>
                    <input
                      type="text"
                      value={form.discountPercent}
                      onChange={(e) => setForm({ ...form, discountPercent: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#6B4E9E]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-brand-muted mb-1">Description</label>
                  <textarea
                    rows={3}
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#6B4E9E]"
                  />
                </div>

                {/* Benefits */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-semibold text-brand-muted">Benefits</label>
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, benefits: [...form.benefits, ''] })}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#6B4E9E] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Benefit</span>
                    </button>
                  </div>
                  <div className="space-y-2">
                    {form.benefits.map((b, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <input
                          type="text"
                          value={b}
                          onChange={(e) => {
                            const next = [...form.benefits]
                            next[idx] = e.target.value
                            setForm({ ...form, benefits: next })
                          }}
                          className="flex-1 px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#6B4E9E]"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setForm({
                              ...form,
                              benefits: form.benefits.filter((_, i) => i !== idx),
                            })
                          }
                          className="p-2 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-brand-muted mb-1">Full Ingredients</label>
                  <textarea
                    rows={3}
                    value={form.ingredients}
                    onChange={(e) => setForm({ ...form, ingredients: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#6B4E9E]"
                  />
                </div>
              </section>
            </main>
          )}
        </div>
      </div>
    </div>
  )
}
