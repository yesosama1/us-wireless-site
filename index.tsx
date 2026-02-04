import Head from 'next/head';
import Image from 'next/image';

export default function Home() {
  return (
    <div>
      <Head>
        <title>US WIRELESS | Phone Repair & SIM Cards | Fort Lauderdale</title>
        <meta name="description" content="Phone repair, SIM activation, accessories & luggage storage near Port Everglades and Fort Lauderdale Airport." />
      </Head>

      <main style={{ padding: 30, maxWidth: 900, margin: 'auto' }}>
        <h1>US WIRELESS</h1>
        <p>Phone Repair • SIM Cards • Accessories • Luggage Storage</p>

        <h2>Contact</h2>
        <p>📞 <a href="tel:8084045075">808-404-5075</a></p>
        <p>📍 <a href="https://www.google.com/maps?q=1499+SE+17th+St+Suite+A+Fort+Lauderdale+FL+33316" target="_blank">1499 SE 17th St Suite A, Fort Lauderdale</a></p>

        <a href="https://wa.me/18084045075" target="_blank">Chat on WhatsApp</a>

        <div style={{ marginTop: 30 }}>
          <Image src="/images/5-star-badge.png" width={120} height={120} alt="5 Star Reviews" />
        </div>
      </main>
    </div>
  );
}