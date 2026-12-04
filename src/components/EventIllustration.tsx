import React from 'react';

interface EventIllustrationProps {
  eventId: string;
  memoryLevel: number;
  cardDegradation: number;
  accessibleMode: boolean;
  forceClear?: boolean;
}

export const EventIllustration: React.FC<EventIllustrationProps> = ({
  eventId,
  memoryLevel,
  cardDegradation,
  accessibleMode,
  forceClear = false,
}) => {
  // Plus la mémoire du voyageur baisse, plus le dessin devient brumeux et effacé
  const memoryErosion =
    memoryLevel > 70 ? 0 : memoryLevel > 45 ? 1 : memoryLevel > 22 ? 2 : 3;
  const effectiveBlurLevel =
    forceClear || accessibleMode
      ? 0
      : Math.min(3, Math.max(memoryErosion, cardDegradation > 1 ? cardDegradation - 1 : 0));

  const filterClass =
    effectiveBlurLevel === 0
      ? 'blur-0 saturate-100 sepia-0 opacity-100'
      : effectiveBlurLevel === 1
      ? 'blur-[1.4px] saturate-[0.82] sepia-[0.22] opacity-95'
      : effectiveBlurLevel === 2
      ? 'blur-[3px] saturate-[0.55] sepia-[0.45] opacity-85'
      : 'blur-[5.2px] saturate-[0.25] sepia-[0.68] opacity-72';

  const hazeOpacity =
    effectiveBlurLevel === 0
      ? 'opacity-0'
      : effectiveBlurLevel === 1
      ? 'opacity-20'
      : effectiveBlurLevel === 2
      ? 'opacity-45'
      : 'opacity-70';

  const renderScene = () => {
    switch (eventId) {
      // 1. Place de la République — Révolution populaire pacifique
      case 'evt-2031-republique':
        return (
          <g>
            {/* Rayons de soleil derrière Marianne */}
            <g className="svg-sunbeam" opacity="0.55">
              <polygon points="200,48 65,220 115,220" fill="#F2C86B" />
              <polygon points="200,48 160,220 240,220" fill="#F6D788" />
              <polygon points="200,48 285,220 335,220" fill="#F2C86B" />
            </g>
            {/* Disque solaire */}
            <circle cx="200" cy="54" r="36" fill="#F7DC94" opacity="0.85" />
            {/* Façades haussmanniennes esquissées */}
            <path
              d="M0 155 L0 120 L55 120 L55 130 L95 130 L95 155 Z M305 155 L305 128 L348 128 L348 118 L400 118 L400 155 Z"
              fill="#DFC9A4"
              stroke="#7A5A3A"
              strokeWidth="1.2"
            />
            {/* Colonne & Piédestal de la Place de la République */}
            <rect x="155" y="155" width="90" height="22" rx="2" fill="#C9AD82" stroke="#5A3D24" strokeWidth="1.5" />
            <rect x="168" y="122" width="64" height="33" fill="#DCC49A" stroke="#5A3D24" strokeWidth="1.5" />
            <rect x="178" y="96" width="44" height="26" fill="#E8D5B1" stroke="#5A3D24" strokeWidth="1.4" />
            {/* Trois figures allégoriques Liberté Égalité Fraternité */}
            <circle cx="177" cy="144" r="4.5" fill="#7D5634" />
            <path d="M172 155 L177 147 L182 155 Z" fill="#7D5634" />
            <circle cx="200" cy="142" r="5" fill="#7D5634" />
            <path d="M194 155 L200 146 L206 155 Z" fill="#7D5634" />
            <circle cx="223" cy="144" r="4.5" fill="#7D5634" />
            <path d="M218 155 L223 147 L228 155 Z" fill="#7D5634" />
            {/* Lion de bronze au pied */}
            <path d="M188 177 Q194 166 204 168 Q214 168 216 177 Z" fill="#6F4C2C" />
            {/* Statue de Marianne qui trône avec bonnet phrygien & rameau d'olivier */}
            <path d="M192 96 L195 68 L205 68 L208 96 Z" fill="#684527" stroke="#3D2614" strokeWidth="1.2" />
            <circle cx="200" cy="60" r="6" fill="#684527" />
            {/* Bonnet phrygien */}
            <path d="M194 58 Q200 48 207 56 Z" fill="#A64632" />
            {/* Bras levé portant le rameau d'olivier doré */}
            <path d="M204 71 L219 46" stroke="#5A3A1E" strokeWidth="2.8" strokeLinecap="round" />
            <g className="svg-float-gentle">
              <path d="M219 46 Q229 36 237 38" stroke="#4D7344" strokeWidth="2" fill="none" />
              <ellipse cx="226" cy="40" rx="4" ry="2" fill="#5D8A51" transform="rotate(-30 226 40)" />
              <ellipse cx="233" cy="37" rx="4" ry="2" fill="#5D8A51" transform="rotate(-15 233 37)" />
              <circle cx="223" cy="43" r="10" fill="#F4C75B" opacity="0.22" />
            </g>
            {/* Table des droits de l'homme dans l'autre main */}
            <rect x="184" y="72" width="8" height="12" rx="1" fill="#E8C272" stroke="#5A3A1E" strokeWidth="1" />
            {/* Foule populaire paisible & lanternes d'espoir */}
            <path
              d="M15 220 Q70 182 145 190 Q200 180 255 190 Q330 182 385 220 Z"
              fill="#5C3F28"
              opacity="0.9"
            />
            {[45, 78, 115, 146, 256, 288, 322, 355].map((x, idx) => (
              <g key={x} className="svg-float-gentle" style={{ animationDelay: `${idx * 0.35}s` }}>
                <circle cx={x} cy={176 - (idx % 3) * 8} r="5.5" fill="#FBE193" opacity="0.85" />
                <circle cx={x} cy={176 - (idx % 3) * 8} r="11" fill="#F5BE4F" opacity="0.24" />
                <line
                  x1={x}
                  y1={182 - (idx % 3) * 8}
                  x2={x}
                  y2="205"
                  stroke="#3E2716"
                  strokeWidth="1.2"
                />
              </g>
            ))}
            {/* Ruban tricolore humaniste adouci en aquarelle */}
            <path
              d="M95 162 Q132 148 162 158"
              stroke="#3B6B8A"
              strokeWidth="2.5"
              fill="none"
              opacity="0.7"
            />
            <path
              d="M238 158 Q268 148 305 162"
              stroke="#B54D3B"
              strokeWidth="2.5"
              fill="none"
              opacity="0.7"
            />
          </g>
        );

      // 2. Voitures autonomes partagées — Les Carrosses sans Cocher
      case 'evt-2030-voitures-autonomes':
        return (
          <g>
            {/* Soleil & avenue arborée */}
            <circle cx="320" cy="54" r="28" fill="#F6D686" opacity="0.8" />
            <path d="M0 164 Q200 148 400 164 L400 220 L0 220 Z" fill="#D9C7A3" />
            <path d="M0 182 Q200 172 400 182" stroke="#9B7E58" strokeWidth="1.5" strokeDasharray="8 6" fill="none" />
            {/* Arbres & platanes le long de l'avenue */}
            {[55, 130, 275, 348].map((x) => (
              <g key={x}>
                <rect x={x - 4} y="108" width="8" height="54" fill="#6F4F35" />
                <circle cx={x} cy="96" r="24" fill="#5D8252" opacity="0.88" />
                <circle cx={x - 10} cy="102" r="16" fill="#6D9460" opacity="0.85" />
                <circle cx={x + 12} cy="104" r="15" fill="#4E7044" opacity="0.85" />
              </g>
            ))}
            {/* Navette électrique autonome qui glisse doucement */}
            <g className="svg-glide">
              <ellipse cx="200" cy="184" rx="54" ry="7" fill="#5C442B" opacity="0.22" />
              <rect x="148" y="138" width="104" height="38" rx="18" fill="#F4EAD5" stroke="#5A3E24" strokeWidth="2" />
              <rect x="162" y="145" width="76" height="17" rx="8" fill="#89B3C7" opacity="0.75" stroke="#3D5A6B" strokeWidth="1.2" />
              {/* Passagers en conversation */}
              <circle cx="185" cy="153" r="4" fill="#5A3E24" />
              <circle cx="215" cy="153" r="4" fill="#5A3E24" />
              {/* Capteur lidar doré sur le toit */}
              <circle cx="200" cy="134" r="5" fill="#E3AD47" stroke="#5A3E24" strokeWidth="1.2" />
              <path d="M184 128 Q200 116 216 128" stroke="#D9A036" strokeWidth="1.4" fill="none" opacity="0.75" />
              <path d="M174 122 Q200 105 226 122" stroke="#D9A036" strokeWidth="1.2" fill="none" opacity="0.45" />
              {/* Roues */}
              <circle cx="172" cy="176" r="9" fill="#4A3524" />
              <circle cx="172" cy="176" r="4" fill="#E5C890" />
              <circle cx="228" cy="176" r="9" fill="#4A3524" />
              <circle cx="228" cy="176" r="4" fill="#E5C890" />
            </g>
          </g>
        );

      // 3. Métamorphose des métiers — Artisanat augmenté
      case 'evt-2032-metiers':
        return (
          <g>
            {/* Verrière d'atelier baignée de soleil */}
            <path d="M40 200 L40 60 Q200 15 360 60 L360 200 Z" fill="#F4E7CD" stroke="#7E5D3B" strokeWidth="1.5" />
            <polygon points="110,45 190,45 270,200 160,200" fill="#F7D88A" opacity="0.35" className="svg-sunbeam" />
            {/* Établi d'artisan */}
            <rect x="65" y="156" width="270" height="14" rx="3" fill="#8C5F3C" stroke="#4D311C" strokeWidth="1.5" />
            <rect x="85" y="170" width="12" height="36" fill="#6D472A" />
            <rect x="303" y="170" width="12" height="36" fill="#6D472A" />
            {/* Engrenages solaires & compas d'artisan */}
            <g className="svg-spin-slow" style={{ transformOrigin: '148px 112px' }}>
              <circle cx="148" cy="112" r="24" fill="none" stroke="#C68B33" strokeWidth="4" strokeDasharray="7 5" />
              <circle cx="148" cy="112" r="10" fill="#E9C77B" stroke="#78511C" strokeWidth="1.5" />
            </g>
            {/* Plante / cœur du soin & instrument de luthier */}
            <path d="M232 156 L232 104 Q248 92 264 104 L264 156 Z" fill="#C98952" stroke="#5A391F" strokeWidth="1.5" />
            <circle cx="248" cy="126" r="9" fill="#5A391F" />
            <line x1="245" y1="98" x2="245" y2="154" stroke="#F6E5C0" strokeWidth="1" />
            <line x1="251" y1="98" x2="251" y2="154" stroke="#F6E5C0" strokeWidth="1" />
            {/* Étincelles d'idées */}
            <circle cx="200" cy="78" r="5" fill="#E5AF42" className="svg-float-gentle" />
            <circle cx="222" cy="64" r="3.5" fill="#4E7A56" className="svg-float-gentle" />
            <circle cx="176" cy="68" r="3.5" fill="#467289" className="svg-float-gentle" />
          </g>
        );

      // 4. Nouvelles conjonctures économiques — Balance triple bilan
      case 'evt-2035-conjonctures':
        return (
          <g>
            <circle cx="200" cy="65" r="44" fill="#F6D88C" opacity="0.45" />
            {/* Colonne centrale de la balance */}
            <rect x="195" y="66" width="10" height="118" rx="4" fill="#7D5836" />
            <path d="M150 184 L250 184 L236 198 L164 198 Z" fill="#9E7447" stroke="#4F361F" strokeWidth="1.5" />
            {/* Fléau oscillant doucement */}
            <g className="svg-float-gentle">
              <line x1="102" y1="88" x2="298" y2="88" stroke="#5E3E22" strokeWidth="4" strokeLinecap="round" />
              <circle cx="200" cy="88" r="8" fill="#E6B650" stroke="#5E3E22" strokeWidth="1.5" />
              {/* Plateau gauche : feuille du vivant */}
              <line x1="108" y1="88" x2="88" y2="138" stroke="#7A5A3A" strokeWidth="1.3" />
              <line x1="108" y1="88" x2="128" y2="138" stroke="#7A5A3A" strokeWidth="1.3" />
              <path d="M78 138 Q108 156 138 138 Z" fill="#D5A246" stroke="#61421A" strokeWidth="1.5" />
              <path d="M108 136 Q96 116 112 104 Q124 118 108 136 Z" fill="#4F7B48" />
              {/* Plateau droit : maison commune & pièce solaire */}
              <line x1="292" y1="88" x2="272" y2="138" stroke="#7A5A3A" strokeWidth="1.3" />
              <line x1="292" y1="88" x2="312" y2="138" stroke="#7A5A3A" strokeWidth="1.3" />
              <path d="M262 138 Q292 156 322 138 Z" fill="#D5A246" stroke="#61421A" strokeWidth="1.5" />
              <path d="M278 136 L278 120 L292 109 L306 120 L306 136 Z" fill="#B56545" stroke="#5E3320" strokeWidth="1.3" />
            </g>
          </g>
        );

      // 5. Veillée des bâtisseurs (2006)
      case 'evt-2006-nuit':
        return (
          <g>
            {/* Fenêtre cintrée ouverte sur l'aube */}
            <path d="M115 190 L115 72 A85 60 0 0 1 285 72 L285 190 Z" fill="#2F4A60" opacity="0.88" />
            <circle cx="200" cy="118" r="42" fill="#F2C86B" opacity="0.85" />
            <path d="M115 140 Q200 116 285 140 L285 190 L115 190 Z" fill="#8B6340" opacity="0.65" />
            {/* Lampe de travail & carnets ouverts */}
            <path d="M75 188 Q200 176 325 188 L340 210 L60 210 Z" fill="#C9A878" stroke="#5A3E24" strokeWidth="1.5" />
            <path d="M145 180 Q172 164 200 180 Q228 164 255 180 L250 194 Q225 182 200 194 Q175 182 150 194 Z" fill="#FBF5E6" stroke="#6B4C2E" strokeWidth="1.5" />
            {/* Étoiles de l'aube */}
            <circle cx="150" cy="68" r="2.5" fill="#FCE7A2" className="svg-float-gentle" />
            <circle cx="246" cy="62" r="3" fill="#FCE7A2" className="svg-float-gentle" />
            <circle cx="202" cy="46" r="2" fill="#FCE7A2" className="svg-float-gentle" />
          </g>
        );

      // 6. Pacte de Paris & Low-Tech (2015)
      case 'evt-2015-paris':
        return (
          <g>
            <circle cx="200" cy="66" r="34" fill="#F4CC6A" opacity="0.85" />
            {/* Collines & four solaire parabolique */}
            <path d="M0 170 Q110 135 220 165 T400 158 L400 220 L0 220 Z" fill="#7D9668" opacity="0.85" />
            <path d="M136 135 Q200 182 264 135" fill="#EFE4C8" stroke="#6F4F32" strokeWidth="2.5" />
            <line x1="200" y1="158" x2="200" y2="195" stroke="#5E4025" strokeWidth="4" />
            <line x1="176" y1="195" x2="224" y2="195" stroke="#5E4025" strokeWidth="4" strokeLinecap="round" />
            {/* Rayons convergents */}
            <g className="svg-sunbeam" stroke="#E2A93B" strokeWidth="1.5" strokeDasharray="4 4">
              <line x1="156" y1="86" x2="176" y2="144" />
              <line x1="200" y1="98" x2="200" y2="146" />
              <line x1="244" y1="86" x2="224" y2="144" />
            </g>
            {/* Rameau de paix */}
            <circle cx="200" cy="134" r="9" fill="#B85D3B" stroke="#5E2D1A" strokeWidth="1.4" />
          </g>
        );

      // 7. AI Act & Lois des Automates (2024)
      case 'evt-2024-ai-act':
        return (
          <g>
            {/* Fronton antique de justice & tablettes */}
            <polygon points="85,78 200,32 315,78" fill="#E6D2AE" stroke="#6A4B2E" strokeWidth="1.8" />
            <rect x="92" y="78" width="216" height="12" fill="#D8BE92" stroke="#6A4B2E" strokeWidth="1.4" />
            {[115, 165, 235, 285].map((x) => (
              <rect key={x} x={x - 8} y="90" width="16" height="92" fill="#EFE2C6" stroke="#7A5B3C" strokeWidth="1.4" />
            ))}
            <rect x="82" y="182" width="236" height="16" fill="#CBB084" stroke="#6A4B2E" strokeWidth="1.6" />
            {/* Œil ouvert de transparence / audit */}
            <g className="svg-float-gentle">
              <path d="M168 136 Q200 110 232 136 Q200 162 168 136 Z" fill="#FBF4E2" stroke="#355D75" strokeWidth="2.2" />
              <circle cx="200" cy="136" r="11" fill="#467289" />
              <circle cx="200" cy="136" r="4.5" fill="#F5CC6C" />
            </g>
          </g>
        );

      // 8. L'Étincelle de 3h42 (2026)
      case 'evt-2026-prompt':
        return (
          <g>
            {/* Arche temporelle lumineuse */}
            <path d="M125 205 L125 96 A75 75 0 0 1 275 96 L275 205 Z" fill="#F6DF9F" opacity="0.65" />
            <path d="M142 205 L142 102 A58 58 0 0 1 258 102 L258 205 Z" fill="#FBF2D4" stroke="#B8832E" strokeWidth="2" />
            {/* Rayons jaillissant de l'arche */}
            <g className="svg-sunbeam" opacity="0.45">
              <polygon points="200,98 75,215 130,215" fill="#E8B952" />
              <polygon points="200,98 270,215 325,215" fill="#E8B952" />
            </g>
            {/* Sablier doré au centre */}
            <g className="svg-float-gentle">
              <path d="M180 86 L220 86 L200 118 L220 150 L180 150 L200 118 Z" fill="#E4B34E" opacity="0.85" stroke="#5C3D1F" strokeWidth="1.8" />
              <line x1="174" y1="86" x2="226" y2="86" stroke="#5C3D1F" strokeWidth="3" strokeLinecap="round" />
              <line x1="174" y1="150" x2="226" y2="150" stroke="#5C3D1F" strokeWidth="3" strokeLinecap="round" />
            </g>
          </g>
        );

      // 9. La Grande Secousse (2029)
      case 'evt-2029-krach':
        return (
          <g>
            {/* Nuages d'orage traversés par une percée de soleil */}
            <polygon points="200,15 145,205 255,205" fill="#F5D37E" opacity="0.48" className="svg-sunbeam" />
            <path d="M35 88 Q65 60 105 76 Q135 55 170 84 Z" fill="#9E8B78" opacity="0.7" />
            <path d="M235 82 Q272 54 310 74 Q345 58 370 86 Z" fill="#9E8B78" opacity="0.7" />
            {/* Silhouette de ville européenne */}
            <path d="M20 205 L20 135 L68 135 L68 152 L112 152 L112 118 L155 118 L155 205 Z" fill="#B59B78" stroke="#5E462D" strokeWidth="1.4" />
            <path d="M245 205 L245 125 L292 125 L292 145 L338 145 L338 128 L380 128 L380 205 Z" fill="#B59B78" stroke="#5E462D" strokeWidth="1.4" />
            {/* Pont de solidarité doré reliant les deux rives */}
            <path d="M148 182 Q200 144 252 182" fill="none" stroke="#C98A32" strokeWidth="4" />
            <path d="M145 186 L255 186" stroke="#6B4724" strokeWidth="2.5" />
          </g>
        );

      // 10. Conventions Citoyennes du Dividende Numérique (2031)
      case 'evt-2031-assises':
        return (
          <g>
            {/* Amphithéâtre grec (Agora) en demi-cercle */}
            <path d="M60 185 A140 110 0 0 1 340 185" fill="none" stroke="#C7A97C" strokeWidth="14" />
            <path d="M95 185 A105 82 0 0 1 305 185" fill="none" stroke="#DAC29B" strokeWidth="12" />
            <path d="M132 185 A68 54 0 0 1 268 185" fill="none" stroke="#EAD7B7" strokeWidth="10" />
            {/* Centre lumineux du dialogue */}
            <circle cx="200" cy="166" r="24" fill="#F4CB6B" opacity="0.8" className="svg-float-gentle" />
            {/* Citoyens assis sur les gradins */}
            {[90, 128, 165, 200, 235, 272, 310].map((x, idx) => (
              <circle
                key={x}
                cx={x}
                cy={125 + Math.abs(3 - idx) * 14}
                r="5.5"
                fill={idx % 2 === 0 ? '#6E492D' : '#3E657A'}
              />
            ))}
          </g>
        );

      // 11. Bibliothèque en Cave des chercheurs (2033)
      case 'evt-2033-archivistes':
        return (
          <g>
            {/* Voûte de pierre souterraine éclairée */}
            <path d="M40 205 L40 92 Q200 10 360 92 L360 205 Z" fill="#E6D4B6" stroke="#6E4E31" strokeWidth="2" />
            {/* Rayonnages de livres & serveurs lumineux */}
            {[86, 152, 218, 284].map((x, idx) => (
              <g key={x}>
                <rect x={x} y="96" width="34" height="96" rx="3" fill="#7D5435" stroke="#472D19" strokeWidth="1.4" />
                <rect x={x + 5} y="106" width="24" height="10" rx="1.5" fill="#F4CC6C" opacity="0.85" />
                <rect x={x + 5} y="124" width="24" height="10" rx="1.5" fill={idx % 2 === 0 ? '#A8523B' : '#4C768C'} />
                <rect x={x + 5} y="142" width="24" height="10" rx="1.5" fill="#5D8453" />
                <circle cx={x + 17} cy="172" r="4" fill="#FCE498" className="svg-float-gentle" />
              </g>
            ))}
            {/* Lanterne suspendue au centre */}
            <line x1="200" y1="36" x2="200" y2="66" stroke="#5A3D22" strokeWidth="2" />
            <circle cx="200" cy="74" r="10" fill="#F7D57E" stroke="#7A5220" strokeWidth="1.5" />
            <circle cx="200" cy="74" r="24" fill="#F7D57E" opacity="0.25" />
          </g>
        );

      // 12. Informatique Frugale & Micro-Réseaux (2036)
      case 'evt-2036-sobriete-calcul':
        return (
          <g>
            {/* Serre lumineuse & panneaux solaires */}
            <path d="M68 188 L68 118 L148 76 L228 118 L228 188 Z" fill="#EEF3E4" stroke="#4F7347" strokeWidth="2" />
            <line x1="148" y1="76" x2="148" y2="188" stroke="#4F7347" strokeWidth="1.2" opacity="0.6" />
            <line x1="108" y1="98" x2="108" y2="188" stroke="#4F7347" strokeWidth="1.2" opacity="0.6" />
            <line x1="188" y1="98" x2="188" y2="188" stroke="#4F7347" strokeWidth="1.2" opacity="0.6" />
            {/* Agrumes & feuilles à l'intérieur */}
            <circle cx="118" cy="158" r="14" fill="#5E8752" />
            <circle cx="168" cy="154" r="16" fill="#4F7844" />
            <circle cx="122" cy="154" r="3.5" fill="#E89D3C" />
            <circle cx="164" cy="148" r="3.5" fill="#E89D3C" />
            {/* Petit module de calcul frugal relié par un flux de chaleur */}
            <rect x="266" y="122" width="66" height="66" rx="8" fill="#D9B98A" stroke="#5E4024" strokeWidth="1.8" />
            <rect x="278" y="136" width="42" height="12" rx="3" fill="#467289" />
            <rect x="278" y="156" width="42" height="12" rx="3" fill="#467289" />
            <path d="M266 155 Q247 136 228 155" stroke="#DF9538" strokeWidth="3" strokeDasharray="5 4" fill="none" className="svg-float-gentle" />
            <circle cx="310" cy="60" r="24" fill="#F5CF70" opacity="0.85" />
          </g>
        );

      // 13. Maisons de Santé Éclairées (2038)
      case 'evt-2038-sante-ouverte':
        return (
          <g>
            {/* Maison de pierre claire & caducée solaire */}
            <path d="M90 192 L90 105 L200 48 L310 105 L310 192 Z" fill="#F3E7CF" stroke="#7A5A3A" strokeWidth="1.8" />
            <circle cx="200" cy="126" r="38" fill="#E9F2EE" stroke="#4A7A68" strokeWidth="2" />
            {/* Croix humaniste & brins d'ADN stylisés */}
            <rect x="193" y="102" width="14" height="48" rx="4" fill="#4D806B" />
            <rect x="176" y="119" width="48" height="14" rx="4" fill="#4D806B" />
            <circle cx="200" cy="126" r="6" fill="#F4CE6F" className="svg-float-gentle" />
            {/* Rayons bienveillants */}
            <circle cx="200" cy="126" r="54" fill="none" stroke="#E2B24C" strokeWidth="1.5" strokeDasharray="6 6" className="svg-spin-slow" style={{ transformOrigin: '200px 126px' }} />
          </g>
        );

      // 14. P vs NP & Géométries célestes (2039)
      case 'evt-2039-p-vs-np':
        return (
          <g>
            {/* Astrolabe / sphère armillaire dorée */}
            <circle cx="200" cy="110" r="68" fill="#F4DFAC" opacity="0.35" />
            <g className="svg-spin-slow" style={{ transformOrigin: '200px 110px' }}>
              <ellipse cx="200" cy="110" rx="64" ry="26" fill="none" stroke="#B6802C" strokeWidth="2" />
              <ellipse cx="200" cy="110" rx="64" ry="26" fill="none" stroke="#467289" strokeWidth="2" transform="rotate(60 200 110)" />
              <ellipse cx="200" cy="110" rx="64" ry="26" fill="none" stroke="#8C4B38" strokeWidth="2" transform="rotate(-60 200 110)" />
            </g>
            <circle cx="200" cy="110" r="14" fill="#E8B852" stroke="#5E3D19" strokeWidth="1.8" />
            {/* Nœuds de graphe dorés */}
            {[
              [136, 110],
              [264, 110],
              [168, 56],
              [232, 164],
              [232, 56],
              [168, 164],
            ].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="4.5" fill="#3B5F75" stroke="#FBF4E2" strokeWidth="1.5" />
            ))}
          </g>
        );

      // 15. Jardins Sentinelles — Agro-écologie (2042)
      case 'evt-2042-communs-agricoles':
        return (
          <g>
            <circle cx="88" cy="56" r="28" fill="#F6D582" opacity="0.88" />
            {/* Collines en terrasses */}
            <path d="M0 154 Q115 118 235 148 T400 140 L400 220 L0 220 Z" fill="#8EA66E" />
            <path d="M0 176 Q140 148 280 172 T400 164 L400 220 L0 220 Z" fill="#678652" />
            {/* Vergers & capteur solaire en bois */}
            {[95, 165, 295].map((x) => (
              <g key={x}>
                <rect x={x - 3} y="122" width="6" height="34" fill="#6D4B2F" />
                <circle cx={x} cy="114" r="18" fill="#4D7343" />
                <circle cx={x + 6} cy="110" r="2.5" fill="#C9593B" />
                <circle cx={x - 6} cy="116" r="2.5" fill="#C9593B" />
              </g>
            ))}
            {/* Petit capteur low-tech solaire */}
            <rect x="226" y="138" width="14" height="36" rx="2" fill="#8C623D" />
            <rect x="218" y="128" width="30" height="12" rx="2" fill="#3E677D" stroke="#F4DFAD" strokeWidth="1.2" />
            {/* Hirondelles dans le ciel */}
            <g className="svg-float-gentle" stroke="#5A3F28" strokeWidth="1.6" fill="none" strokeLinecap="round">
              <path d="M230 62 Q238 54 246 62 Q254 54 262 62" />
              <path d="M278 78 Q284 72 290 78 Q296 72 302 78" />
            </g>
          </g>
        );

      // 16. Académie des Savants Irrévérencieux (2044)
      case 'evt-2044-labo-fou':
        return (
          <g>
            {/* Colonnade ouverte sur la place & chouette d'Athéna / esprit critique */}
            <rect x="60" y="176" width="280" height="16" fill="#CBB084" stroke="#634529" strokeWidth="1.5" />
            {[88, 312].map((x) => (
              <rect key={x} x={x - 10} y="64" width="20" height="112" fill="#ECE0C5" stroke="#755537" strokeWidth="1.5" />
            ))}
            <rect x="65" y="52" width="270" height="14" fill="#DCC296" stroke="#634529" strokeWidth="1.5" />
            {/* Chouette stylisée de la sagesse malicieuse + loupe dorée */}
            <g className="svg-float-gentle">
              <ellipse cx="200" cy="128" rx="28" ry="34" fill="#9E6E44" stroke="#4D321B" strokeWidth="1.8" />
              <circle cx="190" cy="116" r="9" fill="#FBF3DF" stroke="#4D321B" strokeWidth="1.5" />
              <circle cx="210" cy="116" r="9" fill="#FBF3DF" stroke="#4D321B" strokeWidth="1.5" />
              <circle cx="190" cy="116" r="3.5" fill="#3B2413" />
              <circle cx="210" cy="116" r="3.5" fill="#3B2413" />
              <polygon points="196,125 204,125 200,133" fill="#E3AA3E" />
              {/* Aigrette joyeuse */}
              <path d="M178 98 L188 106 M222 98 L212 106" stroke="#4D321B" strokeWidth="2.5" strokeLinecap="round" />
            </g>
          </g>
        );

      // 17. Horizon 2046 — La Cité Solaire
      case 'evt-2046-synthese':
      default:
        return (
          <g>
            {/* Grand soleil d'or humaniste */}
            <g className="svg-sunbeam" opacity="0.55">
              <polygon points="200,72 40,220 120,220" fill="#F6D580" />
              <polygon points="200,72 155,220 245,220" fill="#FAE2A0" />
              <polygon points="200,72 280,220 360,220" fill="#F6D580" />
            </g>
            <circle cx="200" cy="78" r="40" fill="#F7D47A" />
            {/* Cité antique & végétale réconciliée */}
            <path d="M40 190 L40 142 L95 142 L95 122 L155 122 L155 190 Z" fill="#E4D1B0" stroke="#6E4F32" strokeWidth="1.5" />
            <path d="M245 190 L245 122 L305 122 L305 142 L360 142 L360 190 Z" fill="#E4D1B0" stroke="#6E4F32" strokeWidth="1.5" />
            {/* Dôme central du savoir */}
            <path d="M148 190 L148 136 A52 44 0 0 1 252 136 L252 190 Z" fill="#F3E5C8" stroke="#6E4F32" strokeWidth="1.8" />
            <circle cx="115" cy="172" r="20" fill="#5D8453" />
            <circle cx="285" cy="172" r="20" fill="#5D8453" />
            <rect x="20" y="190" width="360" height="22" fill="#C9AC7E" stroke="#6E4F32" strokeWidth="1.4" />
          </g>
        );
    }
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#C6A472]/50 bg-[#F7EEDB] shadow-inner shadow-[#8C6A3E]/15">
      <svg
        viewBox="0 0 400 220"
        className={`h-44 w-full object-cover transition-all duration-700 sm:h-48 ${filterClass}`}
        role="img"
        aria-label={`Illustration de l'archive ${eventId}`}
      >
        <defs>
          <linearGradient id={`sky-${eventId}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FDF8EC" />
            <stop offset="60%" stopColor="#F5E5C6" />
            <stop offset="100%" stopColor="#E9D3AD" />
          </linearGradient>
        </defs>
        <rect width="400" height="220" fill={`url(#sky-${eventId})`} />
        {renderScene()}
      </svg>

      {/* Voile d'oubli parchemin qui s'épaissit quand la mémoire baisse */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-[#F4E9D4] via-[#F7EFE0]/70 to-transparent transition-opacity duration-700 ${hazeOpacity}`}
      />

      {/* Fine bordure gravée façon tableau de musée */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-1.5 rounded-xl border border-[#B79158]/35"
      />

      {effectiveBlurLevel >= 2 && (
        <span className="font-poetic absolute bottom-2 right-3 rounded-full bg-[#FBF6EA]/90 px-2.5 py-0.5 text-xs italic text-[#73512B] shadow-sm">
          L’image s’efface dans la brume…
        </span>
      )}
    </div>
  );
};
