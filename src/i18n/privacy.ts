import { defineText } from "./text";

export default defineText({
  id: {
    title: "Kebijakan Privasi",
    description:
      "Data yang diproses saat Anda membuka situs Megalogic dan mengirim formulir, pihak yang terlibat, dan hak Anda menurut UU Pelindungan Data Pribadi.",
    heading: "Kebijakan privasi",
    updated: "Diperbarui 28 Desember 2026",
    body: `
      <p>
        Halaman ini menjelaskan data apa yang diproses saat Anda membuka
        megalogic.id dan saat Anda mengirim formulir kontak, siapa saja yang
        ikut memprosesnya, dan cara meminta data Anda dilihat, diperbaiki, atau
        dihapus.
      </p>

      <h2>Pengelola situs</h2>
      <p>
        Situs ini dikelola oleh Megalogic, bagian dari Algo Network Indonesia,
        beralamat di Jl. Letjen S. Parman No. 28, Grogol Petamburan, Jakarta
        Barat 11470. Pertanyaan tentang data pribadi dapat dikirim ke
        <a href="mailto:megalogic.id@gmail.com">megalogic.id@gmail.com</a>.
      </p>

      <h2>Saat Anda membuka situs</h2>
      <p>
        Situs ini tidak memiliki akun pengguna dan tidak memasang iklan. Cookie
        yang dipasang hanya cookie Google Analytics, dijelaskan di bagian
        berikutnya. Seperti situs lain, browser Anda mengirim data teknis ke
        server yang menyajikan halaman:
      </p>
      <ul>
        <li>
          <strong>Cloudflare</strong> menyajikan seluruh halaman situs ini.
          Untuk itu Cloudflare menerima alamat IP, jenis browser, dan alamat
          halaman yang Anda buka, lalu memakainya untuk mengirim halaman dan
          menahan lalu lintas yang berbahaya.
        </li>
        <li>
          <strong>Cloudflare Web Analytics</strong> menghitung jumlah kunjungan
          dan halaman yang paling sering dibuka. Layanan ini tidak memakai
          cookie. Kami hanya melihat angka gabungan, bukan identitas pengunjung.
        </li>
        <li>
          <strong>Unsplash</strong> menyajikan sebagian gambar sampul di halaman
          blog. Saat gambar itu dimuat, browser Anda mengirim alamat IP dan
          jenis browser ke server gambar Unsplash.
        </li>
      </ul>
      <p>
        Huruf dan gambar lain di situs ini disajikan dari domain megalogic.id
        sendiri.
      </p>

      <h2>Google Analytics dan cookie</h2>
      <p>
        Kami memakai <strong>Google Analytics</strong> lewat Google Tag Manager
        untuk menghitung kunjungan, klik pada tombol kontak, dan formulir yang
        terkirim. Isi formulir dan pesan WhatsApp Anda tidak dikirim ke layanan
        ini.
      </p>
      <ul>
        <li>Google Analytics memasang cookie dengan nama berawalan <code>_ga</code> di browser Anda.</li>
        <li>Data kejadian, seperti kunjungan dan klik, disimpan selama 14 bulan.</li>
        <li>Fitur iklan Google dimatikan.</li>
        <li>Pengunjung dari Wilayah Ekonomi Eropa, Inggris Raya, dan Swiss dihitung tanpa cookie analitik.</li>
      </ul>
      <p>
        Jika Anda tidak ingin dihitung, pasang
        <a href="https://tools.google.com/dlpage/gaoptout">add-on penolakan Google Analytics</a>
        di browser Anda.
      </p>

      <h2>Saat Anda mengirim formulir kontak</h2>
      <p>
        Formulir di <a href="/contact">halaman kontak</a> meminta nama, alamat
        email, dan pesan. Saat Anda menekan tombol kirim, isian itu dikirim
        dari browser Anda ke server situs ini di <strong>Cloudflare</strong>,
        yang meneruskannya ke kotak masuk email Megalogic. Kotak masuk itu
        memakai <strong>Gmail</strong> dari Google.
      </p>
      <p>
        Kami memakai data itu untuk membaca pertanyaan Anda, membalas lewat
        email, dan membahas proyek yang Anda ceritakan. Pesan disimpan di kotak
        masuk email Megalogic sampai Anda meminta pesan itu dihapus, dan tidak
        kami teruskan ke layanan lain.
      </p>
      <p>
        Jika Anda memilih tautan WhatsApp, percakapan berlangsung di WhatsApp
        dan mengikuti kebijakan privasi WhatsApp.
      </p>

      <h2>Pihak ketiga yang terlibat</h2>
      <ul>
        <li><strong>Cloudflare</strong>: menyajikan halaman, menghitung kunjungan, dan meneruskan isi formulir kontak ke email Megalogic.</li>
        <li><strong>Unsplash</strong>: menyajikan sebagian gambar sampul artikel blog.</li>
        <li><strong>Google (Analytics dan Tag Manager)</strong>: menghitung kunjungan, klik tombol kontak, dan formulir yang terkirim.</li>
        <li><strong>Google (Gmail)</strong>: menyimpan email yang masuk ke Megalogic.</li>
      </ul>
      <p>
        Masing-masing memproses data sesuai kebijakan privasinya sendiri dan
        servernya bisa berada di luar Indonesia.
      </p>

      <h2>Hak Anda menurut UU Pelindungan Data Pribadi</h2>
      <p>
        Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi
        memberi Anda hak untuk:
      </p>
      <ul>
        <li>mengetahui untuk apa data Anda dipakai dan siapa yang memprosesnya;</li>
        <li>melihat dan meminta salinan data Anda yang kami simpan;</li>
        <li>meminta data yang keliru atau belum lengkap diperbaiki;</li>
        <li>meminta data Anda dihapus atau pemrosesannya dihentikan;</li>
        <li>menarik persetujuan yang sudah Anda berikan;</li>
        <li>mengajukan keberatan atau pengaduan jika data Anda disalahgunakan.</li>
      </ul>

      <h2>Cara menghubungi kami</h2>
      <p>
        Kirim permintaan ke <a href="mailto:megalogic.id@gmail.com">megalogic.id@gmail.com</a>
        dari alamat email yang Anda pakai di formulir, agar kami bisa
        menemukan pesan Anda. Sebutkan hak yang ingin Anda gunakan.
      </p>`,
  },
  en: {
    title: "Privacy Policy",
    description:
      "What data is processed when you visit the Megalogic site or send its form, who is involved, and your rights under Indonesia's Personal Data Protection Law.",
    heading: "Privacy policy",
    updated: "Updated 28 December 2026",
    body: `
      <p>
        This page explains what data is processed when you visit megalogic.id
        and when you send the contact form, who else processes it, and how to
        ask for your data to be shown to you, corrected, or deleted.
      </p>

      <h2>Who runs this site</h2>
      <p>
        This site is run by Megalogic, part of Algo Network Indonesia, at
        <span lang="id">Jl. Letjen S. Parman No. 28, Grogol Petamburan</span>,
        West Jakarta 11470. Questions about personal data can be sent to
        <a href="mailto:megalogic.id@gmail.com">megalogic.id@gmail.com</a>.
      </p>

      <h2>When you visit the site</h2>
      <p>
        This site has no user accounts and shows no ads. The only cookies it
        sets are Google Analytics cookies, explained in the next section. As
        with any website, your browser sends technical data to the servers that
        deliver the pages:
      </p>
      <ul>
        <li>
          <strong>Cloudflare</strong> serves every page of this site. To do
          that, Cloudflare receives your IP address, browser type, and the
          address of the page you open, and uses them to deliver the page and
          block harmful traffic.
        </li>
        <li>
          <strong>Cloudflare Web Analytics</strong> counts visits and the most
          visited pages. It does not use cookies. We only see totals, not who
          the visitors are.
        </li>
        <li>
          <strong>Unsplash</strong> serves some of the cover images on the blog.
          When those images load, your browser sends your IP address and
          browser type to the Unsplash image servers.
        </li>
      </ul>
      <p>
        Fonts and other images on this site are served from the megalogic.id
        domain itself.
      </p>

      <h2>Google Analytics and cookies</h2>
      <p>
        We use <strong>Google Analytics</strong> through Google Tag Manager to
        count visits, clicks on contact buttons, and sent forms. What you write
        in the form and your WhatsApp messages are not sent to it.
      </p>
      <ul>
        <li>Google Analytics sets cookies with names starting with <code>_ga</code> in your browser.</li>
        <li>Event data, such as visits and clicks, is kept for 14 months.</li>
        <li>Google's advertising features are off.</li>
        <li>Visitors in the European Economic Area, the UK, and Switzerland are measured without analytics cookies.</li>
      </ul>
      <p>
        If you do not want to be counted, install the
        <a href="https://tools.google.com/dlpage/gaoptout">Google Analytics opt-out add-on</a>
        in your browser.
      </p>

      <h2>When you send the contact form</h2>
      <p>
        The form on the <a href="/en/contact">contact page</a> asks for your
        name, email address, and message. When you press send, those entries go
        from your browser to this site's server on <strong>Cloudflare</strong>,
        which forwards them to the Megalogic email inbox. That inbox runs on
        <strong>Gmail</strong> from Google.
      </p>
      <p>
        We use that data to read your question, reply by email, and discuss the
        project you describe. Messages stay in the Megalogic email inbox
        until you ask us to delete them, and we do not forward them to any other
        service.
      </p>
      <p>
        If you choose a WhatsApp link, the conversation takes place on WhatsApp
        and follows the WhatsApp privacy policy.
      </p>

      <h2>Third parties involved</h2>
      <ul>
        <li><strong>Cloudflare</strong>: serves the pages, counts visits, and forwards contact form entries to the Megalogic email.</li>
        <li><strong>Unsplash</strong>: serves some blog cover images.</li>
        <li><strong>Google (Analytics and Tag Manager)</strong>: counts visits, clicks on contact buttons, and sent forms.</li>
        <li><strong>Google (Gmail)</strong>: stores the email that Megalogic receives.</li>
      </ul>
      <p>
        Each of them processes data under its own privacy policy, and their
        servers may be located outside Indonesia.
      </p>

      <h2>Your rights under the Personal Data Protection Law</h2>
      <p>
        Indonesia's Law Number 27 of 2022 on Personal Data Protection gives you
        the right to:
      </p>
      <ul>
        <li>know what your data is used for and who processes it;</li>
        <li>see your data that we hold and ask for a copy;</li>
        <li>ask for incorrect or incomplete data to be corrected;</li>
        <li>ask for your data to be deleted or for its processing to stop;</li>
        <li>withdraw consent you have given;</li>
        <li>object or file a complaint if your data is misused.</li>
      </ul>

      <h2>How to contact us</h2>
      <p>
        Send your request to <a href="mailto:megalogic.id@gmail.com">megalogic.id@gmail.com</a>
        from the email address you used in the form, so we can find your
        message. Tell us which right you want to use.
      </p>`,
  },
});
