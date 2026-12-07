// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile nav toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.querySelector('.nav-links');
menuToggle?.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
navLinks?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Project category filters
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    projectCards.forEach((card) => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('hidden', !match);
    });
  });
});

// Project details modal
const projectDetails = {
  arena: {
    meta: 'UNITY 6.3 LTS • C# • URP 2D',
    title: 'Pixel Domination Arena',
    desc: 'Pasif auto-battler kalıplarından sıyrılarak tamamen aktif oyuncu kontrolüne ve derin matematiksel stratejiye odaklanan taktiksel gelişim RPG projesi.',
    bullets: [
      '3-bölgeli hat pozisyonlama (Yakın / Orta / Uzak), anlık 3 kahraman değişimi ve zamanlamalı Mükemmel Savuşturma.',
      '6 temel nitelik, 35+ türetilmiş savaş statı, deterministik CombatMath formül motoru ve ücretsiz Respec.',
      '12 Rün Ailesi x 6 Kademe (72 rün), 18 yuvalı Rün Takımyıldızı, 24 bağlantı sinerjisi ve 6 Büyük Kilittaşı.',
      '42 sınıf yeteneği/evrimi, 12 sınıflar arası kombo, 40+ affix, 8 eşya seti ve 7 özgün mantık diyarı + Sonsuz Kule.'
    ]
  },
  rolo: {
    meta: 'ANDROID STUDIO • KOTLIN • 2D PLATFORMER',
    title: 'Rolo: Pixel Macerası',
    desc: 'Özel 24x24 pixel-art sprite motoru, akıcı platformer fiziği ve mobil dokunmatik arayüzüyle sıfırdan kodlanmış 2D macera oyunu.',
    bullets: [
      'Coyote time, jump buffering, duvar kayması/zıplaması, parçacık/toz efektleri ve ekran sarsıntısı.',
      '12 bölümlü 4x3 butonlu bölüm seçimi, kostüm & yüz mağazası, altın/XP ilerleme sistemi.',
      'Bizi görünce hızlanan volta atan düşmanlar, lav & neon lazer temalı engeller, hazine sandıkları ve Boss savaşı.'
    ]
  }
};

const modal = document.getElementById('projectModal');
const modalClose = document.getElementById('modalClose');
const modalMeta = document.getElementById('modalMeta');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalBullets = document.getElementById('modalBullets');

document.querySelectorAll('[data-modal]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const data = projectDetails[btn.dataset.modal];
    if (!data) return;
    modalMeta.textContent = data.meta;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;
    modalBullets.innerHTML = data.bullets.map((item) => `<li>${item}</li>`).join('');
    modal.hidden = false;
  });
});

modalClose?.addEventListener('click', () => (modal.hidden = true));
modal?.addEventListener('click', (e) => {
  if (e.target === modal) modal.hidden = true;
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.hidden) modal.hidden = true;
});

// Copy email with toast
const toast = document.getElementById('toast');
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

document.getElementById('copyEmailBtn')?.addEventListener('click', async (e) => {
  const email = e.currentTarget.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    showToast(`Kopyalandı: ${email}`);
  } catch {
    showToast(email);
  }
});

// Smooth scroll reveal
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
