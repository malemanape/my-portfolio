/**
 * Certifications: the trophy wall in the Character file (CertWall.astro).
 * Listed oldest first; the wall shows the newest first, marks it NEW, numbers every cert and
 * counts them. `link` is the issuer's own verification page, so anyone can check a cert is real.
 */
import type { ImageMetadata } from 'astro';
import claude101 from '../assets/certs/claude-101.png';
import claudeCode101 from '../assets/certs/claude-code-101.png';
import claudePlatform101 from '../assets/certs/claude-platform-101.png';
import introToClaudeCowork from '../assets/certs/intro-to-claude-cowork.png';
import claudeCodeInAction from '../assets/certs/claude-code-in-action.png';
import claudeCertifiedAssociate from '../assets/certs/claude-certified-associate-foundations.png';
import claudeCertifiedDeveloper from '../assets/certs/claude-certified-developer-foundations.png';

export type Cert = {
  /** used in the link straight to it: /#cert-<slug> */
  slug: string;
  title: string;
  issuer: string;
  /** as shown, e.g. "Nov 2026" */
  date: string;
  image: ImageMetadata;
  link: string;
  /** 'contain' for square badges, so the whole badge shows instead of being cropped to the certificate shape */
  fit?: 'contain';
};

export const certs: Cert[] = [
  { slug: 'claude-101', title: 'Claude 101', issuer: 'Anthropic Academy', date: 'Nov 2026', image: claude101, link: 'https://verify.skilljar.com/c/gskcyj42eeb5' },
  { slug: 'claude-code-101', title: 'Claude Code 101', issuer: 'Anthropic Academy', date: 'Nov 2026', image: claudeCode101, link: 'https://verify.skilljar.com/c/qgw8ava9sqw7' },
  { slug: 'claude-platform-101', title: 'Claude Platform 101', issuer: 'Anthropic Academy', date: 'Nov 2026', image: claudePlatform101, link: 'https://verify.skilljar.com/c/u4shvgii6bzf' },
  { slug: 'intro-to-claude-cowork', title: 'Introduction to Claude Cowork', issuer: 'Anthropic Academy', date: 'Nov 2026', image: introToClaudeCowork, link: 'https://verify.skilljar.com/c/s84mxee3j652' },
  { slug: 'claude-code-in-action', title: 'Claude Code in Action', issuer: 'Anthropic Academy', date: 'Nov 2026', image: claudeCodeInAction, link: 'https://verify.skilljar.com/c/kw227mcg5549' },
  { slug: 'claude-certified-associate-foundations', title: 'Claude Certified Associate: Foundations', issuer: 'Anthropic', date: 'Dec 2026', image: claudeCertifiedAssociate, link: 'https://www.credly.com/badges/f5b57549-ca3a-4373-89cd-51a48a525ef2/public_url', fit: 'contain' },
  { slug: 'claude-certified-developer-foundations', title: 'Claude Certified Developer: Foundations', issuer: 'Anthropic', date: 'Dec 2026', image: claudeCertifiedDeveloper, link: 'https://www.credly.com/badges/e232d5f8-d0df-44dd-97ba-cf9e7ca55f53/public_url', fit: 'contain' },
];
