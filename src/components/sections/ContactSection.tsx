'use client';

import { useId, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import { PROFILE } from '@/data/profile';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { gsap, registerGsapPlugins, useGSAP } from '@/lib/animations/gsapRegistry';
import styles from './ContactSection.module.scss';

export function ContactSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formStatus, setFormStatus] = useState('');
  const nameId = useId();
  const emailId = useId();
  const msgId = useId();
  const reducedMotion = useReducedMotion();

  // Beat 40: Contact headline, CTA and closing sequence
  useGSAP(
    () => {
      registerGsapPlugins();
      if (reducedMotion) return;

      gsap.from('[data-contact="reveal"]', {
        y: 28,
        opacity: 0,
        stagger: 0.1,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleComposeMail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${senderName.trim() || 'Collaborator'}`
    );
    const body = encodeURIComponent(
      `Name: ${senderName.trim()}\nEmail: ${senderEmail.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.links.email}?subject=${subject}&body=${body}`;
    setFormStatus('Opening your default email client with this message draft.');
  };

  return (
    <section id="contact" ref={sectionRef} className={styles.contact}>
      <div className={styles.container}>
        <div className={styles.leftCol}>
          <div data-contact="reveal">
            <SectionLabel text="08 // LET'S CONNECT" tone="cyan" />
          </div>

          <h2
            className={`${styles.heading} hover-kinetic-text`}
            data-contact="reveal"
          >
            Let&apos;s build something sharp, scalable, and intelligent.
          </h2>

          <p className={styles.sub} data-contact="reveal">
            Open to full-stack engineering roles, Generative &amp; Agentic AI collaborations,
            and challenging web product architecture.
          </p>

          <div className={styles.emailBar} data-contact="reveal">
            <MagneticButton
              href={`mailto:${PROFILE.links.email}`}
              variant="primary"
              icon={<Mail size={15} />}
            >
              Email Directly
            </MagneticButton>

            <button
              type="button"
              className={styles.copyBtn}
              onClick={handleCopyEmail}
              aria-label={`Copy email address ${PROFILE.links.email}`}
            >
              {copied ? <Check size={15} /> : <Copy size={15} />}
              <span>{copied ? 'Copied to clipboard' : PROFILE.links.email}</span>
            </button>
          </div>

          <div className={styles.channels} data-contact="reveal">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.channelCard}
            >
              <div>
                <span className={styles.channelLabel}>GitHub</span>
                <span className={styles.channelHandle}>
                  @{PROFILE.links.githubHandle}
                </span>
              </div>
              <ArrowUpRight size={18} className={styles.channelIcon} aria-hidden="true" />
            </a>

            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.channelCard}
            >
              <div>
                <span className={styles.channelLabel}>LinkedIn</span>
                <span className={styles.channelHandle}>
                  {PROFILE.links.linkedinHandle}
                </span>
              </div>
              <ArrowUpRight size={18} className={styles.channelIcon} aria-hidden="true" />
            </a>
          </div>
        </div>

        <form
          className={styles.formCard}
          onSubmit={handleComposeMail}
          data-contact="reveal"
        >
          <h3 className={styles.formTitle}>Send a Direct Message</h3>

          <div className={styles.field}>
            <label htmlFor={nameId} className={styles.label}>
              Your Name
            </label>
            <input
              id={nameId}
              type="text"
              name="name"
              autoComplete="name"
              required
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              className={styles.input}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor={emailId} className={styles.label}>
              Email Address
            </label>
            <input
              id={emailId}
              type="email"
              name="email"
              autoComplete="email"
              required
              value={senderEmail}
              onChange={(e) => setSenderEmail(e.target.value)}
              className={styles.input}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor={msgId} className={styles.label}>
              Project or Role Brief
            </label>
            <textarea
              id={msgId}
              name="message"
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className={styles.textarea}
            />
          </div>

          <MagneticButton type="submit" variant="primary" icon={<Send size={15} />}>
            Launch Email Draft
          </MagneticButton>

          <p className={styles.srStatus} aria-live="polite">
            {formStatus}
          </p>
        </form>
      </div>
    </section>
  );
}
