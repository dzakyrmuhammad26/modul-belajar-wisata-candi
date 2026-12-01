import { useState } from 'react'
import FormattedText, { RichText } from './FormattedText'
import CodeBlock from './CodeBlock'
import FlutterPreview from './FlutterPreview'
import { modulesData } from '../data/modulesData'
import { courseMaterialsData } from '../data/courseMaterialsData'

function ActionBadge({ action }) {
  if (!action) return null
  const upper = action.toUpperCase()
  const cls =
    upper === 'BARU'
      ? 'ws-badge ws-badge-new'
      : upper === 'KONFIG'
        ? 'ws-badge ws-badge-cfg'
        : 'ws-badge ws-badge-edit'
  return <span className={cls}>{upper}</span>
}

export default function DocViewer({
  activeDocId,
  onSelectDoc
}) {
  const [expandedFiles, setExpandedFiles] = useState({})

  const toggleFinalFile = (key) => {
    setExpandedFiles(prev => ({ ...prev, [key]: !prev[key] }))
  }

  // 1. VIEW: MODUL 1..N
  if (activeDocId.startsWith('modul-')) {
    const modulNumber = parseInt(activeDocId.replace('modul-', ''), 10)
    const modul = modulesData.find(m => m.id === modulNumber) || modulesData[0]

    if (!modul) {
      return (
        <article className="docs-content-main">
          <span className="docs-category-badge">Modul Praktikum</span>
          <h1 className="docs-article-title">Belum Ada Modul</h1>
          <p className="docs-article-lead">Modul belum tersedia di <code className="doc-inline-code">src/data/modulesData.js</code>.</p>
        </article>
      )
    }

    const currentIndex = modulesData.findIndex(m => m.id === modul.id)
    const prevModul = currentIndex > 0 ? modulesData[currentIndex - 1] : null
    const nextModul = currentIndex >= 0 && currentIndex < modulesData.length - 1 ? modulesData[currentIndex + 1] : null

    let secCounter = 1
    const secFokus = secCounter++
    const secSteps = modul.concepts && modul.concepts.length > 0 ? secCounter++ : null
    const secFiles = modul.files && modul.files.length > 0 ? secCounter++ : null
    const secResult = modul.result ? secCounter++ : null

    return (
      <article className="docs-content-main">
        <span className="docs-category-badge">
          {modul.category || 'Wisata Candi'} • Modul {modul.id} dari {modulesData.length}
        </span>
        <h1 className="docs-article-title">{modul.title}</h1>
        {modul.subtitle && <p className="docs-article-lead">{modul.subtitle}</p>}

        {/* Action Buttons Bar */}
        <div className="docs-action-bar">
          <button
            className="docs-btn-action"
            onClick={() => onSelectDoc('introduction')}
          >
            <span>← Peta Proyek</span>
          </button>
        </div>

        {/* 1. Fokus & File yang Dikerjakan */}
        <section id="fokus-file">
          <h2 className="docs-h2">{secFokus}. Fokus &amp; File yang Dikerjakan</h2>
          <p className="docs-paragraph" style={{ whiteSpace: 'pre-line' }}>
            <FormattedText text={modul.description} />
          </p>

          {modul.touchedFiles && modul.touchedFiles.length > 0 && (
            <div className="ws-touched-grid">
              {modul.touchedFiles.map((tf, idx) => (
                <div key={idx} className="ws-touched-item">
                  <div className="ws-touched-top">
                    <ActionBadge action={tf.action} />
                    <span className="ws-file-path">{tf.path}</span>
                  </div>
                  {tf.note && (
                    <div className="ws-touched-note">
                      <FormattedText text={tf.note} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {modul.commands && (
            <div style={{ marginTop: '12px' }}>
              <CodeBlock
                code={modul.commands}
                language="bash"
                title={modul.commandsTitle || 'Perintah Terminal'}
              />
            </div>
          )}
        </section>

        {/* 2. Langkah Pengerjaan */}
        {secSteps && (
          <section id="langkah-pengerjaan">
            <h2 className="docs-h2">{secSteps}. {modul.conceptsTitle || 'Langkah Pengerjaan'}</h2>
            {modul.concepts.map((block, bIdx) => (
              <div
                key={bIdx}
                id={block.id || `langkah-${bIdx}`}
                className="ws-step-block"
              >
                {block.title && <h3 className="docs-h3" style={{ marginTop: '8px' }}>{block.title}</h3>}

                {(block.file || block.location) && (
                  <div className="ws-step-location">
                    <ActionBadge action={block.action || 'UBAH'} />
                    {block.file && <span className="ws-file-path">{block.file}</span>}
                    {block.location && (
                      <span style={{ color: 'var(--text-secondary)' }}>
                        → <FormattedText text={block.location} />
                      </span>
                    )}
                  </div>
                )}

                {block.text && (
                  <p className="docs-paragraph" style={{ whiteSpace: 'pre-line' }}>
                    <FormattedText text={block.text} />
                  </p>
                )}

                {block.steps && block.steps.length > 0 && (
                  <ol style={{
                    paddingLeft: '20px',
                    margin: '8px 0 12px 0',
                    color: 'var(--text-secondary)',
                    fontSize: '0.9rem',
                    lineHeight: '1.65'
                  }}>
                    {block.steps.map((st, sIdx) => (
                      <li key={sIdx} style={{ marginBottom: '4px' }}>
                        <FormattedText text={st} />
                      </li>
                    ))}
                  </ol>
                )}

                {block.bullets && block.bullets.length > 0 && (
                  <ul style={{
                    paddingLeft: '20px',
                    margin: '8px 0 12px 0',
                    color: 'var(--text-secondary)',
                    fontSize: '0.9rem',
                    lineHeight: '1.65'
                  }}>
                    {block.bullets.map((bl, blIdx) => (
                      <li key={blIdx} style={{ marginBottom: '4px' }}>
                        <FormattedText text={bl} />
                      </li>
                    ))}
                  </ul>
                )}

                {block.headers && block.rows && (
                  <div className="docs-table-container">
                    <table className="docs-table">
                      <thead>
                        <tr>
                          {block.headers.map((h, hIdx) => (
                            <th key={hIdx}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {block.rows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <td key={cIdx} style={cIdx === 0 ? { fontWeight: 600 } : undefined}>
                                <FormattedText text={cell} />
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {block.highlightNote && (
                  <div className="ws-highlight-note">
                    <span>● {block.highlightNote}</span>
                  </div>
                )}

                {block.code && (
                  <CodeBlock
                    code={block.code}
                    language={block.language || 'dart'}
                    title={block.codeTitle || block.file || 'Kode'}
                    highlightLines={block.highlightLines}
                  />
                )}

                {block.callout && (
                  <div className={`docs-callout docs-callout-${block.calloutType || 'info'}`}>
                    {block.calloutTitle && (
                      <div className="docs-callout-title">
                        <span>{block.calloutTitle}</span>
                      </div>
                    )}
                    <div style={{ whiteSpace: 'pre-line' }}>
                      <FormattedText text={block.callout} />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </section>
        )}

        {/* 3. Kode Utuh File (Collapsible untuk cek jika error) */}
        {secFiles && (
          <section id="kode-utuh">
            <h2 className="docs-h2">{secFiles}. Kode Utuh File (Cek Jika Error)</h2>
            <p className="docs-paragraph">
              {modul.filesDescription || 'Klik nama file di bawah untuk melihat isi file secara lengkap setelah perubahan pada modul ini.'}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '12px' }}>
              {modul.files.map((f, fIdx) => {
                const fileKey = `m${modul.id}-${f.file}`
                const isOpen = !!expandedFiles[fileKey]
                return (
                  <div
                    key={fIdx}
                    id={`file-${f.file.replace(/[^a-zA-Z0-9]/g, '-')}`}
                    className="ws-collapse-card"
                  >
                    <button
                      type="button"
                      className="ws-collapse-trigger"
                      onClick={() => toggleFinalFile(fileKey)}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                        <ActionBadge action={f.action || 'UBAH'} />
                        <span className="ws-file-path">{f.file}</span>
                        {f.description && (
                          <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                            — {f.description}
                          </span>
                        )}
                      </div>
                      <span style={{
                        fontSize: '0.75rem',
                        color: 'var(--accent-emerald-light)',
                        fontWeight: 600,
                        whiteSpace: 'nowrap'
                      }}>
                        {isOpen ? 'Tutup ▲' : 'Lihat Kode Utuh ▼'}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="ws-collapse-body">
                        {f.highlightLegend && (
                          <div className="ws-highlight-note" style={{ marginTop: '10px', marginBottom: 0 }}>
                            <span>● {f.highlightLegend}</span>
                          </div>
                        )}
                        <CodeBlock
                          code={f.code}
                          language={f.language || 'dart'}
                          title={f.title || f.file}
                          highlightLines={f.highlightLines}
                        />
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </section>
        )}

        {/* 4. Hasil Akhir Modul */}
        {secResult && (
          <section id="hasil-akhir">
            <h2 className="docs-h2">{secResult}. Hasil Akhir Modul</h2>
            <div className="ws-result-card">
              {modul.result.summary && (
                <p className="docs-paragraph" style={{ margin: 0, color: 'var(--text-primary)' }}>
                  <FormattedText text={modul.result.summary} />
                </p>
              )}

              <div className={modul.result.showPreview === false ? 'ws-result-grid' : 'ws-result-grid ws-result-with-phone'}>
                {modul.result.checks && modul.result.checks.length > 0 && (
                  <div className="ws-result-subbox">
                    <div className="ws-result-subtitle">Cek di Emulator / Perangkat</div>
                    <ul className="ws-check-list">
                      {modul.result.checks.map((chk, idx) => (
                        <li key={idx}>
                          <span style={{ color: '#10b981', fontWeight: 700 }}>✓</span>
                          <span><FormattedText text={chk} /></span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {modul.result.showPreview === false ? (
                  modul.result.screenPreview && (
                    <div className="ws-result-subbox">
                      <div className="ws-result-subtitle">Struktur Proyek Terbentuk</div>
                      <pre style={{
                        margin: 0,
                        fontSize: '0.74rem',
                        lineHeight: 1.5,
                        color: 'var(--text-secondary)',
                        overflowX: 'auto',
                        whiteSpace: 'pre'
                      }}>
                        {modul.result.screenPreview}
                      </pre>
                    </div>
                  )
                ) : (
                  <div className="ws-result-phone-col">
                    <FlutterPreview key={modul.id} moduleId={modul.id} />
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Pager */}
        <div className="docs-pager">
          {prevModul ? (
            <button
              className="docs-pager-btn"
              onClick={() => onSelectDoc(`modul-${prevModul.id}`)}
            >
              <span className="pager-label">Sebelumnya</span>
              <span className="pager-title">← Modul {prevModul.id}: {prevModul.title}</span>
            </button>
          ) : (
            <button
              className="docs-pager-btn"
              onClick={() => onSelectDoc('introduction')}
            >
              <span className="pager-label">Sebelumnya</span>
              <span className="pager-title">← Peta Proyek</span>
            </button>
          )}

          {nextModul ? (
            <button
              className="docs-pager-btn"
              onClick={() => onSelectDoc(`modul-${nextModul.id}`)}
            >
              <span className="pager-label">Selanjutnya</span>
              <span className="pager-title">Modul {nextModul.id}: {nextModul.title} →</span>
            </button>
          ) : (
            <button
              className="docs-pager-btn"
              onClick={() => onSelectDoc('introduction')}
            >
              <span className="pager-label">Selesai</span>
              <span className="pager-title">Kembali ke Peta Proyek →</span>
            </button>
          )}
        </div>
      </article>
    )
  }

  // 1B. VIEW: MATERI KULIAH 1..N (TEORI & LATIHAN UMUM)
  if (activeDocId.startsWith('materi-')) {
    const matNumber = parseInt(activeDocId.replace('materi-', ''), 10)
    const materi = courseMaterialsData.find(m => m.id === matNumber) || courseMaterialsData[0]
    const currentIndex = courseMaterialsData.findIndex(m => m.id === materi.id)
    const prevMateri = currentIndex > 0 ? courseMaterialsData[currentIndex - 1] : null
    const nextMateri = currentIndex >= 0 && currentIndex < courseMaterialsData.length - 1 ? courseMaterialsData[currentIndex + 1] : null

    return (
      <article className="docs-content-main">
        <span className="docs-category-badge">
          {materi.category} • {materi.id} dari {courseMaterialsData.length}
        </span>
        <h1 className="docs-article-title">{materi.title}</h1>
        {materi.subtitle && <p className="docs-article-lead">{materi.subtitle}</p>}

        <div className="docs-action-bar" style={{ flexWrap: 'wrap' }}>
          <button
            className="docs-btn-action"
            onClick={() => onSelectDoc('introduction')}
          >
            <span>← Peta Materi &amp; Proyek</span>
          </button>
          {materi.relatedPraktikum && materi.relatedPraktikum.map((rp) => (
            <button
              key={rp.id}
              className="docs-btn-action"
              onClick={() => onSelectDoc(`modul-${rp.id}`)}
            >
              <span style={{ color: '#10b981', fontWeight: 600 }}>Praktikum Terkait: {rp.label} →</span>
            </button>
          ))}
        </div>

        <section id="ringkasan-materi">
          <RichText text={materi.description} />
          {materi.calloutNote && (
            <div className="docs-callout docs-callout-info">
              <div className="docs-callout-title">
                <span>Catatan Kaitan Praktikum</span>
              </div>
              <div><FormattedText text={materi.calloutNote} /></div>
            </div>
          )}
        </section>

        {materi.sections && materi.sections.map((sec, sIdx) => (
          <section key={sec.id || sIdx} id={sec.id || `bagian-${sIdx}`}>
            <h2 className="docs-h2">{sec.title}</h2>
            {sec.text && <RichText text={sec.text} />}
            {sec.headers && sec.rows && (
              <div className="docs-table-container">
                <table className="docs-table">
                  <thead>
                    <tr>
                      {sec.headers.map((h, hIdx) => (
                        <th key={hIdx}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {sec.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx}>
                            <FormattedText text={String(cell)} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {sec.code && (
              <CodeBlock
                code={sec.code}
                language={sec.language || 'dart'}
                title={sec.codeTitle || 'Contoh Kode'}
                highlightLines={sec.highlightLines}
              />
            )}
          </section>
        ))}

        <div className="docs-pager">
          {prevMateri ? (
            <button
              className="docs-pager-btn"
              onClick={() => onSelectDoc(`materi-${prevMateri.id}`)}
            >
              <span className="pager-label">Materi Sebelumnya</span>
              <span className="pager-title">← Materi {prevMateri.id}: {prevMateri.title}</span>
            </button>
          ) : (
            <button
              className="docs-pager-btn"
              onClick={() => onSelectDoc('introduction')}
            >
              <span className="pager-label">Sebelumnya</span>
              <span className="pager-title">← Peta Materi &amp; Proyek</span>
            </button>
          )}

          {nextMateri ? (
            <button
              className="docs-pager-btn"
              onClick={() => onSelectDoc(`materi-${nextMateri.id}`)}
            >
              <span className="pager-label">Materi Selanjutnya</span>
              <span className="pager-title">Materi {nextMateri.id}: {nextMateri.title} →</span>
            </button>
          ) : (
            <button
              className="docs-pager-btn"
              onClick={() => onSelectDoc('modul-1')}
            >
              <span className="pager-label">Lanjut Praktikum</span>
              <span className="pager-title">Modul 1: Setup Proyek Wisata Candi →</span>
            </button>
          )}
        </div>
      </article>
    )
  }

  // 2. VIEW: INTRODUCTION (BIG PICTURE MATERI & PROYEK WISATA CANDI)
  if (activeDocId === 'introduction') {
    return (
      <article className="docs-content-main">
        <span className="docs-category-badge">Pemrograman Aplikasi Bergerak • Flutter</span>
        <h1 className="docs-article-title">Modul Belajar Flutter &amp; Proyek Wisata Candi</h1>
        <p className="docs-article-lead">
          Portal pembelajaran tersusun menjadi dua jalur yang saling terhubung: <strong>Materi Kuliah</strong> (konsep dan latihan umum sesuai slide &amp; PDF perkuliahan) serta <strong>Praktikum Proyek Wisata Candi</strong> (panduan step-by-step Modul 1–10).
        </p>

        <div className="docs-action-bar" style={{ flexWrap: 'wrap' }}>
          {courseMaterialsData.length > 0 && (
            <button className="docs-btn-action" onClick={() => onSelectDoc(`materi-${courseMaterialsData[0].id}`)}>
              <span style={{ color: '#38bdf8', fontWeight: 600 }}>▶ Mulai Materi Kuliah 1</span>
            </button>
          )}
          {modulesData.length > 0 && (
            <button className="docs-btn-action" onClick={() => onSelectDoc(`modul-${modulesData[0].id}`)}>
              <span style={{ color: '#10b981', fontWeight: 600 }}>▶ Mulai Praktikum Wisata Candi (Modul 1)</span>
            </button>
          )}
        </div>

        <section id="materi-kuliah">
          <h2 className="docs-h2">1. Daftar Materi Kuliah ({courseMaterialsData.length} Topik)</h2>
          <p className="docs-paragraph">
            Pelajari teori, widget, contoh aplikasi latihan umum dari slide/PDF (seperti <code className="doc-inline-code">cek_koneksi</code>, <code className="doc-inline-code">Widget Demo</code>, <code className="doc-inline-code">interaction</code>, <code className="doc-inline-code">CryptoText</code>, <code className="doc-inline-code">authentication</code>, dan <code className="doc-inline-code">simple_animation</code>), serta <code className="doc-inline-code">Provider</code>:
          </p>
          <div className="docs-table-container">
            <table className="docs-table">
              <thead>
                <tr>
                  <th>Topik</th>
                  <th>Pokok Bahasan</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {courseMaterialsData.map((mat) => (
                  <tr key={mat.id}>
                    <td style={{ whiteSpace: 'nowrap', fontWeight: 600 }}>{mat.badge}</td>
                    <td>
                      <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{mat.title}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '2px' }}>{mat.subtitle}</div>
                    </td>
                    <td style={{ whiteSpace: 'nowrap' }}>
                      <button
                        type="button"
                        className="docs-btn-action"
                        style={{ padding: '4px 10px', fontSize: '0.78rem' }}
                        onClick={() => onSelectDoc(`materi-${mat.id}`)}
                      >
                        Buka →
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="gambaran-besar">
          <h2 className="docs-h2">2. Gambaran Besar Aplikasi &amp; Alur Layar (Wisata Candi)</h2>
          <p className="docs-paragraph">
            Supaya tidak bingung saat mengedit banyak file, pahami dulu bagaimana 7 layar di aplikasi <strong>Wisata Candi</strong> saling terhubung:
          </p>

          <div className="ws-arch-grid">
            <div className="ws-arch-card">
              <div className="ws-arch-title">MainScreen (Wadah Utama)</div>
              <div className="ws-arch-route">lib/main.dart • route: &apos;/&apos;</div>
              <div className="ws-arch-desc">
                Memegang <code className="doc-inline-code">BottomNavigationBar</code> dengan 4 tab: Home, Search, Favorite, Profile.
              </div>
            </div>

            <div className="ws-arch-card">
              <div className="ws-arch-title">HomeScreen (Katalog Grid)</div>
              <div className="ws-arch-route">Tab 1 • GridView + ItemCard</div>
              <div className="ws-arch-desc">
                Menampilkan daftar candi 2 kolom. Ketuk salah satu <code className="doc-inline-code">ItemCard</code> untuk masuk ke <code className="doc-inline-code">DetailScreen</code>.
              </div>
            </div>

            <div className="ws-arch-card">
              <div className="ws-arch-title">SearchScreen (Pencarian)</div>
              <div className="ws-arch-route">Tab 2 • ListView + Filter</div>
              <div className="ws-arch-desc">
                Mencari candi berdasarkan nama/lokasi secara langsung, bisa hapus input dan buka <code className="doc-inline-code">DetailScreen</code>.
              </div>
            </div>

            <div className="ws-arch-card">
              <div className="ws-arch-title">FavoriteScreen (Daftar Favorit)</div>
              <div className="ws-arch-route">Tab 3 • SharedPreferences</div>
              <div className="ws-arch-desc">
                Menampilkan candi yang ditandai ♥ oleh pengguna yang sudah masuk (Sign In).
              </div>
            </div>

            <div className="ws-arch-card">
              <div className="ws-arch-title">DetailScreen (Info Candi)</div>
              <div className="ws-arch-route">Dari Home / Search / Favorite</div>
              <div className="ws-arch-desc">
                Foto utama (Hero), tombol back, tombol favorit ♥, info candi, deskripsi, dan galeri horizontal.
              </div>
            </div>

            <div className="ws-arch-card">
              <div className="ws-arch-title">Profile, SignIn &amp; SignUp</div>
              <div className="ws-arch-route">Tab 4 • /signin &amp; /signup</div>
              <div className="ws-arch-desc">
                Sign Up mengenkripsi data akun dengan AES lalu menyimpannya di <code className="doc-inline-code">SharedPreferences</code>; Sign In memverifikasinya.
              </div>
            </div>
          </div>
        </section>

        <section id="peta-file">
          <h2 className="docs-h2">3. Peta Lengkap File Proyek (Wisata Candi)</h2>
          <p className="docs-paragraph">
            Setiap file yang akan dibuat dan di-update hingga Modul {modulesData.length}:
          </p>
          <CodeBlock
            language="tree"
            title="Struktur Akhir Proyek wisata_candi"
            code={`wisata_candi/
├── images/                          ← Foto candi (Modul 1-2)
├── pubspec.yaml                     ← Asset + cached_network_image + shared_preferences + encrypt
├── android/app/src/main/
│   └── AndroidManifest.xml          ← Izin INTERNET (Modul 1)
└── lib/
    ├── main.dart                    ← ThemeData, routes, MainScreen + BottomNavigationBar (Modul 1,6,7,8)
    ├── models/
    │   └── candi.dart               ← Class model Candi (Modul 2)
    ├── data/
    │   └── candi_data.dart          ← Data candiList (Modul 2)
    ├── widgets/
    │   ├── item_card.dart           ← Kartu candi GridView + InkWell + Hero (Modul 3,7,10)
    │   └── profile_info_item.dart   ← Baris info profil + aksi edit (Modul 5,8)
    └── screens/
        ├── detail_screen.dart       ← Header, info, galeri, back, favorit, Hero (Modul 2,7,9,10)
        ├── home_screen.dart         ← GridView 2 kolom (Modul 3)
        ├── search_screen.dart       ← Pencarian real-time + ListView + Hero (Modul 4,10)
        ├── profile_screen.dart      ← Profil + baca/hapus data terenkripsi (Modul 5,8)
        ├── sign_in_screen.dart      ← Form login + dekripsi SharedPreferences (Modul 6,8)
        ├── sign_up_screen.dart      ← Form daftar + RegExp + enkripsi AES (Modul 6,8)
        └── favorite_screen.dart     ← Daftar candi favorit dari SharedPreferences (Modul 7,9,10)`}
          />
        </section>

        <section id="alur-praktikum">
          <h2 className="docs-h2">4. Urutan Pengerjaan Praktikum ({modulesData.length} Modul)</h2>
          <div className="docs-module-grid">
            {modulesData.map((m) => (
              <div
                key={m.id}
                onClick={() => onSelectDoc(`modul-${m.id}`)}
                className="docs-module-card"
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <span style={{ color: '#10b981', fontWeight: 700, fontSize: '0.85rem' }}>
                    Modul {m.id}
                  </span>
                  {m.file && (
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.73rem' }}>• {m.file}</span>
                  )}
                </div>
                <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.875rem' }}>
                  {m.title}
                </div>
                {m.subtitle && (
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.775rem', marginTop: '4px' }}>
                    {m.subtitle}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {modulesData.length > 0 && (
          <div className="docs-pager">
            <div></div>
            <button
              className="docs-pager-btn"
              onClick={() => onSelectDoc(`modul-${modulesData[0].id}`)}
            >
              <span className="pager-label">Mulai Belajar</span>
              <span className="pager-title">Modul {modulesData[0].id}: {modulesData[0].title} →</span>
            </button>
          </div>
        )}
      </article>
    )
  }

  return (
    <article className="docs-content-main">
      <span className="docs-category-badge">Materi</span>
      <h1 className="docs-article-title">Modul Praktikum</h1>
      <p className="docs-article-lead">Silakan pilih materi dari menu sidebar di sebelah kiri.</p>
    </article>
  )
}
