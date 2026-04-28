/* ─── Logo components — each returns a self-contained 36×36 element ─── */

function WhatsAppLogo() {
  return (
    <div style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: '#25D366', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="https://cdn.simpleicons.org/whatsapp/ffffff" width="22" height="22" alt="" />
    </div>
  );
}

function OLXLogo() {
  return (
    <div style={{ width: 36, height: 36, borderRadius: 10, overflow: 'hidden', flexShrink: 0 }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/olx logo.png" width="36" height="36" alt="OLX" style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
    </div>
  );
}

function MercadoLivreLogo() {
  return (
    <div style={{ width: 36, height: 36, borderRadius: 10, overflow: 'hidden', flexShrink: 0 }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/mercadolivre.jpeg" width="36" height="36" alt="Mercado Livre" style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
    </div>
  );
}

function InstagramLogo() {
  return (
    <div style={{ width: 36, height: 36, borderRadius: 10, flexShrink: 0, background: 'radial-gradient(circle at 30% 110%, #ffd676 0%, #f86f3b 30%, #d6249f 60%, #285AEB 90%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="https://cdn.simpleicons.org/instagram/ffffff" width="20" height="20" alt="" />
    </div>
  );
}

function FacebookLogo() {
  return (
    <div style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: '#1877f2', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="https://cdn.simpleicons.org/facebook/ffffff" width="20" height="20" alt="" />
    </div>
  );
}

function PixLogo() {
  return (
    <div style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: '#e6faf8', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, border: '1px solid #b2ece6' }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="https://cdn.simpleicons.org/pix/32bcad" width="22" height="22" alt="" />
    </div>
  );
}

function ShopeeLogo() {
  return (
    <div style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: '#EE4D2D', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="https://cdn.simpleicons.org/shopee/ffffff" width="22" height="22" alt="" />
    </div>
  );
}

function EnjoeiLogo() {
  return (
    <div style={{ width: 36, height: 36, borderRadius: 10, overflow: 'hidden', flexShrink: 0 }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/enjoei.png" width="36" height="36" alt="Enjoei" style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
    </div>
  );
}

/* ─── Platform list ─── */
const platforms = [
  { name: 'WhatsApp',      Logo: WhatsAppLogo },
  { name: 'OLX',           Logo: OLXLogo },
  { name: 'Mercado Livre', Logo: MercadoLivreLogo },
  { name: 'Instagram',     Logo: InstagramLogo },
  { name: 'Facebook',      Logo: FacebookLogo },
  { name: 'Pix',           Logo: PixLogo },
  { name: 'Shopee',        Logo: ShopeeLogo },
  { name: 'Enjoei',        Logo: EnjoeiLogo },
];

const all = [...platforms, ...platforms];

export default function TrustedBy() {
  return (
    <section style={{ backgroundColor: '#ffffff' }} className="py-16 overflow-hidden">
      <div className="max-w-[1300px] mx-auto px-6 md:px-10 mb-8 text-center">
        <p style={{ fontSize: '13px', fontWeight: 700, color: '#727f9f', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
          Funciona onde você vende
        </p>
      </div>

      <div style={{ overflow: 'hidden' }}>
        <div className="marquee-track" style={{ gap: '14px', padding: '4px 0' }}>
          {all.map((p, i) => (
            <div
              key={i}
              style={{
                flexShrink: 0,
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                height: '56px',
                paddingLeft: '10px',
                paddingRight: '20px',
                backgroundColor: '#F2F4F7',
                borderRadius: '100px',
                border: '1px solid #e3e7f0',
                whiteSpace: 'nowrap',
              }}
            >
              <p.Logo />
              <span style={{ fontSize: '15px', fontWeight: 700, color: '#061826' }}>
                {p.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
