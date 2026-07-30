import Link from 'next/link';

import { Button } from '@/components/ui/button';

export default function HomePage() {
  return (
    <main
      className="
        relative
        min-h-screen
        overflow-hidden
        bg-zinc-50
        text-black

        dark:bg-[#09090B]
        dark:text-white
      "
    >
      {/* Glow */}
      <div
        className="
          absolute
          left-1/2
          top-0
          h-[500px]
          w-[500px]
          -translate-x-1/2
          rounded-full
          bg-violet-600/15
          blur-3xl
        "
      />

      <div
        className="
          relative
          z-10
          mx-auto
          flex
          min-h-screen
          max-w-7xl
          flex-col
          justify-center
          px-6
          py-16
        "
      >
        {/* Navbar */}

        <div
          className="
            flex
            items-center
            justify-between
          "
        >
          <div className="flex items-center gap-3">
            <div
              className="
                flex
                h-12
                w-12
                items-center
                justify-center
                rounded-2xl
                bg-black
                text-xl
                font-bold
                text-white

                dark:bg-white
                dark:text-black
              "
            >
              S
            </div>

            <div>
              <h1 className="text-2xl font-bold">
                Help Desk
              </h1>

              <p
                className="
                  text-sm
                  text-zinc-500
                "
              >
                Kabupaten Konawe Selatan
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <Link href="/login">
              <Button variant="ghost">
                Login
              </Button>
            </Link>

            <Link href="/signup">
              <Button>
                Buat Akun
              </Button>
            </Link>
          </div>
        </div>

        {/* Hero */}

        <div
          className="
            mt-24
            text-center
          "
        >
          <p
            className="
              text-md
              uppercase
              tracking-[0.3em]
              text-violet-500
            "
          >
            HELP DESK KABUPATEN KONAWE SELATAN
          </p>

          <h2
            className="
              mx-auto
              mt-6
              max-w-5xl
              text-5xl
              font-bold
              leading-tight

              lg:text-6xl
            "
          >
            Platform Dukungan Layanan Digital Kabupaten Konawe Selatan.
          </h2>

          <p
            className="
              mx-auto
              mt-8
              max-w-2xl
              text-lg
              leading-8
              text-zinc-600

              dark:text-zinc-400
            "
          >
            Kelola laporan gangguan dan permintaan layanan digital secara cepat melalui sistem Help Desk terintegrasi dengan SLA, notifikasi, dan pemantauan real-time.
          </p>

          <div
            className="
              mt-10
              flex
              justify-center
              gap-4
            "
          >
            <Link href="/signup">
              <Button
                size="lg"
                className="h-14 px-8"
              >
                Buat Akun
              </Button>
            </Link>

            <Link href="/login">
              <Button
                size="lg"
                variant="outline"
                className="h-14 px-8"
              >
                Login
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats */}

        <div
          className="
            mt-24
            grid
            gap-4

            md:grid-cols-4
          "
        >
          {[
            {
              title: 'Manajemen Pengguna',
              value: '3',
            },
            {
              title: 'Monitoring SLA',
              value: '24/7',
            },
            {
              title: 'Status Tiket',
              value: 'Real-Time',
            },
            {
              title: 'Keamanan Data',
              value: 'Terproteksi',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="
                rounded-3xl
                border
                border-zinc-200
                bg-white
                p-6
                shadow-sm

                dark:border-white/10
                dark:bg-white/[0.03]
                dark:backdrop-blur-xl
              "
            >
              <p
                className="
                  text-sm
                  text-zinc-500
                "
              >
                {item.title}
              </p>

              <h3
                className="
                  mt-3
                  text-4xl
                  font-bold
                "
              >
                {item.value}
              </h3>
            </div>
          ))}
        </div>

        {/* Features */}

        <div
          className="
            mt-20
            grid
            gap-6

            lg:grid-cols-3
          "
        >
          {[
            {
              title:
                'Manajemen Tiket',
              desc:
                'Buat, kelola, dan tindak lanjuti tiket helpdesks layanan digital.',
            },
            {
              title:
                'Monitoring SLA',
              desc:
                'Pantau target waktu penyelesaian serta deteksi pelanggaran secara otomatis.',
            },
            {
              title:
                'Kolaborasi Tim',
              desc:
                'Admin, Operator, dan Pengguna dapat bekerja sama secara efektif.',
            },
          ].map((feature) => (
            <div
              key={feature.title}
              className="
                rounded-3xl
                border
                border-zinc-200
                bg-white
                p-8

                dark:border-white/10
                dark:bg-white/[0.03]
              "
            >
              <h3
                className="
                  text-2xl
                  font-semibold
                "
              >
                {feature.title}
              </h3>

              <p
                className="
                  mt-4
                  leading-7
                  text-zinc-600

                  dark:text-zinc-400
                "
              >
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}