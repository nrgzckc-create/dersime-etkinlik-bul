"use client";

import { useState } from "react";
import styles from "./page.module.css";
import { BookOpen, GraduationCap, Clock, AlignLeft, Sparkles, Target, ListChecks, MessageCircleQuestion, CheckSquare, Loader2, Lightbulb } from "lucide-react";

interface EtkinlikResult {
  etkinlikAdi: string;
  amac: string;
  uygulamaAdimlari: string[];
  ogretmenSorulari: string[];
  kisaDegerlendirmeOnerisi: string;
}

export default function Home() {
  const [sinifDuzeyi, setSinifDuzeyi] = useState("1");
  const [ders, setDers] = useState("Türkçe");
  const [konu, setKonu] = useState("");
  const [sure, setSure] = useState("10");

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<EtkinlikResult | null>(null);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!konu.trim()) {
      setError("Lütfen bir konu giriniz.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sinifDuzeyi, ders, konu, sure }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.details || data.error || "Bir hata oluştu.");
      }

      setResult(data);
    } catch (err: any) {
      setError(err.message || "Bilinmeyen bir hata oluştu.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <h1><Sparkles /> Dersime Etkinlik Bul</h1>
        <p>İlkokul öğretmenleri için yapay zekâ destekli mini etkinlik üretici</p>
      </header>

      <div className={styles.mainContent}>
        {/* Form Section */}
        <div className={styles.glassCard}>
          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.formGroup}>
              <label htmlFor="sinifDuzeyi"><GraduationCap className={styles.icon} size={18} /> Sınıf Düzeyi</label>
              <select 
                id="sinifDuzeyi"
                value={sinifDuzeyi} 
                onChange={(e) => setSinifDuzeyi(e.target.value)}
                className={styles.select}
              >
                <option value="1">1. Sınıf</option>
                <option value="2">2. Sınıf</option>
                <option value="3">3. Sınıf</option>
                <option value="4">4. Sınıf</option>
              </select>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="ders"><BookOpen className={styles.icon} size={18} /> Ders</label>
              <select 
                id="ders"
                value={ders} 
                onChange={(e) => setDers(e.target.value)}
                className={styles.select}
              >
                <option value="Türkçe">Türkçe</option>
                <option value="Matematik">Matematik</option>
                <option value="Hayat Bilgisi">Hayat Bilgisi</option>
                <option value="Fen Bilimleri">Fen Bilimleri</option>
              </select>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="konu"><AlignLeft className={styles.icon} size={18} /> Konu</label>
              <input 
                id="konu"
                type="text" 
                value={konu} 
                onChange={(e) => setKonu(e.target.value)}
                placeholder="Örn: Eş anlamlı kelimeler, Toplama işlemi..."
                className={styles.input}
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="sure"><Clock className={styles.icon} size={18} /> Etkinlik Süresi</label>
              <select 
                id="sure"
                value={sure} 
                onChange={(e) => setSure(e.target.value)}
                className={styles.select}
              >
                <option value="10">10 Dakika</option>
                <option value="20">20 Dakika</option>
                <option value="40">40 Dakika</option>
              </select>
            </div>

            {error && <div style={{ color: '#ef4444', fontSize: '0.9rem', marginTop: '0.5rem' }}>{error}</div>}

            <button type="submit" disabled={loading} className={styles.button}>
              {loading ? (
                <><Loader2 className={styles.spinner} size={20} /> Etkinlik Üretiliyor...</>
              ) : (
                <><Sparkles size={20} /> Etkinlik Oluştur</>
              )}
            </button>
          </form>
        </div>

        {/* Result Section */}
        <div className={styles.glassCard} style={{ minHeight: '400px' }}>
          {!result && !loading && (
            <div className={styles.emptyState}>
              <Lightbulb className={styles.emptyIcon} />
              <h3>Sihir Başlasın!</h3>
              <p>Öğrencileriniz için harika bir etkinlik oluşturmak üzere sol taraftaki formu doldurun.</p>
            </div>
          )}

          {loading && (
            <div className={styles.emptyState}>
              <Loader2 className={`${styles.emptyIcon} ${styles.spinner}`} style={{ opacity: 1 }} />
              <h3>Yapay Zekâ Düşünüyor...</h3>
              <p>Müfredata uygun yaratıcı fikirler hazırlanıyor.</p>
            </div>
          )}

          {result && !loading && (
            <div className={styles.resultSection}>
              <div className={styles.resultHeader}>
                <Sparkles size={28} />
                <h2 className={styles.resultTitle}>{result.etkinlikAdi}</h2>
              </div>
              
              <div className={styles.section}>
                <h3 className={styles.sectionTitle}><Target size={20} /> Amaç</h3>
                <p>{result.amac}</p>
              </div>

              <div className={styles.section}>
                <h3 className={styles.sectionTitle}><ListChecks size={20} /> Uygulama Adımları</h3>
                <ol className={styles.list}>
                  {result.uygulamaAdimlari.map((adim, index) => (
                    <li key={index}>{adim}</li>
                  ))}
                </ol>
              </div>

              <div className={styles.section}>
                <h3 className={styles.sectionTitle}><MessageCircleQuestion size={20} /> Öğretmen Soruları</h3>
                <ul className={styles.list}>
                  {result.ogretmenSorulari.map((soru, index) => (
                    <li key={index}>{soru}</li>
                  ))}
                </ul>
              </div>

              <div className={styles.section}>
                <h3 className={styles.sectionTitle}><CheckSquare size={20} /> Kısa Değerlendirme Önerisi</h3>
                <p>{result.kisaDegerlendirmeOnerisi}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
