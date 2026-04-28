function Stars() {
  return (
    <div className="flex items-center gap-0.5">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 16 16" fill="#f59e0b">
          <path d="M8 1.5l1.75 3.55 3.92.57-2.84 2.77.67 3.91L8 10.35l-3.5 1.95.67-3.91L2.33 5.62l3.92-.57L8 1.5z" />
        </svg>
      ))}
    </div>
  );
}

const testimonials = [
  {
    image: '/images/rosto1.jpeg',
    color: '#2949CE',
    name: 'M. Silva',
    city: 'São José dos Campos, SP',
    text: 'Comprei iPhone usado pelo WhatsApp pela primeira vez sem medo. Dinheiro ficou retido e só liberou quando confirmei que estava tudo certo.',
    tag: 'Comprou iPhone 13',
    tagColor: '#2949CE',
    tagBg: '#eef1fd',
  },
  {
    image: '/images/rosto2.jpeg',
    color: '#15803d',
    name: 'R. Carvalho',
    city: 'Rio de Janeiro, RJ',
    text: 'Vendi meu PS5 para um desconhecido e recebi o pagamento garantido. Nunca mais vendo sem Segura Pay.',
    tag: 'Vendeu PlayStation 5',
    tagColor: '#15803d',
    tagBg: '#dcfce7',
  },
  {
    image: '/images/rosto3.jpeg',
    color: '#b45309',
    name: 'A. Lima',
    city: 'Monte verde, MG',
    text: 'Quase cai num golpe antes. Com a Segura Pay o comprador pagou, ficou retido, recebi o notebook e confirmei. Simples assim.',
    tag: 'Comprou notebook',
    tagColor: '#b45309',
    tagBg: '#fef3c7',
  },
];

export default function SocialProof() {
  return (
    <section style={{ backgroundColor: '#ffffff' }} className="py-20">
      <div className="max-w-[1300px] mx-auto px-6 md:px-10">

        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-14 reveal">
          <p style={{ fontSize: '13px', fontWeight: 700, color: '#2949CE', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '12px' }}>
            Depoimentos
          </p>
          <h2 style={{ fontSize: 'clamp(26px, 3vw, 38px)', fontWeight: 700, color: '#061826', lineHeight: 1.25 }}>
            Quem usou, não quer mais comprar de outro jeito.
          </h2>
        </div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="reveal flex flex-col gap-4 p-6 rounded-2xl bg-white border border-[#e3e7f0] hover:shadow-[0_6px_24px_rgba(41,73,206,0.10)] hover:border-[#c7d2f8] transition-all duration-300"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {/* Stars */}
              <Stars />

              {/* Quote */}
              <p style={{ fontSize: '15px', color: '#465070', lineHeight: 1.7, flex: 1 }}>
                "{t.text}"
              </p>

              {/* Tag */}
              <span
                style={{
                  display: 'inline-block',
                  alignSelf: 'flex-start',
                  fontSize: '11px',
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  padding: '4px 10px',
                  borderRadius: '100px',
                  backgroundColor: t.tagBg,
                  color: t.tagColor,
                }}
              >
                {t.tag}
              </span>

              {/* Divider */}
              <div style={{ height: '1px', backgroundColor: '#e3e7f0' }} />

              {/* Author */}
              <div className="flex items-center gap-3">
                {/* Avatar */}
                <div
                  style={{
                    width: 40, height: 40,
                    borderRadius: '50%',
                    overflow: 'hidden',
                    border: `2px solid ${t.color}22`,
                    flexShrink: 0,
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={t.image} alt={t.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 700, color: '#061826' }}>{t.name}</div>
                  <div style={{ fontSize: '12px', color: '#727f9f' }}>{t.city}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
