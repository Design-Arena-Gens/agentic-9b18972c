import { useState } from 'react'
import Head from 'next/head'

const SCENT_NOTES = {
  top: [
    { name: 'Bergamot', description: 'Citrusy, fresh, uplifting', color: '#FFD700' },
    { name: 'Lemon', description: 'Zesty, clean, energizing', color: '#FFF44F' },
    { name: 'Lavender', description: 'Floral, calming, herbaceous', color: '#E6E6FA' },
    { name: 'Mint', description: 'Cool, refreshing, invigorating', color: '#98FF98' },
    { name: 'Green Apple', description: 'Crisp, sweet, fruity', color: '#8DB600' },
    { name: 'Pink Pepper', description: 'Spicy, bright, sparkling', color: '#FFB6C1' }
  ],
  middle: [
    { name: 'Rose', description: 'Romantic, elegant, timeless', color: '#FF69B4' },
    { name: 'Jasmine', description: 'Exotic, sweet, sensual', color: '#F8F8FF' },
    { name: 'Ylang Ylang', description: 'Floral, rich, intoxicating', color: '#FFFACD' },
    { name: 'Geranium', description: 'Green, rosy, balanced', color: '#FF6B9D' },
    { name: 'Iris', description: 'Powdery, refined, delicate', color: '#5A4FCF' },
    { name: 'Peony', description: 'Soft, fresh, feminine', color: '#FFB3D9' }
  ],
  base: [
    { name: 'Vanilla', description: 'Sweet, warm, comforting', color: '#F3E5AB' },
    { name: 'Sandalwood', description: 'Creamy, woody, smooth', color: '#E4D5B7' },
    { name: 'Amber', description: 'Warm, resinous, sensual', color: '#FFBF00' },
    { name: 'Musk', description: 'Soft, clean, alluring', color: '#E5E5E5' },
    { name: 'Patchouli', description: 'Earthy, rich, mysterious', color: '#8B4513' },
    { name: 'Cedarwood', description: 'Dry, woody, grounding', color: '#8B4513' }
  ]
}

export default function Home() {
  const [selectedNotes, setSelectedNotes] = useState({
    top: [],
    middle: [],
    base: []
  })
  const [perfumeName, setPerfumeName] = useState('')
  const [savedPerfumes, setSavedPerfumes] = useState([])

  const toggleNote = (category, note) => {
    setSelectedNotes(prev => {
      const categoryNotes = prev[category]
      const isSelected = categoryNotes.some(n => n.name === note.name)

      if (isSelected) {
        return {
          ...prev,
          [category]: categoryNotes.filter(n => n.name !== note.name)
        }
      } else {
        return {
          ...prev,
          [category]: [...categoryNotes, note]
        }
      }
    })
  }

  const savePerfume = () => {
    if (!perfumeName.trim()) {
      alert('Please name your perfume')
      return
    }

    const totalNotes = selectedNotes.top.length + selectedNotes.middle.length + selectedNotes.base.length
    if (totalNotes === 0) {
      alert('Please select at least one note')
      return
    }

    setSavedPerfumes(prev => [...prev, {
      name: perfumeName,
      notes: { ...selectedNotes },
      created: new Date().toLocaleString()
    }])

    setPerfumeName('')
    setSelectedNotes({ top: [], middle: [], base: [] })
  }

  const clearAll = () => {
    setSelectedNotes({ top: [], middle: [], base: [] })
    setPerfumeName('')
  }

  const getFragranceProfile = () => {
    const top = selectedNotes.top.length
    const middle = selectedNotes.middle.length
    const base = selectedNotes.base.length

    if (top === 0 && middle === 0 && base === 0) return 'No notes selected'

    if (top > middle && top > base) return 'Fresh & Bright'
    if (middle > top && middle > base) return 'Floral & Romantic'
    if (base > top && base > middle) return 'Warm & Sensual'
    if (top === middle && top > base) return 'Green Floral'
    if (middle === base && middle > top) return 'Oriental'
    return 'Balanced & Complex'
  }

  return (
    <>
      <Head>
        <title>Perfume Maker - Create Your Signature Scent</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="container">
        <header>
          <h1>🌸 Artisan Perfume Maker 🌸</h1>
          <p className="tagline">Craft your signature scent from the finest essences</p>
        </header>

        <div className="creator-section">
          <div className="perfume-name-input">
            <input
              type="text"
              placeholder="Name your creation..."
              value={perfumeName}
              onChange={(e) => setPerfumeName(e.target.value)}
              className="perfume-name"
            />
          </div>

          <div className="profile-badge">
            <span className="profile-label">Fragrance Profile:</span>
            <span className="profile-value">{getFragranceProfile()}</span>
          </div>

          {['top', 'middle', 'base'].map(category => (
            <div key={category} className="note-category">
              <h2 className="category-title">
                {category === 'top' && '☀️ Top Notes (First Impression)'}
                {category === 'middle' && '🌹 Middle Notes (Heart)'}
                {category === 'base' && '🌳 Base Notes (Foundation)'}
              </h2>
              <div className="notes-grid">
                {SCENT_NOTES[category].map(note => {
                  const isSelected = selectedNotes[category].some(n => n.name === note.name)
                  return (
                    <button
                      key={note.name}
                      onClick={() => toggleNote(category, note)}
                      className={`note-card ${isSelected ? 'selected' : ''}`}
                      style={{
                        borderColor: isSelected ? note.color : '#ddd',
                        backgroundColor: isSelected ? `${note.color}33` : 'white'
                      }}
                    >
                      <div className="note-name">{note.name}</div>
                      <div className="note-description">{note.description}</div>
                      {isSelected && <div className="checkmark">✓</div>}
                    </button>
                  )
                })}
              </div>
            </div>
          ))}

          <div className="action-buttons">
            <button onClick={savePerfume} className="btn-save">
              🧪 Bottle This Perfume
            </button>
            <button onClick={clearAll} className="btn-clear">
              Clear All
            </button>
          </div>
        </div>

        {savedPerfumes.length > 0 && (
          <div className="saved-perfumes">
            <h2>Your Perfume Collection</h2>
            <div className="perfumes-grid">
              {savedPerfumes.map((perfume, idx) => (
                <div key={idx} className="saved-perfume-card">
                  <h3>{perfume.name}</h3>
                  <p className="saved-date">{perfume.created}</p>
                  <div className="saved-notes">
                    {perfume.notes.top.length > 0 && (
                      <div>
                        <strong>Top:</strong> {perfume.notes.top.map(n => n.name).join(', ')}
                      </div>
                    )}
                    {perfume.notes.middle.length > 0 && (
                      <div>
                        <strong>Heart:</strong> {perfume.notes.middle.map(n => n.name).join(', ')}
                      </div>
                    )}
                    {perfume.notes.base.length > 0 && (
                      <div>
                        <strong>Base:</strong> {perfume.notes.base.map(n => n.name).join(', ')}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <footer>
          <p>Created with passion by your personal perfumer</p>
        </footer>
      </div>
    </>
  )
}
