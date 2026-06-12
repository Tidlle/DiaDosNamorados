import { useEffect, useMemo, useState } from 'react';
import { Heart, Lock, MapPin, Music, Gift, Camera, CalendarHeart, ArrowLeft } from 'lucide-react';
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet';
import L from 'leaflet';
import { couple, gallery, letters, places, songs, timeline } from './data';

function FitBounds({ positions }: { positions: [number, number][] }) {
  const map = useMap();
  useMemo(() => {
    if (positions.length === 0) return;
    const bounds = L.latLngBounds(positions);
    map.fitBounds(bounds, { padding: [48, 48] });
  }, [map, positions]);
  return null;
}

const markerIcon = new L.Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const SURPRISE_DATE = new Date('2026-06-15T00:00:00');

function useSurpriseCountdown() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const unlocked = now >= SURPRISE_DATE;
  const diff = Math.max(0, SURPRISE_DATE.getTime() - now.getTime());

  const days    = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours   = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  return { unlocked, days, hours, minutes, seconds };
}

function useLoveCounter(startDate: string) {
  return useMemo(() => {
    const start = new Date(startDate + 'T00:00:00');
    const today = new Date();

    let years = today.getFullYear() - start.getFullYear();
    let months = today.getMonth() - start.getMonth();
    let days = today.getDate() - start.getDate();

    if (days < 0) {
      months--;
      const previousMonth = new Date(today.getFullYear(), today.getMonth(), 0);
      days += previousMonth.getDate();
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    const diff = today.getTime() - start.getTime();
    const totalDays = Math.floor(diff / (1000 * 60 * 60 * 24));

    return {
      years,
      months,
      restDays: days,
      days: totalDays,
    };
  }, [startDate]);
}

function TimelineSection({ onSelect }: { onSelect: (id: string) => void }) {
  return (
    <section className="section timelineSection">
      <div className="centerTitle">
        <span>❤️</span>
        <h2>Linha do Tempo</h2>
        <p>Cada momento com você é especial.</p>
      </div>

      <div className="horizontalTimeline">
        <div className="timelineLine" />

        {timeline.map((item, index) => (
          <button
            type="button"
            className={`timelinePoint ${item.side}${index === 0 ? ' edge-left' : ''}`}
            style={{ left: `${(index / (timeline.length - 1)) * 100}%` }}
            key={item.id}
            onClick={() => onSelect(item.id)}
          >
            <div className="pointText">
              <span className="pointTitle">{item.title}</span>
              <span className="pointIcon">{item.icon}</span>
            </div>

            <span className="pointCircle" />
            <span className="pointDate">{item.date}</span>

            {index < timeline.length - 1 && (
              <article className="hoverCard">
                <img src={item.image} alt={item.title} />
                <div>
                  <h3>{item.title}</h3>
                  <strong>{item.date}</strong>
                  <p>{item.description}</p>
                  <small>Clique para ver mais detalhes</small>
                </div>
              </article>
            )}
          </button>
        ))}
      </div>

      <p className="timelineHelp">Passe o mouse sobre as datas para ver um resumo. Clique para abrir a página completa.</p>
    </section>
  );
}

function DetailPage({ id, onBack }: { id: string; onBack: () => void }) {
  const item = timeline.find((event) => event.id === id);

  if (!item) return null;

  return (
    <main className="detailPage">
      <button className="backButton" onClick={onBack}>
        <ArrowLeft size={18} />
        Voltar para a história
      </button>

      <section className="detailHero">
        <img src={item.image} alt={item.title} />
        <div className="detailOverlay" />
        <div className="detailContent">
          <span>{item.date}</span>
          <h1>{item.title}</h1>
          <p>{item.shortText}</p>
        </div>
      </section>

      <section className="detailBody">
        <h2>Sobre esse dia</h2>
        <p>{item.fullText}</p>

        <h2>Fotos desse momento</h2>
        <div className="detailPhotos">
          {item.photos.map((photo) => (
            <img src={photo} alt={item.title} key={photo} />
          ))}
        </div>
      </section>
    </main>
  );
}

function App() {
  const counter = useLoveCounter(couple.startDate);
  const [password, setPassword] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [showSurprise, setShowSurprise] = useState(false);
  const countdown = useSurpriseCountdown();
  const [selectedTimelineId, setSelectedTimelineId] = useState<string | null>(null);

  function handleUnlock() {
    if (password.trim() === couple.password) {
      setUnlocked(true);
    } else {
      alert('Senha errada... tenta uma data especial ❤️');
    }
  }

  if (selectedTimelineId) {
    return <DetailPage id={selectedTimelineId} onBack={() => setSelectedTimelineId(null)} />;
  }

  return (
    <main>
      <section className="hero">
        <div className="heroContent">
          <span className="badge"><Heart size={16} /> Nossa História</span>
          <h1>{couple.personOne} <span>❤️</span> {couple.personTwo}</h1>
          <p>{couple.heroPhrase}</p>

          <div className="counter">
            <div><strong>{counter.years}</strong><span>anos</span></div>
            <div><strong>{counter.months}</strong><span>meses</span></div>
            <div><strong>{counter.restDays}</strong><span>dias</span></div>
            <div><strong>{counter.days}</strong><span>dias juntos</span></div>
          </div>
        </div>
      </section>

      <TimelineSection onSelect={setSelectedTimelineId} />

      <section className="section dark">
        <div className="sectionTitle">
          <MapPin />
          <div>
            <h2>Mapa dos momentos</h2>
            <p>Cada ponto guarda uma lembrança.</p>
          </div>
        </div>

        <div className="mapBox">
          <MapContainer center={places[0].position} zoom={12} scrollWheelZoom={false} className="map">
            <TileLayer
              attribution="&copy; OpenStreetMap"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <FitBounds positions={places.map((p) => p.position)} />
            {places.map((place) => (
              <Marker key={`${place.title}-${place.position[0]}-${place.position[1]}`} position={place.position} icon={markerIcon}>
                <Popup>
                  <strong>{place.title}</strong><br />
                  {place.date}<br />
                  {place.text}
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </section>

      <section className="section">
        <div className="sectionTitle">
          <Camera />
          <div>
            <h2>Mural de fotos</h2>
            <p>Troque essas imagens pelas fotos de vocês.</p>
          </div>
        </div>

        <div className="gallery">
          {gallery.map((photo) => <img key={photo} src={photo} alt="Memória do casal" />)}
        </div>
      </section>

      <section className="section soft">
        <div className="sectionTitle">
          <Music />
          <div>
            <h2>Nossa trilha sonora</h2>
            <p>Músicas que contam um pouco sobre nós.</p>
          </div>
        </div>

        <div className="songs">
          {songs.map((song) => (
            <a className="songCard" href={song.link} target="_blank" key={song.name}>
              {song.image && (
                <div className="songCardImageWrap">
                  <img src={song.image} alt={song.name} className="songCardImage" />
                </div>
              )}
              <strong>{song.name}</strong>
              <span>{song.artist}</span>
              <p>{song.story}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="section secret">
        <div className="sectionTitle">
          <Lock />
          <div>
            <h2>Cartas secretas</h2>
            <p>Uma área protegida por uma senha especial.</p>
          </div>
        </div>

        {!unlocked ? (
          <div className="unlockBox">
            <input
              type="password"
              placeholder="Digite a senha"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
            <button onClick={handleUnlock}>Desbloquear</button>
          </div>
        ) : (
          <div className="letters">
            {letters.map((letter) => (
              <article key={letter.title}>
                <h3>{letter.title}</h3>
                <p>{letter.content}</p>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="section final">
        <Gift size={42} />
        <h2>Surpresa final</h2>

        {countdown.unlocked ? (
          <>
            <p>Clique apenas quando estiver pronta.</p>
            <button onClick={() => setShowSurprise(true)}>Abrir surpresa ❤️</button>

            {showSurprise && (
              <div className="surprise">
                <h3>Eu escolheria você de novo.</h3>
                <p>
                  Em qualquer época, em qualquer lugar, em qualquer versão da minha vida,
                  eu ainda iria querer encontrar você.
                </p>
              </div>
            )}
          </>
        ) : (
          <>
            <p className="surpriseLockedText">Essa surpresa só estará disponível em 15/06/2026 à meia-noite. ❤️</p>
            <div className="surpriseCountdown">
              <div><strong>{String(countdown.days).padStart(2, '0')}</strong><span>dias</span></div>
              <div><strong>{String(countdown.hours).padStart(2, '0')}</strong><span>horas</span></div>
              <div><strong>{String(countdown.minutes).padStart(2, '0')}</strong><span>minutos</span></div>
              <div><strong>{String(countdown.seconds).padStart(2, '0')}</strong><span>segundos</span></div>
            </div>
          </>
        )}
      </section>
    </main>
  );
}

export default App;
