"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Building2,
  CheckCircle2,
  Edit3,
  FileText,
  ImagePlus,
  Loader2,
  LogOut,
  Mail,
  Package,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import {
  CompanySettings,
  ContactEnquiry,
  Product,
  ProductCategorySlug,
  RfqSubmission,
} from "@/lib/types";
import { PRODUCT_CATEGORIES } from "@/lib/site-config";
import { AbpLogo } from "./AbpLogo";
import { cn, formatDate } from "@/lib/utils";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

type Tab = "products" | "enquiries" | "rfqs" | "settings";

interface AdminDashboardClientProps {
  initialProducts: Product[];
  initialEnquiries: ContactEnquiry[];
  initialRfqs: RfqSubmission[];
  initialSettings: CompanySettings;
  userEmail: string | null;
  authMode: "supabase" | "local-preview" | "none";
}

const EMPTY_PRODUCT = {
  name: "",
  category: "silicone-shoe-logos" as ProductCategorySlug,
  shortDescription: "",
  fullDescription: "",
  material: "Industrial-grade Silicone Compound",
  finishOptions: "Matte, Satin",
  customizationOptions: "Custom shape & size, Multi-color matching",
  typicalApplications: "Sneakers, Casual shoes",
  imageUrl: "/images/silicone-shoe-logo.jpg",
  moqNote: "[EDITABLE: Insert MOQ per design/color]",
  dimensionsNote: "Custom dimensions to drawing",
  featured: false,
  sortOrder: 10,
};

export function AdminDashboardClient({
  initialProducts,
  initialEnquiries,
  initialRfqs,
  initialSettings,
  userEmail,
  authMode,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("products");
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [enquiries, setEnquiries] = useState<ContactEnquiry[]>(initialEnquiries);
  const [rfqs, setRfqs] = useState<RfqSubmission[]>(initialRfqs);
  const [settings, setSettings] = useState<CompanySettings>(initialSettings);

  const [notice, setNotice] = useState<{ type: "ok" | "error"; text: string } | null>(
    null
  );
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formState, setFormState] = useState(EMPTY_PRODUCT);
  const [savingProduct, setSavingProduct] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [savingSettings, setSavingSettings] = useState(false);

  const flash = (type: "ok" | "error", text: string) => {
    setNotice({ type, text });
    window.setTimeout(() => setNotice(null), 4500);
  };

  const handleLogout = async () => {
    if (authMode === "supabase") {
      const supabase = createSupabaseBrowserClient();
      await supabase.auth.signOut();
    }
    router.push("/admin/login");
    router.refresh();
  };

  const openNewProduct = () => {
    setEditingId(null);
    setFormState(EMPTY_PRODUCT);
    setProductModalOpen(true);
  };

  const openEditProduct = (p: Product) => {
    setEditingId(p.id);
    setFormState({
      name: p.name,
      category: p.category,
      shortDescription: p.shortDescription,
      fullDescription: p.fullDescription,
      material: p.material,
      finishOptions: p.finishOptions.join(", "),
      customizationOptions: p.customizationOptions.join(", "),
      typicalApplications: p.typicalApplications.join(", "),
      imageUrl: p.imageUrl,
      moqNote: p.moqNote,
      dimensionsNote: p.dimensionsNote,
      featured: p.featured,
      sortOrder: p.sortOrder,
    });
    setProductModalOpen(true);
  };

  const handleImageUpload = async (file: File) => {
    setUploadingImage(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/uploads/product-image", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      setFormState((prev) => ({ ...prev, imageUrl: data.url }));
      flash("ok", "Product image uploaded successfully.");
    } catch (err) {
      flash("error", err instanceof Error ? err.message : "Image upload failed.");
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSaveProduct = async (e: FormEvent) => {
    e.preventDefault();
    setSavingProduct(true);
    try {
      const payload = {
        name: formState.name,
        category: formState.category,
        shortDescription: formState.shortDescription,
        fullDescription: formState.fullDescription,
        material: formState.material,
        finishOptions: formState.finishOptions
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        customizationOptions: formState.customizationOptions
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        typicalApplications: formState.typicalApplications
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        imageUrl: formState.imageUrl,
        gallery: [formState.imageUrl],
        moqNote: formState.moqNote,
        dimensionsNote: formState.dimensionsNote,
        featured: formState.featured,
        sortOrder: Number(formState.sortOrder) || 100,
      };

      const res = await fetch(
        editingId ? `/api/products/${editingId}` : "/api/products",
        {
          method: editingId ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save product.");

      if (editingId) {
        setProducts((prev) =>
          prev.map((p) => (p.id === editingId ? data.product : p))
        );
        flash("ok", "Product updated.");
      } else {
        setProducts((prev) => [...prev, data.product]);
        flash("ok", "Product created.");
      }
      setProductModalOpen(false);
    } catch (err) {
      flash("error", err instanceof Error ? err.message : "Save failed.");
    } finally {
      setSavingProduct(false);
    }
  };

  const handleDeleteProduct = async (id: string, name: string) => {
    if (!window.confirm(`Delete "${name}" from the catalogue?`)) return;
    try {
      const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete product.");
      setProducts((prev) => prev.filter((p) => p.id !== id));
      flash("ok", "Product deleted.");
    } catch (err) {
      flash("error", err instanceof Error ? err.message : "Delete failed.");
    }
  };

  const handleEnquiryStatus = async (
    id: string,
    status: ContactEnquiry["status"]
  ) => {
    try {
      const res = await fetch("/api/enquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      if (!res.ok) throw new Error("Unable to update enquiry status.");
      setEnquiries((prev) =>
        prev.map((e) => (e.id === id ? { ...e, status } : e))
      );
      flash("ok", "Enquiry status updated.");
    } catch {
      flash("error", "Failed to update status.");
    }
  };

  const handleRfqStatus = async (id: string, status: RfqSubmission["status"]) => {
    try {
      const res = await fetch("/api/rfq", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      if (!res.ok) throw new Error("Unable to update RFQ status.");
      setRfqs((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
      flash("ok", "RFQ status updated.");
    } catch {
      flash("error", "Failed to update status.");
    }
  };

  const handleSaveSettings = async (e: FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Unable to save settings.");
      setSettings(data.settings);
      flash("ok", "Company information updated.");
    } catch (err) {
      flash("error", err instanceof Error ? err.message : "Failed to save settings.");
    } finally {
      setSavingSettings(false);
    }
  };

  const tabs: { id: Tab; label: string; icon: typeof Package; count?: number }[] = [
    { id: "products", label: "Products", icon: Package, count: products.length },
    { id: "enquiries", label: "Enquiries", icon: Mail, count: enquiries.length },
    { id: "rfqs", label: "Quotation Requests", icon: FileText, count: rfqs.length },
    { id: "settings", label: "Company Info", icon: Building2 },
  ];

  return (
    <div className="min-h-screen bg-surface-subtle">
      {/* Top Bar */}
      <header className="border-b border-surface-border bg-white">
        <div className="container-page flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link href="/">
              <AbpLogo showSubtitle />
            </Link>
            <span className="hidden rounded-sm bg-charcoal-950 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white sm:inline-block">
              Admin Dashboard
            </span>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <span className="hidden text-charcoal-600 sm:inline">
              {userEmail} ({authMode})
            </span>
            <Link href="/" className="btn-secondary px-3 py-1.5 text-xs">
              View Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-sm border border-surface-border px-3 py-1.5 text-xs font-medium text-charcoal-800 hover:bg-surface-subtle"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="container-page py-8">
        {authMode === "local-preview" && (
          <div className="mb-6 rounded-sm border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900">
            <strong>Local Preview Mode:</strong> Data is stored locally in{" "}
            <code className="rounded bg-white px-1 py-0.5">.data/*.json</code>.
            Configure Supabase environment variables and disable{" "}
            <code className="rounded bg-white px-1 py-0.5">
              ENABLE_LOCAL_ADMIN_PREVIEW
            </code>{" "}
            before deploying publicly.
          </div>
        )}

        {notice && (
          <div
            role="status"
            className={cn(
              "mb-6 flex items-center gap-2 rounded-sm border px-4 py-3 text-sm",
              notice.type === "ok"
                ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                : "border-red-200 bg-red-50 text-red-900"
            )}
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{notice.text}</span>
          </div>
        )}

        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-sm border border-surface-border bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-charcoal-600">
              Catalogue Products
            </p>
            <p className="mt-2 font-display text-3xl font-semibold text-charcoal-950">
              {products.length}
            </p>
          </div>
          <div className="rounded-sm border border-surface-border bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-charcoal-600">
              Customer Enquiries
            </p>
            <p className="mt-2 font-display text-3xl font-semibold text-charcoal-950">
              {enquiries.length}
            </p>
          </div>
          <div className="rounded-sm border border-surface-border bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-charcoal-600">
              RFQ Requests
            </p>
            <p className="mt-2 font-display text-3xl font-semibold text-charcoal-950">
              {rfqs.length}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-8 flex flex-wrap gap-2 border-b border-surface-border">
          {tabs.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={cn(
                  "inline-flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium transition-colors",
                  active
                    ? "border-steel-600 text-steel-700"
                    : "border-transparent text-charcoal-600 hover:text-charcoal-950"
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
                {item.count !== undefined && (
                  <span className="rounded-sm bg-surface-muted px-1.5 py-0.5 text-[11px] font-semibold text-charcoal-800">
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div className="mt-6">
          {/* PRODUCTS */}
          {tab === "products" && (
            <div>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-display text-xl font-semibold text-charcoal-950">
                  Manage Products
                </h2>
                <button
                  type="button"
                  onClick={openNewProduct}
                  className="btn-primary px-4 py-2 text-xs"
                >
                  <Plus className="h-4 w-4" />
                  Add Product
                </button>
              </div>

              <div className="overflow-x-auto rounded-sm border border-surface-border bg-white">
                <table className="w-full min-w-[720px] text-left text-sm">
                  <thead className="border-b border-surface-border bg-surface-subtle text-xs uppercase tracking-[0.08em] text-charcoal-600">
                    <tr>
                      <th className="px-4 py-3">Product</th>
                      <th className="px-4 py-3">Category</th>
                      <th className="px-4 py-3">Material</th>
                      <th className="px-4 py-3">Featured</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface-border">
                    {products.map((product) => (
                      <tr key={product.id} className="hover:bg-surface-subtle/50">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="relative h-10 w-14 shrink-0 overflow-hidden rounded-sm border border-surface-border bg-surface-subtle">
                              <Image
                                src={product.imageUrl}
                                alt={product.name}
                                fill
                                className="object-cover"
                                sizes="56px"
                              />
                            </div>
                            <div>
                              <p className="font-medium text-charcoal-950">
                                {product.name}
                              </p>
                              <p className="text-xs text-charcoal-600">
                                /{product.slug}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-xs text-charcoal-700">
                          {PRODUCT_CATEGORIES.find((c) => c.slug === product.category)
                            ?.name || product.category}
                        </td>
                        <td className="px-4 py-3 text-xs text-charcoal-700">
                          {product.material}
                        </td>
                        <td className="px-4 py-3 text-xs">
                          {product.featured ? (
                            <span className="rounded-sm bg-steel-50 px-2 py-0.5 font-medium text-steel-700">
                              Yes
                            </span>
                          ) : (
                            <span className="text-charcoal-500">No</span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => openEditProduct(product)}
                              className="rounded-sm border border-surface-border p-1.5 text-charcoal-700 hover:border-steel-600 hover:text-steel-600"
                              aria-label={`Edit ${product.name}`}
                            >
                              <Edit3 className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                handleDeleteProduct(product.id, product.name)
                              }
                              className="rounded-sm border border-surface-border p-1.5 text-charcoal-700 hover:border-red-400 hover:text-red-600"
                              aria-label={`Delete ${product.name}`}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ENQUIRIES */}
          {tab === "enquiries" && (
            <div className="space-y-4">
              <h2 className="font-display text-xl font-semibold text-charcoal-950">
                Customer Contact Enquiries
              </h2>
              {enquiries.length === 0 ? (
                <div className="rounded-sm border border-dashed border-surface-border bg-white p-10 text-center text-sm text-charcoal-600">
                  No contact enquiries submitted yet.
                </div>
              ) : (
                enquiries.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-sm border border-surface-border bg-white p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-semibold text-steel-600">
                          {item.referenceId} · {formatDate(item.createdAt)}
                        </p>
                        <h3 className="mt-1 font-display text-lg font-semibold text-charcoal-950">
                          {item.fullName} — {item.companyName}
                        </h3>
                        <p className="mt-0.5 text-xs text-charcoal-600">
                          {item.country} · {item.businessEmail} · WhatsApp:{" "}
                          {item.whatsappNumber}
                        </p>
                      </div>
                      <select
                        value={item.status}
                        onChange={(e) =>
                          handleEnquiryStatus(
                            item.id,
                            e.target.value as ContactEnquiry["status"]
                          )
                        }
                        className="rounded-sm border border-surface-border bg-surface-subtle px-2.5 py-1.5 text-xs font-medium text-charcoal-900"
                      >
                        <option value="new">New</option>
                        <option value="reviewed">Reviewed</option>
                        <option value="quoted">Quoted</option>
                        <option value="closed">Closed</option>
                      </select>
                    </div>
                    <div className="mt-4 grid gap-3 border-t border-surface-border pt-4 text-xs sm:grid-cols-2">
                      <p>
                        <strong className="text-charcoal-800">Product:</strong>{" "}
                        {item.productInterestedIn}
                      </p>
                      <p>
                        <strong className="text-charcoal-800">Est. Qty:</strong>{" "}
                        {item.estimatedOrderQuantity}
                      </p>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-charcoal-700">
                      {item.message}
                    </p>
                  </div>
                ))
              )}
            </div>
          )}

          {/* RFQs */}
          {tab === "rfqs" && (
            <div className="space-y-4">
              <h2 className="font-display text-xl font-semibold text-charcoal-950">
                Quotation Requests (RFQs)
              </h2>
              {rfqs.length === 0 ? (
                <div className="rounded-sm border border-dashed border-surface-border bg-white p-10 text-center text-sm text-charcoal-600">
                  No RFQ submissions yet.
                </div>
              ) : (
                rfqs.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-sm border border-surface-border bg-white p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-semibold text-steel-600">
                          {item.referenceId} · {formatDate(item.createdAt)} ·{" "}
                          {item.currencyPreference}
                        </p>
                        <h3 className="mt-1 font-display text-lg font-semibold text-charcoal-950">
                          {item.fullName} — {item.companyName}
                        </h3>
                        <p className="mt-0.5 text-xs text-charcoal-600">
                          {item.country} · {item.businessEmail} · WhatsApp:{" "}
                          {item.whatsappNumber}
                        </p>
                      </div>
                      <select
                        value={item.status}
                        onChange={(e) =>
                          handleRfqStatus(
                            item.id,
                            e.target.value as RfqSubmission["status"]
                          )
                        }
                        className="rounded-sm border border-surface-border bg-surface-subtle px-2.5 py-1.5 text-xs font-medium text-charcoal-900"
                      >
                        <option value="new">New</option>
                        <option value="sampling">Sampling</option>
                        <option value="quoted">Quoted</option>
                        <option value="closed">Closed</option>
                      </select>
                    </div>
                    <div className="mt-4 grid gap-3 border-t border-surface-border pt-4 text-xs sm:grid-cols-2 lg:grid-cols-4">
                      <p>
                        <strong className="text-charcoal-800">Quantity:</strong>{" "}
                        {item.requiredQuantity}
                      </p>
                      <p>
                        <strong className="text-charcoal-800">Dimensions:</strong>{" "}
                        {item.dimensions}
                      </p>
                      <p>
                        <strong className="text-charcoal-800">Material:</strong>{" "}
                        {item.material}
                      </p>
                      <p>
                        <strong className="text-charcoal-800">Reference File:</strong>{" "}
                        {item.referenceFileName || "None"}
                      </p>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {item.selectedProducts.map((p) => (
                        <span
                          key={p}
                          className="rounded-sm bg-steel-50 px-2 py-0.5 text-[11px] font-medium text-steel-700"
                        >
                          {p}
                        </span>
                      ))}
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-charcoal-700">
                      {item.customizationRequirements}
                    </p>
                  </div>
                ))
              )}
            </div>
          )}

          {/* SETTINGS */}
          {tab === "settings" && (
            <form
              onSubmit={handleSaveSettings}
              className="max-w-3xl space-y-5 rounded-sm border border-surface-border bg-white p-6"
            >
              <h2 className="font-display text-xl font-semibold text-charcoal-950">
                Update Company Information
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="label-field">Brand Name</label>
                  <input
                    className="input-field"
                    value={settings.brandName}
                    onChange={(e) =>
                      setSettings({ ...settings, brandName: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="label-field">Registered Legal Name</label>
                  <input
                    className="input-field"
                    value={settings.legalName}
                    onChange={(e) =>
                      setSettings({ ...settings, legalName: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="label-field">Business Email</label>
                  <input
                    className="input-field"
                    value={settings.businessEmail}
                    onChange={(e) =>
                      setSettings({ ...settings, businessEmail: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="label-field">WhatsApp Number</label>
                  <input
                    className="input-field"
                    value={settings.whatsappNumber}
                    onChange={(e) =>
                      setSettings({ ...settings, whatsappNumber: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="label-field">Phone Number</label>
                  <input
                    className="input-field"
                    value={settings.phoneNumber}
                    onChange={(e) =>
                      setSettings({ ...settings, phoneNumber: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="label-field">Working Hours</label>
                  <input
                    className="input-field"
                    value={settings.workingHours}
                    onChange={(e) =>
                      setSettings({ ...settings, workingHours: e.target.value })
                    }
                  />
                </div>
              </div>
              <div>
                <label className="label-field">Company Address</label>
                <input
                  className="input-field"
                  value={settings.address}
                  onChange={(e) =>
                    setSettings({ ...settings, address: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="label-field">Google Maps Embed URL</label>
                <input
                  className="input-field"
                  value={settings.googleMapsUrl}
                  onChange={(e) =>
                    setSettings({ ...settings, googleMapsUrl: e.target.value })
                  }
                />
              </div>
              <button
                type="submit"
                disabled={savingSettings}
                className="btn-primary"
              >
                {savingSettings ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  "Save Company Settings"
                )}
              </button>
            </form>
          )}
        </div>
      </main>

      {/* Product Modal */}
      {productModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal-950/60 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-sm bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-surface-border pb-4">
              <h2 className="font-display text-xl font-semibold text-charcoal-950">
                {editingId ? "Edit Product" : "Add New Product"}
              </h2>
              <button
                type="button"
                onClick={() => setProductModalOpen(false)}
                className="text-charcoal-600 hover:text-charcoal-950"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="label-field">Product Name *</label>
                  <input
                    required
                    className="input-field"
                    value={formState.name}
                    onChange={(e) =>
                      setFormState({ ...formState, name: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="label-field">Category *</label>
                  <select
                    className="input-field"
                    value={formState.category}
                    onChange={(e) =>
                      setFormState({
                        ...formState,
                        category: e.target.value as ProductCategorySlug,
                      })
                    }
                  >
                    {PRODUCT_CATEGORIES.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="label-field">Short Description *</label>
                <textarea
                  required
                  rows={2}
                  className="input-field"
                  value={formState.shortDescription}
                  onChange={(e) =>
                    setFormState({ ...formState, shortDescription: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="label-field">Full Description *</label>
                <textarea
                  required
                  rows={3}
                  className="input-field"
                  value={formState.fullDescription}
                  onChange={(e) =>
                    setFormState({ ...formState, fullDescription: e.target.value })
                  }
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="label-field">Material *</label>
                  <input
                    required
                    className="input-field"
                    value={formState.material}
                    onChange={(e) =>
                      setFormState({ ...formState, material: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="label-field">Dimensions Note</label>
                  <input
                    className="input-field"
                    value={formState.dimensionsNote}
                    onChange={(e) =>
                      setFormState({ ...formState, dimensionsNote: e.target.value })
                    }
                  />
                </div>
              </div>

              <div>
                <label className="label-field">
                  Customization Options (comma-separated)
                </label>
                <input
                  className="input-field"
                  value={formState.customizationOptions}
                  onChange={(e) =>
                    setFormState({
                      ...formState,
                      customizationOptions: e.target.value,
                    })
                  }
                />
              </div>

              <div>
                <label className="label-field">Product Image URL or Upload *</label>
                <div className="flex gap-2">
                  <input
                    required
                    className="input-field flex-1"
                    value={formState.imageUrl}
                    onChange={(e) =>
                      setFormState({ ...formState, imageUrl: e.target.value })
                    }
                  />
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-surface-border bg-surface-subtle px-3 py-2 text-xs font-medium text-charcoal-900 hover:border-charcoal-950/30">
                    {uploadingImage ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <ImagePlus className="h-4 w-4" />
                    )}
                    Upload
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      className="sr-only"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleImageUpload(file);
                      }}
                    />
                  </label>
                </div>
              </div>

              <label className="inline-flex items-center gap-2 text-sm text-charcoal-800">
                <input
                  type="checkbox"
                  checked={formState.featured}
                  onChange={(e) =>
                    setFormState({ ...formState, featured: e.target.checked })
                  }
                />
                Feature on Home Page
              </label>

              <div className="flex justify-end gap-3 border-t border-surface-border pt-4">
                <button
                  type="button"
                  onClick={() => setProductModalOpen(false)}
                  className="btn-secondary px-4 py-2 text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingProduct}
                  className="btn-primary px-5 py-2 text-xs"
                >
                  {savingProduct ? "Saving..." : editingId ? "Update Product" : "Create Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
