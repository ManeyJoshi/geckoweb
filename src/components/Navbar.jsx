import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowUpRight, Menu, X, Sun, Moon, ChevronRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { SITE_INFO } from '../data/siteData';

function getBreadcrumbs(pathname) {
  if (!pathname || pathname === '/') return [];
  if (pathname === '/consultancy-creative-package')
    return [{ label: 'SERVICES', href: '/services' }, { label: 'CONSULTANCY CREATIVE PACKAGE' }];
  if (pathname === '/services') return [{ label: 'SERVICES' }];
  if (pathname === '/portfolio') return [{ label: 'PORTFOLIO' }];
  if (pathname === '/story') return [{ label: 'DISCOVER', href: '/story' }, { label: 'OUR STORY' }];
  if (pathname.startsWith('/teams/')) {
    const name = decodeURIComponent(pathname.replace('/teams/', '').replace(/-/g, ' ')).toUpperCase();
    return [{ label: 'DISCOVER', href: '/story' }, { label: 'OUR TEAM', href: '/story#team' }, { label: name }];
  }
  if (pathname === '/blog') return [{ label: 'BLOG' }];
  if (pathname.startsWith('/blog/')) {
    const t = decodeURIComponent(pathname.replace('/blog/', '').replace(/-/g, ' ')).toUpperCase();
    return [{ label: 'BLOG', href: '/blog' }, { label: t.length > 26 ? `${t.slice(0, 24)}...` : t }];
  }
  if (pathname === '/contact') return [{ label: 'CONTACT US' }];
  if (pathname === '/google-workspace')
    return [{ label: 'SERVICES', href: '/services' }, { label: 'GOOGLE WORKSPACE' }];
  if (pathname === '/zoho-workspace')
    return [{ label: 'SERVICES', href: '/services' }, { label: 'ZOHO WORKPLACE' }];
  return [];
}

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { pathname } = useLocation();
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState(null);

  const breadcrumbs = getBreadcrumbs(pathname);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const discoverItems = [
    { label: 'Our Story', desc: 'Learn about our journey.', href: '/story', icon: '/icons/Artboard 710.png' },
    { label: 'Portfolio', desc: 'Check our work', href: '/portfolio', icon: '/icons/Artboard 910.png' },
    { label: 'Service', desc: 'What we provide', href: '/services', icon: '/icons/Artboard 810.png' },
  ];

  const softwareItems = [
    {
      label: 'RMS (Restaurant POS & ERP)',
      desc: 'Live table POS, kitchen HUD, inventory & multi-branch billing',
      href: SITE_INFO.rmsUrl,
      icon: '/icons/Artboard 410.png',
    },
    {
      label: 'OMS (Office Management System)',
      desc: 'Staff attendance, task delegation, digital assets & admin workflows',
      href: SITE_INFO.omsUrl,
      icon: '/icons/Artboard 210.png',
    },
  ];

  const workspaceItems = [
    {
      label: 'Google Workspace Enterprise',
      desc: 'Enterprise Gmail, Drive DLP, Endpoint security & Identity management',
      href: '/google-workspace',
      icon: '/img/google-logo.png',
    },
    {
      label: 'Zoho Workplace',
      desc: 'Complete CRM, Books, Mail, Cliq, WorkDrive & workflow automation',
      href: '/zoho-workspace',
      icon: '/img/zoho-logo.png',
    },
    {
      label: 'Consultancy Creative Package',
      desc: '15 monthly social creatives for education consultancies — NPR 12,999/mo',
      href: '/consultancy-creative-package',
      icon: '/icons/new .png',
    },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-black/10 dark:border-white/10 bg-white/90 dark:bg-[#070807]/90 backdrop-blur-xl transition-colors duration-300">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 h-[68px] flex items-center justify-between gap-4">
          {/* Left: Brand + Status */}
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center gap-2.5 shrink-0">
              <img
                src={theme === 'light' ? '/logo/black.png' : '/logo/white.png'}
                alt="Gecko Works Nepal"
                className="h-9 w-auto object-contain"
              />
            </Link>
            <span className="hidden lg:inline-flex items-center gap-1.5 pl-4 border-l border-black/10 dark:border-white/10 font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              <span className="w-1.5 h-1.5 rounded-full bg-[#47A24A] animate-pulse" />
              KATHMANDU · NP
            </span>
          </div>

          {/* Center: Editorial Links */}
          <nav className="hidden md:flex items-center gap-8 text-[12.5px] font-bold tracking-[0.06em] uppercase text-neutral-800 dark:text-neutral-200">
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('discover')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() => setOpenDropdown(openDropdown === 'discover' ? null : 'discover')}
                className="flex items-center gap-1 py-2 hover:text-[#47A24A] transition-colors cursor-pointer uppercase"
              >
                <span>Discover</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openDropdown === 'discover' ? 'rotate-180 text-[#47A24A]' : ''}`} />
              </button>

              <AnimatePresence>
                {openDropdown === 'discover' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full left-0 pt-3 w-[280px] z-50"
                  >
                    <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0E110F] p-2 shadow-2xl flex flex-col gap-1">
                      {discoverItems.map((item) => (
                        <Link
                          key={item.href}
                          to={item.href}
                          onClick={() => setOpenDropdown(null)}
                          className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#47A24A]/10 transition-all"
                        >
                          <div className="w-8 h-8 rounded-lg bg-neutral-100 dark:bg-white/5 flex items-center justify-center p-1.5 shrink-0">
                            <img src={item.icon} alt={item.label} className="w-full h-full object-contain" />
                          </div>
                          <div className="normal-case">
                            <div className="text-[#47A24A] font-bold text-[13px] leading-tight">{item.label}</div>
                            <div className="text-neutral-500 dark:text-neutral-400 text-[11px] font-medium">{item.desc}</div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('solution')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() => setOpenDropdown(openDropdown === 'solution' ? null : 'solution')}
                className="flex items-center gap-1 py-2 hover:text-[#47A24A] transition-colors cursor-pointer uppercase"
              >
                <span>Business Solution</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openDropdown === 'solution' ? 'rotate-180 text-[#47A24A]' : ''}`} />
              </button>

              <AnimatePresence>
                {openDropdown === 'solution' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-[670px] max-w-[92vw] z-50"
                  >
                    <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0E110F] p-5 shadow-2xl normal-case">
                      <div className="grid grid-cols-2 divide-x divide-black/10 dark:divide-white/10">
                        <div className="pr-5 space-y-2">
                          <div className="font-mono-tech text-[10px] font-bold tracking-wider text-neutral-400 uppercase pb-2 border-b border-black/10 dark:border-white/10">
                            PRODUCTS & SOFTWARE SOLUTIONS
                          </div>
                          {softwareItems.map((item) => (
                            <a
                              key={item.label}
                              href={item.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => setOpenDropdown(null)}
                              className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#47A24A]/10 transition-all"
                            >
                              <img src={item.icon} alt="" className="w-7 h-7 object-contain shrink-0 mt-0.5" />
                              <div>
                                <div className="text-[#47A24A] font-bold text-[13px] flex items-center gap-1">
                                  {item.label}
                                  <ArrowUpRight className="w-3 h-3" />
                                </div>
                                <div className="text-neutral-500 dark:text-neutral-400 text-[11px] leading-snug mt-0.5">
                                  {item.desc}
                                </div>
                              </div>
                            </a>
                          ))}
                        </div>

                        <div className="pl-5 space-y-2">
                          <div className="font-mono-tech text-[10px] font-bold tracking-wider text-neutral-400 uppercase pb-2 border-b border-black/10 dark:border-white/10">
                            WORKSPACE DEPLOYMENTS
                          </div>
                          {workspaceItems.map((item) => (
                            <Link
                              key={item.href}
                              to={item.href}
                              onClick={() => setOpenDropdown(null)}
                              className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#47A24A]/10 transition-all"
                            >
                              <img src={item.icon} alt="" className="w-7 h-7 object-contain shrink-0 mt-0.5" />
                              <div>
                                <div className="text-[#47A24A] font-bold text-[13px]">{item.label}</div>
                                <div className="text-neutral-500 dark:text-neutral-400 text-[11px] leading-snug mt-0.5">
                                  {item.desc}
                                </div>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              to="/blog"
              className={`hover:text-[#47A24A] transition-colors ${pathname.startsWith('/blog') ? 'text-[#47A24A]' : ''}`}
            >
              Blogs
            </Link>

            <Link
              to="/contact"
              className={`hover:text-[#47A24A] transition-colors ${pathname === '/contact' ? 'text-[#47A24A]' : ''}`}
            >
              Contact
            </Link>
          </nav>

          {/* Right: Segmented Day/Night + Client Portal */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle Day or Night theme"
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-black/10 dark:border-white/10 bg-white dark:bg-[#0E110F] text-[11px] font-bold uppercase tracking-wider cursor-pointer hover:border-[#47A24A] transition-colors"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span>Day</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-neutral-700" />
                  <span>Night</span>
                </>
              )}
            </button>

            <a
              href={SITE_INFO.clientPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#47A24A] hover:bg-[#3d953f] text-white font-bold text-[12px] tracking-wider uppercase transition-all"
            >
              <span>Client Portal</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="md:hidden w-9 h-9 rounded-lg border border-black/10 dark:border-white/10 bg-white dark:bg-[#0E110F] flex items-center justify-center cursor-pointer"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Subpage Breadcrumb Ribbon */}
        {breadcrumbs.length > 0 && (
          <div className="border-t border-black/5 dark:border-white/5 bg-white/60 dark:bg-black/30">
            <div className="max-w-[1220px] mx-auto px-4 sm:px-6 py-2 flex items-center gap-1.5 font-mono-tech text-[10px] font-bold tracking-wider text-neutral-500 dark:text-neutral-400 uppercase">
              <Link to="/" className="hover:text-[#47A24A]">HOME</Link>
              {breadcrumbs.map((b, i) => (
                <span key={i} className="flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-[#47A24A]" />
                  {b.href ? (
                    <Link to={b.href} className="hover:text-[#47A24A]">{b.label}</Link>
                  ) : (
                    <span className="text-[#47A24A]">{b.label}</span>
                  )}
                </span>
              ))}
            </div>
          </div>
        )}
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm md:hidden flex justify-end"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              onClick={(e) => e.stopPropagation()}
              className="w-[86%] max-w-[350px] h-full bg-[#F4F5F0] dark:bg-[#0E110F] p-6 flex flex-col justify-between overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-black/10 dark:border-white/10">
                  <img
                    src={theme === 'light' ? '/logo/black.png' : '/logo/white.png'}
                    alt="Gecko Works"
                    className="h-9 w-auto object-contain"
                  />
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={toggleTheme} className="w-8 h-8 rounded-lg border border-black/10 dark:border-white/10 flex items-center justify-center">
                      {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
                    </button>
                    <button type="button" onClick={() => setMobileOpen(false)} className="w-8 h-8 rounded-lg border border-black/10 dark:border-white/10 flex items-center justify-center">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="mt-5 flex flex-col gap-2.5">
                  <div className="rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-white/[0.03] overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setMobileSection(mobileSection === 'discover' ? null : 'discover')}
                      className="w-full px-4 py-3 flex items-center justify-between font-bold text-xs uppercase"
                    >
                      <span>DISCOVER</span>
                      <ChevronDown className={`w-4 h-4 ${mobileSection === 'discover' ? 'rotate-180' : ''}`} />
                    </button>
                    {mobileSection === 'discover' && (
                      <div className="px-3 pb-3 flex flex-col gap-1 border-t border-black/10 dark:border-white/10 pt-2">
                        {discoverItems.map((item) => (
                          <Link key={item.href} to={item.href} className="flex items-center gap-2.5 p-2 rounded-lg text-sm font-semibold text-[#47A24A]">
                            <img src={item.icon} alt="" className="w-6 h-6 object-contain" />
                            <span>{item.label}</span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-white/[0.03] overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setMobileSection(mobileSection === 'solution' ? null : 'solution')}
                      className="w-full px-4 py-3 flex items-center justify-between font-bold text-xs uppercase"
                    >
                      <span>BUSINESS SOLUTION</span>
                      <ChevronDown className={`w-4 h-4 ${mobileSection === 'solution' ? 'rotate-180' : ''}`} />
                    </button>
                    {mobileSection === 'solution' && (
                      <div className="px-3 pb-3 flex flex-col gap-1 border-t border-black/10 dark:border-white/10 pt-2">
                        {softwareItems.map((item) => (
                          <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 p-2 rounded-lg text-sm font-semibold text-[#47A24A]">
                            <img src={item.icon} alt="" className="w-6 h-6 object-contain" />
                            <span>{item.label}</span>
                          </a>
                        ))}
                        {workspaceItems.map((item) => (
                          <Link key={item.href} to={item.href} className="flex items-center gap-2.5 p-2 rounded-lg text-sm font-semibold text-[#47A24A]">
                            <img src={item.icon} alt="" className="w-6 h-6 object-contain" />
                            <span>{item.label}</span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>

                  <Link to="/blog" className="px-4 py-3 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-white/[0.03] font-bold text-xs uppercase">BLOGS</Link>
                  <Link to="/contact" className="px-4 py-3 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-white/[0.03] font-bold text-xs uppercase">CONTACT</Link>
                </div>
              </div>

              <a
                href={SITE_INFO.clientPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-lg bg-[#47A24A] text-white font-bold text-xs uppercase flex items-center justify-center gap-1.5"
              >
                <span>Client Portal</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
