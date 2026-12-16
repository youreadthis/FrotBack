import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowDownRight } from 'lucide-react';

export default function ServerCard({ server, index = 0 }) {
  const imageBase = server.image.replace(/([?&])w=\d+/, '$1w=640');
  const src640 = imageBase.replace(/w=640/, 'w=640');
  const src960 = server.image.replace(/w=1500/, 'w=960');
  const src1500 = server.image;
  return (
    <Link
      className="server-card"
      to={`/servers/${server.id}`}
      style={{
        '--server-image': `url("${server.image}")`,
        '--server-accent': server.accent,
        '--delay': `${index * 70}ms`,
      }}
    >
      <div className="server-image">
        <picture>
          <source
            srcSet={`${src640} 640w, ${src960} 960w, ${src1500} 1500w`}
            sizes="(max-width: 640px) calc(100vw - 36px), (max-width: 900px) 50vw, 33vw"
          />
          <img src={src1500} alt={`Обложка сервера ${server.name}`} loading="lazy" />
        </picture>
        <span className="online">
          <i /> Онлайн
        </span>
        <span className="card-arrow">
          <ArrowDownRight size={18} />
        </span>
      </div>
      <div className="server-info">
        <span className="eyebrow">{server.game}</span>
        <h3>{server.name}</h3>
        <div className="server-meta">
          <span>{server.mode}</span>
          <span>{server.players} игроков</span>
        </div>
      </div>
    </Link>
  );
}
