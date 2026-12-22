import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import GoogleReviews from '../components/GoogleReviews';

// SEO meta — injected into <head> via document.title on mount
const PAGE_TITLE = 'Fit-2-Fight Karate Center — Shotokan Karate in Balasore, Odisha';
const PAGE_DESCRIPTION = 'WTSKF-affiliated Shotokan Karate classes for kids, adults and women in Balasore, Odisha. Build confidence, fitness and real-world self-defence skills. Book a free trial class today.';

// ── Icons (inline SVG to avoid lucide-react dep) ──────────────────────
const IconShield = () => <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" /></svg>;
const IconHeart = () => <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" /></svg>;
const IconStar = () => <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.562.562 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" /></svg>;
const IconUsers = () => <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" /></svg>;
const IconTrophy = () => <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 002.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 012.916.52 6.003 6.003 0 01-5.395 4.972m0 0a6.726 6.726 0 01-2.749 1.35m0 0a6.772 6.772 0 01-3.044 0" /></svg>;
const IconAward = () => <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.562.562 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" /></svg>;
const IconPhone = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 6.75z" /></svg>;
const IconMail = () => <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>;
const IconMapPin = () => <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" /></svg>;
const IconClock = () => <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const IconChat = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" /></svg>;
const IconChevronDown = () => <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>;
const IconMenu = () => <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" /></svg>;
const IconX = () => <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>;

const iconMap: Record<string, React.ReactNode> = {
  shield: <IconShield />, heart: <IconHeart />, star: <IconStar />,
  users: <IconUsers />, trophy: <IconTrophy />, award: <IconAward />,
};

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } };

// ── DATA ──────────────────────────────────────────────────────────────
const stats = [
  { id: 's1', value: '15+', label: 'Years of Excellence' },
  { id: 's2', value: '500+', label: 'Students Trained' },
  { id: 's3', value: '50+', label: 'Tournament Medals' },
  { id: 's4', value: '100%', label: 'WTSKF Certified' },
];

const programs = [
  { id: 'p1', title: 'Kids Karate', age: 'Ages 5–14', description: 'Build confidence, discipline and fitness through structured Shotokan training designed for young learners.', image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?w=600&q=80' },
  { id: 'p2', title: 'Adult Training', age: 'Ages 15+', description: 'Comprehensive Shotokan karate for adults — from beginner basics to advanced kata and kumite.', image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80' },
  { id: 'p3', title: 'Self-Defence', age: 'Girls & Women', description: 'Practical self-defence techniques tailored for girls and women in a safe, supportive environment.', image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80' },
  { id: 'p4', title: 'Competition', age: 'All Levels', description: 'Intensive competition training for students aiming to represent at district, state and national tournaments.', image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=600&q=80' },
];

const benefits = [
  { id: 'b1', icon: 'shield', title: 'Self-Defence', body: 'Learn practical techniques to protect yourself and your loved ones in real-world situations.' },
  { id: 'b2', icon: 'heart', title: 'Fitness & Health', body: 'Full-body workouts that improve strength, flexibility, coordination and cardiovascular health.' },
  { id: 'b3', icon: 'star', title: 'Mental Discipline', body: 'Develop focus, perseverance and a growth mindset that extends far beyond the dojo.' },
  { id: 'b4', icon: 'users', title: 'Community', body: 'Join a welcoming family of martial artists who support and inspire each other every day.' },
  { id: 'b5', icon: 'trophy', title: 'Competition', body: 'Compete at district, state and national levels under expert coaching and structured preparation.' },
  { id: 'b6', icon: 'award', title: 'WTSKF Certified', body: 'Train under internationally recognised WTSKF-affiliated instructors with proven credentials.' },
];

const schedule = [
  { id: 'sc1', day: 'Monday', time: '04:00 PM – 08:30 PM', class: 'Kids Karate / Adult Training', open: true },
  { id: 'sc2', day: 'Tuesday', time: '04:00 PM – 08:30 PM', class: 'Kids Karate / Adult Training', open: true },
  { id: 'sc3', day: 'Wednesday', time: 'Closed', class: '', open: false },
  { id: 'sc4', day: 'Thursday', time: 'Closed', class: '', open: false },
  { id: 'sc5', day: 'Friday', time: 'Closed', class: '', open: false },
  { id: 'sc6', day: 'Saturday', time: '04:00 PM – 08:30 PM', class: 'Open Mat / All Classes', open: true },
  { id: 'sc7', day: 'Sunday', time: '07:00 AM – 09:15 AM', class: 'General Training', open: true },
];

const WHATSAPP = 'https://wa.me/918457863199?text=Hi%2C%20I%27d%20like%20to%20enroll%20at%20Fit-2-Fight%20Karate%20Center';
const HERO_IMG = 'https://images.unsplash.com/photo-1555597673-b21d5c935865?w=1920&q=80';

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    document.title = PAGE_TITLE;
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'description';
      document.head.appendChild(meta);
    }
    meta.content = PAGE_DESCRIPTION;
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div style={{ background: 'hsl(var(--background))', color: 'hsl(var(--foreground))' }}>

      {/* ── SOCIAL TOP BAR ── */}
      <div className="w-full" style={{ background: 'hsl(var(--topbar-bg))', borderBottom: '1px solid hsl(var(--logo-blue) / 0.25)' }}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-9">
          <span className="hidden sm:block text-xs font-semibold tracking-widest uppercase" style={{ fontFamily: 'var(--font-heading)', background: 'linear-gradient(90deg, hsl(var(--logo-blue)), hsl(var(--primary)), hsl(var(--logo-purple)))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
            Fit-2-Fight Karate Center
          </span>
          <div className="flex items-center gap-4 ml-auto">
            {[
              { href: 'https://www.facebook.com/Fit2Fight/', label: 'Facebook', color: 'var(--logo-blue)', svg: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg> },
              { href: 'https://www.youtube.com/@thekaratecenter', label: 'YouTube', color: 'var(--primary)', svg: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg> },
              { href: 'https://www.instagram.com/f2fkarate', label: 'Instagram', color: 'var(--logo-purple)', svg: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg> },
              { href: 'https://www.x.com/f2fkarate', label: 'X', color: 'var(--foreground)', svg: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.259 5.63 5.905-5.63zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg> },
              { href: 'https://www.threads.com/@f2fkarate', label: 'Threads', color: 'var(--foreground)', svg: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.829.64 4.335-1.215 6.145-1.846 1.801-4.048 2.64-7.617 2.664z" /></svg> },
            ].map(({ href, label, color, svg }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                className="transition-all hover:scale-110"
                style={{ color: 'hsl(var(--muted-foreground))' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = `hsl(${color})`)}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'hsl(var(--muted-foreground))')}>
                {svg}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* ── NAVBAR ── */}
      <header className="sticky top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{ background: scrolled ? 'hsl(var(--background) / 0.97)' : 'hsl(var(--background) / 0.85)', borderBottom: '1px solid hsl(var(--border))', backdropFilter: 'blur(12px)' }}>
        <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16 md:h-20" aria-label="Main navigation">
          <a href="#" className="flex items-center gap-2 shrink-0">
            <img src="/logo.png" alt="Fit-2-Fight Karate Center" className="h-10 md:h-12 w-auto object-contain" />
          </a>
          <ul className="hidden md:flex items-center gap-8">
            {[{ label: 'About', href: '#about' }, { label: 'Programs', href: '#programs' }, { label: 'Schedule', href: '#schedule' }, { label: 'Benefits', href: '#benefits' }, { label: 'Contact', href: '#contact' }, { label: 'Socials', href: '#social' }].map((link) => (
              <li key={link.label}>
                <a href={link.href} className="text-sm font-medium transition-colors hover:text-primary"
                  style={{ fontFamily: 'var(--font-sans)', color: 'hsl(var(--muted-foreground))' }}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="hidden md:flex items-center gap-3">
            <a href="#contact" className="px-5 py-2 rounded-full text-sm font-bold transition-all hover:opacity-90"
              style={{ background: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))', fontFamily: 'var(--font-sans)' }}>
              Enroll Now
            </a>
          </div>
          <button className="md:hidden p-2 rounded-md" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu"
            style={{ color: 'hsl(var(--foreground))' }}>
            {menuOpen ? <IconX /> : <IconMenu />}
          </button>
        </nav>
        {menuOpen && (
          <div className="md:hidden px-6 pb-6 pt-2 flex flex-col gap-4"
            style={{ background: 'hsl(var(--background))', borderTop: '1px solid hsl(var(--border))' }}>
            {[{ label: 'About', href: '#about' }, { label: 'Programs', href: '#programs' }, { label: 'Schedule', href: '#schedule' }, { label: 'Benefits', href: '#benefits' }, { label: 'Contact', href: '#contact' }].map((link) => (
              <a key={link.label} href={link.href} onClick={() => setMenuOpen(false)}
                className="text-base font-medium" style={{ color: 'hsl(var(--foreground))', fontFamily: 'var(--font-sans)' }}>
                {link.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setMenuOpen(false)}
              className="text-center px-5 py-3 rounded-full text-sm font-bold"
              style={{ background: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))' }}>
              Enroll Now
            </a>
          </div>
        )}
      </header>

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={HERO_IMG} alt="Karate training at Fit-2-Fight Karate Center" className="w-full h-full object-cover" loading="eager" width={1920} height={1080} />
          <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(135deg, hsl(var(--overlay-dark) / 0.85) 0%, hsl(var(--overlay-dark) / 0.55) 60%, hsl(var(--primary) / 0.18) 100%)' }} />
        </div>
        <span aria-hidden="true" className="absolute right-0 bottom-0 select-none pointer-events-none z-10 leading-none"
          style={{ fontSize: 'clamp(180px, 30vw, 420px)', fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'hsl(var(--primary))', opacity: 0.05, lineHeight: 0.85 }}>
          空手
        </span>
        <div className="relative z-20 max-w-7xl mx-auto px-6 pt-24 pb-16 w-full">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-3xl">
            <motion.p variants={fadeUp} className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase mb-6 px-3 py-1.5 rounded-full border"
              style={{ color: 'hsl(var(--primary))', borderColor: 'hsl(var(--primary) / 0.4)', background: 'hsl(var(--primary) / 0.1)', fontFamily: 'var(--font-sans)' }}>
              WTSKF Affiliated · Balasore, Odisha
            </motion.p>
            <motion.h1 variants={fadeUp} className="font-bold leading-none mb-6"
              style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2.8rem, 8vw, 5.5rem)', color: 'hsl(var(--overlay-white))', letterSpacing: '-0.02em' }}>
              Train Hard.<br />Fight Smart.<br />
              <span style={{ color: 'hsl(var(--primary))' }}>Live Strong.</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg md:text-xl mb-10 max-w-xl leading-relaxed"
              style={{ color: 'hsl(var(--overlay-white) / 0.75)', fontFamily: 'var(--font-sans)' }}>
              Shotokan Karate for kids, adults and women. Build courage, discipline and real-world self-defence skills.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <a href="#contact" className="px-8 py-4 rounded-full font-bold text-base transition-all hover:scale-105 hover:shadow-lg"
                style={{ background: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))', fontFamily: 'var(--font-sans)', boxShadow: '0 0 32px hsl(var(--primary) / 0.4)' }}>
                Book a Free Trial Class
              </a>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-8 py-4 rounded-full font-bold text-base transition-all hover:scale-105"
                style={{ background: 'hsl(var(--whatsapp))', color: 'hsl(var(--whatsapp-foreground))', fontFamily: 'var(--font-sans)' }}>
                <IconChat /> WhatsApp Us
              </a>
            </motion.div>
          </motion.div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
          <IconChevronDown />
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <section className="py-10 border-y" style={{ background: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}>
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat) => (
              <motion.div key={stat.id} variants={fadeUp}>
                <div className="text-3xl md:text-4xl font-bold mb-1" style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--primary))' }}>{stat.value}</div>
                <div className="text-sm font-medium" style={{ color: 'hsl(var(--muted-foreground))', fontFamily: 'var(--font-sans)' }}>{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="py-24 max-w-7xl mx-auto px-6">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
          className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div variants={fadeUp}>
            <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: 'hsl(var(--primary))', fontFamily: 'var(--font-sans)' }}>About Us</p>
            <h2 className="font-bold mb-6 leading-tight" style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'hsl(var(--foreground))' }}>
              More Than a Dojo — A Way of Life
            </h2>
            <p className="text-base leading-relaxed mb-6" style={{ color: 'hsl(var(--muted-foreground))', fontFamily: 'var(--font-sans)' }}>
              Fit-2-Fight Karate Center has been shaping champions in Balasore for over 15 years. Under WTSKF-affiliated instruction, we teach authentic Shotokan Karate that builds not just physical strength, but character, confidence and community.
            </p>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border"
              style={{ color: 'hsl(var(--primary))', borderColor: 'hsl(var(--primary) / 0.4)', background: 'hsl(var(--primary) / 0.08)', fontFamily: 'var(--font-sans)' }}>
              <IconAward /> WTSKF Affiliated · Shotokan Karate
            </div>
          </motion.div>
          <motion.div variants={stagger} className="grid grid-cols-2 gap-4">
            {['Courage', 'Discipline', 'Teamwork', 'Selflessness'].map((val, i) => (
              <motion.div key={i} variants={fadeUp} className="p-6 rounded-2xl border text-center"
                style={{ background: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}>
                <div className="text-2xl font-bold mb-2" style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--primary))' }}>{val}</div>
                <div className="w-8 h-0.5 mx-auto" style={{ background: 'hsl(var(--primary) / 0.4)' }} />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* ── PROGRAMS ── */}
      <section id="programs" className="py-24" style={{ background: 'hsl(var(--card))' }}>
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: 'hsl(var(--primary))', fontFamily: 'var(--font-sans)' }}>Our Programs</motion.p>
            <motion.h2 variants={fadeUp} className="font-bold" style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'hsl(var(--foreground))' }}>
              Training for Every Level
            </motion.h2>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {programs.map((prog) => (
              <motion.div key={prog.id} variants={fadeUp}
                className="group relative overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
                style={{ borderColor: 'hsl(var(--border))', background: 'hsl(var(--background))' }}>
                <div className="relative h-52 overflow-hidden">
                  <img src={prog.image} alt={prog.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                  <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(to top, hsl(var(--overlay-dark) / 0.7) 0%, transparent 60%)' }} />
                  <span className="absolute bottom-3 left-4 text-xs font-semibold px-2 py-1 rounded-full"
                    style={{ background: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))', fontFamily: 'var(--font-sans)' }}>
                    {prog.age}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-xl mb-2" style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>{prog.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))', fontFamily: 'var(--font-sans)' }}>{prog.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── BENEFITS ── */}
      <section id="benefits" className="py-24 max-w-7xl mx-auto px-6">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
          <motion.p variants={fadeUp} className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: 'hsl(var(--primary))', fontFamily: 'var(--font-sans)' }}>Why Train With Us</motion.p>
          <motion.h2 variants={fadeUp} className="font-bold" style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'hsl(var(--foreground))' }}>
            Transform Mind, Body & Spirit
          </motion.h2>
        </motion.div>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((b) => (
            <motion.div key={b.id} variants={fadeUp}
              className="p-7 rounded-2xl border group hover:border-primary transition-all duration-300"
              style={{ background: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}>
              <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-5 transition-colors duration-300 group-hover:bg-primary"
                style={{ background: 'hsl(var(--primary) / 0.12)', color: 'hsl(var(--primary))' }}>
                {iconMap[b.icon]}
              </div>
              <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>{b.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))', fontFamily: 'var(--font-sans)' }}>{b.body}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── GOOGLE REVIEWS ── */}
      <GoogleReviews />

      {/* ── SCHEDULE ── */}
      <section id="schedule" className="py-24" style={{ background: 'hsl(var(--card))' }}>
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: 'hsl(var(--primary))', fontFamily: 'var(--font-sans)' }}>Class Schedule</motion.p>
            <motion.h2 variants={fadeUp} className="font-bold mb-4" style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'hsl(var(--foreground))' }}>
              Weekly Training Schedule
            </motion.h2>
            <motion.p variants={fadeUp} className="text-sm max-w-xl mx-auto" style={{ color: 'hsl(var(--muted-foreground))', fontFamily: 'var(--font-sans)' }}>
              Closed on National Holidays & Major Festivals
            </motion.p>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
            className="rounded-2xl border overflow-hidden" style={{ borderColor: 'hsl(var(--border))' }}>
            <div className="grid grid-cols-3 px-6 py-3 text-xs font-semibold tracking-widest uppercase"
              style={{ background: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))', fontFamily: 'var(--font-sans)' }}>
              <span>Day</span><span>Time</span><span>Class</span>
            </div>
            {schedule.map((row, i) => (
              <motion.div key={row.id} variants={fadeUp}
                className="grid grid-cols-3 px-6 py-5 items-center border-t transition-colors"
                style={{ borderColor: 'hsl(var(--border))', background: row.open ? (i % 2 === 0 ? 'hsl(var(--background))' : 'hsl(var(--muted))') : 'hsl(var(--muted))', opacity: row.open ? 1 : 0.45 }}>
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ background: row.open ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground))' }} />
                  <span className="text-sm font-semibold" style={{ color: row.open ? 'hsl(var(--foreground))' : 'hsl(var(--muted-foreground))', fontFamily: 'var(--font-sans)' }}>{row.day}</span>
                </div>
                <span className="text-sm" style={{ color: row.open ? 'hsl(var(--foreground))' : 'hsl(var(--muted-foreground))', fontFamily: 'var(--font-sans)' }}>{row.time}</span>
                <span>
                  {row.open ? (
                    <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full"
                      style={{ background: 'hsl(var(--primary) / 0.12)', color: 'hsl(var(--primary))', fontFamily: 'var(--font-sans)' }}>
                      {row.class}
                    </span>
                  ) : (
                    <span className="text-sm" style={{ color: 'hsl(var(--muted-foreground))', fontFamily: 'var(--font-sans)' }}>Closed</span>
                  )}
                </span>
              </motion.div>
            ))}
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
            className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <motion.p variants={fadeUp} className="text-xs max-w-md text-center sm:text-left"
              style={{ color: 'hsl(var(--muted-foreground))', fontFamily: 'var(--font-sans)' }}>
              Schedule may vary during tournaments and special events. Call to confirm.
            </motion.p>
            <motion.a variants={fadeUp} href="tel:+918457863199"
              className="flex items-center gap-2 px-7 py-3 rounded-full font-bold text-sm transition-all hover:scale-105 shrink-0"
              style={{ background: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))', fontFamily: 'var(--font-sans)' }}>
              <IconPhone /> Confirm Schedule
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="py-24 relative overflow-hidden" style={{ background: 'hsl(var(--primary))' }}>
        <span aria-hidden="true" className="absolute right-0 top-1/2 -translate-y-1/2 select-none pointer-events-none leading-none"
          style={{ fontSize: 'clamp(120px, 20vw, 280px)', fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'hsl(var(--overlay-white))', opacity: 0.06 }}>
          空手
        </span>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
          className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <motion.h2 variants={fadeUp} className="font-bold mb-4 leading-tight"
            style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: 'hsl(var(--primary-foreground))' }}>
            Your Journey Begins with One Step
          </motion.h2>
          <motion.p variants={fadeUp} className="text-lg mb-10 leading-relaxed"
            style={{ color: 'hsl(var(--primary-foreground) / 0.85)', fontFamily: 'var(--font-sans)' }}>
            Join hundreds of students who have transformed their lives through Shotokan Karate. Book your free trial class today.
          </motion.p>
          <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-4">
            <a href="#contact" className="px-8 py-4 rounded-full font-bold text-base transition-all hover:scale-105"
              style={{ background: 'hsl(var(--overlay-white))', color: 'hsl(var(--primary))', fontFamily: 'var(--font-sans)' }}>
              Book Free Trial
            </a>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 px-8 py-4 rounded-full font-bold text-base transition-all hover:scale-105 border-2"
              style={{ borderColor: 'hsl(var(--primary-foreground) / 0.5)', color: 'hsl(var(--primary-foreground))', fontFamily: 'var(--font-sans)' }}>
              <IconChat /> WhatsApp Us
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="py-24 max-w-7xl mx-auto px-6">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
          <motion.p variants={fadeUp} className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: 'hsl(var(--primary))', fontFamily: 'var(--font-sans)' }}>Get In Touch</motion.p>
          <motion.h2 variants={fadeUp} className="font-bold" style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'hsl(var(--foreground))' }}>
            Visit the Dojo
          </motion.h2>
        </motion.div>
        <div className="grid md:grid-cols-2 gap-10 items-start">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="space-y-6">
            <motion.div variants={fadeUp} className="flex gap-4 p-6 rounded-2xl border" style={{ background: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'hsl(var(--primary) / 0.12)', color: 'hsl(var(--primary))' }}><IconMapPin /></div>
              <div>
                <p className="font-semibold mb-1" style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>Address</p>
                <p className="text-sm leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))', fontFamily: 'var(--font-sans)' }}>
                  Infront of Sai Chandan Enclave, BC Sen Road, Balasore, Odisha, India
                </p>
              </div>
            </motion.div>
            <motion.div variants={fadeUp} className="flex gap-4 p-6 rounded-2xl border" style={{ background: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}>
              <div className="flex-1">
                <p className="font-semibold mb-3" style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>Call Us Directly</p>
                <a href="tel:+918457863199" className="flex items-center gap-3 w-full px-4 py-3 rounded-xl font-bold text-sm mb-2 transition-all hover:scale-[1.02]"
                  style={{ background: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))', fontFamily: 'var(--font-sans)' }}>
                  <IconPhone /><span className="flex-1">+91 8457863199</span><span className="text-xs font-normal opacity-80">Primary</span>
                </a>
                <a href="tel:+919437267131" className="flex items-center gap-3 w-full px-4 py-3 rounded-xl font-semibold text-sm transition-all hover:scale-[1.02] border"
                  style={{ borderColor: 'hsl(var(--primary))', color: 'hsl(var(--primary))', fontFamily: 'var(--font-sans)', background: 'transparent' }}>
                  <IconPhone /><span className="flex-1">+91 9437267131</span><span className="text-xs font-normal" style={{ color: 'hsl(var(--muted-foreground))' }}>Secondary</span>
                </a>
              </div>
            </motion.div>
            <motion.div variants={fadeUp} className="flex gap-4 p-6 rounded-2xl border" style={{ background: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'hsl(var(--primary) / 0.12)', color: 'hsl(var(--primary))' }}><IconMail /></div>
              <div>
                <p className="font-semibold mb-1" style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>Email</p>
                <a href="mailto:fit2fight1614@gmail.com" className="text-sm hover:text-primary transition-colors" style={{ color: 'hsl(var(--muted-foreground))', fontFamily: 'var(--font-sans)' }}>
                  fit2fight1614@gmail.com
                </a>
              </div>
            </motion.div>
            <motion.div variants={fadeUp} className="flex gap-4 p-6 rounded-2xl border" style={{ background: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'hsl(var(--primary) / 0.12)', color: 'hsl(var(--primary))' }}><IconClock /></div>
              <div>
                <p className="font-semibold mb-1" style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>Class Hours</p>
                <p className="text-sm font-semibold" style={{ color: 'hsl(var(--foreground))', fontFamily: 'var(--font-sans)' }}>Mon, Tue, Sat: 4–8:30 PM · Sun: 7–9:15 AM</p>
                <p className="text-xs mt-1" style={{ color: 'hsl(var(--muted-foreground))', fontFamily: 'var(--font-sans)' }}>Closed Wed, Thu, Fri & Public Holidays</p>
              </div>
            </motion.div>
            <motion.div variants={fadeUp}>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full py-4 rounded-2xl font-bold text-base transition-all hover:scale-105"
                style={{ background: 'hsl(var(--whatsapp))', color: 'hsl(var(--whatsapp-foreground))', fontFamily: 'var(--font-sans)' }}>
                <IconChat /> Reach Us on WhatsApp
              </a>
            </motion.div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 32 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' as const }}
            className="rounded-2xl overflow-hidden border" style={{ borderColor: 'hsl(var(--border))', height: '520px' }}>
            <iframe title="Fit-2-Fight Karate Center location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3712.2108149479636!2d86.9249761738129!3d21.499460971448283!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a1cf5a41edb7683%3A0xb06429a5d7b828ff!2sFit%20-2-%20Fight%20Karate%20Center!5e0!3m2!1sen!2sin!4v1797916546261!5m2!1sen!2sin"
              width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </motion.div>
        </div>
      </section>

      {/* ── SOCIAL MEDIA ── */}
      <section id="social" className="py-24 relative overflow-hidden" style={{ background: 'hsl(var(--secondary))' }}>
        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: 'hsl(var(--primary))', fontFamily: 'var(--font-sans)' }}>Stay Connected</motion.p>
            <motion.h2 variants={fadeUp} className="font-bold mb-4" style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'hsl(var(--foreground))' }}>
              Follow the Dojo
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base max-w-xl mx-auto" style={{ color: 'hsl(var(--muted-foreground))', fontFamily: 'var(--font-sans)' }}>
              Catch training highlights, competition results, and dojo life across all our channels.
            </motion.p>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { href: 'https://www.facebook.com/Fit2Fight/', name: 'Facebook', handle: '@Fit2Fight', desc: 'News & Events', bg: 'var(--social-fb-bg)', color: 'var(--logo-blue)', svg: <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg> },
              { href: 'https://www.youtube.com/@thekaratecenter', name: 'YouTube', handle: '@thekaratecenter', desc: 'Main Channel', bg: 'var(--social-yt-bg)', color: 'var(--social-yt-color)', svg: <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg> },
              { href: 'https://www.youtube.com/@f2fkarate', name: 'YouTube', handle: '@f2fkarate', desc: 'Shorts & Clips', bg: 'var(--social-yt2-bg)', color: 'var(--social-yt2-color)', svg: <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg> },
              { href: 'https://www.instagram.com/f2fkarate', name: 'Instagram', handle: '@f2fkarate', desc: 'Photos & Reels', bg: 'var(--logo-purple) / 0.15', color: 'var(--logo-purple)', svg: <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg> },
              { href: 'https://www.x.com/f2fkarate', name: 'X (Twitter)', handle: '@f2fkarate', desc: 'Updates & News', bg: 'var(--social-x-bg)', color: 'var(--foreground)', svg: <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.259 5.63 5.905-5.63zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg> },
              { href: 'https://www.threads.com/@f2fkarate', name: 'Threads', handle: '@f2fkarate', desc: 'Conversations', bg: 'var(--gold) / 0.12', color: 'var(--gold)', svg: <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.829.64 4.335-1.215 6.145-1.846 1.801-4.048 2.64-7.617 2.664z" /></svg> },
            ].map(({ href, name, handle, desc, bg, color, svg }) => (
              <motion.a key={handle} variants={fadeUp} href={href} target="_blank" rel="noopener noreferrer"
                className="group flex items-center gap-5 p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                style={{ background: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}>
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110"
                  style={{ background: `hsl(${bg})`, color: `hsl(${color})` }}>
                  {svg}
                </div>
                <div className="min-w-0">
                  <p className="font-bold text-base mb-0.5" style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>{name}</p>
                  <p className="text-sm truncate" style={{ color: 'hsl(var(--muted-foreground))', fontFamily: 'var(--font-sans)' }}>{handle}</p>
                  <p className="text-xs mt-1" style={{ color: `hsl(${color})`, fontFamily: 'var(--font-sans)' }}>{desc}</p>
                </div>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-12 border-t" style={{ background: 'hsl(var(--topbar-bg))', borderColor: 'hsl(var(--border))' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
            <div>
              <img src="/logo.png" alt="Fit-2-Fight Karate Center" className="h-12 w-auto object-contain mb-4" />
              <p className="text-sm leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))', fontFamily: 'var(--font-sans)' }}>
                WTSKF-affiliated Shotokan Karate school in Balasore, Odisha. Building champions since 2009.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-sm tracking-widest uppercase" style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>Quick Links</h4>
              <ul className="space-y-2">
                {[{ label: 'About', href: '#about' }, { label: 'Programs', href: '#programs' }, { label: 'Schedule', href: '#schedule' }, { label: 'Contact', href: '#contact' }].map(link => (
                  <li key={link.label}><a href={link.href} className="text-sm transition-colors hover:text-primary" style={{ color: 'hsl(var(--muted-foreground))', fontFamily: 'var(--font-sans)' }}>{link.label}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-sm tracking-widest uppercase" style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>Contact</h4>
              <ul className="space-y-2 text-sm" style={{ color: 'hsl(var(--muted-foreground))', fontFamily: 'var(--font-sans)' }}>
                <li><a href="tel:+918457863199" className="hover:text-primary transition-colors">+91 8457863199</a></li>
                <li><a href="mailto:fit2fight1614@gmail.com" className="hover:text-primary transition-colors">fit2fight1614@gmail.com</a></li>
                <li>BC Sen Road, Balasore, Odisha</li>
              </ul>
            </div>
          </div>
          <div className="border-t pt-6 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ borderColor: 'hsl(var(--border))' }}>
            <p className="text-xs" style={{ color: 'hsl(var(--muted-foreground))', fontFamily: 'var(--font-sans)' }}>
              © {new Date().getFullYear()} Fit-2-Fight Karate Center. All rights reserved.
            </p>
            <p className="text-xs" style={{ color: 'hsl(var(--muted-foreground))', fontFamily: 'var(--font-sans)' }}>
              WTSKF Affiliated · Shotokan Karate · Balasore, Odisha
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}
