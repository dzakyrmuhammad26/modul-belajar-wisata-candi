import { useState } from 'react'
import { candiPreviewList } from '../data/candiPreviewData'

const PASSWORD_REGEX = /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/

function PreviewToast({ message }) {
  if (!message) return null
  return (
    <div className="fp-snackbar">
      {message}
    </div>
  )
}

function EyeIcon({ visible }) {
  return visible ? (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ) : (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  )
}

function DetailView({
  candi,
  canGoBack,
  onBack,
  favoriteEnabled,
  isSignedIn,
  isFavorite,
  onToggleFavorite,
  heroAnimate,
  onHint
}) {
  return (
    <div className={`fp-screen-scroll ${heroAnimate ? 'fp-hero-enter' : ''}`}>
      {/* DetailHeader */}
      <div className="fp-detail-header">
        <img src={candi.imageAsset} alt={candi.name} className="fp-detail-hero-img" />
        <button
          type="button"
          className="fp-back-circle"
          onClick={() => {
            if (canGoBack) onBack()
            else onHint('Tombol back aktif di Modul 7')
          }}
          title="Kembali"
        >
          ←
        </button>
      </div>

      {/* DetailInfo */}
      <div className="fp-detail-body">
        <div className="fp-detail-title-row">
          <div className="fp-detail-title">{candi.name}</div>
          <button
            type="button"
            className="fp-fav-btn"
            onClick={() => {
              if (favoriteEnabled) onToggleFavorite(candi.name)
              else onHint('Tombol favorit aktif di Modul 9')
            }}
            style={{ color: favoriteEnabled && isSignedIn && isFavorite ? '#ef4444' : '#4b5563' }}
            title="Favorit"
          >
            {favoriteEnabled && isSignedIn && isFavorite ? '♥' : '♡'}
          </button>
        </div>

        <div className="fp-info-rows">
          <div className="fp-info-row">
            <span className="fp-info-icon" style={{ color: '#ef4444' }}>📍</span>
            <span className="fp-info-label">Lokasi</span>
            <span className="fp-info-val">: {candi.location}</span>
          </div>
          <div className="fp-info-row">
            <span className="fp-info-icon" style={{ color: '#3b82f6' }}>📅</span>
            <span className="fp-info-label">Dibangun</span>
            <span className="fp-info-val">: {candi.built}</span>
          </div>
          <div className="fp-info-row">
            <span className="fp-info-icon" style={{ color: '#22c55e' }}>🏛</span>
            <span className="fp-info-label">Tipe</span>
            <span className="fp-info-val">: {candi.type}</span>
          </div>
        </div>

        <div className="fp-divider" />
        <div className="fp-section-heading">Deskripsi</div>
        <p className="fp-desc-text">{candi.description}</p>

        <div className="fp-divider" />
        <div className="fp-section-heading">Galeri</div>
        <div className="fp-gallery-row">
          {candi.gallery.map((src, i) => (
            <img key={i} src={src} alt={`${candi.name} ${i + 1}`} className="fp-gallery-thumb" />
          ))}
        </div>
        <div className="fp-gallery-caption">Tap untuk memperbesar</div>
      </div>
    </div>
  )
}

function GridCandiView({ title, items, onSelectCandi }) {
  return (
    <div className="fp-screen-col">
      <div className="fp-appbar">{title}</div>
      <div className="fp-screen-scroll">
        <div className="fp-grid-2">
          {items.map((candi) => (
            <button
              key={candi.name}
              type="button"
              className="fp-item-card"
              onClick={() => onSelectCandi(candi)}
            >
              <div className="fp-item-img-wrap">
                <img src={candi.imageAsset} alt={candi.name} className="fp-item-img" />
              </div>
              <div className="fp-item-name">{candi.name}</div>
              <div className="fp-item-type">{candi.type}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

function SearchView({ onSelectCandi }) {
  const [query, setQuery] = useState('')
  const filtered = candiPreviewList.filter((c) => {
    const q = query.toLowerCase()
    return c.name.toLowerCase().includes(q) || c.location.toLowerCase().includes(q)
  })

  return (
    <div className="fp-screen-col">
      <div className="fp-appbar">Pencarian Candi</div>
      <div className="fp-search-box-wrap">
        <div className="fp-search-box">
          <span className="fp-search-icon">🔍</span>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari candi ..."
            className="fp-search-input"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="fp-clear-btn"
              title="Hapus"
            >
              ✕
            </button>
          )}
        </div>
      </div>
      <div className="fp-screen-scroll fp-list-wrap">
        {filtered.length === 0 ? (
          <div className="fp-empty-state">Candi tidak ditemukan.</div>
        ) : (
          filtered.map((candi) => (
            <button
              key={candi.name}
              type="button"
              className="fp-list-card"
              onClick={() => onSelectCandi(candi)}
            >
              <img src={candi.imageAsset} alt={candi.name} className="fp-list-thumb" />
              <div className="fp-list-info">
                <div className="fp-list-title">{candi.name}</div>
                <div className="fp-list-loc">{candi.location}</div>
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  )
}

function ProfileView({
  isSignedIn,
  userName,
  fullName,
  favoriteCount,
  onSignIn,
  onSignOut,
  canEditName,
  onSaveFullName,
  onHint
}) {
  const [editing, setEditing] = useState(false)
  const [draftName, setDraftName] = useState(fullName)

  return (
    <div className="fp-screen-scroll fp-profile-root">
      <div className="fp-profile-banner" />
      <div className="fp-profile-content">
        <div className="fp-avatar-wrap">
          <div className="fp-avatar-ring">
            <img src="/images/placeholder_image.png" alt="Profil" className="fp-avatar-img" />
          </div>
          {isSignedIn && (
            <button
              type="button"
              className="fp-camera-btn"
              onClick={() => onHint('Foto profil aktif')}
              title="Ubah foto"
            >
              📷
            </button>
          )}
        </div>

        <div className="fp-profile-rows">
          <div className="fp-profile-row">
            <div className="fp-profile-key">
              <span style={{ color: '#f59e0b' }}>🔒</span>
              <span>Pengguna</span>
            </div>
            <div className="fp-profile-val">: {isSignedIn ? userName : ''}</div>
          </div>
          <div className="fp-profile-row">
            <div className="fp-profile-key">
              <span style={{ color: '#3b82f6' }}>👤</span>
              <span>Nama</span>
            </div>
            <div className="fp-profile-val">: {isSignedIn ? fullName : ''}</div>
            {isSignedIn && (
              <button
                type="button"
                className="fp-edit-icon"
                onClick={() => {
                  if (canEditName) {
                    setDraftName(fullName)
                    setEditing(true)
                  } else {
                    onHint('Edit nama dihubungkan di Modul 8')
                  }
                }}
                title="Edit nama"
              >
                ✎
              </button>
            )}
          </div>
          <div className="fp-profile-row">
            <div className="fp-profile-key">
              <span style={{ color: '#ef4444' }}>♥</span>
              <span>Favorit</span>
            </div>
            <div className="fp-profile-val">
              : {isSignedIn && favoriteCount > 0 ? favoriteCount : ''}
            </div>
          </div>
        </div>

        <div className="fp-profile-actions">
          {isSignedIn ? (
            <button type="button" className="fp-text-btn" onClick={onSignOut}>
              Sign Out
            </button>
          ) : (
            <button type="button" className="fp-text-btn" onClick={onSignIn}>
              Sign In
            </button>
          )}
        </div>
      </div>

      {editing && (
        <div className="fp-dialog-backdrop">
          <div className="fp-dialog-box">
            <div className="fp-dialog-title">Ubah Nama Lengkap</div>
            <input
              type="text"
              value={draftName}
              onChange={(e) => setDraftName(e.target.value)}
              className="fp-dialog-input"
            />
            <div className="fp-dialog-actions">
              <button type="button" onClick={() => setEditing(false)}>Batal</button>
              <button
                type="button"
                onClick={() => {
                  if (draftName.trim()) {
                    onSaveFullName(draftName.trim())
                  }
                  setEditing(false)
                }}
              >
                Simpan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function AuthFormView({
  mode,
  savedAccount,
  canBack,
  onBack,
  onGoToSignUp,
  onRegisterAccount,
  onLoginSuccess,
  authLive,
  onHint
}) {
  const [name, setName] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [obscure, setObscure] = useState(true)
  const [errorText, setErrorText] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (mode === 'signup') {
      if (!PASSWORD_REGEX.test(password)) {
        setErrorText('Minimal 8 karakter, kombinasi [A-Z], [a-z], [0-9], [!@#$%^&*(),.?":{}|<>]')
        return
      }
      if (!name.trim() || !username.trim()) {
        setErrorText('Nama dan nama pengguna harus diisi.')
        return
      }
      setErrorText('')
      if (authLive) {
        onRegisterAccount({ fullName: name.trim(), username: username.trim(), password: password.trim() })
      } else {
        onHint('Data valid! Penyimpanan aktif di Modul 8')
      }
      return
    }

    // Sign In
    if (!authLive) {
      onHint('Verifikasi login aktif di Modul 8')
      return
    }
    if (!username.trim() || !password.trim()) {
      setErrorText('Nama pengguna dan kata sandi harus diisi.')
      return
    }
    if (!savedAccount) {
      setErrorText('Pengguna belum terdaftar. Silakan daftar terlebih dahulu.')
      return
    }
    if (username.trim() === savedAccount.username && password.trim() === savedAccount.password) {
      setErrorText('')
      onLoginSuccess()
    } else {
      setErrorText('Nama pengguna atau kata sandi salah.')
    }
  }

  return (
    <div className="fp-screen-col">
      <div className="fp-appbar fp-appbar-with-back">
        {canBack && (
          <button type="button" className="fp-appbar-back" onClick={onBack}>
            ←
          </button>
        )}
        <span>{mode === 'signin' ? 'Sign In' : 'Sign Up'}</span>
      </div>

      <form onSubmit={handleSubmit} className="fp-auth-form">
        {mode === 'signup' && (
          <div className="fp-field">
            <label>Nama</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nama lengkap"
            />
          </div>
        )}

        <div className="fp-field">
          <label>Nama Pengguna</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="username"
          />
        </div>

        <div className={`fp-field ${errorText ? 'has-error' : ''}`}>
          <label>Kata Sandi</label>
          <div className="fp-pw-wrap">
            <input
              type={obscure ? 'password' : 'text'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
            <button
              type="button"
              className="fp-eye-btn"
              onClick={() => setObscure(!obscure)}
              title="Tampilkan / Sembunyikan"
            >
              <EyeIcon visible={!obscure} />
            </button>
          </div>
          {errorText && <div className="fp-field-error">{errorText}</div>}
        </div>

        <button type="submit" className="fp-elevated-btn">
          {mode === 'signin' ? 'Sign In' : 'Sign Up'}
        </button>

        {mode === 'signin' && (
          <div className="fp-richtext-link">
            Belum punya akun?{' '}
            <button type="button" onClick={onGoToSignUp}>
              Daftar di sini.
            </button>
          </div>
        )}
      </form>
    </div>
  )
}

export default function FlutterPreview({ moduleId }) {
  const [tabIndex, setTabIndex] = useState(0) // 0=Home, 1=Search, 2=Favorite, 3=Profile
  const [selectedCandi, setSelectedCandi] = useState(null)
  const [subScreen, setSubScreen] = useState(null) // null | 'signin' | 'signup'
  const [m6Mode, setM6Mode] = useState('signin')
  const [toast, setToast] = useState('')

  // Module 5 simulated state
  const [m5SignedIn, setM5SignedIn] = useState(false)

  // Module 8-10 simulated SharedPreferences state
  const [account, setAccount] = useState(null)
  const [isSignedIn, setIsSignedIn] = useState(false)
  const [favorites, setFavorites] = useState([])

  const showHint = (msg) => {
    setToast(msg)
    setTimeout(() => {
      setToast((prev) => (prev === msg ? '' : prev))
    }, 2200)
  }

  const handleToggleFavorite = (candiName) => {
    if (!isSignedIn) {
      setSelectedCandi(null)
      setSubScreen('signin')
      showHint('Silakan Sign In untuk menyimpan favorit')
      return
    }
    setFavorites((prev) =>
      prev.includes(candiName) ? prev.filter((n) => n !== candiName) : [...prev, candiName]
    )
  }

  const renderModuleBody = () => {
    // MODUL 1: Starter Flutter + Project Ready
    if (moduleId === 1) {
      return (
        <div className="fp-screen-col">
          <div className="fp-appbar fp-appbar-filled">Wisata Candi</div>
          <div className="fp-m1-center">
            <img src="/images/stupa_icon.png" alt="Logo Candi" className="fp-m1-logo" />
            <div className="fp-m1-title">Proyek wisata_candi siap!</div>
            <div className="fp-m1-tags">
              <span>images/ terdaftar</span>
              <span>INTERNET aktif</span>
              <span>cached_network_image</span>
            </div>
          </div>
        </div>
      )
    }

    // MODUL 2: DetailScreen saja
    if (moduleId === 2) {
      return (
        <DetailView
          candi={candiPreviewList[0]}
          canGoBack={false}
          favoriteEnabled={false}
          onHint={showHint}
        />
      )
    }

    // MODUL 3: HomeScreen GridView 2 kolom
    if (moduleId === 3) {
      return (
        <GridCandiView
          title="Wisata Candi"
          items={candiPreviewList}
          onSelectCandi={() => showHint('Routing ke DetailScreen dipasang di Modul 7')}
        />
      )
    }

    // MODUL 4: SearchScreen + tap ke DetailScreen
    if (moduleId === 4) {
      if (selectedCandi) {
        return (
          <DetailView
            candi={selectedCandi}
            canGoBack={true}
            onBack={() => setSelectedCandi(null)}
            favoriteEnabled={false}
            onHint={showHint}
          />
        )
      }
      return <SearchView onSelectCandi={(c) => setSelectedCandi(c)} />
    }

    // MODUL 5: ProfileScreen simulasi
    if (moduleId === 5) {
      return (
        <ProfileView
          isSignedIn={m5SignedIn}
          userName="budi"
          fullName="Budi Santoso"
          favoriteCount={3}
          onSignIn={() => setM5SignedIn(true)}
          onSignOut={() => setM5SignedIn(false)}
          canEditName={false}
          onHint={showHint}
        />
      )
    }

    // MODUL 6: SignInScreen & SignUpScreen
    if (moduleId === 6) {
      return (
        <div className="fp-screen-col">
          <div className="fp-m6-switcher">
            <button
              type="button"
              className={m6Mode === 'signin' ? 'active' : ''}
              onClick={() => setM6Mode('signin')}
            >
              Sign In
            </button>
            <button
              type="button"
              className={m6Mode === 'signup' ? 'active' : ''}
              onClick={() => setM6Mode('signup')}
            >
              Sign Up
            </button>
          </div>
          <AuthFormView
            key={m6Mode}
            mode={m6Mode}
            canBack={false}
            authLive={false}
            onGoToSignUp={() => setM6Mode('signup')}
            onHint={showHint}
          />
        </div>
      )
    }

    // MODUL 7–10: Full MainScreen + BottomNavigationBar
    const authLive = moduleId >= 8
    const favLive = moduleId >= 9
    const heroLive = moduleId >= 10

    if (selectedCandi) {
      return (
        <DetailView
          candi={selectedCandi}
          canGoBack={true}
          onBack={() => setSelectedCandi(null)}
          favoriteEnabled={favLive}
          isSignedIn={isSignedIn}
          isFavorite={favorites.includes(selectedCandi.name)}
          onToggleFavorite={handleToggleFavorite}
          heroAnimate={heroLive}
          onHint={showHint}
        />
      )
    }

    if (subScreen === 'signin' || subScreen === 'signup') {
      return (
        <AuthFormView
          key={subScreen}
          mode={subScreen}
          savedAccount={account}
          canBack={true}
          onBack={() => setSubScreen(null)}
          onGoToSignUp={() => setSubScreen('signup')}
          authLive={authLive}
          onRegisterAccount={(acc) => {
            setAccount(acc)
            setSubScreen('signin')
            showHint('Akun tersimpan (AES) — silakan Sign In')
          }}
          onLoginSuccess={() => {
            setIsSignedIn(true)
            setSubScreen(null)
            showHint('Sign In berhasil')
          }}
          onHint={showHint}
        />
      )
    }

    const favItems = candiPreviewList.filter((c) => favorites.includes(c.name))

    return (
      <div className="fp-screen-col">
        <div className="fp-tab-content">
          {tabIndex === 0 && (
            <GridCandiView
              title="Wisata Candi"
              items={candiPreviewList}
              onSelectCandi={(c) => setSelectedCandi(c)}
            />
          )}

          {tabIndex === 1 && <SearchView onSelectCandi={(c) => setSelectedCandi(c)} />}

          {tabIndex === 2 && (
            favLive ? (
              !isSignedIn ? (
                <div className="fp-screen-col">
                  <div className="fp-appbar">Candi Favorit</div>
                  <div className="fp-center-msg">
                    <p>Silakan Sign In untuk melihat candi favorit.</p>
                    <button
                      type="button"
                      className="fp-elevated-btn"
                      onClick={() => setSubScreen('signin')}
                    >
                      Sign In
                    </button>
                  </div>
                </div>
              ) : favItems.length === 0 ? (
                <div className="fp-screen-col">
                  <div className="fp-appbar">Candi Favorit</div>
                  <div className="fp-center-msg">
                    <p>Belum ada candi yang ditambahkan ke favorit.</p>
                  </div>
                </div>
              ) : (
                <GridCandiView
                  title="Candi Favorit"
                  items={favItems}
                  onSelectCandi={(c) => setSelectedCandi(c)}
                />
              )
            ) : (
              <div className="fp-center-msg">
                <p>Halaman Favorit</p>
                <span className="fp-muted-note">(Placeholder — diisi di Modul 9)</span>
              </div>
            )
          )}

          {tabIndex === 3 && (
            <ProfileView
              isSignedIn={authLive ? isSignedIn : m5SignedIn}
              userName={authLive ? (account?.username || '') : 'budi'}
              fullName={authLive ? (account?.fullName || '') : 'Budi Santoso'}
              favoriteCount={favLive ? favorites.length : authLive ? 0 : 3}
              canEditName={authLive}
              onSaveFullName={(newName) => {
                setAccount((prev) => (prev ? { ...prev, fullName: newName } : prev))
                showHint('Nama diperbarui')
              }}
              onSignIn={() => {
                if (authLive) setSubScreen('signin')
                else setM5SignedIn(true)
              }}
              onSignOut={() => {
                if (authLive) {
                  setIsSignedIn(false)
                  setAccount(null)
                  showHint('Berhasil Sign Out')
                } else {
                  setM5SignedIn(false)
                }
              }}
              onHint={showHint}
            />
          )}
        </div>

        {/* BottomNavigationBar */}
        <div className="fp-bottom-nav">
          {[
            { icon: '🏠', label: 'Home' },
            { icon: '🔍', label: 'Search' },
            { icon: '♥', label: 'Favorite' },
            { icon: '👤', label: 'Profile' },
          ].map((item, idx) => (
            <button
              key={item.label}
              type="button"
              className={`fp-nav-item ${tabIndex === idx ? 'active' : ''}`}
              onClick={() => setTabIndex(idx)}
            >
              <span className="fp-nav-icon">{item.icon}</span>
              <span className="fp-nav-label">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="fp-wrapper">
      <div className="fp-meta-bar">
        <span className="fp-sim-badge">Simulasi UI Flutter • Modul {moduleId}</span>
        {moduleId >= 8 && !isSignedIn && (
          <button
            type="button"
            className="fp-quick-demo"
            onClick={() => {
              setAccount({ fullName: 'Budi Santoso', username: 'budi', password: 'Budi@123' })
              setIsSignedIn(true)
              showHint('Login akun demo: budi')
            }}
            title="Isi akun demo otomatis untuk langsung coba fitur login & favorit"
          >
            Login Demo
          </button>
        )}
      </div>

      <div className="fp-phone-bezel">
        <div className="fp-status-bar">
          <span>10:03</span>
          <span className="fp-notch" />
          <span>WiFi • 79%</span>
        </div>

        <div className="fp-phone-viewport">
          {renderModuleBody()}
          <PreviewToast message={toast} />
        </div>

        <div className="fp-gesture-bar">
          <span />
        </div>
      </div>
    </div>
  )
}
