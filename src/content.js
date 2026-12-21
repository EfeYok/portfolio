// Sitedeki bütün metinler burada. Bir şeyi değiştirmek için bileşenlere dokunman gerekmez.

export const EMAIL = 'efeyokdev@duck.com'

export const CERTIFICATE_URL = 'https://siberkonsey.com/dogrula/SK-CERT-CMR0SOCM-CMSZ'

// `icon`, src/brands.js içindeki marka adıdır.
export const SOCIALS = [
  { name: 'GitHub', icon: 'github', url: 'https://github.com/EfeYok' },
  { name: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/in/efekayayok/' },
  { name: 'Threads', icon: 'threads', url: 'https://www.threads.com/@efekaya.yok' },
  { name: 'Instagram', icon: 'instagram', url: 'https://www.instagram.com/efekaya.yok/' },
]

export const content = {
  tr: {
    nav: { about: 'Hakkımda', skills: 'Yetenekler', certificate: 'Sertifika', projects: 'Projeler', contact: 'İletişim' },
    navLabel: 'Ana menü',
    langLabel: 'Dil',
    home: 'Başa dön',
    hero: {
      status: 'Öğrenmeye ve geliştirmeye açık',
      role: '(Frontend) Website & Application Developer',
      desc: 'Projeler üzerinde net çizgiler çiziyorum ve yol haritama göre ilerlemeler kaydediyorum.',
      projects: 'Projelerimi gör',
      contact: 'İletişime geç',
    },
    about: {
      title: 'Hakkımda',
      lead: 'Ben Efe Kaya. Karamanoğlu Mehmetbey Üniversitesi’nde Yazılım Geliştirme bölümü okuyorum.',
      body: [
        'Şimdilik sadece kendimi geliştirmek üzere projeler yapıyorum. Genellikle web sitesi veya mobil uygulama oluyor.',
        'Daha sonrasında siber güvenlik alanından ilerlemeyi planlıyorum. Gerekli eğitimleri şimdiden alıyorum.',
      ],
      stations: [
        { label: 'Eğitim', value: 'KMÜ, Yazılım Geliştirme' },
        { label: 'Odak alanı', value: 'Web & mobil uygulama' },
        { label: 'Hedef', value: 'Siber güvenlik' },
      ],
    },
    skills: {
      title: 'Yetenekler',
      groups: [
        { name: 'Frontend', items: [['HTML', 'html'], ['CSS', 'css'], ['JavaScript', 'javascript'], ['React', 'react'], ['Bootstrap', 'bootstrap']] },
        { name: 'Veritabanı', items: [['Firebase', 'firebase'], ['MySQL', 'mysql'], ['SQLite', 'sqlite'], ['PostgreSQL', 'postgresql']] },
        { name: 'Diğer & araçlar', items: [['Linux Terminal', 'linux'], ['Git & GitHub', 'git', 'github'], ['Claude & Gemini', 'claude', 'gemini'], ['Arch Linux', 'arch']] },
      ],
    },
    certificate: {
      issuer: 'Siber Konsey',
      title: 'İlk faz tamam.',
      desc: 'Siber güvenlik yolundaki ilk sertifikam: Siber Konsey’in “Temeller & Kali Terminal Ustalığı” programını tamamladım.',
      verify: 'Sertifikayı doğrula',
      file: 'sertifika.txt',
      rows: [
        ['ad', 'Efe KAYA'],
        ['program', 'Temeller & Kali Terminal Ustalığı'],
        ['veriliş', '04 Kasım 2026'],
        ['no', 'SK-CERT-CMR0SOCM-CMSZ'],
      ],
      approved: 'Siber Konsey tarafından onaylandı',
    },
    activity: {
      title: 'GitHub',
      profile: 'Profili aç',
      loading: 'Takvim yükleniyor…',
      failed: 'Takvime şu an ulaşılamıyor. Katkılarımı GitHub profilimde görebilirsiniz.',
      total: (n) => `Son bir yılda ${n} katkı`,
      day: (date, n) => `${date}: ${n ? `${n} katkı` : 'katkı yok'}`,
      less: 'Az',
      more: 'Çok',
    },
    projects: {
      title: 'Projeler',
      previous: 'Önceki proje',
      next: 'Sonraki proje',
      gloyis: {
        body: [
          'Gloyis, projeleri tek bir çatı altında toplayan bağımsız bir yapı. Bünyesine aldığı projelere hukuki statü, teknik altyapı ve kurumsal ağ sağlıyor; her proje kendi kimliğini koruyarak düzenli biçimde ilerliyor.',
          'Lanux Yazılım Şirketi’ni alt şirketimiz olarak bünyemize kattık. Tüm ekiplerimizle birlikte aktif olarak proje geliştiriyoruz.',
        ],
      },
      glimpz: {
        status: 'Aktif',
        desc: 'Gloyis çatı yapısı altında ortağımın fikri üzerine geliştirdiğim sosyal medya uygulaması.',
        tags: [['React Native', 'react'], ['Expo Repo', 'expo'], ['PostgreSQL', 'postgresql']],
      },
      arboris: {
        status: 'Kapalı beta',
        desc: [
          'Klasör bir dal, `.md` bir yaprak. Arboris, notlarını diskte düz Markdown olarak tutan ve onları dallanan, elle şekillendirebildiğin bir grafiğe döken not uygulaması.',
          'Obsidian’a benzer bir mantıkla çalışır; aynı klasörü onunla da açabilirsin.',
        ],
        graphLabel: 'Arboris’in özellikleri',
        nodes: [
          { name: 'Markdown', title: 'Düz Markdown', text: 'Ayrı bir veritabanı ya da kapalı bir format yok. Notların kendi klasöründe, `.md` dosyası olarak durur.' },
          { name: 'Kodlar', title: 'Kodlar grafikte', text: 'Kod dosyaları dilinin renginde görünür. Birini seçince kullandığı ve onu kullanan dosyalar öne çıkar.' },
          { name: 'Etiketler', text: 'Notun içine `#önemli` gibi yazarsın; ayrı dallardaki notlar aynı etiketle birbirine bağlanır.' },
          { name: 'Floris', text: 'Notlarındaki görevler tek bir listede toplanır. İşaretlediğin görev, not dosyasına yazılır.' },
          { name: 'Eşleme', title: 'Uçtan uca şifreli eşleme (yakında)', text: 'Notların cihazların arasında eşlenir; sunucu onların içeriğini, adlarını ve klasörlerini göremez.' },
        ],
      },
    },
    contact: {
      title: 'İletişim',
      copy: 'Kopyala',
      copied: 'Kopyalandı',
      name: 'Adınız Soyadınız',
      email: 'E-posta',
      message: 'Mesajınız',
      send: 'E-postayı hazırla',
      hint: 'Mesajınız e-posta uygulamanızda hazır açılır, oradan gönderirsiniz.',
      subject: 'Portfolyo sitesinden mesaj',
      location: 'Konum',
      locationValue: 'Karaman, Türkiye',
      status: 'Durum',
      statusValue: 'Öğreniyor…',
      socials: 'Sosyal medya',
    },
  },

  en: {
    nav: { about: 'About', skills: 'Skills', certificate: 'Certificate', projects: 'Projects', contact: 'Contact' },
    navLabel: 'Main menu',
    langLabel: 'Language',
    home: 'Back to top',
    hero: {
      status: 'Open to learning and building',
      role: '(Frontend) Website & Application Developer',
      desc: 'I draw clear lines on projects and make progress according to my roadmap.',
      projects: 'See my projects',
      contact: 'Get in touch',
    },
    about: {
      title: 'About me',
      lead: 'I’m Efe Kaya. I study Software Development at Karamanoğlu Mehmetbey University.',
      body: [
        'For now, I’m building projects to improve myself. It’s usually websites or mobile apps.',
        'Later on, I plan to move into cybersecurity. I’m already taking the necessary training.',
      ],
      stations: [
        { label: 'Education', value: 'KMU, Software Development' },
        { label: 'Focus area', value: 'Web & mobile apps' },
        { label: 'Next goal', value: 'Cybersecurity' },
      ],
    },
    skills: {
      title: 'Skills',
      groups: [
        { name: 'Frontend', items: [['HTML', 'html'], ['CSS', 'css'], ['JavaScript', 'javascript'], ['React', 'react'], ['Bootstrap', 'bootstrap']] },
        { name: 'Database', items: [['Firebase', 'firebase'], ['MySQL', 'mysql'], ['SQLite', 'sqlite'], ['PostgreSQL', 'postgresql']] },
        { name: 'Others & tools', items: [['Linux Terminal', 'linux'], ['Git & GitHub', 'git', 'github'], ['Claude & Gemini', 'claude', 'gemini'], ['Arch Linux', 'arch']] },
      ],
    },
    certificate: {
      issuer: 'Siber Konsey',
      title: 'Phase one, done.',
      desc: 'My first certificate on the way to cybersecurity: I completed Siber Konsey’s “Fundamentals & Kali Terminal Mastery” program.',
      verify: 'Verify the certificate',
      file: 'certificate.txt',
      rows: [
        ['name', 'Efe KAYA'],
        ['program', 'Fundamentals & Kali Terminal Mastery'],
        ['issued', '4 November 2026'],
        ['no', 'SK-CERT-CMR0SOCM-CMSZ'],
      ],
      approved: 'Approved by Siber Konsey',
    },
    activity: {
      title: 'GitHub',
      profile: 'Open profile',
      loading: 'Loading the calendar…',
      failed: 'The calendar can’t be reached right now. You can see my contributions on my GitHub profile.',
      total: (n) => `${n} contributions in the last year`,
      day: (date, n) => `${date}: ${n === 0 ? 'no contributions' : n === 1 ? '1 contribution' : `${n} contributions`}`,
      less: 'Less',
      more: 'More',
    },
    projects: {
      title: 'Projects',
      previous: 'Previous project',
      next: 'Next project',
      gloyis: {
        body: [
          'Gloyis is an independent structure that brings projects together under one roof. It gives them legal status, technical infrastructure and a corporate network, while each project keeps its own identity and moves forward steadily.',
          'We brought Lanux Software Company in as our subsidiary, and we are actively developing projects with all our teams.',
        ],
      },
      glimpz: {
        status: 'Active',
        desc: 'A social media app I developed under the Gloyis umbrella, based on my partner’s idea.',
        tags: [['React Native', 'react'], ['Expo Repo', 'expo'], ['PostgreSQL', 'postgresql']],
      },
      arboris: {
        status: 'Closed beta',
        desc: [
          'A folder is a branch, an `.md` file is a leaf. Arboris is a notes app that keeps your notes on disk as plain Markdown and lays them out as a branching graph you can shape by hand.',
          'It works much like Obsidian, and you can open the same folder there too.',
        ],
        graphLabel: 'Arboris features',
        nodes: [
          { name: 'Markdown', title: 'Plain Markdown', text: 'No separate database and no closed format. Your notes stay in your own folder as `.md` files.' },
          { name: 'Code', title: 'Code in the graph', text: 'Code files appear in the colour of their language. Select one to highlight the files it uses and the files that use it.' },
          { name: 'Tags', text: 'Write something like `#important` in a note, and notes on separate branches are linked by the same tag.' },
          { name: 'Floris', text: 'The tasks in your notes are gathered in one list. Tick one off and it is written back to the note file.' },
          { name: 'Sync', title: 'End-to-end encrypted sync (coming soon)', text: 'Your notes sync across your devices, and the server cannot see their content, names or folders.' },
        ],
      },
    },
    contact: {
      title: 'Contact',
      copy: 'Copy',
      copied: 'Copied',
      name: 'Full name',
      email: 'Email',
      message: 'Your message',
      send: 'Prepare the email',
      hint: 'Your message opens ready to send in your email app.',
      subject: 'Message from your portfolio',
      location: 'Location',
      locationValue: 'Karaman, Türkiye',
      status: 'Status',
      statusValue: 'Learning…',
      socials: 'Social media',
    },
  },
}
