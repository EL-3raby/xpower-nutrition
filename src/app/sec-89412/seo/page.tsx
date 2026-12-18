'use client';

import React, { useState, useEffect } from 'react';
import { getSiteConfig, updateSiteConfig, DEFAULT_CONFIG } from '@/lib/firebase/admin-actions';
import Spinner from '@/components/ui/Spinner';

export default function AdminSeoPage() {
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const [seoTitle, setSeoTitle] = useState(
    DEFAULT_CONFIG.seoMetadata?.title || 'PREMIUM SPORTS NUTRITION | PURE PERFORMANCE | PRIME QUALITY'
  );
  const [seoDescription, setSeoDescription] = useState(DEFAULT_CONFIG.seoMetadata?.description || '');
  const [seoOgImage, setSeoOgImage] = useState(
    DEFAULT_CONFIG.seoMetadata?.ogImageUrl || '/images/logo-custom.png'
  );
  const [seoProductsTitle, setSeoProductsTitle] = useState('');
  const [seoProductsDescription, setSeoProductsDescription] = useState('');
  const [uploadingSeoImg, setUploadingSeoImg] = useState(false);
  const [seoUploadProgress, setSeoUploadProgress] = useState(0);

  useEffect(() => {
    async function loadConfig() {
      try {
        const fetched = await getSiteConfig({ forceRefresh: true });
        setSeoTitle(
          fetched.seoMetadata?.title ||
            DEFAULT_CONFIG.seoMetadata?.title ||
            'PREMIUM SPORTS NUTRITION | PURE PERFORMANCE | PRIME QUALITY'
        );
        setSeoDescription(fetched.seoMetadata?.description || DEFAULT_CONFIG.seoMetadata?.description || '');
        setSeoOgImage(
          fetched.seoMetadata?.ogImageUrl || DEFAULT_CONFIG.seoMetadata?.ogImageUrl || '/images/logo-custom.png'
        );
        setSeoProductsTitle(fetched.seoMetadata?.productsTitle || '');
        setSeoProductsDescription(fetched.seoMetadata?.productsDescription || '');
      } catch (err) {
        console.error('Error loading SEO settings:', err);
        setErrorMsg('حدث خطأ أثناء تحميل إعدادات المشاركة والـ SEO.');
      } finally {
        setLoading(false);
      }
    }
    loadConfig();
  }, []);

  const handleSeoImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingSeoImg(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || 'emjbso8n';
      const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || 'xpower_products';

      const uploadedUrl = await new Promise<string>((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open('POST', `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, true);

        xhr.upload.addEventListener('progress', (ev) => {
          if (ev.lengthComputable) {
            setSeoUploadProgress(Math.round((ev.loaded / ev.total) * 100));
          }
        });

        xhr.onreadystatechange = () => {
          if (xhr.readyState === 4) {
            if (xhr.status === 200) {
              const response = JSON.parse(xhr.responseText);
              resolve(response.secure_url);
            } else {
              reject(new Error('فشل رفع صورة المعاينة. يرجى المحاولة مرة أخرى.'));
            }
          }
        };

        const formData = new FormData();
        formData.append('file', file);
        formData.append('upload_preset', uploadPreset);
        xhr.send(formData);
      });

      setSeoOgImage(uploadedUrl);
      setSuccessMsg('تم رفع صورة المعاينة بنجاح! لا تنسَ الضغط على "حفظ التعديلات".');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'حصل مشكلة في رفع صورة المعاينة.';
      setErrorMsg(msg);
    } finally {
      setUploadingSeoImg(false);
      setSeoUploadProgress(0);
      e.target.value = '';
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSuccessMsg('');
    setErrorMsg('');

    try {
      await updateSiteConfig({
        seoMetadata: {
          title:
            seoTitle.trim() ||
            DEFAULT_CONFIG.seoMetadata?.title ||
            'PREMIUM SPORTS NUTRITION | PURE PERFORMANCE | PRIME QUALITY',
          description: seoDescription.trim() || DEFAULT_CONFIG.seoMetadata?.description || '',
          ogImageUrl: seoOgImage.trim() || '/images/logo-custom.png',
          productsTitle: seoProductsTitle.trim(),
          productsDescription: seoProductsDescription.trim(),
        },
      });
      setSuccessMsg('تم حفظ إعدادات المشاركة والـ SEO بنجاح!');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'حصل خطأ أثناء حفظ الإعدادات.';
      setErrorMsg(msg);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="h-96 flex flex-col items-center justify-center gap-4">
        <Spinner className="inline-block w-12 h-12 text-accent-red animate-spin" />
        <span className="text-text-muted font-body text-sm font-bold animate-pulse">
          جاري تحميل إعدادات المشاركة والـ SEO...
        </span>
      </div>
    );
  }

  const inputClass =
    'w-full bg-bg-primary/50 text-white border border-white/10 rounded-xl px-4 py-3 font-body text-sm focus:border-accent-red focus:bg-bg-primary focus:ring-1 focus:ring-accent-red/50 transition-all outline-none';
  const labelClass = 'block text-xs font-bold text-text-muted mb-1.5 font-body uppercase tracking-wide';

  return (
    <div className="max-w-5xl mx-auto space-y-8 text-right pb-12" dir="rtl">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <h1 className="font-display text-3xl md:text-4xl font-black text-white flex items-center gap-3">
            <span className="material-symbols-outlined text-4xl text-accent-red">share</span>
            المشاركة والـ SEO
          </h1>
          <p className="font-body text-sm text-text-muted mt-2">
            تحكم في العنوان والوصف وصورة المعاينة اللي بتظهر عند مشاركة رابط المتجر على واتساب وماسنجر وفيسبوك وجوجل.
          </p>
        </div>

        <a
          href={`https://developers.facebook.com/tools/debug/?q=${encodeURIComponent(
            process.env.NEXT_PUBLIC_SITE_URL || 'https://xpowernutrition-eg.com/'
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-xs font-bold px-4 py-2.5 rounded-xl bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border border-blue-500/25 transition-colors"
        >
          <span className="material-symbols-outlined text-base">refresh</span>
          تحديث كاش واتساب وفيسبوك
        </a>
      </div>

      {/* Feedback Alerts */}
      {successMsg && (
        <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 p-4 rounded-xl text-sm font-bold flex items-center gap-3">
          <span className="material-symbols-outlined text-2xl">check_circle</span>
          <span>{successMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div className="bg-accent-red/10 border border-accent-red/30 text-accent-red p-4 rounded-xl text-sm font-bold flex items-center gap-3">
          <span className="material-symbols-outlined text-2xl">error</span>
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Important Info Note */}
      <div className="bg-amber-500/10 border border-amber-500/25 rounded-2xl p-4 flex items-start gap-3 text-xs text-amber-200/90 leading-relaxed font-body">
        <span className="material-symbols-outlined text-amber-400 text-xl shrink-0 mt-0.5">info</span>
        <span>
          لأن واتساب وماسنجر بيقرأوا ملفات الـ HTML الثابتة مباشرة بدون JavaScript، التعديل اللي بتحفظه هنا بيظهر فعلياً في معاينة اللينك على واتساب بعد عمل إعادة بناء ونشر للموقع (Deploy)، ثم مسح كاش فيسبوك من زر <strong>تحديث كاش واتساب وفيسبوك</strong>.
        </span>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <div className="bg-[#0a0a0a] border border-white/5 rounded-3xl p-6 md:p-8 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Form Fields */}
            <div className="space-y-5">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className={labelClass + ' mb-0'}>العنوان الرئيسي للمشاركة (og:title)</label>
                  <span className="text-[11px] font-mono text-text-muted">{seoTitle.length} حرف</span>
                </div>
                <input
                  type="text"
                  value={seoTitle}
                  onChange={(e) => setSeoTitle(e.target.value)}
                  placeholder="مثال: Xpower Nutrition — مكملات رياضية أصلية 100%"
                  className={inputClass}
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className={labelClass + ' mb-0'}>الوصف المختصر للمشاركة (og:description)</label>
                  <span className="text-[11px] font-mono text-text-muted">{seoDescription.length} / 160 حرف</span>
                </div>
                <textarea
                  rows={3}
                  value={seoDescription}
                  onChange={(e) => setSeoDescription(e.target.value)}
                  placeholder="اكتب وصفاً جذاباً يظهر تحت العنوان في واتساب وجوجل..."
                  className={inputClass + ' resize-none'}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-white/5">
                <div>
                  <label className={labelClass}>عنوان صفحة المنتجات (اختياري)</label>
                  <input
                    type="text"
                    value={seoProductsTitle}
                    onChange={(e) => setSeoProductsTitle(e.target.value)}
                    placeholder="يترك فارغاً لاستخدام العنوان الرئيسي"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>وصف صفحة المنتجات (اختياري)</label>
                  <input
                    type="text"
                    value={seoProductsDescription}
                    onChange={(e) => setSeoProductsDescription(e.target.value)}
                    placeholder="يترك فارغاً لاستخدام الوصف الرئيسي"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-white/5">
                <label className={labelClass}>صورة المعاينة (og:image — المقاس المثالي 1200×630)</label>
                <div className="flex flex-wrap items-center gap-3">
                  <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white text-xs font-bold transition-colors">
                    <span className="material-symbols-outlined text-base text-accent-red">cloud_upload</span>
                    {uploadingSeoImg ? `جاري الرفع ${seoUploadProgress}%` : 'رفع صورة جديدة'}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleSeoImageUpload}
                      disabled={uploadingSeoImg}
                      className="hidden"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => setSeoOgImage('/images/logo-custom.png')}
                    className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-text-muted hover:text-white text-xs font-bold transition-colors"
                  >
                    <span className="material-symbols-outlined text-sm">restart_alt</span>
                    الافتراضي (اللوجو)
                  </button>
                </div>
                <input
                  type="text"
                  value={seoOgImage}
                  onChange={(e) => setSeoOgImage(e.target.value)}
                  placeholder="/images/logo-custom.png أو رابط صورة مباشر"
                  className={inputClass + ' mt-3 text-left font-mono text-xs'}
                  dir="ltr"
                />
              </div>
            </div>

            {/* Live WhatsApp / Messenger Preview */}
            <div className="flex flex-col justify-between bg-[#060606] border border-white/10 rounded-2xl p-5">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-text-muted flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    معاينة شكل اللينك في واتساب وماسنجر
                  </span>
                  <span className="text-[10px] font-mono text-white/40 uppercase">LIVE PREVIEW</span>
                </div>

                <div className="rounded-xl overflow-hidden border border-white/10 bg-[#111b21] shadow-2xl max-w-md mx-auto">
                  <div className="aspect-[1.91/1] w-full bg-black flex items-center justify-center overflow-hidden border-b border-white/10">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={seoOgImage || '/images/logo-custom.png'}
                      alt="معاينة صورة المشاركة"
                      className="w-full h-full object-contain bg-black"
                    />
                  </div>
                  <div className="p-3.5 space-y-1.5 text-right" dir="rtl">
                    <p className="text-[11px] font-mono text-emerald-400/80 uppercase tracking-wide" dir="ltr">
                      xpowernutrition-eg.com
                    </p>
                    <h3 className="text-sm font-bold text-white leading-snug line-clamp-2">
                      {seoTitle || 'PREMIUM SPORTS NUTRITION | PURE PERFORMANCE | PRIME QUALITY'}
                    </h3>
                    <p className="text-xs text-white/65 leading-relaxed line-clamp-2 font-body">
                      {seoDescription || 'الموقع والمتجر الرسمي لبراند Xpower Nutrition في مصر.'}
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-[11px] text-text-muted mt-4 text-center font-body">
                * ملاحظة: صفحات المنتجات الفردية تعرض اسم ووصف وصورة كل منتج تلقائياً.
              </p>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={submitting || uploadingSeoImg}
            className="flex items-center gap-2 bg-accent-red hover:bg-red-600 disabled:opacity-50 text-white font-product-title font-bold px-10 py-3.5 rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98] shadow-[0_5px_20px_rgba(227,30,36,0.3)] text-sm"
          >
            {submitting ? (
              <>
                <Spinner className="inline-block animate-spin w-5 h-5" />
                <span>جاري الحفظ...</span>
              </>
            ) : (
              <>
                <span className="material-symbols-outlined text-lg">save</span>
                <span>حفظ التعديلات</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
