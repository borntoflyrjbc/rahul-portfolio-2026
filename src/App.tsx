import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from 'motion/react';
import {
  Menu, X, Mail, Layers, MonitorPlay, PenTool, ArrowUp, Film, Palette,
  Phone, MapPin, Download, Camera, Wand2, ImagePlay, Tv2, ArrowUpRight,
  Play, Pause, ChevronLeft, ChevronRight, Clapperboard, AudioLines, ScanFace,
  SlidersHorizontal, Workflow, Radio, ArrowRight, Eye, Sparkles, Scissors,
  Aperture, Activity, CheckCircle2, Zap, Cpu, Volume2, VolumeX, RotateCcw, ExternalLink,
} from 'lucide-react';

type WorkItem = {
  type?: 'video' | 'image';
  id?: string;
  src?: string;
  thumbnail?: string;
  title: string;
  category: string;
  aspect?: 'vertical' | 'horizontal' | string;
};

const categories = ['All Work', 'Video & Motion', 'Graphics & Design'];

// Verified native 9:16 vertical YouTube IDs across all portfolio videos (guarantees 0% cropping & auto-fit frame)
const VERIFIED_VERTICAL_IDS = new Set<string>([
  'vVpMa_8Bibg', 'XGcGeLDLZmQ', 'DxlG4S1B7jI', 'GRZH515PBiw', 'Fa2lhAShL34', '_v_U-I4VKG4',
  'UVlZmflV9Kw', 'O5E16Ke0hHo', 'HygEDCPohh8', 'Lw98VpMZTSM', 'Z9yG_OIiaSk', 'xknHIGn7GA4',
  '_DlnFJjT_t8', '_YlMYR4D7eg', 'TDVAYyk_rWU', '7JL9dTbpINU', 'hgdI993TCwE', 'KzPUtmlQjes',
  'w8nJf0LR-5Q', '0vThMfrPVwM', 'V6aM_ugfihs', 'FoiJ86uQgzQ', 'QEoTWXXGAzU', '85ahifvJFXo',
  'IXzlQO0_ww0', '46g4s7ZzOBQ', 'RW5gsFCVEfs', 'Qu91-liFdV8', 'xDehA46dOug', 'ETgKEIhlx-E',
  'T_h8BcwrAOg', 'vL0fgHDimh4', '3BEkes3qNcA', 'kBbZBMRtPso', 'hVsfZdActCg', '2OAiYrBsKQk',
  'A-KAScovOn8', 'YLXZkjmNlf8', 'FbX0aa-MdnI', 'dPdbykLoPE0', 'K13KDs9V984', 'lGdFXT4YXNE',
  'O8bv_UZ4jxs', 'TXQgzQLWmnE', 'tIMEjJhyTnc', '6mxWapKWWow', '1MDgEuAOQQE', '24xOFMYfsxA',
  'RSdyP_IEHRM', 'Y0JH2Y3JiwU', 'I1lj4encED0', 'Tw0O3Ov6ywE', 'eU63DKeEDVw', 'J_KD81K1Xu0',
  'WHUFW_fuk5k', '62QyaFI7v28', 'YLIZZ9sgv2k',
]);

function isNativeVerticalVideo(item: WorkItem): boolean {
  if (item.id && VERIFIED_VERTICAL_IDS.has(item.id)) return true;
  return item.aspect === 'vertical';
}

const allWorks: WorkItem[] = [
  // ── LATEST FEATURED REELS & PINNED TOP WORKS (CURATED ORDER LOCKED) ──
  { id: 'vVpMa_8Bibg', title: 'WCR Achievement — West Central Railway', category: 'Video & Motion', aspect: 'vertical' },
  { id: 'XGcGeLDLZmQ', title: 'West Central Railway — Official Highlight Reel', category: 'Video & Motion', aspect: 'vertical' },
  { id: '6vH31i2EtS8', title: 'Event Highlights — Cinematic Edit', category: 'Video & Motion', aspect: 'horizontal' },
  { id: 'DxlG4S1B7jI', title: 'CGI AI Product Commercial', category: 'Video & Motion', aspect: 'vertical' },
  { id: 'OEVnJtqnaLc', title: 'SAM — End of Season Sale', category: 'Video & Motion', aspect: 'horizontal' },
  { id: 'GRZH515PBiw', title: 'SAM Parking AI Commercial', category: 'Video & Motion', aspect: 'vertical' },
  { id: 'Fa2lhAShL34', title: 'SAM Event AI Commercial', category: 'Video & Motion', aspect: 'vertical' },
  { id: '4ooLnEDfc1s', title: 'Save Environment — World Environment Day 2026', category: 'Video & Motion', aspect: 'horizontal' },
  { id: '_v_U-I4VKG4', title: 'Dr. Paul – Video 3', category: 'Video & Motion', aspect: 'vertical' },
  { id: 'UVlZmflV9Kw', title: 'Railway Safety — जल्दबाज़ी जीवन पर भारी', category: 'Video & Motion', aspect: 'vertical' },
  { id: '_EAsdMbttjA', title: 'Train Me Pet Kaise Le Jaye — Railway Rules', category: 'Video & Motion', aspect: 'horizontal' },
  { id: 'O5E16Ke0hHo', title: 'Udyam Project Edit', category: 'Video & Motion', aspect: 'vertical' },
  { id: 'NyyMRQHWfcE', title: 'Cinematic Ad', category: 'Video & Motion', aspect: 'horizontal' },
  { id: 'aMfbbqBKJFk', title: 'Cinematic 4K Showreel', category: 'Video & Motion', aspect: 'horizontal' },
  { id: 'HygEDCPohh8', title: 'Udyam Villa', category: 'Video & Motion', aspect: 'vertical' },

  // ── HORIZONTAL 16:9 ──
  { id: 'cA9egZQVAbA', title: 'New Reel 1', category: 'Video & Motion', aspect: 'horizontal' },
  { id: 'GxrwZRI8sB0', title: 'New Reel 2', category: 'Video & Motion', aspect: 'horizontal' },
  { id: 'bBhplejUSho', title: 'New Reel 3', category: 'Video & Motion', aspect: 'horizontal' },
  { id: 'bGKxo6ZDig8', title: 'New Reel 4', category: 'Video & Motion', aspect: 'horizontal' },
  { id: 'l3FdAX0i1sY', title: 'Train Journey Ka Golden Rule', category: 'Video & Motion', aspect: 'horizontal' },
  { id: 'Lw98VpMZTSM', title: '2K Udyam Independence Day', category: 'Video & Motion', aspect: 'vertical' },
  { id: 'iDjxRU1tiUw', title: 'HCET Promo Video', category: 'Video & Motion', aspect: 'horizontal' },
  { id: '_zCEfwWNPM8', title: 'Hitkarini Hills Live', category: 'Video & Motion', aspect: 'horizontal', thumbnail: 'https://i.ytimg.com/vi/_zCEfwWNPM8/hqdefault.jpg' },
  { id: 'KK-4B8JKzBQ', title: 'Krishnashray Senior Living', category: 'Video & Motion', aspect: 'horizontal' },
  { id: 'uyGuZRLdQv0', title: 'Winter Fest Horizontal', category: 'Video & Motion', aspect: 'horizontal' },
  { id: 'rm0IcbX9hB8', title: 'Sam Winter Fest', category: 'Video & Motion', aspect: 'horizontal' },
  { id: 'RsJAUsjqyzw', title: 'Dainik Bhaskar', category: 'Video & Motion', aspect: 'horizontal' },
  { id: 'rv3MfaQdoi4', title: 'Holi Wishes', category: 'Video & Motion', aspect: 'horizontal' },
  { id: 'Z9yG_OIiaSk', title: 'Vastraa Reel', category: 'Video & Motion', aspect: 'vertical' },
  { id: 'xknHIGn7GA4', title: 'Sam Cricket World Cup', category: 'Video & Motion', aspect: 'vertical' },
  { id: 'ro2JpXOJzPQ', title: 'Edit Reel', category: 'Video & Motion', aspect: 'horizontal', thumbnail: 'https://i.ytimg.com/vi/ro2JpXOJzPQ/hqdefault.jpg' },
  { id: '_DlnFJjT_t8', title: 'Urban Reel 4', category: 'Video & Motion', aspect: 'vertical' },
  { id: '_YlMYR4D7eg', title: 'Urban Reel 7', category: 'Video & Motion', aspect: 'vertical' },
  { id: '69rV1I6IiCY', title: 'Udyam Full Campaign', category: 'Video & Motion', aspect: 'horizontal' },
  { id: '6mPkhwaoV24', title: 'Udyam Final', category: 'Video & Motion', aspect: 'horizontal' },

  // ── CAMPAIGN & MOTION EDITS ──
  { id: 'TDVAYyk_rWU', title: 'Brain Discovery', category: 'Video & Motion', aspect: 'vertical' },
  { id: '7JL9dTbpINU', title: 'Krishnashray Launch', category: 'Video & Motion', aspect: 'vertical' },
  { id: 'hgdI993TCwE', title: 'Motion Graphics Krishnashray', category: 'Video & Motion', aspect: 'vertical' },
  { id: 'KzPUtmlQjes', title: 'Sam Model Edit 1', category: 'Video & Motion', aspect: 'vertical' },
  { id: 'w8nJf0LR-5Q', title: 'Sam Model Edit 2', category: 'Video & Motion', aspect: 'vertical' },
  { id: '0vThMfrPVwM', title: 'Sam Winter Fest Highlights', category: 'Video & Motion', aspect: 'vertical' },
  { id: 'gSmx6HeQPWI', title: 'Amrit Bharat Station — Gangapur City Teaser', category: 'Video & Motion', aspect: 'horizontal' },
  { id: 'V6aM_ugfihs', title: 'SAM — Battle of the Bands', category: 'Video & Motion', aspect: 'vertical' },
  { id: 'FoiJ86uQgzQ', title: 'Sam Christmas Slideshow', category: 'Video & Motion', aspect: 'vertical' },
  { id: 'QEoTWXXGAzU', title: 'Silk N Salt', category: 'Video & Motion', aspect: 'vertical' },
  { id: '85ahifvJFXo', title: 'UCB Brand Film', category: 'Video & Motion', aspect: 'vertical' },
  { id: 'IXzlQO0_ww0', title: 'Brand Reel', category: 'Video & Motion', aspect: 'vertical' },
  { id: '46g4s7ZzOBQ', title: 'Short Edit', category: 'Video & Motion', aspect: 'vertical' },
  { id: 'RW5gsFCVEfs', title: 'Campaign Edit', category: 'Video & Motion', aspect: 'vertical', thumbnail: 'https://i.ytimg.com/vi/RW5gsFCVEfs/hqdefault.jpg' },
  { id: 'ckqwp5DZ154', title: 'Motion Book Animation', category: 'Video & Motion', aspect: 'horizontal', thumbnail: 'https://i.ytimg.com/vi/ckqwp5DZ154/hqdefault.jpg' },

  // ── VERTICAL 9:16 ──
  { id: 'Qu91-liFdV8', title: 'Short Reel A', category: 'Video & Motion', aspect: 'vertical' },
  { id: 'xDehA46dOug', title: 'Short Reel B', category: 'Video & Motion', aspect: 'vertical' },
  { id: 'ETgKEIhlx-E', title: 'Vertical Showreel', category: 'Video & Motion', aspect: 'vertical' },
  { id: 'T_h8BcwrAOg', title: 'Short Reel', category: 'Video & Motion', aspect: 'vertical' },
  { id: 'vL0fgHDimh4', title: 'Fashion Short', category: 'Video & Motion', aspect: 'vertical' },
  { id: '3BEkes3qNcA', title: 'Promo Short', category: 'Video & Motion', aspect: 'vertical' },
  { id: 'kBbZBMRtPso', title: 'Dr. Paul – Video 2', category: 'Video & Motion', aspect: 'vertical' },
  { id: 'hVsfZdActCg', title: 'Echoes 2025', category: 'Video & Motion', aspect: 'vertical' },
  { id: '2OAiYrBsKQk', title: 'HCET Informational', category: 'Video & Motion', aspect: 'vertical' },
  { id: 'A-KAScovOn8', title: 'Portrait Reel 1', category: 'Video & Motion', aspect: 'vertical' },
  { id: 'YLXZkjmNlf8', title: 'Portrait Reel 2', category: 'Video & Motion', aspect: 'vertical' },
  { id: 'FbX0aa-MdnI', title: 'IPAP Political Campaign', category: 'Video & Motion', aspect: 'vertical' },
  { id: 'dPdbykLoPE0', title: 'IPAP Political Video', category: 'Video & Motion', aspect: 'vertical' },
  { id: 'K13KDs9V984', title: 'Model Reel', category: 'Video & Motion', aspect: 'vertical' },
  { id: 'lGdFXT4YXNE', title: 'Nakshatra Phase 5 Launch', category: 'Video & Motion', aspect: 'vertical' },
  { id: 'O8bv_UZ4jxs', title: 'Nakshatra Phase 5 Campaign', category: 'Video & Motion', aspect: 'vertical' },
  { id: 'TXQgzQLWmnE', title: 'Udyam Navoday Shivratri', category: 'Video & Motion', aspect: 'vertical' },
  { id: 'tIMEjJhyTnc', title: 'Nakshatra 2BHK Campaign', category: 'Video & Motion', aspect: 'vertical' },
  { id: '6mxWapKWWow', title: 'Udyam Independence Campaign', category: 'Video & Motion', aspect: 'vertical' },
  { id: '1MDgEuAOQQE', title: 'Udyam Projectbase Edit', category: 'Video & Motion', aspect: 'vertical' },
  { id: '24xOFMYfsxA', title: 'Social Reel', category: 'Video & Motion', aspect: 'vertical' },
  { id: 'RSdyP_IEHRM', title: 'HCET Full Video', category: 'Video & Motion', aspect: 'vertical' },
  { id: 'Y0JH2Y3JiwU', title: 'Inspire Video', category: 'Video & Motion', aspect: 'vertical' },
  { id: 'I1lj4encED0', title: 'WhatsApp Short 1', category: 'Video & Motion', aspect: 'vertical' },
  { id: 'Tw0O3Ov6ywE', title: 'WhatsApp Short 2', category: 'Video & Motion', aspect: 'vertical' },
  { id: 'eU63DKeEDVw', title: 'WhatsApp Short 3', category: 'Video & Motion', aspect: 'vertical' },
  { id: 'J_KD81K1Xu0', title: 'WhatsApp Short 4', category: 'Video & Motion', aspect: 'vertical' },
  { id: 'WHUFW_fuk5k', title: 'AI Promotion Commercial', category: 'Video & Motion', aspect: 'vertical' },
  { id: 'ZT5UbhJlM94', title: 'Rail Talk — Official Railway Podcast', category: 'Video & Motion', aspect: 'horizontal' },
  { id: '62QyaFI7v28', title: 'Sam Max', category: 'Video & Motion', aspect: 'vertical' },
  { id: 'YLIZZ9sgv2k', title: 'Sam Cricket Short', category: 'Video & Motion', aspect: 'vertical' },

  // ── GRAPHICS & DESIGN (Images) ──
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/q_auto,f_auto/v1776607927/MAR26_JKLC056_IPL_CAMP_MKV2B_OOH_ADPT_1-1_gwj2xs.jpg', title: 'JK Lakshmi Cement IPL Campaign', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355393/portfolio/social/file_1.webp', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355394/portfolio/social/file_2.webp', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355397/portfolio/social/IMG-20250820-WA0005.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355398/portfolio/social/IMG-20250820-WA0008.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355399/portfolio/social/IMG-20250820-WA0009.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355400/portfolio/social/IMG-20250820-WA0010.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355401/portfolio/social/IMG-20250820-WA0011.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355402/portfolio/social/IMG-20250820-WA0013.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355403/portfolio/social/IMG-20250820-WA0015.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355404/portfolio/social/IMG-20250820-WA0016.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355405/portfolio/social/IMG-20250820-WA0017.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355406/portfolio/social/IMG-20250820-WA0018.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355408/portfolio/social/IMG-20250820-WA0019.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355410/portfolio/social/IMG-20250820-WA0020.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355411/portfolio/social/IMG-20250820-WA0021.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355412/portfolio/social/IMG-20250820-WA0022.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355414/portfolio/social/IMG-20250820-WA0023.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355415/portfolio/social/IMG-20250820-WA0024.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355416/portfolio/social/IMG-20250820-WA0025.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355417/portfolio/social/IMG-20250820-WA0026.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355418/portfolio/social/IMG-20250820-WA0027.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355419/portfolio/social/IMG-20250820-WA0028.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355420/portfolio/social/IMG-20250820-WA0029.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355421/portfolio/social/IMG-20250820-WA0031.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355423/portfolio/social/IMG-20250820-WA0032.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355424/portfolio/social/IMG-20250820-WA0033.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355425/portfolio/social/IMG-20250820-WA0034.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355426/portfolio/social/IMG-20250820-WA0035.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355428/portfolio/social/IMG-20250820-WA0036.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355429/portfolio/social/IMG-20250820-WA0038.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355430/portfolio/social/IMG-20250820-WA0039.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355430/portfolio/social/IMG-20250820-WA0040.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355432/portfolio/social/IMG-20250820-WA0041.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355433/portfolio/social/IMG-20250820-WA0042.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355433/portfolio/social/IMG-20250820-WA0045.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355434/portfolio/social/IMG-20250820-WA0046.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355435/portfolio/social/IMG-20250820-WA0047.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/q_auto,f_auto/v1776355461/portfolio/social/Why_go_through_the_stress_of_building_from_scratchUdyam_Villas_bring_you_the_best_of_both_worlds.jpg', title: 'Udyam Villas — Brand Campaign', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355437/portfolio/social/new.webp', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355439/portfolio/social/vectus.jpg', title: 'Vectus — Brand Campaign', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355440/portfolio/social/WhatsApp_Image_2025-08-18_at_15.09.31_a11f9345.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355441/portfolio/social/WhatsApp_Image_2025-08-18_at_15.09.33_2fc082d1.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355442/portfolio/social/WhatsApp_Image_2025-08-18_at_15.09.33_f920eefe.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355444/portfolio/social/WhatsApp_Image_2025-08-18_at_15.09.34_543ab71a.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355446/portfolio/social/WhatsApp_Image_2025-08-18_at_15.09.35_4835e8d0.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355447/portfolio/social/WhatsApp_Image_2025-08-18_at_15.09.35_90e2685d.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355449/portfolio/social/WhatsApp_Image_2025-08-18_at_15.09.36_d70930e4.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355450/portfolio/social/WhatsApp_Image_2025-08-18_at_15.09.37_0e51374d.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355451/portfolio/social/WhatsApp_Image_2025-08-18_at_15.09.38_eda59347.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355452/portfolio/social/WhatsApp_Image_2025-08-20_at_08.49.17_2198f960.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355453/portfolio/social/WhatsApp_Image_2025-08-20_at_08.49.18_0644ae57.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355454/portfolio/social/WhatsApp_Image_2025-08-20_at_08.50.16_4ba31d69.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355455/portfolio/social/WhatsApp_Image_2025-08-20_at_08.50.40_096f610b.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355456/portfolio/social/WhatsApp_Image_2025-08-20_at_08.51.10_2c0ed84d.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355457/portfolio/social/WhatsApp_Image_2025-08-20_at_08.51.12_6207ad33.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355458/portfolio/social/WhatsApp_Image_2025-08-20_at_08.51.13_054639a2.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355459/portfolio/social/WhatsApp_Image_2025-08-20_at_09.06.47_9f9648b4.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355460/portfolio/social/WhatsApp_Image_2025-08-21_at_14.11.01_b0fba0ff.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355461/portfolio/social/Why_go_through_the_stress_of_building_from_scratchUdyam_Villas_bring_you_the_best_of_both_worlds.jpg', title: 'Creative Design', category: 'Graphics & Design' },
  { type: 'image', src: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355462/portfolio/social/bbrxrcumu8ru7e0u9dw8.jpg', title: 'Creative Design', category: 'Graphics & Design' },
];

const scrollToSection = (id: string) => {
  const el = document.getElementById(id);
  if (!el) return;
  const offset = 84;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: 'smooth' });
};

// ─── SCROLLTIDE-SPEC SEAMLESS WEBGL2 CINEMA DARKROOM SHADER ───
// Integer-hashed st_fbm, exact closed loop on u_progress, grain + dither,
// pauses off-screen & hidden tab, holds calm still frame on reduced motion.
const HERO_SHADER_VERT = `#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID & 1) << 2), float((gl_VertexID & 2) << 1)) - 1.0;
  gl_Position = vec4(p, 0.0, 1.0);
}`;

const HERO_SHADER_FRAG = `#version 300 es
precision highp float;
precision highp int;
uniform vec2 u_resolution;
uniform float u_progress;
uniform float u_period;
uniform vec2 u_pointer;
out vec4 fragColor;

#define TAU 6.28318530718
#define PAL_0 vec3(0.016, 0.016, 0.026)
#define PAL_1 vec3(0.032, 0.028, 0.068)
#define PAL_2 vec3(0.115, 0.052, 0.225)
#define PAL_3 vec3(0.270, 0.115, 0.480)
#define PAL_4 vec3(0.045, 0.220, 0.320)

uint st_mix(uint x) {
  x ^= x >> 16; x *= 0x7feb352du;
  x ^= x >> 15; x *= 0x846ca68bu;
  x ^= x >> 16;
  return x;
}

uint st_hash(ivec3 c) {
  uvec3 u = uvec3(c);
  return st_mix(u.x * 0x8da6b343u ^ st_mix(u.y * 0xd8163841u ^ st_mix(u.z * 0xcb1ab31fu ^ 41u)));
}

float st_rand(ivec3 c) {
  return float(st_hash(c) >> 8) * (1.0 / 16777216.0);
}

vec3 st_grad(ivec3 c) {
  uint h = st_hash(c);
  return vec3(float(h & 1023u), float((h >> 10) & 1023u), float((h >> 20) & 1023u)) / 511.5 - 1.0;
}

float st_noise(vec3 p, int period) {
  ivec3 i = ivec3(floor(p));
  vec3 f = fract(p);
  vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  int z0 = i.z % period;
  int z1 = (z0 + 1) % period;
  float a = dot(st_grad(ivec3(i.x,     i.y,     z0)), f - vec3(0.0, 0.0, 0.0));
  float b = dot(st_grad(ivec3(i.x + 1, i.y,     z0)), f - vec3(1.0, 0.0, 0.0));
  float c = dot(st_grad(ivec3(i.x,     i.y + 1, z0)), f - vec3(0.0, 1.0, 0.0));
  float d = dot(st_grad(ivec3(i.x + 1, i.y + 1, z0)), f - vec3(1.0, 1.0, 0.0));
  float e = dot(st_grad(ivec3(i.x,     i.y,     z1)), f - vec3(0.0, 0.0, 1.0));
  float g = dot(st_grad(ivec3(i.x + 1, i.y,     z1)), f - vec3(1.0, 0.0, 1.0));
  float h = dot(st_grad(ivec3(i.x,     i.y + 1, z1)), f - vec3(0.0, 1.0, 1.0));
  float k = dot(st_grad(ivec3(i.x + 1, i.y + 1, z1)), f - vec3(1.0, 1.0, 1.0));
  return 1.6 * mix(mix(mix(a, b, u.x), mix(c, d, u.x), u.y), mix(mix(e, g, u.x), mix(h, k, u.x), u.y), u.z);
}

float st_fbm(vec2 p, float progress, int period, int octaves) {
  float sum = 0.0;
  float amp = 0.5;
  int per = period;
  mat2 turn = mat2(0.8, 0.6, -0.6, 0.8);
  for (int k = 0; k < 5; k++) {
    if (k >= octaves) break;
    sum += amp * st_noise(vec3(p, progress * float(per)), per);
    p = turn * p * 2.03 + vec2(13.1, 7.7);
    amp *= 0.5;
    per *= 2;
  }
  return sum;
}

vec3 st_toLinear(vec3 c) { return pow(c, vec3(2.2)); }
vec3 st_toSrgb(vec3 c) { return pow(max(c, 0.0), vec3(1.0 / 2.2)); }

void main() {
  vec2 frag = gl_FragCoord.xy;
  vec2 uv = frag / u_resolution;
  vec2 p = (frag - 0.5 * u_resolution) / u_resolution.y * 0.92;
  float t = u_progress;

  // Domain-warped darkroom silk fold — slow and calm beneath typography
  vec2 q = vec2(st_fbm(p + vec2(0.4, -0.2), t, 2, 3), st_fbm(p + vec2(4.8, 1.7), t, 2, 3));
  float n = st_fbm(p + 0.85 * q, t, 2, 4);

  // Anamorphic light washes positioned to frame the left headline & right cinema deck
  float a = TAU * t;
  vec2 violetPos = vec2(-0.42 + 0.08 * cos(a), 0.16 + 0.06 * sin(a)) + u_pointer * 0.14;
  vec2 cyanPos   = vec2( 0.48 + 0.07 * sin(a), -0.14 + 0.05 * cos(a)) - u_pointer * 0.10;
  float dV = length(p - violetPos);
  float dC = length(p - cyanPos);

  vec3 col = st_toLinear(PAL_0);
  col += st_toLinear(PAL_1) * smoothstep(-0.45, 0.72, n) * 0.52;
  col += st_toLinear(PAL_2) * exp(-dV * dV * 3.1) * (0.48 + 0.24 * n);
  col += st_toLinear(PAL_3) * exp(-dV * dV * 6.8) * 0.20;
  col += st_toLinear(PAL_4) * exp(-dC * dC * 3.4) * (0.38 - 0.15 * n);

  // Subtle anamorphic horizon light-streak behind cinema stage
  float streak = exp(-abs(p.y - 0.02 - 0.04 * q.y) * 11.0) * exp(-abs(p.x - 0.12) * 1.45);
  col += mix(st_toLinear(PAL_3), st_toLinear(PAL_4), smoothstep(-0.35, 0.55, p.x)) * streak * 0.14;

  // Deep obsidian darkroom tone curve + edge vignette + 24fps looping film grain + 8-bit dither
  col = col / (1.0 + 0.55 * col);
  float edge = 1.0 - smoothstep(0.22, 1.12, length((uv - 0.5) * vec2(u_resolution.x / u_resolution.y, 1.0)) * 1.08);
  col *= mix(0.45, 1.0, edge);

  int frame = int(t * u_period * 24.0);
  ivec3 cell = ivec3(ivec2(frag), frame);
  vec3 srgb = st_toSrgb(col);
  srgb += (st_rand(cell) - 0.5) * 0.024;
  srgb += (st_rand(cell + ivec3(0, 0, 7919)) + st_rand(cell + ivec3(0, 0, 104729)) - 1.0) / 255.0;
  fragColor = vec4(clamp(srgb, 0.0, 1.0), 1.0);
}`;

const HeroAtmosphereShader = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl2', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'low-power',
    });
    if (!gl) return;

    const period = 14;
    const isTouch = window.matchMedia('(hover: none)').matches;
    const maxDpr = isTouch ? 1.25 : 1.75;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    const compile = () => {
      const makeShader = (type: number, src: string) => {
        const s = gl.createShader(type);
        if (!s) return null;
        gl.shaderSource(s, src);
        gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) return null;
        return s;
      };
      const vs = makeShader(gl.VERTEX_SHADER, HERO_SHADER_VERT);
      const fs = makeShader(gl.FRAGMENT_SHADER, HERO_SHADER_FRAG);
      if (!vs || !fs) return null;
      const program = gl.createProgram();
      if (!program) return null;
      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
      return {
        program,
        resolution: gl.getUniformLocation(program, 'u_resolution'),
        progress: gl.getUniformLocation(program, 'u_progress'),
        period: gl.getUniformLocation(program, 'u_period'),
        pointer: gl.getUniformLocation(program, 'u_pointer'),
      };
    };

    let prog: ReturnType<typeof compile> = null;
    let raf = 0;
    let onScreen = true;
    let stopped = false;
    let elapsed = 0;
    let last = -1;
    let targetPx = 0;
    let targetPy = 0;
    let px = 0;
    let py = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };

    const draw = (progress: number) => {
      if (!prog || gl.isContextLost()) return;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(prog.program);
      gl.uniform2f(prog.resolution, canvas.width, canvas.height);
      gl.uniform1f(prog.progress, progress);
      gl.uniform1f(prog.period, period);
      gl.uniform2f(prog.pointer, px, py);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const animating = () => !stopped && onScreen && !document.hidden && !reduced.matches;

    const tick = (now: number) => {
      raf = 0;
      const dt = last < 0 ? 0 : Math.min(0.1, Math.max(0, (now - last) / 1000));
      last = now;
      const damp = 1 - Math.exp(-3.5 * dt);
      px += (targetPx - px) * damp;
      py += (targetPy - py) * damp;
      elapsed = (elapsed + dt) % period;
      draw(elapsed / period);
      if (animating()) raf = requestAnimationFrame(tick);
    };

    const refresh = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      last = -1;
      if (stopped) return;
      if (!prog && onScreen && !gl.isContextLost()) prog = compile();
      resize();
      if (reduced.matches) draw(0.22);
      else if (animating()) raf = requestAnimationFrame(tick);
      else draw(elapsed / period);
    };

    const onPointerMove = (e: MouseEvent) => {
      targetPx = (e.clientX / window.innerWidth - 0.5) * 2;
      targetPy = -(e.clientY / window.innerHeight - 0.5) * 2;
    };

    if (!isTouch) window.addEventListener('mousemove', onPointerMove, { passive: true });
    const io = new IntersectionObserver((entries) => {
      onScreen = entries[entries.length - 1].isIntersecting;
      refresh();
    });
    io.observe(canvas);
    const ro = new ResizeObserver(refresh);
    ro.observe(canvas);
    document.addEventListener('visibilitychange', refresh);
    reduced.addEventListener('change', refresh);

    const onLost = (e: Event) => {
      e.preventDefault();
      prog = null;
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const onRestored = () => {
      prog = null;
      refresh();
    };
    canvas.addEventListener('webglcontextlost', onLost);
    canvas.addEventListener('webglcontextrestored', onRestored);

    refresh();

    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
      if (!isTouch) window.removeEventListener('mousemove', onPointerMove);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', refresh);
      reduced.removeEventListener('change', refresh);
      canvas.removeEventListener('webglcontextlost', onLost);
      canvas.removeEventListener('webglcontextrestored', onRestored);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full block pointer-events-none z-0"
      style={{
        background:
          'radial-gradient(ellipse 65% 55% at 22% 45%, rgba(92, 42, 168, 0.22), transparent 70%), radial-gradient(ellipse 55% 50% at 78% 58%, rgba(20, 108, 138, 0.16), transparent 70%), #050508',
      }}
    />
  );
};

// ─── 3D SPECULAR TILT CARD WRAPPER (DESKTOP POINTER-FINE ONLY) ───
const TiltCard3D: React.FC<{
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}> = ({
  children,
  className = '',
  maxTilt = 7,
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const spotRef = useRef<HTMLDivElement | null>(null);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${ny * -maxTilt * 2}deg) rotateY(${nx * maxTilt * 2}deg) translate3d(0, -3px, 0)`;
    if (spotRef.current) {
      spotRef.current.style.opacity = '1';
      spotRef.current.style.background = `radial-gradient(280px circle at ${(nx + 0.5) * 100}% ${(ny + 0.5) * 100}%, rgba(192,132,252,0.16), rgba(34,211,238,0.06) 45%, transparent 72%)`;
    }
  };

  const onLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)';
    }
    if (spotRef.current) {
      spotRef.current.style.opacity = '0';
    }
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`relative transition-transform duration-300 ease-out will-change-transform ${className}`}
    >
      <div
        ref={spotRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 z-0"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};

// ─── HEADER (STRICTLY 5 1-TO-1 MATCHING NAV ITEMS + RESUME CTA) ───
const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const sectionIds = ['about', 'services', 'showreel', 'creative-works', 'contact'];
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
      const scrollMid = window.scrollY + window.innerHeight / 3;
      let current = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollMid) current = id;
      }
      setActiveSection(current);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen]);

  const navLinks = [
    { name: 'About', id: 'about' },
    { name: 'Expertise', id: 'services' },
    { name: 'Showreel', id: 'showreel' },
    { name: 'My Work', id: 'creative-works' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleNav = (id: string) => {
    scrollToSection(id);
    setIsOpen(false);
  };

  return (
    <header className={`fixed top-0 inset-x-0 z-40 transition-[padding] duration-300 ${scrolled ? 'py-2.5 sm:py-3' : 'py-3.5 sm:py-5'}`}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-white focus:text-black focus:font-semibold"
      >
        Skip to content
      </a>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div
          className={`flex items-center justify-between rounded-2xl transition-all duration-300 ${
            scrolled
              ? 'px-3.5 sm:px-5 py-2.5 bg-[#090a10]/85 backdrop-blur-2xl border border-white/[0.09] shadow-[0_14px_40px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.06)]'
              : 'px-1 sm:px-2 py-1 bg-transparent border border-transparent'
          }`}
        >
          {/* Brand identity */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="pressable flex items-center gap-3 group text-left"
            aria-label="Scroll to top — Rahul Jain"
          >
            <div className="relative w-9 h-9 rounded-xl overflow-hidden ring-1 ring-white/15 group-hover:ring-purple-400/60 transition-colors duration-200 flex-shrink-0">
              <img
                src="https://res.cloudinary.com/dijteej5k/image/upload/q_auto/f_auto/v1776566296/image_copy_f4hwky.jpg"
                alt="Rahul Jain"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <span className="block font-display text-white font-semibold text-[14px] sm:text-[15px] tracking-tight leading-none">
                Rahul Jain
              </span>
              <span className="hidden sm:block font-mono text-white/45 text-[9.5px] tracking-[0.2em] uppercase leading-none mt-1">
                Video &amp; Motion
              </span>
            </div>
          </button>

          {/* Desktop 5-item navigation */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-0.5 rounded-full bg-white/[0.03] border border-white/[0.06] p-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNav(link.id)}
                  className={`pressable relative px-4 py-1.5 text-[13px] font-medium rounded-full transition-colors duration-200 ${
                    isActive ? 'text-white' : 'text-white/60 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="headerActivePill"
                      className="absolute inset-0 rounded-full bg-white/[0.1] border border-white/[0.12] -z-10"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  {link.name}
                </button>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2.5">
            <a
              href="/resume.html"
              target="_blank"
              rel="noopener noreferrer"
              className="pressable cursor-hot hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#07070c] hover:bg-purple-100 text-[12.5px] font-semibold shadow-[0_6px_22px_rgba(0,0,0,0.35)]"
            >
              <Download size={13} strokeWidth={2.4} />
              <span>Resume</span>
            </a>

            <button
              type="button"
              className="pressable md:hidden w-11 h-11 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center text-white hover:bg-white/10"
              onClick={() => setIsOpen((v) => !v)}
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isOpen}
              aria-controls="mobile-nav-drawer"
            >
              {isOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden absolute top-full left-0 w-full mt-2 px-4"
          >
            <nav
              aria-label="Mobile navigation"
              className="bg-[#090a10]/96 backdrop-blur-2xl border border-white/[0.1] rounded-2xl p-3 flex flex-col gap-1 shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
            >
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNav(link.id)}
                  className={`pressable text-left text-[15px] font-medium min-h-[46px] px-4 rounded-xl flex items-center justify-between ${
                    activeSection === link.id
                      ? 'text-white bg-white/[0.08]'
                      : 'text-white/75 hover:text-white hover:bg-white/[0.05]'
                  }`}
                >
                  <span>{link.name}</span>
                  <ArrowUpRight size={15} className="text-white/35" />
                </button>
              ))}
              <div className="border-t border-white/[0.08] mt-1.5 pt-2.5">
                <a
                  href="/resume.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="pressable flex items-center justify-center gap-2 w-full min-h-[48px] rounded-xl bg-white text-[#07070c] text-[14px] font-semibold"
                >
                  <Download size={15} />
                  <span>View Resume</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

// ─── HERO SECTION — DIRECTOR'S DARKROOM + 3D SPATIAL POST-PRODUCTION SUITE (VIDEO-FREE) ───
type HeroSuiteMode = 'cut' | 'motion' | 'finish';

interface HeroTrackClip {
  start: number;
  width: number;
  label: string;
}

interface HeroSuitePreset {
  id: HeroSuiteMode;
  index: string;
  tab: string;
  badge: string;
  spec: string;
  curveLabel: string;
  curveSvg: string;
  p1: [number, number];
  p2: [number, number];
  accent: string;
  accentGlow: string;
  tracks: { code: string; name: string; color: string; clips: HeroTrackClip[] }[];
}

const HERO_SUITE_PRESETS: HeroSuitePreset[] = [
  {
    id: 'cut',
    index: '01',
    tab: 'Editorial Cut',
    badge: 'FRAME-ACCURATE STORY RHYTHM',
    spec: '4K DCI · 24.00 FPS · J-CUT & BEAT LOCK',
    curveLabel: 'cubic-bezier(0.16, 1, 0.3, 1) · Speed Ramp',
    curveSvg: 'M 14 78 C 52 78, 56 14, 206 14',
    p1: [52, 78],
    p2: [56, 14],
    accent: '#c084fc',
    accentGlow: 'rgba(192, 132, 252, 0.25)',
    tracks: [
      { code: 'V3', name: 'AI & VFX SYNTH', color: '#22d3ee', clips: [{ start: 8, width: 28, label: 'CGI Plate' }, { start: 48, width: 38, label: 'Composite Lock' }] },
      { code: 'V2', name: 'MOTION OVERLAY', color: '#c084fc', clips: [{ start: 4, width: 34, label: 'Title Reveal' }, { start: 44, width: 24, label: 'Lower Third' }, { start: 72, width: 24, label: 'Brand Sting' }] },
      { code: 'V1', name: 'MASTER STORY CUT', color: '#818cf8', clips: [{ start: 0, width: 22, label: 'Hook' }, { start: 23, width: 29, label: 'Build' }, { start: 53, width: 25, label: 'Climax' }, { start: 79, width: 21, label: 'Resolve' }] },
      { code: 'CC', name: 'COLOR & GRAIN', color: '#f472b6', clips: [{ start: 0, width: 100, label: '35mm Film Contrast & Halation Pass' }] },
    ],
  },
  {
    id: 'motion',
    index: '02',
    tab: 'Motion Graph',
    badge: 'KINETIC TYPOGRAPHY & GRAPH CURVES',
    spec: '60.00 FPS · SPRING & BEZIER CHOREOGRAPHY',
    curveLabel: 'cubic-bezier(0.34, 1.42, 0.44, 1) · Snap Overshoot',
    curveSvg: 'M 14 78 C 68 78, 76 6, 206 18',
    p1: [68, 78],
    p2: [76, 6],
    accent: '#22d3ee',
    accentGlow: 'rgba(34, 211, 238, 0.24)',
    tracks: [
      { code: 'K3', name: 'CAMERA & 3D NULL', color: '#22d3ee', clips: [{ start: 0, width: 42, label: 'Dolly Push-In' }, { start: 45, width: 52, label: 'Parallax Orbit' }] },
      { code: 'K2', name: 'KINETIC TYPE RIG', color: '#e879f9', clips: [{ start: 6, width: 28, label: 'Mask Wipe' }, { start: 38, width: 32, label: 'Kerning Snap' }, { start: 73, width: 24, label: 'Lockup' }] },
      { code: 'K1', name: 'SHAPE & VECTOR', color: '#a855f7', clips: [{ start: 2, width: 46, label: 'Morph Sequence' }, { start: 51, width: 45, label: 'Glow Sweep' }] },
      { code: 'FX', name: 'OPTICAL GLOW', color: '#38bdf8', clips: [{ start: 12, width: 78, label: 'Anamorphic Specular Highlight' }] },
    ],
  },
  {
    id: 'finish',
    index: '03',
    tab: 'Color & Sound',
    badge: 'BROADCAST GRADE & -14 LUFS MASTER',
    spec: 'REC.709 / ACES · STEREO BROADCAST MIX',
    curveLabel: 'S-Curve Tonal Contrast · Highlight Roll-Off',
    curveSvg: 'M 14 78 C 92 76, 114 16, 206 14',
    p1: [92, 76],
    p2: [114, 16],
    accent: '#34d399',
    accentGlow: 'rgba(52, 211, 153, 0.22)',
    tracks: [
      { code: 'GD', name: 'TONAL LOOK LUT', color: '#34d399', clips: [{ start: 0, width: 56, label: 'Skin-Tone Isolation' }, { start: 58, width: 42, label: 'Shadow Lift & Rim' }] },
      { code: 'VO', name: 'DIALOGUE TRACK', color: '#fbbf24', clips: [{ start: 4, width: 38, label: 'Voice Clarity' }, { start: 47, width: 46, label: 'Broadcast Presence' }] },
      { code: 'SF', name: 'DIEGETIC FOLEY', color: '#22d3ee', clips: [{ start: 10, width: 20, label: 'Whoosh' }, { start: 40, width: 18, label: 'Impact Hit' }, { start: 70, width: 24, label: 'Riser Tail' }] },
      { code: 'MX', name: 'SCORE -14 LUFS', color: '#c084fc', clips: [{ start: 0, width: 100, label: 'Auto-Ducked Stereo Commercial Master' }] },
    ],
  },
];

const HERO_WAVE_BARS = [
  0.34, 0.62, 0.85, 0.52, 0.94, 0.74, 0.41, 0.68, 0.91, 0.56, 0.35, 0.77,
  0.96, 0.64, 0.48, 0.82, 0.59, 0.38, 0.73, 0.89, 0.67, 0.44, 0.86, 0.95,
  0.58, 0.42, 0.76, 0.88, 0.51, 0.69, 0.83, 0.47,
];

function evalCubicBezier1D(p0: number, p1: number, p2: number, p3: number, t: number): number {
  const u = 1 - t;
  return u * u * u * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t * p3;
}

const Hero = () => {
  const tools = ['Premiere Pro', 'After Effects', 'Photoshop', 'Illustrator', 'AI Video & Motion'];
  const prefersReducedMotion = useReducedMotion();
  const [suiteMode, setSuiteMode] = useState<HeroSuiteMode>('cut');
  const [isInteracting, setIsInteracting] = useState(false);
  const [playheadPct, setPlayheadPct] = useState(34);
  const isScrubbingRef = useRef(false);

  const tcRef = useRef<HTMLSpanElement | null>(null);
  const deckCardRef = useRef<HTMLDivElement | null>(null);
  const glareRef = useRef<HTMLDivElement | null>(null);
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const heroSectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroSectionRef,
    offset: ['start start', 'end start'],
  });
  const heroStageY = useTransform(heroScroll, [0, 1], [0, 48]);
  const heroDeckScale = useTransform(heroScroll, [0, 1], [1, 0.95]);

  const preset = HERO_SUITE_PRESETS.find((p) => p.id === suiteMode) || HERO_SUITE_PRESETS[0];

  useEffect(() => {
    if (prefersReducedMotion || isInteracting) return;
    const id = window.setInterval(() => {
      setSuiteMode((prev) => {
        const idx = HERO_SUITE_PRESETS.findIndex((p) => p.id === prev);
        return HERO_SUITE_PRESETS[(idx + 1) % HERO_SUITE_PRESETS.length].id;
      });
    }, 6200);
    return () => window.clearInterval(id);
  }, [prefersReducedMotion, isInteracting]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    let raf = 0;
    let last = performance.now();
    const start = last;
    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;

      if (!isScrubbingRef.current) {
        setPlayheadPct((p) => (p + dt * 11.5) % 100);
      }

      const t = (now - start) / 1000;
      const f = Math.floor((t % 1) * 24);
      const s = Math.floor(t % 60);
      const m = Math.floor(t / 60) % 60;
      const tc = `00:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}:${String(f).padStart(2, '0')}`;
      if (tcRef.current) tcRef.current.textContent = tc;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [prefersReducedMotion]);

  const totalFrames = Math.floor((playheadPct / 100) * 30 * 24);
  const playSec = String(Math.floor(totalFrames / 24)).padStart(2, '0');
  const playFrm = String(totalFrames % 24).padStart(2, '0');

  const tCurve = Math.max(0, Math.min(1, playheadPct / 100));
  const kfX = evalCubicBezier1D(14, preset.p1[0], preset.p2[0], 206, tCurve);
  const kfY = evalCubicBezier1D(78, preset.p1[1], preset.p2[1], preset.id === 'motion' ? 18 : 14, tCurve);

  const handleDeckMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse') return;
    const card = deckCardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(1400px) rotateY(${nx * 15}deg) rotateX(${ny * -11}deg)`;
    if (glareRef.current) {
      glareRef.current.style.opacity = '1';
      glareRef.current.style.background = `radial-gradient(360px circle at ${(nx + 0.5) * 100}% ${(ny + 0.5) * 100}%, rgba(255,255,255,0.16), ${preset.accentGlow} 42%, transparent 72%)`;
    }
  };

  const handleDeckLeave = () => {
    setIsInteracting(false);
    isScrubbingRef.current = false;
    const card = deckCardRef.current;
    if (card) card.style.transform = 'perspective(1400px) rotateY(0deg) rotateX(0deg)';
    if (glareRef.current) glareRef.current.style.opacity = '0';
  };

  const scrubTimeline = (clientX: number) => {
    const el = timelineRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const pct = Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100));
    setPlayheadPct(pct);
  };

  return (
    <section ref={heroSectionRef} className="relative min-h-[100svh] flex items-center overflow-hidden bg-[#050508] pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-24 lg:pb-14">
      {/* Seamless Scrolltide WebGL2 Cinema Darkroom Shader */}
      <HeroAtmosphereShader />
      {/* Subtle architectural darkroom grid & bottom obsidian blend */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] opacity-[0.14]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 75% 65% at 62% 50%, black 25%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse 75% 65% at 62% 50%, black 25%, transparent 80%)',
        }}
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050508] to-transparent z-[2]" />

      {/* Subtle architectural film-gate hairlines (desktop only) */}
      <div className="hidden lg:block pointer-events-none absolute inset-x-8 top-24 bottom-8 border border-white/[0.04] rounded-[28px] z-[1]" />
      <div className="hidden lg:flex pointer-events-none absolute top-[104px] left-12 items-center gap-2 z-[2] font-mono text-[9.5px] tracking-[0.24em] text-white/35 uppercase">
        <span>4K DCI</span>
        <span className="text-white/15">/</span>
        <span>24.00 FPS</span>
      </div>
      <div className="hidden lg:flex pointer-events-none absolute top-[104px] right-12 items-center gap-2 z-[2] font-mono text-[9.5px] tracking-[0.24em] text-white/40 uppercase">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        <span>STUDIO LIVE</span>
        <span className="text-white/15">·</span>
        <span ref={tcRef} className="tabular-nums text-white/60 w-[80px] text-right">
          00:00:00:00
        </span>
      </div>

      {/* Main Split Editorial + 3D Spatial Director Workbench */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-10 items-center">
          {/* LEFT 6 COLS — Editorial Identity & Clear Video-Free Actions */}
          <div className="lg:col-span-6 text-left">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-5 sm:mb-6 font-mono text-[10.5px] sm:text-[11px] tracking-[0.26em] uppercase text-white/55"
            >
              <span className="inline-flex items-center gap-2 text-purple-300/90">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                Portfolio — Rahul Jain
              </span>
              <span className="text-white/20">·</span>
              <span>Jabalpur, India</span>
            </motion.div>

            <h1 className="font-display font-bold tracking-[-0.032em] text-white">
              <span className="block overflow-hidden pb-[0.04em]">
                <motion.span
                  initial={prefersReducedMotion ? false : { y: '105%', opacity: 0.2 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
                  className="block text-[clamp(2.85rem,9.2vw,5.65rem)] leading-[0.93]"
                >
                  Video Editor
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.08em] mt-1.5 sm:mt-2">
                <motion.span
                  initial={prefersReducedMotion ? false : { y: '105%', opacity: 0.2 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="block text-[clamp(1.42rem,4.7vw,2.65rem)] leading-[1.06] font-semibold tracking-[-0.02em]"
                >
                  <span className="text-white/90">Graphics</span>{' '}
                  <span className="text-white/35 font-normal">&amp;</span>{' '}
                  <span className="bg-gradient-to-r from-purple-300 via-fuchsia-200 to-cyan-200 bg-clip-text text-transparent">
                    Motion Designer
                  </span>
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 sm:mt-6 text-[15px] sm:text-[16.5px] text-white/70 max-w-xl leading-[1.65]"
            >
              Crafting high-impact commercial edits, motion systems, and broadcast visuals — elevated with modern human-led AI production workflows.
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3"
            >
              <button
                type="button"
                onClick={() => scrollToSection('creative-works')}
                className="pressable cursor-hot group min-h-[52px] pl-3 pr-7 py-2 rounded-full bg-white text-[#06060b] font-semibold text-[14.5px] flex items-center justify-center gap-3 shadow-[0_14px_38px_rgba(168,85,247,0.22)] hover:bg-purple-50"
              >
                <span className="w-9 h-9 rounded-full bg-[#06060b] text-white grid place-items-center group-hover:scale-105 transition-transform duration-200">
                  <ArrowUpRight size={16} />
                </span>
                <span>Explore My Work</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('showreel')}
                className="pressable cursor-hot min-h-[52px] px-7 rounded-full bg-white/[0.06] hover:bg-white/[0.11] text-white font-semibold text-[14.5px] border border-white/[0.14] hover:border-purple-400/45 flex items-center justify-center gap-2"
              >
                <Layers size={15} className="text-purple-300" />
                <span>Showreel &amp; Crafts</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="pressable cursor-hot hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-[13.5px] font-medium text-white/65 hover:text-white"
              >
                <span>Contact</span>
                <ArrowRight size={14} />
              </button>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.36 }}
              className="mt-8 sm:mt-10 pt-6 border-t border-white/[0.08] flex flex-wrap items-center gap-x-3 gap-y-2"
            >
              {tools.map((tool, i) => (
                <React.Fragment key={tool}>
                  {i > 0 && <span className="text-white/20 text-[10px] select-none">/</span>}
                  <span className="font-mono text-[10.5px] sm:text-[11px] tracking-[0.14em] uppercase text-white/55">
                    {tool}
                  </span>
                </React.Fragment>
              ))}
            </motion.div>
          </div>

          {/* RIGHT 6 COLS — Interactive 3D Spatial Post-Production & Motion Suite (Zero Videos!) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            style={prefersReducedMotion ? undefined : { y: heroStageY, scale: heroDeckScale }}
            transition={{ duration: 0.8, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative"
            onMouseEnter={() => setIsInteracting(true)}
            onMouseLeave={handleDeckLeave}
          >
            <div className="relative mx-auto max-w-[610px] lg:max-w-none hero-float-3d" style={{ perspective: '1400px' }}>
              <div
                ref={deckCardRef}
                onPointerMove={handleDeckMove}
                className="preserve-3d relative transition-transform duration-300 ease-out will-change-transform"
              >
                {/* Plane -1: Ambient Optical Halo Ring Behind Glass Console */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-4 rounded-[34px] opacity-75 blur-2xl transition-colors duration-500"
                  style={{
                    transform: 'translateZ(-26px)',
                    background: `radial-gradient(circle at 60% 35%, ${preset.accentGlow}, rgba(168,85,247,0.12) 48%, transparent 74%)`,
                  }}
                />

                {/* Plane +2: Top-Right Floating 3D Parallax Telemetry Pill */}
                <div
                  className="hidden sm:flex items-center gap-2.5 absolute -top-4 right-5 z-30 px-3.5 py-2 rounded-2xl bg-[#10121d]/92 backdrop-blur-xl border border-white/[0.15] shadow-[0_20px_45px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.14)] pointer-events-none"
                  style={{ transform: 'translateZ(54px)' }}
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
                  <div className="font-mono leading-tight">
                    <span className="block text-[10.5px] font-semibold text-white tracking-[0.14em] uppercase">
                      6+ Yrs Experience
                    </span>
                    <span className="block text-[9px] text-white/50 tracking-[0.16em] uppercase">
                      Broadcast &amp; Brand Ready
                    </span>
                  </div>
                </div>

                {/* Plane +3: Bottom-Left Floating 3D Parallax Mastering Pill */}
                <div
                  className="hidden sm:flex items-center gap-2.5 absolute -bottom-4 left-5 z-30 px-3.5 py-2 rounded-2xl bg-[#10121d]/92 backdrop-blur-xl border border-white/[0.15] shadow-[0_20px_45px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.14)] pointer-events-none"
                  style={{ transform: 'translateZ(42px)' }}
                >
                  <Aperture size={15} style={{ color: preset.accent }} />
                  <div className="font-mono leading-tight">
                    <span className="block text-[10px] font-semibold text-white tracking-[0.14em] uppercase">
                      Multi-Format Master
                    </span>
                    <span className="block text-[9px] text-white/50 tracking-[0.16em] uppercase">
                      16:9 · 9:16 · 1:1 · -14 LUFS
                    </span>
                  </div>
                </div>

                {/* Plane 0: Main Obsidian-Glass Director Workbench */}
                <div className="relative z-10 rounded-[24px] sm:rounded-[28px] bg-[#0a0b13]/95 border border-white/[0.13] p-3.5 sm:p-5 pb-5 sm:pb-6 shadow-[0_38px_100px_-22px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.11)] overflow-hidden">
                  <div
                    ref={glareRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 z-0"
                  />

                  <div className="relative z-10 space-y-3.5 sm:space-y-4">
                    {/* Top Console Switcher Bar */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/[0.08]">
                      <div role="tablist" aria-label="Director craft console modes" className="flex items-center gap-1 bg-white/[0.03] border border-white/[0.07] p-1 rounded-full">
                        {HERO_SUITE_PRESETS.map((m) => {
                          const active = suiteMode === m.id;
                          return (
                            <button
                              key={m.id}
                              type="button"
                              role="tab"
                              aria-selected={active}
                              onClick={() => setSuiteMode(m.id)}
                              className={`pressable relative px-2.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-[11.5px] font-medium transition-colors ${
                                active ? 'text-white' : 'text-white/50 hover:text-white/85'
                              }`}
                            >
                              {active && (
                                <motion.span
                                  layoutId="heroSuiteTabPill"
                                  className="absolute inset-0 rounded-full bg-white/[0.11] border border-white/[0.16] -z-10"
                                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                                />
                              )}
                              <span>{m.tab}</span>
                            </button>
                          );
                        })}
                      </div>

                      <div className="flex items-center gap-2 font-mono text-[10.5px] tracking-[0.16em] text-white/65 tabular-nums">
                        <span
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ backgroundColor: preset.accent, boxShadow: `0 0 8px ${preset.accent}` }}
                        />
                        <span>00:00:{playSec}:{playFrm}</span>
                      </div>
                    </div>

                    {/* Active Mode Telemetry Subheader */}
                    <div className="flex items-center justify-between gap-2 font-mono text-[9.5px] uppercase tracking-[0.2em] text-white/45">
                      <span className="truncate" style={{ color: preset.accent }}>
                        {preset.index} / 03 · {preset.badge}
                      </span>
                      <span className="hidden sm:inline text-white/35 flex-shrink-0">Scrub Timeline</span>
                    </div>

                    {/* Interactive Scrubbable 4-Track + Waveform NLE Master Timeline */}
                    <div
                      ref={timelineRef}
                      data-cursor="SCRUB"
                      onPointerDown={(e) => {
                        isScrubbingRef.current = true;
                        setIsInteracting(true);
                        scrubTimeline(e.clientX);
                      }}
                      onPointerMove={(e) => {
                        if (isScrubbingRef.current || e.pointerType === 'mouse') {
                          scrubTimeline(e.clientX);
                        }
                      }}
                      onPointerUp={() => {
                        isScrubbingRef.current = false;
                      }}
                      className="relative rounded-2xl bg-[#06070d] border border-white/[0.08] p-3 sm:p-3.5 cursor-ew-resize select-none overflow-hidden"
                    >
                      <div className="flex items-center justify-between font-mono text-[8.5px] text-white/30 tracking-[0.15em] pb-2 mb-2 border-b border-white/[0.05] tabular-nums">
                        <span>00:00</span>
                        <span>00:08</span>
                        <span>00:15</span>
                        <span>00:22</span>
                        <span>00:30</span>
                      </div>

                      <div className="space-y-1.5 relative">
                        {preset.tracks.map((tr) => (
                          <div key={tr.code + tr.name} className="flex items-center gap-2.5">
                            <span className="w-7 flex-shrink-0 font-mono text-[9px] font-semibold text-white/45 tracking-wider">
                              {tr.code}
                            </span>
                            <div className="relative flex-1 h-6 rounded-md bg-white/[0.025] border border-white/[0.04] overflow-hidden">
                              {tr.clips.map((clip) => {
                                const hit = playheadPct >= clip.start && playheadPct <= clip.start + clip.width;
                                return (
                                  <div
                                    key={clip.label}
                                    className="absolute top-0.5 bottom-0.5 rounded-[5px] px-2 flex items-center overflow-hidden transition-all duration-150"
                                    style={{
                                      left: `${clip.start}%`,
                                      width: `${clip.width}%`,
                                      backgroundColor: hit ? `${tr.color}30` : `${tr.color}16`,
                                      borderLeft: `2px solid ${tr.color}`,
                                      boxShadow: hit ? `inset 0 0 14px ${tr.color}35` : 'none',
                                    }}
                                  >
                                    <span
                                      className={`font-mono text-[9px] tracking-[0.06em] truncate transition-colors ${
                                        hit ? 'text-white font-semibold' : 'text-white/65'
                                      }`}
                                    >
                                      {clip.label}
                                    </span>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        ))}

                        {/* Stereo Waveform Lane */}
                        <div className="flex items-center gap-2.5 pt-0.5">
                          <span className="w-7 flex-shrink-0 font-mono text-[9px] font-semibold text-emerald-300/65 tracking-wider">
                            A1
                          </span>
                          <div className="flex-1 h-6 rounded-md bg-white/[0.02] border border-white/[0.04] px-1.5 flex items-center justify-between gap-[2px]">
                            {HERO_WAVE_BARS.map((amp, idx) => {
                              const barPct = (idx / HERO_WAVE_BARS.length) * 100;
                              const dist = Math.abs(barPct - playheadPct);
                              const near = dist < 9;
                              const passed = barPct <= playheadPct;
                              return (
                                <span
                                  key={idx}
                                  className="flex-1 rounded-full transition-all duration-150"
                                  style={{
                                    height: `${Math.max(18, Math.round(amp * (near ? 96 : 74)))}%`,
                                    backgroundColor: near
                                      ? preset.accent
                                      : passed
                                        ? 'rgba(192, 132, 252, 0.55)'
                                        : 'rgba(255, 255, 255, 0.16)',
                                  }}
                                />
                              );
                            })}
                          </div>
                        </div>

                        {/* Glowing Laser Playhead */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute -top-2 bottom-0 w-[1.5px] z-20"
                          style={{
                            left: `calc(28px + (100% - 28px) * ${playheadPct / 100})`,
                            background: `linear-gradient(180deg, #ffffff 0%, ${preset.accent} 60%, rgba(34,211,238,0.8) 100%)`,
                            boxShadow: `0 0 12px ${preset.accent}`,
                          }}
                        >
                          <span
                            className="block w-2.5 h-2.5 -ml-[4px] -mt-0.5 rotate-45 rounded-[2px] bg-white"
                            style={{ boxShadow: `0 0 10px ${preset.accent}` }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Dual Precision Studio Instruments Row (Bezier Velocity Graph + Color/LUFS Scopes) */}
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                      <div className="sm:col-span-7 rounded-2xl bg-[#06070d] border border-white/[0.08] p-3 flex flex-col justify-between">
                        <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.16em] text-white/45 mb-1.5">
                          <span className="flex items-center gap-1.5 text-white/75">
                            <Activity size={11} style={{ color: preset.accent }} />
                            <span>Velocity Graph</span>
                          </span>
                          <span className="truncate max-w-[165px] text-white/40">{preset.curveLabel.split('·')[1]}</span>
                        </div>

                        <svg viewBox="0 0 220 92" className="w-full h-[76px] overflow-visible">
                          <defs>
                            <linearGradient id="heroCurveGrad" x1="0" y1="0" x2="1" y2="0">
                              <stop offset="0%" stopColor="#a855f7" />
                              <stop offset="100%" stopColor="#22d3ee" />
                            </linearGradient>
                            <linearGradient id="heroCurveArea" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor={preset.accent} stopOpacity="0.22" />
                              <stop offset="100%" stopColor={preset.accent} stopOpacity="0.0" />
                            </linearGradient>
                          </defs>
                          <line x1="14" y1="14" x2="206" y2="14" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                          <line x1="14" y1="46" x2="206" y2="46" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                          <line x1="14" y1="78" x2="206" y2="78" stroke="rgba(255,255,255,0.09)" />
                          <line x1="14" y1="78" x2={preset.p1[0]} y2={preset.p1[1]} stroke="rgba(192,132,252,0.38)" strokeWidth="1" />
                          <line x1="206" y1={preset.id === 'motion' ? 18 : 14} x2={preset.p2[0]} y2={preset.p2[1]} stroke="rgba(34,211,238,0.38)" strokeWidth="1" />
                          <path d={`${preset.curveSvg} L 206 78 L 14 78 Z`} fill="url(#heroCurveArea)" />
                          <path d={preset.curveSvg} fill="none" stroke="url(#heroCurveGrad)" strokeWidth="2.4" strokeLinecap="round" />
                          <circle cx={preset.p1[0]} cy={preset.p1[1]} r="2.8" fill="#c084fc" />
                          <circle cx={preset.p2[0]} cy={preset.p2[1]} r="2.8" fill="#22d3ee" />
                          <g transform={`translate(${kfX.toFixed(1)}, ${kfY.toFixed(1)}) rotate(45)`}>
                            <rect x="-4.2" y="-4.2" width="8.4" height="8.4" rx="1.5" fill="#ffffff" stroke={preset.accent} strokeWidth="1.8" />
                          </g>
                        </svg>
                      </div>

                      <div className="sm:col-span-5 rounded-2xl bg-[#06070d] border border-white/[0.08] p-3 flex flex-col justify-between">
                        <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.16em] text-white/45 mb-2">
                          <span className="text-white/75">Color &amp; Mix</span>
                          <span className="text-emerald-300/90 tabular-nums">-14.0 LUFS</span>
                        </div>

                        <div className="flex items-center justify-between gap-3 my-auto">
                          <div
                            className="relative w-14 h-14 rounded-full flex-shrink-0 p-[2px]"
                            style={{
                              background: 'conic-gradient(from 40deg, rgba(168,85,247,0.7), rgba(34,211,238,0.7), rgba(52,211,153,0.6), rgba(245,158,11,0.65), rgba(244,114,182,0.7), rgba(168,85,247,0.7))',
                            }}
                          >
                            <div className="w-full h-full rounded-full bg-[#07080f] flex items-center justify-center relative">
                              <span className="absolute inset-1.5 rounded-full border border-dashed border-white/15" />
                              <span className="w-6 h-px bg-white/15 absolute" />
                              <span className="h-6 w-px bg-white/15 absolute" />
                              <span
                                className="w-2 h-2 rounded-full transition-transform duration-300"
                                style={{
                                  backgroundColor: preset.accent,
                                  boxShadow: `0 0 8px ${preset.accent}`,
                                  transform: `translate(${Math.cos(tCurve * Math.PI * 2) * 5}px, ${Math.sin(tCurve * Math.PI * 2) * 4}px)`,
                                }}
                              />
                            </div>
                          </div>

                          <div className="flex-1 space-y-2">
                            {['L', 'R'].map((ch, cIdx) => {
                              const activeSegs = Math.min(
                                10,
                                Math.max(5, Math.round(6 + Math.sin(tCurve * Math.PI * 6 + cIdx * 1.1) * 2.6))
                              );
                              return (
                                <div key={ch} className="flex items-center gap-1.5">
                                  <span className="font-mono text-[8.5px] text-white/40 w-2.5">{ch}</span>
                                  <div className="flex-1 grid grid-cols-10 gap-[2px] h-2.5">
                                    {Array.from({ length: 10 }).map((_, sIdx) => {
                                      const on = sIdx < activeSegs;
                                      const segColor =
                                        sIdx >= 8 ? '#fbbf24' : sIdx >= 6 ? '#22d3ee' : '#34d399';
                                      return (
                                        <span
                                          key={sIdx}
                                          className="rounded-[1.5px] transition-opacity duration-100"
                                          style={{
                                            backgroundColor: on ? segColor : 'rgba(255,255,255,0.08)',
                                            opacity: on ? 0.92 : 0.45,
                                          }}
                                        />
                                      );
                                    })}
                                  </div>
                                </div>
                              );
                            })}
                            <p className="font-mono text-[8.5px] tracking-[0.15em] uppercase text-white/35 truncate pt-0.5">
                              {preset.spec.split('·')[0]} · ACES
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Subtle Scroll Cue — Desktop Only */}
      <div className="hidden lg:flex absolute bottom-5 left-1/2 -translate-x-1/2 items-center gap-3 pointer-events-none z-10">
        <span className="w-8 h-px bg-gradient-to-r from-transparent to-white/25" />
        <span className="font-mono text-[9.5px] uppercase tracking-[0.34em] text-white/40">Scroll to Explore</span>
        <span className="w-8 h-px bg-gradient-to-l from-transparent to-white/25" />
      </div>
    </section>
  );
};

// ─── EXPERIENCE & ABOUT SECTION (YOUTUBE IFRAME API PRESERVED INTACT) ───
const experiences = [
  {
    title: 'Video Editor & Motion Graphics Artist',
    company: 'Degree 360, Delhi',
    project: 'West Central Railway (WCR)',
    duration: 'May 2026 - Present',
    icon: <Film size={18} className="text-purple-300" />,
  },
  {
    title: 'Video Editor, Graphics & Motion Designer',
    company: 'Business Culture, Jabalpur',
    duration: '2023 - Present',
    icon: <Clapperboard size={18} className="text-purple-300" />,
  },
  {
    title: 'Social Media Manager',
    company: 'CIN News Network, Jabalpur',
    duration: 'Nov 2020 - Aug 2023',
    icon: <Radio size={18} className="text-purple-300" />,
  },
  {
    title: 'UI/UX & Graphic Designer',
    company: 'Cubedots India, Indore',
    duration: 'Jan 2019 - Jun 2020',
    icon: <PenTool size={18} className="text-purple-300" />,
  },
];

const About = () => {
  const playerRef = React.useRef<any>(null);
  const pauseTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  // Mobile gets the vertical short, desktop keeps the wide cut
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const aboutVideoId = isMobile ? 'X0a5TWVw5Ns' : 'HLwZQqF1xYE';

  useEffect(() => {
    const initPlayer = () => {
      if (playerRef.current) return;
      const playerId = isMobile ? 'about-bg-player' : 'about-bg-player-desktop';
      playerRef.current = new (window as any).YT.Player(playerId, {
        videoId: aboutVideoId,
        width: '100%',
        height: '100%',
        playerVars: {
          autoplay: 1, mute: 1, controls: 0, modestbranding: 1,
          rel: 0, showinfo: 0, playsinline: 1, disablekb: 1,
          iv_load_policy: 3, fs: 0,
        },
        events: {
          onStateChange: (e: any) => {
            if (e.data === 0) {
              pauseTimerRef.current = setTimeout(() => {
                playerRef.current?.playVideo();
              }, 20000);
            }
          },
        },
      });
    };

    if ((window as any).YT?.Player) {
      initPlayer();
    } else {
      const prev = (window as any).onYouTubeIframeAPIReady;
      (window as any).onYouTubeIframeAPIReady = () => { prev?.(); initPlayer(); };
      if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
        const s = document.createElement('script');
        s.src = 'https://www.youtube.com/iframe_api';
        document.head.appendChild(s);
      }
    }

    return () => {
      if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
      playerRef.current?.destroy();
      playerRef.current = null;
    };
  }, []);

  return (
    <section id="about" className="relative py-20 md:py-32 px-4 sm:px-6 overflow-hidden min-h-[600px] md:min-h-[760px] bg-[#050508] border-t border-white/[0.06]">
      {/* Full-bleed YouTube background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="md:hidden absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-full h-full" id="about-bg-player" />
        </div>
        <div className="hidden md:block absolute top-[65%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[130%] h-[130%] pointer-events-none">
          <div id="about-bg-player-desktop" className="w-full h-full" />
        </div>
      </div>

      {/* Readability overlays — masks YouTube HUD/title chrome cleanly */}
      <div className="absolute inset-0 bg-[#050508]/78 pointer-events-none" />
      <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#050508] via-[#050508]/85 to-transparent pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#050508] via-[#050508]/75 to-transparent pointer-events-none" />

      {/* Centered content */}
      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <span className="inline-flex items-center gap-3 font-mono text-purple-300/85 text-[10.5px] font-medium tracking-[0.28em] uppercase mb-4">
          <span className="w-7 h-px bg-purple-400/50 inline-block" />
          Who I Am
          <span className="w-7 h-px bg-purple-400/50 inline-block" />
        </span>

        <h2 className="font-display text-[clamp(2.1rem,6.5vw,4.25rem)] font-bold text-white mb-5 md:mb-6 leading-[1.0] tracking-tight">
          About{' '}
          <span className="bg-gradient-to-r from-purple-300 via-fuchsia-200 to-cyan-200 bg-clip-text text-transparent">
            Me
          </span>
        </h2>

        <p className="text-white/80 text-[15.5px] md:text-[17px] leading-[1.72] max-w-2xl mx-auto mb-12 md:mb-14">
          With <span className="text-white font-semibold">6+ years</span> of experience in video production, motion graphics, and digital design, I create compelling visual content that tells clear, memorable stories. Currently producing broadcast-grade video editing and dynamic motion visuals at <span className="text-white font-semibold">Degree 360, Delhi</span> for the{' '}
          <span className="text-cyan-300 font-medium">West Central Railway (WCR)</span> project, I combine hands-on editing craft with AI-assisted video workflows and motion design to deliver broadcast-quality results.
        </p>

        {/* Experience Timeline */}
        <span className="inline-flex items-center gap-3 font-mono text-purple-300/80 text-[10.5px] font-medium tracking-[0.28em] uppercase mb-5">
          <span className="w-7 h-px bg-purple-400/45 inline-block" />
          Experience
          <span className="w-7 h-px bg-purple-400/45 inline-block" />
        </span>

        <div className="flex flex-col gap-3 text-left">
          {experiences.map((card, i) => (
            <div
              key={card.company}
              className={`group flex flex-col sm:flex-row sm:items-center gap-3.5 px-4 sm:px-5 py-4 rounded-2xl border bg-[#090a11]/75 backdrop-blur-md transition-colors duration-200 ${
                i === 0
                  ? 'border-purple-400/35 hover:border-purple-400/55'
                  : 'border-white/[0.09] hover:border-white/[0.2]'
              }`}
            >
              <div className="flex items-start sm:items-center gap-3.5 flex-1 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-purple-500/12 border border-purple-400/25 flex items-center justify-center flex-shrink-0">
                  {card.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-white font-semibold text-[14.5px] sm:text-[15.5px] leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-[13.5px] mt-0.5 text-purple-200/90 font-medium">
                    {card.company}
                  </p>
                  {card.project && (
                    <p className="text-[12px] text-cyan-300/90 font-medium mt-0.5">
                      Project: {card.project}
                    </p>
                  )}
                </div>
              </div>
              <span className="font-mono text-[10.5px] text-white/55 tracking-wider uppercase sm:text-right flex-shrink-0 pl-[54px] sm:pl-0">
                {card.duration}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── SOFTWARE & TOOLS ───
const ToolIcon = ({ label, glow, children }: { label: string; glow: string; children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    className="flex flex-col items-center gap-3 cursor-default group"
  >
    <div
      className="w-[60px] h-[60px] sm:w-[86px] sm:h-[86px] rounded-[16px] sm:rounded-[22px] overflow-hidden relative flex-shrink-0 border border-white/[0.08] transition-transform duration-300 ease-out group-hover:-translate-y-1.5"
      style={{ boxShadow: `0 10px 26px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.04)` }}
      onMouseEnter={(e) => {
        if (window.matchMedia('(hover: hover)').matches) {
          e.currentTarget.style.boxShadow = `0 14px 34px ${glow}`;
        }
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = `0 10px 26px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.04)`;
      }}
    >
      {children}
    </div>
    <span className="text-[11px] sm:text-[12.5px] text-white/60 font-medium group-hover:text-white transition-colors duration-200 whitespace-nowrap">
      {label}
    </span>
  </motion.div>
);

const ToolsMarquee = () => (
  <section className="py-16 md:py-24 bg-[#050508] relative border-t border-white/[0.06]">
    <div className="max-w-5xl mx-auto px-4 sm:px-6">
      <div className="text-center mb-10 md:mb-14">
        <p className="font-mono text-[10.5px] tracking-[0.32em] uppercase text-purple-300/80 font-medium mb-3">
          My Toolkit
        </p>
        <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-white">
          Software &amp; Tools
        </h2>
        <p className="text-white/55 text-sm sm:text-[15px] mt-2">
          Industry-standard post-production and design software used daily.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-x-6 gap-y-7 sm:gap-10 md:gap-14 px-1 sm:px-0">
        <ToolIcon label="Premiere Pro" glow="rgba(153,120,255,0.32)">
          <svg viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <rect width="88" height="88" fill="url(#prGrad)" />
            <defs>
              <linearGradient id="prGrad" x1="0" y1="0" x2="88" y2="88" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#2a1f8c" /><stop offset="100%" stopColor="#0d0d3b" />
              </linearGradient>
            </defs>
            <text x="44" y="58" textAnchor="middle" fill="#9999ff" fontSize="32" fontWeight="900" fontFamily="'Adobe Clean', Arial, sans-serif" letterSpacing="-1">Pr</text>
          </svg>
        </ToolIcon>

        <ToolIcon label="After Effects" glow="rgba(120,100,255,0.32)">
          <svg viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <rect width="88" height="88" fill="url(#aeGrad)" />
            <defs>
              <linearGradient id="aeGrad" x1="0" y1="0" x2="88" y2="88" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#1c1464" /><stop offset="100%" stopColor="#09093a" />
              </linearGradient>
            </defs>
            <text x="44" y="58" textAnchor="middle" fill="#8f8fff" fontSize="32" fontWeight="900" fontFamily="'Adobe Clean', Arial, sans-serif" letterSpacing="-1">Ae</text>
          </svg>
        </ToolIcon>

        <ToolIcon label="Photoshop" glow="rgba(49,168,255,0.3)">
          <svg viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <rect width="88" height="88" fill="url(#psGrad)" />
            <defs>
              <linearGradient id="psGrad" x1="0" y1="0" x2="88" y2="88" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#001e36" /><stop offset="100%" stopColor="#00111f" />
              </linearGradient>
            </defs>
            <text x="44" y="58" textAnchor="middle" fill="#31a8ff" fontSize="32" fontWeight="900" fontFamily="'Adobe Clean', Arial, sans-serif" letterSpacing="-1">Ps</text>
          </svg>
        </ToolIcon>

        <ToolIcon label="Illustrator" glow="rgba(255,154,0,0.3)">
          <svg viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <rect width="88" height="88" fill="url(#aiGrad)" />
            <defs>
              <linearGradient id="aiGrad" x1="0" y1="0" x2="88" y2="88" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#2d1000" /><stop offset="100%" stopColor="#1a0800" />
              </linearGradient>
            </defs>
            <text x="44" y="58" textAnchor="middle" fill="#ff9a00" fontSize="32" fontWeight="900" fontFamily="'Adobe Clean', Arial, sans-serif" letterSpacing="-1">Ai</text>
          </svg>
        </ToolIcon>

        <ToolIcon label="OBS Studio" glow="rgba(120,120,190,0.28)">
          <svg viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <rect width="88" height="88" fill="#12121e" />
            <circle cx="44" cy="44" r="28" stroke="white" strokeWidth="3.5" fill="none" opacity="0.9" />
            <circle cx="44" cy="44" r="18" stroke="white" strokeWidth="2.5" fill="none" opacity="0.6" />
            <circle cx="44" cy="44" r="9" fill="white" opacity="0.95" />
            <circle cx="63" cy="25" r="4" fill="#cc4444" />
          </svg>
        </ToolIcon>

        <ToolIcon label="VS Code" glow="rgba(0,122,204,0.32)">
          <svg viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <rect width="88" height="88" fill="#111827" />
            <defs>
              <linearGradient id="vscGrad" x1="0" y1="0" x2="88" y2="88" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#2489ca" /><stop offset="100%" stopColor="#007acc" />
              </linearGradient>
            </defs>
            <g transform="translate(19.8, 19.8) scale(2.035)">
              <path
                d="M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z"
                fill="url(#vscGrad)"
              />
            </g>
          </svg>
        </ToolIcon>
      </div>
    </div>
  </section>
);

// ─── AI-POWERED CREATIVE STUDIO ("CREATIVE INTELLIGENCE. HUMAN DIRECTION.") ───
// Preserves strictly the 5 Pure AI Pillars with bespoke mode-morphing 3D studio artifacts
type StudioMode = 'visuals' | 'audio' | 'avatar' | 'automations' | 'agentic';

interface ModeData {
  id: StudioMode;
  index: string;
  label: string;
  shortLabel: string;
  category: string;
  stageTag: string;
  tagline: string;
  accentHex: number;
  accentCss: string;
  accentSoft: string;
  accentBorder: string;
  pipeline: [string, string, string];
  tools: string[];
  capabilities: { title: string; detail: string }[];
}

const studioModes: ModeData[] = [
  {
    id: 'visuals',
    index: '01',
    label: 'AI Image & Video',
    shortLabel: 'Image & Video',
    category: 'Generative Visuals',
    stageTag: 'NEURAL PROMPT-TO-VIDEO ENGINE',
    tagline: 'Human-directed multi-shot AI video, photoreal campaign visuals, and dynamic CGI worlds built for commercial finishing.',
    accentHex: 0x22d3ee,
    accentCss: '#22d3ee',
    accentSoft: 'rgba(34, 211, 238, 0.14)',
    accentBorder: 'rgba(34, 211, 238, 0.38)',
    pipeline: ['Creative Prompt', 'Multi-Model Synthesis', 'Editorial Grade'],
    tools: ['Seedance', 'Kling', 'Google Omni Flash', 'Runway', 'Midjourney'],
    capabilities: [
      { title: 'Multi-Shot Continuity', detail: 'Coherent pacing, framing rhythm, and scene-to-scene visual locks.' },
      { title: 'Keyframes & Concept Plates', detail: 'Photoreal hero imagery, lighting mood, and art-directed style frames.' },
      { title: 'Image-to-Video Motion', detail: 'Turning static hero concepts and products into fluid, grounded commercial motion.' },
      { title: 'Character & Brand Locks', detail: 'Consistent subjects and product geometry across multi-cut AI sequences.' },
    ],
  },
  {
    id: 'audio',
    index: '02',
    label: 'AI Music & Voice',
    shortLabel: 'Music & Voice',
    category: 'Neural Audio & Scoring',
    stageTag: 'MULTI-STEM HARMONIC CONSOLE',
    tagline: 'Expressive voice direction, custom mood-matched scores, and clean diegetic sound mixes tuned to broadcast loudness.',
    accentHex: 0xf59e0b,
    accentCss: '#f59e0b',
    accentSoft: 'rgba(245, 158, 11, 0.14)',
    accentBorder: 'rgba(245, 158, 11, 0.38)',
    pipeline: ['Script & Cadence', 'Neural Voice & Score', 'Broadcast Mix'],
    tools: ['ElevenLabs', 'Suno', 'Adobe Audition', 'Premiere Pro Sound'],
    capabilities: [
      { title: 'Expressive Voice Direction', detail: 'Natural breath, pause pacing, and regional pronunciation control.' },
      { title: 'Bespoke Background Scores', detail: 'Scene-tempo music beds shaped around edit beats and transitions.' },
      { title: 'Diegetic SFX & Foley', detail: 'Atmospheric room tone and synchronized sound accents that anchor cuts.' },
      { title: 'Broadcast Mastering', detail: 'Clean dialogue clarity and balanced -14 LUFS loudness for web and TV.' },
    ],
  },
  {
    id: 'avatar',
    index: '03',
    label: 'AI Avatar & Presenter',
    shortLabel: 'Avatar & Presenter',
    category: 'Digital Humans',
    stageTag: '3D BIOMETRIC VISEME RIG',
    tagline: 'Natural digital presenters with realistic eye movement, tight lip-sync, and scalable multilingual delivery.',
    accentHex: 0xf472b6,
    accentCss: '#f472b6',
    accentSoft: 'rgba(244, 114, 182, 0.14)',
    accentBorder: 'rgba(244, 114, 182, 0.38)',
    pipeline: ['Presenter Casting', 'Performance Lip-Sync', 'Composite Polish'],
    tools: ['Hedra', 'LivePortrait', 'OmniHuman', 'ElevenLabs'],
    capabilities: [
      { title: 'Natural Facial Cadence', detail: 'Authentic blinks, micro-expressions, and unforced eye contact.' },
      { title: 'Tight Multilingual Lip-Sync', detail: 'Frame-aligned mouth performance across Hindi and English tracks.' },
      { title: 'Scalable Explainer Delivery', detail: 'Fast studio-clean presenter videos without reshooting every update.' },
      { title: 'Series Visual Consistency', detail: 'Same presenter identity, framing, and lighting across full episodes.' },
    ],
  },
  {
    id: 'automations',
    index: '04',
    label: 'AI Editing Automations',
    shortLabel: 'Edit Automations',
    category: 'Smart Post-Production',
    stageTag: 'SMART RIPPLE & REFRAME ENGINE',
    tagline: 'Removing repetitive assembly bottlenecks — automated rough cuts, accurate transcription, and multi-aspect versioning.',
    accentHex: 0x34d399,
    accentCss: '#34d399',
    accentSoft: 'rgba(52, 211, 153, 0.14)',
    accentBorder: 'rgba(52, 211, 153, 0.38)',
    pipeline: ['Ingest & Sync', 'Automated Assembly', 'Human Final Cut'],
    tools: ['Automated Pipelines', 'Whisper AI', 'Smart Scene Detection', 'Auto-Captions'],
    capabilities: [
      { title: 'Rough-Cut Acceleration', detail: 'Automated silence trimming and filler removal to reach story cuts faster.' },
      { title: 'Precision Subtitles', detail: 'Word-accurate speech transcription and clean vertical reel captions.' },
      { title: 'Structured Media Ingest', detail: 'Batch footage sorting, clean asset naming, and scene boundary detection.' },
      { title: 'Multi-Format Delivery', detail: 'Smart reframing from 16:9 widescreen masters into 9:16 vertical cuts.' },
    ],
  },
  {
    id: 'agentic',
    index: '05',
    label: 'AI Agentic Workflows',
    shortLabel: 'Agentic Workflows',
    category: 'Creative Systems & QC',
    stageTag: 'ORCHESTRATED NODE PIPELINE',
    tagline: 'Connecting creative judgment with modern agent-assisted tools to research, structure, and verify repeatable studio workflows.',
    accentHex: 0xc084fc,
    accentCss: '#c084fc',
    accentSoft: 'rgba(192, 132, 252, 0.14)',
    accentBorder: 'rgba(192, 132, 252, 0.42)',
    pipeline: ['Creative Spec', 'Agent-Assisted Flow', 'Quality Control'],
    tools: ['VS Code', 'Cursor IDE', 'Autonomous Agents', 'Workflow Scripts'],
    capabilities: [
      { title: 'Structured Creative Systems', detail: 'Reusable prompt architecture and visual consistency rules per brand.' },
      { title: 'Custom Production Helpers', detail: 'Lightweight workflow utilities run directly inside VS Code and Cursor IDE.' },
      { title: 'Automated Quality Control', detail: 'Pre-delivery verification across audio levels, framing, and exports.' },
      { title: 'AI-to-Edit Bridge', detail: 'Smooth handoff between generative visual outputs and Premiere & After Effects.' },
    ],
  },
];

const modeIcons: Record<StudioMode, React.ReactNode> = {
  visuals: <Clapperboard size={15} />,
  audio: <AudioLines size={15} />,
  avatar: <ScanFace size={15} />,
  automations: <SlidersHorizontal size={15} />,
  agentic: <Workflow size={15} />,
};

const studioMarquee = [
  'Seedance', 'Kling', 'Google Omni Flash', 'Runway', 'ElevenLabs', 'Midjourney',
  'VS Code', 'Cursor IDE', 'Workflow Automation', 'Hedra', 'Suno', 'Whisper AI', 'LivePortrait', 'Autonomous Agents',
  'Seedance', 'Kling', 'Google Omni Flash', 'Runway', 'ElevenLabs', 'Midjourney',
  'VS Code', 'Cursor IDE', 'Workflow Automation', 'Hedra', 'Suno', 'Whisper AI', 'LivePortrait', 'Autonomous Agents',
];

// ─── BESPOKE INTERACTIVE LIVE STUDIO SIMULATORS (5 PLAYABLE INSTRUMENTS — ZERO LOW-POLY BALLS) ───

// 01 · AI IMAGE & VIDEO — Live WebGL2 Neural Diffusion-to-Cinema Video Synthesis Engine (Zero Camera HUD!)
const GEN_VIDEO_VERT = `#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID & 1) << 2), float((gl_VertexID & 2) << 1)) - 1.0;
  gl_Position = vec4(p, 0.0, 1.0);
}`;

const GEN_VIDEO_FRAG = `#version 300 es
precision highp float;
uniform vec2 u_res;
uniform float u_time;
uniform float u_scene;   // 0.0 = Product CGI & FOOH, 1.0 = Multi-Shot Ad Story, 2.0 = Kinetic VFX World
uniform float u_sweep;   // 0.0 -> 1.35 live denoising synthesis wavefront
uniform vec2 u_ptr;
out vec4 fragColor;

float h21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(h21(i), h21(i + vec2(1.0, 0.0)), u.x),
    mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  mat2 m = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    s += a * vnoise(p);
    p = m * p * 2.02 + vec2(7.1, 3.4);
    a *= 0.5;
  }
  return s;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  vec2 p = (gl_FragCoord.xy - 0.5 * u_res) / u_res.y;
  vec2 q = p - u_ptr * 0.06;

  // Dynamic AI synthesis palette per generative concept
  vec3 bgCol = u_scene < 0.5 ? vec3(0.02, 0.025, 0.055) : (u_scene < 1.5 ? vec3(0.04, 0.02, 0.045) : vec3(0.015, 0.03, 0.05));
  vec3 c1    = u_scene < 0.5 ? vec3(0.14, 0.84, 0.96)   : (u_scene < 1.5 ? vec3(0.98, 0.62, 0.24)  : vec3(0.76, 0.34, 0.98));
  vec3 c2    = u_scene < 0.5 ? vec3(0.68, 0.32, 0.98)   : (u_scene < 1.5 ? vec3(0.92, 0.26, 0.56)  : vec3(0.16, 0.92, 0.72));

  // Synthesized Cinema World (flowing domain-warped liquid light & morphing hero energy sculpture)
  float t = u_time * 0.65;
  vec2 warp = vec2(fbm(q * 2.6 + vec2(t * 0.5, -t * 0.3)), fbm(q * 2.6 + vec2(-t * 0.4, t * 0.45)));
  float silk = fbm(q * 3.0 + warp * 1.45);

  vec3 synthCol = bgCol;
  synthCol += c1 * smoothstep(0.28, 0.85, silk) * 0.55;
  synthCol += c2 * smoothstep(0.35, 0.92, fbm(q * 2.1 - warp)) * 0.48;

  // Sculpted generative hero core (morphs silhouette across the 3 AI video presets)
  float morphAngle = atan(q.y, q.x);
  float lobes = u_scene < 0.5 ? 3.0 : (u_scene < 1.5 ? 2.0 : 5.0);
  float rTarget = 0.19 + 0.035 * sin(morphAngle * lobes + u_time * 1.6) + 0.02 * warp.x;
  float dist = length(q * vec2(0.92, 1.05));
  float coreShell = exp(-abs(dist - rTarget) * 26.0);
  float coreVolume = smoothstep(rTarget + 0.03, rTarget - 0.14, dist);
  synthCol += mix(c2, c1, 0.5 + 0.5 * sin(morphAngle + u_time)) * (coreShell * 0.95 + coreVolume * 0.42);

  // Flowing AI motion-trajectory ribbons across space
  for (int i = 0; i < 3; i++) {
    float fi = float(i) - 1.0;
    float curveY = sin(q.x * 3.4 + u_time * (1.1 + float(i) * 0.25) + fi * 1.4) * (0.14 + 0.04 * float(i)) + fi * 0.08;
    float rib = exp(-abs(q.y - curveY) * 42.0) * smoothstep(0.95, 0.1, abs(q.x));
    synthCol += mix(c1, vec3(1.0), 0.35) * rib * 0.65;
  }

  // Raw Latent Diffusion Quantum Grid (visible ahead of the denoising sweep wavefront!)
  vec2 cell = floor(gl_FragCoord.xy / 7.0);
  float latentNoise = h21(cell + floor(u_time * 14.0));
  float latentGrid = step(0.86, fract(gl_FragCoord.x / 14.0)) + step(0.86, fract(gl_FragCoord.y / 14.0));
  vec3 latentCol = bgCol * 0.9 + mix(c2, c1, latentNoise) * (0.14 + 0.38 * step(0.76, latentNoise)) + c1 * latentGrid * 0.05;

  // Sweeping Denoise Synthesis Wavefront (crystallizes latent noise -> photoreal motion!)
  float autoWave = fract(u_time * 0.11) * 1.6 - 0.3;
  float front = u_sweep < 1.25 ? u_sweep : autoWave;
  float mask = smoothstep(front + 0.06, front - 0.06, uv.x);
  // Keep mostly synthesized once manual sweep finishes, with subtle periodic re-scan beam
  float finalSynthMix = u_sweep < 1.25 ? mask : (1.0 - 0.55 * exp(-pow((uv.x - autoWave) * 6.5, 2.0)) * step(autoWave, uv.x));
  vec3 col = mix(latentCol, synthCol, clamp(finalSynthMix, 0.0, 1.0));

  // Luminous synthesis scanner laser beam
  float beamX = u_sweep < 1.25 ? u_sweep : autoWave;
  float beam = exp(-abs(uv.x - beamX) * 52.0);
  col += mix(c1, vec3(1.0), 0.55) * beam * 0.85;

  col = col / (1.0 + 0.32 * col);
  fragColor = vec4(clamp(pow(max(col, 0.0), vec3(0.9)), 0.0, 1.0), 1.0);
}`;

const VisualsCinemaSimulator = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [sceneIdx, setSceneIdx] = useState(0);
  const [workflowIdx, setWorkflowIdx] = useState(0);
  const [denoiseStep, setDenoiseStep] = useState(32);
  const stateRef = useRef({ scene: 0, sweep: 1.35 });

  const scenes = [
    {
      label: 'Product CGI & FOOH',
      engine: 'Google Omni Flash · Midjourney',
      prompt: '"Sculpted obsidian bottle emerging from liquid light ripples, grounded macro motion"',
      shots: ['01 · Keyframe Plate', '02 · Liquid Motion', '03 · Brand Reveal'],
    },
    {
      label: 'Multi-Shot Ad Story',
      engine: 'Seedance · Kling',
      prompt: '"Golden-hour commercial sequence with locked character identity across 3 dynamic cuts"',
      shots: ['01 · Wide Establish', '02 · Subject Action', '03 · Hero Payoff'],
    },
    {
      label: 'Kinetic VFX World',
      engine: 'Runway · Seedance',
      prompt: '"Volumetric neon energy ribbons wrapping bold 3D brand forms in atmospheric motion"',
      shots: ['01 · Style Seed', '02 · Vector Morph', '03 · Final Polish'],
    },
  ];

  const workflows = ['Prompt-to-Video', 'Image-to-Video', 'Character ID Lock'];

  const triggerSynthesis = (nextScene?: number) => {
    if (typeof nextScene === 'number') setSceneIdx(nextScene);
    stateRef.current.sweep = -0.08;
    setDenoiseStep(4);
  };

  useEffect(() => {
    stateRef.current.scene = sceneIdx;
  }, [sceneIdx]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'low-power' });
    if (!gl) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const compileShader = (type: number, src: string) => {
      const s = gl.createShader(type);
      if (!s) return null;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
    };
    const vs = compileShader(gl.VERTEX_SHADER, GEN_VIDEO_VERT);
    const fs = compileShader(gl.FRAGMENT_SHADER, GEN_VIDEO_FRAG);
    if (!vs || !fs) return;
    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;

    const uRes = gl.getUniformLocation(prog, 'u_res');
    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uScene = gl.getUniformLocation(prog, 'u_scene');
    const uSweep = gl.getUniformLocation(prog, 'u_sweep');
    const uPtr = gl.getUniformLocation(prog, 'u_ptr');

    let curScene = stateRef.current.scene;
    let ptrX = 0;
    let ptrY = 0;
    let targetPtrX = 0;
    let targetPtrY = 0;
    let onScreen = true;
    let stopped = false;
    let raf = 0;
    let elapsed = 0;
    let last = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };

    const tick = (now: number) => {
      raf = 0;
      const dt = Math.min(0.1, Math.max(0, (now - last) / 1000));
      last = now;
      if (!reduced.matches) elapsed += dt;

      if (stateRef.current.sweep < 1.3) {
        stateRef.current.sweep += dt * 0.95;
        const stepNow = Math.min(32, Math.max(1, Math.round((stateRef.current.sweep / 1.15) * 32)));
        setDenoiseStep(stepNow);
        if (stateRef.current.sweep >= 1.3) {
          stateRef.current.sweep = 1.35;
          setDenoiseStep(32);
        }
      }

      const k = 1 - Math.exp(-6.5 * dt);
      curScene += (stateRef.current.scene - curScene) * k;
      ptrX += (targetPtrX - ptrX) * k;
      ptrY += (targetPtrY - ptrY) * k;

      if (!gl.isContextLost()) {
        resize();
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.useProgram(prog);
        gl.uniform2f(uRes, canvas.width, canvas.height);
        gl.uniform1f(uTime, elapsed);
        gl.uniform1f(uScene, curScene);
        gl.uniform1f(uSweep, stateRef.current.sweep);
        gl.uniform2f(uPtr, ptrX, ptrY);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }

      if (!stopped && onScreen && !document.hidden) {
        raf = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const r = canvas.getBoundingClientRect();
      targetPtrX = ((e.clientX - r.left) / r.width - 0.5) * 2;
      targetPtrY = -((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    canvas.addEventListener('pointermove', onMove, { passive: true });

    const io = new IntersectionObserver((entries) => {
      onScreen = entries[entries.length - 1].isIntersecting;
      if (onScreen && !raf && !stopped) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    });
    io.observe(canvas);
    raf = requestAnimationFrame(tick);

    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
      canvas.removeEventListener('pointermove', onMove);
      io.disconnect();
    };
  }, []);

  const activeScene = scenes[sceneIdx];

  return (
    <div className="flex flex-col h-full justify-between">
      {/* Full-Height Live Neural Latent-to-Cinema Synthesis Stage (Zero Empty Black Space!) */}
      <div className="relative flex-1 min-h-[255px] sm:min-h-[295px] w-full overflow-hidden bg-[#060812]">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full block"
          style={{
            background: 'radial-gradient(circle at 50% 45%, rgba(34,211,238,0.22), rgba(168,85,247,0.16) 52%, #06070d 92%)',
          }}
        />

        {/* Generative AI Synthesis Telemetry & Live Multi-Shot Director Overlay */}
        <div className="pointer-events-none absolute inset-0 p-3.5 sm:p-4 flex flex-col justify-between">
          {/* Top AI Synthesis Status Row */}
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[9px] sm:text-[9.5px] tracking-[0.16em] uppercase">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md border border-cyan-400/30 text-cyan-200">
              <Sparkles size={11} className="text-cyan-300" />
              <span>DIFFUSION · {denoiseStep}/32 STEPS</span>
            </span>
            <span className="px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md border border-white/12 text-white/80">
              {workflows[workflowIdx]} · LOCKED
            </span>
          </div>

          {/* Center Multi-Shot Storyboard Continuity Strip */}
          <div className="my-auto py-2 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
            {activeScene.shots.map((shot, i) => (
              <div
                key={shot}
                className="px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-lg bg-black/55 backdrop-blur-md border border-white/14 flex items-center gap-1.5"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-300 flex-shrink-0" />
                <span className="font-mono text-[8px] sm:text-[9px] tracking-[0.11em] text-white/85 uppercase whitespace-nowrap">
                  {shot}
                </span>
                {i < 2 && <span className="text-cyan-300/50 text-[8.5px] ml-0.5">→</span>}
              </div>
            ))}
          </div>

          {/* Bottom Live Director Prompt Card */}
          <div className="rounded-xl bg-black/65 backdrop-blur-md border border-white/14 px-3 py-2.5">
            <div className="flex items-center justify-between gap-2 font-mono text-[8.5px] uppercase tracking-[0.18em] text-cyan-300/90 mb-1">
              <span>AI DIRECTOR PROMPT</span>
              <span className="text-white/55 truncate">{activeScene.engine}</span>
            </div>
            <p className="text-[11.5px] sm:text-[12px] text-white/90 leading-snug line-clamp-2 italic">
              {activeScene.prompt}
            </p>
          </div>
        </div>
      </div>

      {/* Interactive AI Video Concept & Synthesis Controls */}
      <div className="p-4 sm:p-5 bg-[#070810] border-t border-white/[0.07] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-white/45">AI Scene Preset</span>
          <div className="flex flex-wrap gap-1.5">
            {scenes.map((s, idx) => (
              <button
                key={s.label}
                type="button"
                onClick={() => triggerSynthesis(idx)}
                className={`pressable px-2.5 py-1 rounded-lg font-mono text-[10.5px] transition-colors border ${
                  sceneIdx === idx
                    ? 'bg-cyan-400/16 text-cyan-200 border-cyan-400/45'
                    : 'bg-white/[0.03] text-white/55 border-white/[0.08] hover:text-white'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {workflows.map((wf, idx) => (
              <button
                key={wf}
                type="button"
                onClick={() => {
                  setWorkflowIdx(idx);
                  triggerSynthesis();
                }}
                className={`pressable px-2.5 py-1 rounded-lg font-mono text-[10px] transition-colors border ${
                  workflowIdx === idx
                    ? 'bg-white/[0.11] text-white border-white/25'
                    : 'bg-white/[0.03] text-white/55 border-white/[0.08] hover:text-white'
                }`}
              >
                {wf}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => triggerSynthesis()}
            className="pressable inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-cyan-400/20 hover:bg-cyan-400/30 border border-cyan-400/45 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-cyan-100"
          >
            <Wand2 size={11} className="text-cyan-300" />
            <span>Synthesize</span>
          </button>
        </div>
      </div>
    </div>
  );
};

// 02 · AI MUSIC & VOICE — Live 60fps Canvas Multi-Stem Harmonic & Spectrum Mastering Console
const AudioMasteringSimulator = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [stems, setStems] = useState({ voice: true, score: true, foley: true, ambience: true });
  const [moodIdx, setMoodIdx] = useState(0);
  const stateRef = useRef({ stems, moodIdx });

  const moods = [
    { label: 'Warm Narrative', speed: 1.0, lufs: '-14.0 LUFS' },
    { label: 'High-Impact Ad', speed: 1.55, lufs: '-13.6 LUFS' },
    { label: 'Calm Documentary', speed: 0.68, lufs: '-14.4 LUFS' },
  ];

  useEffect(() => {
    stateRef.current = { stems, moodIdx };
  }, [stems, moodIdx]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let onScreen = true;
    let stopped = false;
    let raf = 0;
    let t = 1.4;
    let last = performance.now();

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth || 420;
      const h = canvas.clientHeight || 250;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // Subtle studio decibel grid
      ctx.strokeStyle = 'rgba(255,255,255,0.045)';
      ctx.lineWidth = 1;
      for (let gy = 1; gy < 4; gy++) {
        const y = (h / 4) * gy;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      const midY = h * 0.52;
      const { stems: st, moodIdx: mIdx } = stateRef.current;
      const tempo = [1.0, 1.55, 0.68][mIdx] || 1.0;

      // Mirrored 40-bar frequency spectrum behind ribbons
      const barCount = 40;
      const gap = w / barCount;
      for (let i = 0; i < barCount; i++) {
        const nx = i / barCount;
        const env = Math.sin(nx * Math.PI);
        let amp = 0.08;
        if (st.voice) amp += Math.abs(Math.sin(t * 2.6 * tempo + i * 0.35)) * 0.38;
        if (st.score) amp += Math.abs(Math.cos(t * 1.7 * tempo - i * 0.22)) * 0.28;
        if (st.foley) amp += Math.abs(Math.sin(t * 4.2 * tempo + i * 0.7)) * 0.18;
        if (st.ambience) amp += 0.12;
        const bh = Math.max(4, amp * env * h * 0.68);
        const x = i * gap + gap * 0.22;
        const grad = ctx.createLinearGradient(0, midY - bh / 2, 0, midY + bh / 2);
        grad.addColorStop(0, 'rgba(251, 191, 36, 0.75)');
        grad.addColorStop(0.5, 'rgba(245, 158, 11, 0.28)');
        grad.addColorStop(1, 'rgba(244, 114, 182, 0.65)');
        ctx.fillStyle = grad;
        ctx.fillRect(x, midY - bh / 2, Math.max(2, gap * 0.52), bh);
      }

      // 4 Color-Coded Harmonic Stem Ribbons
      const layers = [
        { on: st.voice, color: '#fbbf24', freq: 2.3, speed: 2.5 * tempo, amp: 38 },
        { on: st.score, color: '#f472b6', freq: 1.5, speed: -1.8 * tempo, amp: 28 },
        { on: st.foley, color: '#22d3ee', freq: 3.6, speed: 3.4 * tempo, amp: 19 },
        { on: st.ambience, color: '#c084fc', freq: 0.9, speed: 1.1 * tempo, amp: 15 },
      ];

      layers.forEach((layer) => {
        ctx.beginPath();
        ctx.strokeStyle = layer.on ? layer.color : 'rgba(255,255,255,0.08)';
        ctx.lineWidth = layer.on ? 2.1 : 1;
        for (let x = 0; x <= w; x += 4) {
          const u = x / w;
          const windowEnv = Math.sin(u * Math.PI);
          const a = layer.on ? layer.amp : 3;
          const y =
            midY +
            Math.sin(u * Math.PI * 2 * layer.freq + t * layer.speed) *
              Math.cos(u * Math.PI * 1.3 - t * 0.7) *
              a *
              windowEnv;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      });
    };

    const tick = (now: number) => {
      raf = 0;
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (!reduced.matches) t += dt;
      draw();
      if (!stopped && onScreen && !document.hidden) {
        raf = requestAnimationFrame(tick);
      }
    };

    const io = new IntersectionObserver((entries) => {
      onScreen = entries[entries.length - 1].isIntersecting;
      if (onScreen && !raf && !stopped) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    });
    io.observe(canvas);
    raf = requestAnimationFrame(tick);

    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  const stemList: { key: keyof typeof stems; label: string; color: string }[] = [
    { key: 'voice', label: 'Neural Voice', color: '#fbbf24' },
    { key: 'score', label: 'Cinema Score', color: '#f472b6' },
    { key: 'foley', label: 'Diegetic SFX', color: '#22d3ee' },
    { key: 'ambience', label: 'Room Tone', color: '#c084fc' },
  ];

  return (
    <div className="flex flex-col h-full justify-between">
      <div className="relative h-[240px] sm:h-[275px] w-full bg-[#06070d] overflow-hidden">
        <canvas ref={canvasRef} className="w-full h-full block" />
        <div className="pointer-events-none absolute top-3.5 inset-x-4 flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.18em] text-white/70">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-black/55 border border-white/10">
            <Volume2 size={11} className="text-amber-400" />
            <span>48kHz · 24-BIT MASTER</span>
          </span>
          <span className="px-2.5 py-0.5 rounded bg-amber-400/15 border border-amber-400/35 text-amber-300 tabular-nums">
            {moods[moodIdx].lufs}
          </span>
        </div>
      </div>

      <div className="p-4 sm:p-5 bg-[#070810] border-t border-white/[0.07] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-white/45">Toggle Stems</span>
          <div className="flex flex-wrap gap-1.5">
            {stemList.map((s) => {
              const on = stems[s.key];
              return (
                <button
                  key={s.key}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setStems((prev) => ({ ...prev, [s.key]: !prev[s.key] }))}
                  className={`pressable inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-mono text-[10.5px] border transition-all ${
                    on
                      ? 'bg-white/[0.09] text-white border-white/25'
                      : 'bg-white/[0.02] text-white/35 border-white/[0.06]'
                  }`}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full transition-opacity"
                    style={{ backgroundColor: s.color, opacity: on ? 1 : 0.25 }}
                  />
                  <span>{s.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-white/45">Voice Cadence</span>
          <div className="flex flex-wrap gap-1.5">
            {moods.map((m, idx) => (
              <button
                key={m.label}
                type="button"
                onClick={() => setMoodIdx(idx)}
                className={`pressable px-2.5 py-1 rounded-lg font-mono text-[10.5px] border transition-colors ${
                  moodIdx === idx
                    ? 'bg-amber-400/16 text-amber-200 border-amber-400/45'
                    : 'bg-white/[0.03] text-white/55 border-white/[0.08] hover:text-white'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// 03 · AI AVATAR & PRESENTER — Interactive Biometric Face-Mesh Constellation & Virtual Softbox Rig
const AvatarPresenterSimulator = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [langIdx, setLangIdx] = useState(0);
  const [lightIdx, setLightIdx] = useState(0);
  const stateRef = useRef({ langIdx, lightIdx });

  const tracks = [
    { label: 'Hindi Commercial', line: '"Har frame me asli kahani aur bharosa..."', sync: '99.6% VISEME LOCK' },
    { label: 'English Brand', line: '"Human-directed stories delivered at scale..."', sync: '99.8% VISEME LOCK' },
    { label: 'Hinglish Reel', line: '"Clean hook, natural eye-contact, zero reshoot..."', sync: '99.5% VISEME LOCK' },
  ];
  const lights = [
    { label: 'Dual Neon Rim', keyCol: '#f472b6', rimCol: '#22d3ee' },
    { label: 'Rembrandt Key', keyCol: '#fbbf24', rimCol: '#c084fc' },
    { label: 'Soft Studio', keyCol: '#e2e8f0', rimCol: '#f472b6' },
  ];

  useEffect(() => {
    stateRef.current = { langIdx, lightIdx };
  }, [langIdx, lightIdx]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let onScreen = true;
    let stopped = false;
    let raf = 0;
    let t = 0;
    let last = performance.now();
    let gazeX = 0;
    let gazeY = 0;
    let targetGazeX = 0;
    let targetGazeY = 0;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const r = canvas.getBoundingClientRect();
      targetGazeX = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
      targetGazeY = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
    };
    canvas.addEventListener('pointermove', onMove, { passive: true });

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth || 420;
      const h = canvas.clientHeight || 250;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h * 0.46;
      const lt = lights[stateRef.current.lightIdx] || lights[0];

      // Virtual studio key & rim softbox light washes
      const keyGrad = ctx.createRadialGradient(cx - 86, cy - 42, 6, cx - 56, cy - 20, 165);
      keyGrad.addColorStop(0, `${lt.keyCol}40`);
      keyGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = keyGrad;
      ctx.fillRect(0, 0, w, h);

      const rimGrad = ctx.createRadialGradient(cx + 88, cy + 16, 6, cx + 62, cy + 10, 160);
      rimGrad.addColorStop(0, `${lt.rimCol}38`);
      rimGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = rimGrad;
      ctx.fillRect(0, 0, w, h);

      // Precision optical HUD rings & degree ticks
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, 92, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = `${lt.keyCol}44`;
      ctx.beginPath();
      ctx.arc(cx, cy, 78, -0.65 + Math.sin(t * 0.6) * 0.2, 0.85 + Math.sin(t * 0.6) * 0.2);
      ctx.stroke();
      ctx.strokeStyle = `${lt.rimCol}44`;
      ctx.beginPath();
      ctx.arc(cx, cy, 78, Math.PI - 0.75 - Math.cos(t * 0.5) * 0.2, Math.PI + 0.75 - Math.cos(t * 0.5) * 0.2);
      ctx.stroke();

      // Subtle shoulders & neck studio silhouette base
      const shGrad = ctx.createLinearGradient(cx - 70, cy + 54, cx + 70, cy + 108);
      shGrad.addColorStop(0, `${lt.keyCol}26`);
      shGrad.addColorStop(0.5, 'rgba(255,255,255,0.05)');
      shGrad.addColorStop(1, `${lt.rimCol}26`);
      ctx.strokeStyle = shGrad;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(cx - 76, cy + 98);
      ctx.quadraticCurveTo(cx - 42, cy + 66, cx - 18, cy + 58);
      ctx.moveTo(cx + 18, cy + 58);
      ctx.quadraticCurveTo(cx + 42, cy + 66, cx + 76, cy + 98);
      ctx.stroke();

      // True 3D-projected geodesic biometric face lattice (Apple FaceID / Hedra Studio style)
      const yaw = gazeX * 0.34 + Math.sin(t * 0.85) * 0.14;
      const pitch = gazeY * 0.22 + Math.cos(t * 0.95) * 0.08;
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);

      const project3D = (x: number, y: number, z: number): [number, number, number] => {
        const x1 = x * cosY + z * sinY;
        const z1 = -x * sinY + z * cosY;
        const y2 = y * cosP - z1 * sinP;
        const z2 = y * sinP + z1 * cosP;
        const persp = 240 / (240 - z2);
        return [cx + x1 * persp, cy + y2 * persp, z2];
      };

      const cadenceSpeed = [6.4, 7.5, 8.3][stateRef.current.langIdx] || 6.6;
      const speakGate = Math.max(0, Math.sin(t * 1.4) * 1.15);
      const jawDrop = reduced.matches
        ? 2.2
        : 1.2 + Math.abs(Math.sin(t * cadenceSpeed) * Math.cos(t * 3.6)) * 7.5 * Math.min(1, speakGate + 0.25);

      // 3D parametric head lattice meridians & parallels
      const rows = 9;
      const cols = 11;
      const gridPts: [number, number, number][][] = [];
      for (let r = 0; r < rows; r++) {
        const v = r / (rows - 1); // 0 top crown -> 1 chin
        const phi = (v - 0.5) * Math.PI * 0.86;
        // Sculpted anatomical cranial + tapered jawline width profile
        const jawTaper = v > 0.55 ? 1 - (v - 0.55) * 0.72 : 1 - (0.55 - v) * 0.16;
        const radX = 44 * Math.cos(phi * 0.82) * jawTaper;
        const radZ = 46 * Math.cos(phi * 0.88) * (v > 0.6 ? 0.86 : 1);
        let y3 = Math.sin(phi) * 60;
        if (v > 0.74) y3 += jawDrop * ((v - 0.74) / 0.26) * 0.85;

        const rowArr: [number, number, number][] = [];
        for (let c = 0; c < cols; c++) {
          const u = (c / (cols - 1) - 0.5) * Math.PI * 0.96; // front hemisphere
          const noseRidge = Math.exp(-Math.pow(u * 4.2, 2)) * Math.exp(-Math.pow((v - 0.52) * 5.2, 2)) * 10;
          const x3 = Math.sin(u) * radX;
          const z3 = Math.cos(u) * radZ + noseRidge;
          rowArr.push(project3D(x3, y3, z3));
        }
        gridPts.push(rowArr);
      }

      // Draw horizontal & vertical 3D lattice curves
      ctx.lineWidth = 0.9;
      for (let r = 0; r < rows; r++) {
        ctx.strokeStyle = r === 4 ? `${lt.rimCol}66` : 'rgba(244, 114, 182, 0.22)';
        ctx.beginPath();
        for (let c = 0; c < cols; c++) {
          const [px, py] = gridPts[r][c];
          if (c === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
      for (let c = 0; c < cols; c++) {
        ctx.strokeStyle = c === 5 ? `${lt.keyCol}66` : 'rgba(34, 211, 238, 0.16)';
        ctx.beginPath();
        for (let r = 0; r < rows; r++) {
          const [px, py] = gridPts[r][c];
          if (r === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }

      // Luminous biometric vertex nodes + vertical laser scanline
      const scanY = cy + Math.sin(t * 1.45) * 56;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const [px, py] = gridPts[r][c];
          const nearScan = Math.abs(py - scanY) < 9;
          ctx.fillStyle = nearScan ? '#ffffff' : (r + c) % 2 === 0 ? lt.keyCol : lt.rimCol;
          ctx.globalAlpha = nearScan ? 0.95 : 0.48;
          ctx.beginPath();
          ctx.arc(px, py, nearScan ? 1.9 : 1.15, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      // Optical eye tracking nodes & speaking viseme aperture in 3D space
      const blinkCycle = t % 4.1;
      const blinkScale = blinkCycle > 3.9 ? Math.max(0.15, Math.abs(blinkCycle - 4.0) / 0.1) : 1;
      [-16, 16].forEach((ex) => {
        const [epx, epy] = project3D(ex, -10, 41);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.ellipse(epx, epy, 7.5, 3.6 * blinkScale, 0, 0, Math.PI * 2);
        ctx.stroke();
        if (blinkScale > 0.35) {
          ctx.fillStyle = lt.rimCol;
          ctx.beginPath();
          ctx.arc(epx + gazeX * 2, epy + gazeY * 1.2, 2.1, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // 3D Viseme Lip Contour
      const [mL, mLy] = project3D(-13, 25, 38);
      const [mR, mRy] = project3D(13, 25, 38);
      const [mTopX, mTopY] = project3D(0, 23 - jawDrop * 0.35, 43);
      const [mBotX, mBotY] = project3D(0, 26 + jawDrop * 0.95, 42);
      ctx.strokeStyle = lt.keyCol;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(mL, mLy);
      ctx.quadraticCurveTo(mTopX, mTopY, mR, mRy);
      ctx.quadraticCurveTo(mBotX, mBotY, mL, mLy);
      ctx.stroke();
    };

    const tick = (now: number) => {
      raf = 0;
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (!reduced.matches) t += dt;
      const k = 1 - Math.exp(-7 * dt);
      gazeX += (targetGazeX - gazeX) * k;
      gazeY += (targetGazeY - gazeY) * k;
      draw();
      if (!stopped && onScreen && !document.hidden) {
        raf = requestAnimationFrame(tick);
      }
    };

    const io = new IntersectionObserver((entries) => {
      onScreen = entries[entries.length - 1].isIntersecting;
      if (onScreen && !raf && !stopped) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    });
    io.observe(canvas);
    raf = requestAnimationFrame(tick);

    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
      canvas.removeEventListener('pointermove', onMove);
      io.disconnect();
    };
  }, []);

  return (
    <div className="flex flex-col h-full justify-between">
      <div className="relative h-[240px] sm:h-[275px] w-full bg-[#06070d] overflow-hidden">
        <canvas ref={canvasRef} className="w-full h-full block" />
        <div className="pointer-events-none absolute top-3.5 inset-x-4 flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.18em]">
          <span className="px-2.5 py-0.5 rounded bg-black/55 border border-white/10 text-white/75">
            GAZE &amp; BLINK RIG · LIVE
          </span>
          <span className="px-2.5 py-0.5 rounded bg-pink-500/15 border border-pink-400/35 text-pink-300">
            {tracks[langIdx].sync}
          </span>
        </div>
        <div className="pointer-events-none absolute bottom-3 inset-x-4 text-center">
          <span className="inline-block px-3 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/10 text-[11.5px] text-white/85 italic">
            {tracks[langIdx].line}
          </span>
        </div>
      </div>

      <div className="p-4 sm:p-5 bg-[#070810] border-t border-white/[0.07] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-white/45">Lip-Sync Track</span>
          <div className="flex flex-wrap gap-1.5">
            {tracks.map((tr, idx) => (
              <button
                key={tr.label}
                type="button"
                onClick={() => setLangIdx(idx)}
                className={`pressable px-2.5 py-1 rounded-lg font-mono text-[10.5px] border transition-colors ${
                  langIdx === idx
                    ? 'bg-pink-400/16 text-pink-200 border-pink-400/45'
                    : 'bg-white/[0.03] text-white/55 border-white/[0.08] hover:text-white'
                }`}
              >
                {tr.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-white/45">Studio Lighting</span>
          <div className="flex flex-wrap gap-1.5">
            {lights.map((l, idx) => (
              <button
                key={l.label}
                type="button"
                onClick={() => setLightIdx(idx)}
                className={`pressable inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-mono text-[10.5px] border transition-colors ${
                  lightIdx === idx
                    ? 'bg-white/[0.1] text-white border-white/25'
                    : 'bg-white/[0.03] text-white/55 border-white/[0.08] hover:text-white'
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: l.keyCol }} />
                <span>{l.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// 04 · AI EDITING AUTOMATIONS — Interactive Smart Silence Ripple & Multi-Aspect Auto-Reframe Stage
const AutomationsTimelineSimulator = () => {
  const [silenceCut, setSilenceCut] = useState(true);
  const [beatSnap, setBeatSnap] = useState(true);
  const [aspect, setAspect] = useState<'16:9' | '9:16' | '1:1'>('9:16');
  const [captionIdx, setCaptionIdx] = useState(0);

  const captions = ['STORY FIRST', 'BEAT LOCKED', 'CLEAN CUTS', 'READY TO SHIP'];

  useEffect(() => {
    const id = window.setInterval(() => {
      setCaptionIdx((c) => (c + 1) % captions.length);
    }, 1500);
    return () => window.clearInterval(id);
  }, []);

  const aspectDims: Record<'16:9' | '9:16' | '1:1', { w: number; h: number; label: string }> = {
    '16:9': { w: 196, h: 110, label: '16:9 WIDESCREEN MASTER' },
    '9:16': { w: 76, h: 132, label: '9:16 REEL AUTO-TRACK' },
    '1:1': { w: 118, h: 118, label: '1:1 CAMPAIGN FEED' },
  };

  const segments = [
    { id: 'c1', type: 'clip', label: 'Hook 01', w: 22 },
    { id: 's1', type: 'silence', label: 'Dead Air', w: 13 },
    { id: 'c2', type: 'clip', label: 'Core Story', w: 26 },
    { id: 's2', type: 'silence', label: 'Pause', w: 11 },
    { id: 'c3', type: 'clip', label: 'Payoff CTA', w: 24 },
  ];

  return (
    <div className="flex flex-col h-full justify-between">
      {/* Live Smart Reframe & Ripple Timeline Stage */}
      <div className="relative h-[240px] sm:h-[275px] w-full bg-[#06070d] p-4 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.18em]">
          <span className="text-white/65">{aspectDims[aspect].label}</span>
          <span className="px-2.5 py-0.5 rounded bg-emerald-400/15 border border-emerald-400/35 text-emerald-300 tabular-nums">
            {silenceCut ? '00:28 TIGHT CUT · -46% TIME' : '00:52 RAW INGEST'}
          </span>
        </div>

        {/* Animated Smart Subject-Tracking Crop Stage */}
        <div className="relative flex-1 my-2 rounded-xl bg-white/[0.02] border border-white/[0.06] flex items-center justify-center overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-35"
            style={{
              background: 'radial-gradient(circle at 50% 48%, rgba(52,211,153,0.22), rgba(34,211,238,0.08) 45%, transparent 72%)',
            }}
          />

          <motion.div
            animate={{ width: aspectDims[aspect].w, height: aspectDims[aspect].h }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            className="relative rounded-lg border-2 border-emerald-400/85 bg-emerald-400/[0.06] shadow-[0_0_28px_rgba(52,211,153,0.2)] flex flex-col items-center justify-between p-2"
          >
            <div className="w-full flex items-center justify-between font-mono text-[8px] text-emerald-200/80 uppercase">
              <span>AI LOCK</span>
              <span>{aspect}</span>
            </div>

            {/* Subject Focus Target */}
            <div className="w-6 h-6 rounded-full border border-dashed border-emerald-300/75 flex items-center justify-center">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-300" />
            </div>

            {/* Clean Zero-Punctuation 2-Word Reel Caption Pill */}
            <span className="px-2 py-0.5 rounded bg-black/75 border border-white/15 font-display text-[9.5px] font-bold tracking-wide text-white whitespace-nowrap">
              {captions[captionIdx]}
            </span>
          </motion.div>
        </div>

        {/* Live Ripple Assembly Strip */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-1 h-7 rounded-lg bg-white/[0.025] border border-white/[0.06] p-1 overflow-hidden">
            {segments.map((seg) => {
              if (seg.type === 'silence' && silenceCut) return null;
              const isSil = seg.type === 'silence';
              return (
                <motion.div
                  key={seg.id}
                  layout
                  transition={{ type: 'spring', stiffness: 300, damping: 26 }}
                  style={{ flex: seg.w }}
                  className={`h-full rounded px-2 flex items-center justify-between overflow-hidden font-mono text-[9px] ${
                    isSil
                      ? 'bg-rose-500/20 border border-dashed border-rose-400/50 text-rose-200'
                      : 'bg-emerald-400/20 border-l-2 border-emerald-400 text-emerald-100'
                  }`}
                >
                  <span className="truncate">{seg.label}</span>
                  {beatSnap && !isSil && <span className="w-1.5 h-1.5 rounded-full bg-amber-300 flex-shrink-0" />}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Interactive Automation Toggles & Aspect Selector */}
      <div className="p-4 sm:p-5 bg-[#070810] border-t border-white/[0.07] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-white/45">Smart Assembly</span>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              aria-pressed={silenceCut}
              onClick={() => setSilenceCut((v) => !v)}
              className={`pressable inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-mono text-[10.5px] border transition-colors ${
                silenceCut
                  ? 'bg-emerald-400/16 text-emerald-200 border-emerald-400/45'
                  : 'bg-white/[0.03] text-white/55 border-white/[0.08]'
              }`}
            >
              <Scissors size={11} />
              <span>Silence Ripple: {silenceCut ? 'ON' : 'OFF'}</span>
            </button>
            <button
              type="button"
              aria-pressed={beatSnap}
              onClick={() => setBeatSnap((v) => !v)}
              className={`pressable inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-mono text-[10.5px] border transition-colors ${
                beatSnap
                  ? 'bg-amber-400/15 text-amber-200 border-amber-400/40'
                  : 'bg-white/[0.03] text-white/55 border-white/[0.08]'
              }`}
            >
              <Zap size={11} />
              <span>Beat Snap</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-white/45">Target Aspect</span>
          <div className="flex gap-1.5">
            {(['16:9', '9:16', '1:1'] as const).map(( ratio ) => (
              <button
                key={ratio}
                type="button"
                onClick={() => setAspect(ratio)}
                className={`pressable px-3 py-1 rounded-lg font-mono text-[10.5px] border transition-colors ${
                  aspect === ratio
                    ? 'bg-white/[0.12] text-white border-white/30'
                    : 'bg-white/[0.03] text-white/55 border-white/[0.08] hover:text-white'
                }`}
              >
                {ratio}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// 05 · AI AGENTIC WORKFLOWS — Interactive Fiber-Optic Multi-Agent Creative Architecture Graph
interface AgentNodeSpec {
  id: number;
  code: string;
  title: string;
  role: string;
  check: string;
  x: number;
  y: number;
}

const AGENT_NODES: AgentNodeSpec[] = [
  { id: 0, code: '01', title: 'Brand Brief', role: 'Style & Identity Rules', check: 'Brand palette, pacing & reference locks loaded', x: 76, y: 58 },
  { id: 1, code: '02', title: 'Shot Architect', role: 'Prompt & Optics Plan', check: 'Multi-shot camera focal lengths & continuity mapped', x: 76, y: 182 },
  { id: 2, code: '03', title: 'Director Router', role: 'Human-Led Core Hub', check: 'Best visual & voice engines routed under human taste', x: 240, y: 120 },
  { id: 3, code: '04', title: 'Automated QC', role: 'Audio & Frame Gate', check: '-14.0 LUFS loudness, safe margins & zero-slop verified', x: 404, y: 62 },
  { id: 4, code: '05', title: 'NLE Master', role: 'Premiere & AE Bridge', check: 'Clean timeline handoff ready for final editorial polish', x: 404, y: 178 },
];

const AGENT_EDGES: { from: number; to: number; path: string }[] = [
  { from: 0, to: 2, path: 'M 124 58 C 175 58, 175 120, 194 120' },
  { from: 1, to: 2, path: 'M 124 182 C 175 182, 175 120, 194 120' },
  { from: 2, to: 3, path: 'M 286 120 C 335 120, 335 62, 356 62' },
  { from: 2, to: 4, path: 'M 286 120 C 335 120, 335 178, 356 178' },
];

const AgenticPipelineSimulator = () => {
  const [selectedNode, setSelectedNode] = useState<number>(2);
  const [runStep, setRunStep] = useState<number>(4);
  const [isRunning, setIsRunning] = useState(false);

  const triggerPipelineRun = () => {
    if (isRunning) return;
    setIsRunning(true);
    setRunStep(0);
    setSelectedNode(0);
    [1, 2, 3, 4].forEach((step, idx) => {
      window.setTimeout(() => {
        setRunStep(step);
        setSelectedNode(step);
        if (step === 4) setIsRunning(false);
      }, (idx + 1) * 420);
    });
  };

  const activeNode = AGENT_NODES[selectedNode] || AGENT_NODES[2];

  return (
    <div className="flex flex-col h-full justify-between">
      {/* Fiber-Optic Node Graph Stage */}
      <div
        className="relative h-[240px] sm:h-[275px] w-full bg-[#06070d] overflow-hidden flex items-center justify-center p-2"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 50%, rgba(192,132,252,0.14), transparent 65%), radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 20px 20px',
        }}
      >
        <div className="pointer-events-none absolute top-3.5 inset-x-3.5 flex items-center justify-between gap-2 font-mono text-[8.5px] sm:text-[9.5px] uppercase tracking-[0.16em] z-20">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-black/60 border border-white/10 text-white/75 whitespace-nowrap">
            <Cpu size={11} className="text-purple-300 flex-shrink-0" />
            <span>NODE GRAPH</span>
          </span>
          <span className="px-2 py-0.5 rounded bg-purple-500/15 border border-purple-400/35 text-purple-200 whitespace-nowrap">
            {isRunning ? `RUNNING 0${runStep + 1}...` : '5 / 5 VERIFIED'}
          </span>
        </div>

        <svg viewBox="0 0 480 240" className="w-full h-full max-h-[250px] select-none">
          <defs>
            <linearGradient id="conduitGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#c084fc" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.9" />
            </linearGradient>
          </defs>

          {/* Base Fiber Conduits + Animated Energy Pulses */}
          {AGENT_EDGES.map((edge, idx) => {
            const energized = runStep >= edge.to;
            return (
              <g key={idx}>
                <path d={edge.path} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
                <path
                  d={edge.path}
                  fill="none"
                  stroke="url(#conduitGrad)"
                  strokeWidth={energized ? '2.4' : '1.4'}
                  strokeDasharray="6 8"
                  opacity={energized ? 0.95 : 0.35}
                >
                  <animate attributeName="stroke-dashoffset" from="28" to="0" dur="1.1s" repeatCount="indefinite" />
                </path>
              </g>
            );
          })}

          {/* Interactive Obsidian-Glass Hardware Nodes */}
          {AGENT_NODES.map((node) => {
            const isSel = selectedNode === node.id;
            const isCore = node.id === 2;
            const passed = runStep >= node.id;
            const w = isCore ? 96 : 96;
            const h = isCore ? 56 : 48;
            return (
              <g
                key={node.id}
                transform={`translate(${node.x - w / 2}, ${node.y - h / 2})`}
                onClick={() => setSelectedNode(node.id)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={`Inspect node ${node.code} ${node.title}`}
              >
                {isSel && (
                  <rect
                    x="-4"
                    y="-4"
                    width={w + 8}
                    height={h + 8}
                    rx="15"
                    fill="none"
                    stroke="#c084fc"
                    strokeOpacity="0.5"
                    strokeWidth="1.5"
                  />
                )}
                <rect
                  width={w}
                  height={h}
                  rx="12"
                  fill={isCore ? '#171126' : '#0c0e18'}
                  stroke={isSel ? '#e9d5ff' : passed ? 'rgba(192,132,252,0.55)' : 'rgba(255,255,255,0.14)'}
                  strokeWidth={isSel ? '1.8' : '1.2'}
                />
                <circle
                  cx="13"
                  cy="15"
                  r="3.2"
                  fill={passed ? '#34d399' : '#c084fc'}
                />
                <text x="22" y="18" fill="rgba(255,255,255,0.5)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                  {node.code}
                </text>
                <text x="10" y={isCore ? '35' : '33'} fill="#ffffff" fontSize="10.2" fontWeight="600" fontFamily="Satoshi, sans-serif">
                  {node.title}
                </text>
                {isCore && (
                  <text x="10" y="47" fill="#c084fc" fontSize="7.8" fontFamily="JetBrains Mono, monospace">
                    HUMAN TASTE CORE
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Interactive Node Inspector & Live Cascade Trigger */}
      <div className="p-4 sm:p-5 bg-[#070810] border-t border-white/[0.07] space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-purple-300 mb-0.5">
              <CheckCircle2 size={12} className="text-emerald-400 flex-shrink-0" />
              <span className="truncate">
                Node {activeNode.code} · {activeNode.title} ({activeNode.role})
              </span>
            </div>
            <p className="text-[12.5px] text-white/70 leading-snug">{activeNode.check}</p>
          </div>

          <button
            type="button"
            onClick={triggerPipelineRun}
            className="pressable flex-shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 border border-purple-400/45 font-mono text-[10.5px] font-semibold text-purple-100 uppercase tracking-[0.12em]"
          >
            <Sparkles size={12} className="text-purple-300" />
            <span>{isRunning ? 'Running...' : 'Run Pipeline'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

const StudioInteractiveWorkbench = ({ activeMode }: { activeMode: StudioMode }) => {
  switch (activeMode) {
    case 'visuals':
      return <VisualsCinemaSimulator />;
    case 'audio':
      return <AudioMasteringSimulator />;
    case 'avatar':
      return <AvatarPresenterSimulator />;
    case 'automations':
      return <AutomationsTimelineSimulator />;
    case 'agentic':
      return <AgenticPipelineSimulator />;
  }
};

const AiToolsSection = () => {
  const [activeMode, setActiveMode] = useState<StudioMode>('visuals');
  const currentMode = studioModes.find((m) => m.id === activeMode) || studioModes[0];

  return (
    <section id="ai-studio" className="py-20 md:py-28 bg-[#050508] relative border-t border-white/[0.06] overflow-hidden">
      {/* Ambient Studio Top Wash dynamically tinted by active pillar */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[480px] pointer-events-none transition-all duration-700"
        style={{
          background: `radial-gradient(ellipse 62% 52% at 50% 0%, ${currentMode.accentSoft}, transparent 76%)`,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Editorial Header */}
        <div className="max-w-3xl mx-auto text-center mb-10 md:mb-12">
          <p className="font-mono text-[10.5px] tracking-[0.3em] uppercase text-purple-300/85 font-medium mb-3.5">
            AI-Powered Creative Studio
          </p>
          <h2 className="font-display text-[clamp(2.15rem,6vw,4.35rem)] font-bold text-white leading-[0.98] tracking-[-0.03em] mb-5">
            Creative Intelligence.{' '}
            <span className="block sm:inline bg-gradient-to-r from-purple-300 via-fuchsia-200 to-cyan-200 bg-clip-text text-transparent">
              Human Direction.
            </span>
          </h2>
          <p className="text-white/68 text-[15px] md:text-[16.5px] leading-[1.68] max-w-2xl mx-auto">
            I combine hands-on creative expertise with intelligent workflows to streamline production, explore visual ideas, and build more reliable creative systems. Technology expands the process while every editorial decision stays human-led.
          </p>
        </div>

        {/* Recessed Obsidian-Glass 5-Pillar Studio Dock — Zero Horizontal Scroll 2-Col Bento on Mobile, Centered Pill Dock on Desktop */}
        <div className="mb-8 md:mb-10 flex md:justify-center">
          <div
            role="tablist"
            aria-label="Creative Intelligence studio modes"
            className="grid grid-cols-2 md:flex md:flex-wrap md:justify-center gap-1.5 p-1.5 rounded-2xl md:rounded-full bg-[#0a0b13]/92 border border-white/[0.09] shadow-[0_18px_45px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.06)] w-full md:w-auto"
          >
            {studioModes.map((m, idx) => {
              const isActive = activeMode === m.id;
              const isLastOdd = idx === studioModes.length - 1;
              return (
                <button
                  key={m.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveMode(m.id)}
                  className={`pressable relative min-h-[44px] flex items-center justify-center md:justify-start gap-2 px-3 sm:px-5 py-2 rounded-xl md:rounded-full text-[12px] sm:text-[13px] font-medium transition-colors duration-200 ${
                    isLastOdd ? 'col-span-2 md:col-span-1' : ''
                  } ${isActive ? 'text-white' : 'text-white/60 hover:text-white bg-white/[0.02] md:bg-transparent'}`}
                >
                  <span className="font-mono text-[9.5px] sm:text-[10px] opacity-55 tabular-nums">{m.index}</span>
                  <span style={{ color: isActive ? m.accentCss : undefined }} className="transition-colors flex-shrink-0">
                    {modeIcons[m.id]}
                  </span>
                  <span className="md:hidden truncate">{m.shortLabel}</span>
                  <span className="hidden md:inline whitespace-nowrap">{m.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="aiStudioActivePill"
                      className="absolute inset-0 rounded-xl md:rounded-full border -z-10"
                      style={{
                        borderColor: m.accentBorder,
                        background: `linear-gradient(135deg, ${m.accentSoft}, rgba(255,255,255,0.06))`,
                        boxShadow: `0 0 26px ${m.accentSoft}`,
                      }}
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Flagship Interactive Creative Workbench (Left 6 Cols Live Simulator + Right 6 Cols Tactile Bento) */}
        <div
          className="rounded-[26px] sm:rounded-[32px] bg-[#090a12] border border-white/[0.11] overflow-hidden shadow-[0_36px_100px_-28px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.08)] transition-colors duration-500"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* LEFT 6 COLS — Bespoke Playable Studio Simulator + 3-Stage Human Flow */}
            <div className="lg:col-span-6 flex flex-col border-b lg:border-b-0 lg:border-r border-white/[0.08] bg-[#05060b]">
              {/* Simulator Top Hardware Bar */}
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.07] bg-[#080911] font-mono text-[10px] tracking-[0.2em] uppercase">
                <span className="flex items-center gap-2.5 text-white/80 min-w-0">
                  <span
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ backgroundColor: currentMode.accentCss, boxShadow: `0 0 10px ${currentMode.accentCss}` }}
                  />
                  <span className="truncate">{currentMode.index} / 05 · {currentMode.stageTag}</span>
                </span>
                <span
                  className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[9px] flex-shrink-0"
                  style={{
                    color: currentMode.accentCss,
                    borderColor: currentMode.accentBorder,
                    backgroundColor: currentMode.accentSoft,
                  }}
                >
                  Interactive Console
                </span>
              </div>

              {/* Bespoke Live Interactive Simulator Body */}
              <div className="flex-1">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeMode}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="h-full"
                  >
                    <StudioInteractiveWorkbench activeMode={activeMode} />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* 3-Step Human-in-the-Loop Production Chain */}
              <div className="px-4 sm:px-5 py-3.5 sm:py-4 border-t border-white/[0.07] bg-[#080a12]">
                <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
                  {currentMode.pipeline.map((step, idx) => (
                    <div
                      key={step}
                      className="rounded-xl bg-white/[0.025] border border-white/[0.06] px-2.5 sm:px-3 py-2 min-w-0"
                    >
                      <span
                        className="block font-mono text-[9px] sm:text-[9.5px] font-semibold tracking-[0.15em] uppercase mb-0.5 tabular-nums"
                        style={{ color: currentMode.accentCss }}
                      >
                        Step 0{idx + 1}
                      </span>
                      <span className="block text-[11px] sm:text-[12px] text-white/85 font-medium leading-tight">
                        {step}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT 6 COLS — High-Craft Tactile Capabilities Bento & Production Stack */}
            <div className="lg:col-span-6 p-6 sm:p-8 lg:p-9 flex flex-col justify-between bg-gradient-to-b from-[#0b0d17]/70 to-[#080910]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentMode.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-6 h-full flex flex-col justify-between"
                >
                  {/* Pillar Identity Header */}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                      <span
                        className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] font-semibold px-3 py-1 rounded-full border"
                        style={{
                          color: currentMode.accentCss,
                          backgroundColor: currentMode.accentSoft,
                          borderColor: currentMode.accentBorder,
                        }}
                      >
                        {modeIcons[currentMode.id]}
                        <span>{currentMode.category}</span>
                      </span>
                      <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-white/40">
                        Human-Directed Craft
                      </span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-[30px] font-bold text-white tracking-tight leading-tight">
                      {currentMode.label}
                    </h3>
                    <p className="text-white/70 text-[14.5px] sm:text-[15.5px] leading-[1.65] mt-2.5">
                      {currentMode.tagline}
                    </p>
                  </div>

                  {/* 2x2 Tactile Specular Micro-Bento Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {currentMode.capabilities.map((cap, i) => (
                      <div
                        key={cap.title}
                        className="group rounded-2xl p-4 bg-white/[0.028] hover:bg-white/[0.05] border border-white/[0.08] hover:border-white/[0.18] transition-all duration-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span
                            className="inline-flex items-center justify-center px-2 py-0.5 rounded-md font-mono text-[10px] font-semibold tabular-nums"
                            style={{
                              color: currentMode.accentCss,
                              backgroundColor: currentMode.accentSoft,
                            }}
                          >
                            0{i + 1}
                          </span>
                          <span
                            className="w-1.5 h-1.5 rounded-full opacity-40 group-hover:opacity-100 transition-opacity"
                            style={{ backgroundColor: currentMode.accentCss }}
                          />
                        </div>
                        <h4 className="font-display text-[14.5px] font-semibold text-white mb-1 leading-snug">
                          {cap.title}
                        </h4>
                        <p className="text-[12.5px] text-white/60 leading-relaxed">
                          {cap.detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Production Tool Dock & Live Work CTA */}
                  <div className="pt-4 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div>
                      <p className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-white/45 mb-2">
                        Primary Production Engines
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {currentMode.tools.map((tool) => (
                          <span
                            key={tool}
                            className="inline-flex items-center gap-1.5 text-[12px] font-medium text-white/88 bg-white/[0.045] border border-white/[0.11] px-3 py-1.5 rounded-xl"
                          >
                            <span
                              className="w-1.5 h-1.5 rounded-full"
                              style={{ backgroundColor: currentMode.accentCss }}
                            />
                            <span>{tool}</span>
                          </span>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => scrollToSection('creative-works')}
                      className="pressable cursor-hot inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/[0.07] hover:bg-white/[0.13] border border-white/[0.14] text-[12.5px] font-semibold text-white whitespace-nowrap self-start sm:self-end"
                    >
                      <span>See Shipped Work</span>
                      <ArrowUpRight size={14} style={{ color: currentMode.accentCss }} />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Clean Rolling AI Production Arsenal Marquee (mr-3 preserves seamless translate3d(-50%)) */}
        <div className="mt-12 relative overflow-hidden py-3">
          <div className="text-center mb-3.5">
            <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-white/40 font-medium">
              AI Production Arsenal
            </span>
          </div>
          <div className="absolute inset-y-0 left-0 w-20 sm:w-28 bg-gradient-to-r from-[#050508] to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-20 sm:w-28 bg-gradient-to-l from-[#050508] to-transparent z-10 pointer-events-none" />
          <div className="flex w-max animate-marquee" style={{ willChange: 'transform' }}>
            {studioMarquee.map((tool, i) => (
              <div
                key={i}
                className="flex-shrink-0 mr-3 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.08] text-white/70 text-[12.5px] font-medium whitespace-nowrap"
              >
                {tool}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── CLIENTS SECTION (LARGE WHITE LOGO CARDS PRESERVED PER OWNER PREFERENCE) ───
const clientLogos = [
  { name: 'Century Group', src: 'https://res.cloudinary.com/dijteej5k/image/upload/q_auto,f_auto/v1776608072/portfolio/social/Century_Group_logo_02.png' },
  { name: 'CIN News Network', src: 'https://res.cloudinary.com/dijteej5k/image/upload/q_auto,f_auto/v1776608073/portfolio/social/cinn.png' },
  { name: 'Cubedots', src: 'https://res.cloudinary.com/dijteej5k/image/upload/q_auto,f_auto/v1776608074/portfolio/social/cubedots.png' },
  { name: 'Dainik Bhaskar', src: 'https://res.cloudinary.com/dijteej5k/image/upload/q_auto,f_auto/v1776608075/portfolio/social/dainik-bhaskar-seeklogo.png' },
  { name: 'HCET', src: 'https://res.cloudinary.com/dijteej5k/image/upload/q_auto,f_auto/v1776608083/portfolio/social/HCET_copy.png' },
  { name: 'Hyundai', src: 'https://res.cloudinary.com/dijteej5k/image/upload/q_auto,f_auto/v1776608084/portfolio/social/Hyundai_Motor_Company_logo.svg.png' },
  { name: 'Inspire', src: 'https://res.cloudinary.com/dijteej5k/image/upload/q_auto,f_auto/v1776608087/portfolio/social/Inspire_copy.png' },
  { name: 'JK Lakshmi Cement', src: 'https://res.cloudinary.com/dijteej5k/image/upload/q_auto,f_auto/v1776608088/portfolio/social/jk_axmi_cement.png' },
  { name: 'Krishnashray', src: 'https://res.cloudinary.com/dijteej5k/image/upload/q_auto,f_auto/v1776608089/portfolio/social/Krishnashray.png' },
  { name: 'Dr. Paul', src: 'https://res.cloudinary.com/dijteej5k/image/upload/q_auto,f_auto/v1776608090/portfolio/social/logopaul.png' },
  { name: 'Nirmal Glasstech', src: 'https://res.cloudinary.com/dijteej5k/image/upload/q_auto,f_auto/v1776608091/portfolio/social/Nirma_Glass.png' },
  { name: 'South Avenue Mall', src: 'https://res.cloudinary.com/dijteej5k/image/upload/q_auto,f_auto/v1776608092/portfolio/social/Sam_Logo_1.png' },
  { name: 'Silk N Salt', src: 'https://res.cloudinary.com/dijteej5k/image/upload/q_auto,f_auto/v1776608094/portfolio/social/Silk_N_Salt.png' },
  { name: 'Udyam Realty', src: 'https://res.cloudinary.com/dijteej5k/image/upload/q_auto,f_auto/v1776608094/portfolio/social/Udyam_Realty_Logo.png' },
  { name: 'Vectus', src: 'https://res.cloudinary.com/dijteej5k/image/upload/q_auto,f_auto/v1776608096/portfolio/social/Vectus-Logo.png' },
  { name: 'West Central Railway', src: 'https://res.cloudinary.com/dijteej5k/image/upload/q_auto,f_auto/v1776608098/portfolio/social/wcr_logo.png' },
];

const _clDoubled1 = [...clientLogos.slice(0, 8), ...clientLogos.slice(0, 8)];
const _clDoubled2 = [...clientLogos.slice(8), ...clientLogos.slice(8)];

const ClientsSection = () => (
  <section className="py-16 md:py-24 bg-[#08090f] relative border-t border-white/[0.06] overflow-hidden">
    <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center mb-10 md:mb-14 relative z-10">
      <p className="font-mono text-[10.5px] tracking-[0.32em] uppercase text-purple-300/80 font-medium mb-3">
        Trusted By
      </p>
      <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-white">
        Brands I&apos;ve{' '}
        <span className="bg-gradient-to-r from-purple-300 via-fuchsia-200 to-cyan-200 bg-clip-text text-transparent">
          Worked With
        </span>
      </h2>
      <p className="text-white/55 text-sm sm:text-[15px] mt-2">
        Delivering visual campaigns across retail, real estate, railways, education, and media.
      </p>
    </div>

    <div className="relative">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-20 sm:w-40 z-10 bg-gradient-to-r from-[#08090f] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-20 sm:w-40 z-10 bg-gradient-to-l from-[#08090f] to-transparent" />

      <div className="flex flex-col gap-4 sm:gap-5">
        <div className="overflow-hidden">
          <div className="flex w-max animate-marquee" style={{ willChange: 'transform', animationDuration: '26s' }}>
            {_clDoubled1.map((c, i) => (
              <div
                key={i}
                className="relative flex-shrink-0 w-[142px] sm:w-[208px] h-[76px] sm:h-[108px] mr-3 sm:mr-5 bg-gradient-to-br from-white via-white to-gray-50/95 rounded-2xl px-4 sm:px-7 py-3 sm:py-5 ring-1 ring-black/[0.06] shadow-[0_6px_22px_rgba(0,0,0,0.28)] flex items-center justify-center transition-transform duration-300 ease-out hover:scale-[1.04]"
              >
                <img src={c.src} alt={c.name} className="max-w-full max-h-full object-contain" loading="lazy" draggable={false} />
              </div>
            ))}
          </div>
        </div>

        <div className="overflow-hidden">
          <div className="flex w-max animate-marquee-reverse" style={{ willChange: 'transform', animationDuration: '32s' }}>
            {_clDoubled2.map((c, i) => (
              <div
                key={i}
                className="relative flex-shrink-0 w-[142px] sm:w-[208px] h-[76px] sm:h-[108px] mr-3 sm:mr-5 bg-gradient-to-br from-white via-white to-gray-50/95 rounded-2xl px-4 sm:px-7 py-3 sm:py-5 ring-1 ring-black/[0.06] shadow-[0_6px_22px_rgba(0,0,0,0.28)] flex items-center justify-center transition-transform duration-300 ease-out hover:scale-[1.04]"
              >
                <img src={c.src} alt={c.name} className="max-w-full max-h-full object-contain" loading="lazy" draggable={false} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

// ─── EXPERTISE SECTION (8 AUTHENTIC PILLARS, COHESIVE EDITORIAL BENTO) ───
const serviceCards = [
  {
    icon: <Film size={20} />,
    title: 'Video Editing',
    tag: 'Video Production',
    desc: 'Raw footage shaped into compelling stories — precision cuts, color grading, and seamless pacing that holds attention.',
  },
  {
    icon: <Layers size={20} />,
    title: 'Motion Design & Animation',
    tag: 'Motion Graphics',
    desc: 'Dynamic animations, kinetic typography, and broadcast motion systems that give brands unmistakable energy.',
  },
  {
    icon: <Palette size={20} />,
    title: 'Graphics & Visual Design',
    tag: 'Design',
    desc: 'Bold campaign visuals, print collateral, and digital assets crafted in Photoshop and Illustrator with sharp hierarchy.',
  },
  {
    icon: <MonitorPlay size={20} />,
    title: 'Social Media Ads & Management',
    tag: 'Paid Media',
    desc: 'High-converting ad creatives paired with structured channel publishing — turning scrollers into engaged audiences.',
  },
  {
    icon: <Tv2 size={20} />,
    title: 'Live Media Broadcasting',
    tag: 'Live Production',
    desc: 'Multi-camera live streaming and studio broadcast direction for events, news segments, and digital platforms.',
  },
  {
    icon: <ImagePlay size={20} />,
    title: 'AI Image Generation',
    tag: 'Generative AI',
    desc: 'Photoreal campaign visuals, concept frames, and brand imagery directed with modern generative models.',
  },
  {
    icon: <Wand2 size={20} />,
    title: 'AI Video Generation',
    tag: 'Generative AI',
    desc: 'Commercial video production combining Seedance, Kling, Google Omni Flash, and Runway with editorial finishing.',
  },
  {
    icon: <Camera size={20} />,
    title: 'Camera Operation',
    tag: 'Cinematography',
    desc: 'On-set camera handling for shoots, corporate coverage, and events — bringing framing discipline to every take.',
  },
];

const ServicesSection = () => (
  <section id="services" className="py-16 md:py-24 bg-[#050508] relative border-t border-white/[0.06]">
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6">
      <div className="flex flex-col items-center text-center gap-3 mb-12">
        <p className="font-mono text-[10.5px] tracking-[0.32em] uppercase text-purple-300/80 font-medium">
          What I Do
        </p>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
          My{' '}
          <span className="bg-gradient-to-r from-purple-300 via-fuchsia-200 to-cyan-200 bg-clip-text text-transparent">
            Expertise
          </span>
        </h2>
        <p className="text-white/55 text-sm sm:text-[15px] max-w-md leading-relaxed">
          From concept to final master — crafted with editorial discipline and a relentless eye for visual impact.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 md:gap-4">
        {serviceCards.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.42, delay: (i % 4) * 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="h-full"
          >
            <TiltCard3D className="group h-full rounded-2xl p-5 md:p-6 border border-white/[0.08] bg-[#0a0b12] hover:border-purple-400/40 hover:bg-[#0d0e18] transition-colors duration-250 overflow-hidden">
              <div className="flex items-center justify-between mb-5">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-white/[0.04] border border-white/[0.09] text-purple-300 group-hover:border-purple-400/45 group-hover:text-white transition-colors">
                  {s.icon}
                </div>
                <span className="font-mono text-[11px] font-medium text-white/25 tabular-nums group-hover:text-purple-300/75 transition-colors">
                  0{i + 1}
                </span>
              </div>
              <span className="block font-mono text-[9.5px] uppercase tracking-[0.2em] text-white/45 mb-1.5">
                {s.tag}
              </span>
              <h3 className="font-display text-[15.5px] font-semibold text-white leading-snug mb-2">
                {s.title}
              </h3>
              <p className="text-[13px] text-white/58 leading-relaxed group-hover:text-white/75 transition-colors">
                {s.desc}
              </p>
            </TiltCard3D>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

function formatTimecode(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const total = Math.floor(sec);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

// ─── VIDEO & IMAGE OVERLAY PLAYERS (DEDICATED RESPONSIVE CINEMA BOX · ZERO CROP · ZERO CENTER OBSTRUCTION) ───
function getItemTag(item: WorkItem): string {
  return item.type === 'image' ? 'Graphics' : 'Video & Motion';
}

function VideoModal({
  item,
  onClose,
  onPrev,
  onNext,
}: {
  item: WorkItem;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}) {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const hasAdvancedRef = useRef(false);
  const captionsClearedRef = useRef(false);
  const lastPlayerStateRef = useRef<number>(-1);

  // Instant zero-jump aspect detection from verified table + live oEmbed auto-adjust fallback for any future video link
  const [isVertical, setIsVertical] = useState<boolean>(() => isNativeVerticalVideo(item));
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    hasAdvancedRef.current = false;
    captionsClearedRef.current = false;
    lastPlayerStateRef.current = -1;
    setIsVertical(isNativeVerticalVideo(item));
    setIframeLoaded(false);
    setHasStarted(false);
    setIsPlaying(true);
    setIsMuted(false);
    setCurrentTime(0);
    setDuration(0);

    if (!item.id) return;
    // Runtime oEmbed dimension check so even newly added future YouTube IDs auto-adjust 9:16 vs 16:9 accurately
    if (!VERIFIED_VERTICAL_IDS.has(item.id)) {
      let cancelled = false;
      fetch(`https://www.youtube.com/oembed?url=https://www.youtube.com/shorts/${item.id}&format=json`)
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (!cancelled && data && typeof data.width === 'number' && typeof data.height === 'number') {
            setIsVertical(data.height > data.width);
          }
        })
        .catch(() => {});
      return () => {
        cancelled = true;
      };
    }
  }, [item]);

  const sendIframeCommand = useCallback((func: string, args: any[] = []) => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    try {
      win.postMessage(JSON.stringify({ event: 'command', func, args, id: 1, channel: 'widget' }), '*');
    } catch {
      // ignore cross-origin postMessage race before load
    }
  }, []);

  const togglePlayPause = useCallback(() => {
    setIsPlaying((prev) => {
      const next = !prev;
      if (next) {
        sendIframeCommand('playVideo');
        setHasStarted(true);
      } else {
        sendIframeCommand('pauseVideo');
      }
      return next;
    });
  }, [sendIframeCommand]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      if (next) {
        sendIframeCommand('mute');
      } else {
        sendIframeCommand('unMute');
        sendIframeCommand('setVolume', [100]);
      }
      return next;
    });
  }, [sendIframeCommand]);

  const handleReplay = useCallback(() => {
    sendIframeCommand('seekTo', [0, true]);
    sendIframeCommand('playVideo');
    setCurrentTime(0);
    setIsPlaying(true);
    setHasStarted(true);
  }, [sendIframeCommand]);

  const handleSeek = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const nextTime = Number(e.target.value);
      setCurrentTime(nextTime);
      sendIframeCommand('seekTo', [nextTime, true]);
    },
    [sendIframeCommand],
  );

  // Direct high-speed postMessage telemetry & smart autoplay watchdog (zero YT.Player DOM mutation races)
  useEffect(() => {
    if (!item.id) return;

    const onMessage = (e: MessageEvent) => {
      if (e.source !== iframeRef.current?.contentWindow) return;
      try {
        const data = typeof e.data === 'string' ? JSON.parse(e.data) : e.data;
        if (!data) return;

        if (data.event === 'infoDelivery' && data.info) {
          const info = data.info;
          if (typeof info.currentTime === 'number' && Number.isFinite(info.currentTime)) {
            setCurrentTime(info.currentTime);
            if (info.currentTime > 0.04) {
              hasAdvancedRef.current = true;
              setHasStarted(true);
              if (!captionsClearedRef.current) {
                captionsClearedRef.current = true;
                sendIframeCommand('unloadModule', ['captions']);
                sendIframeCommand('unloadModule', ['cc']);
              }
            }
          }

          const dur =
            typeof info.duration === 'number' && info.duration > 0
              ? info.duration
              : typeof info.progressState?.duration === 'number' && info.progressState.duration > 0
                ? info.progressState.duration
                : 0;
          if (dur > 0) setDuration(dur);

          if (typeof info.muted === 'boolean') {
            setIsMuted(info.muted);
          }

          if (typeof info.playerState === 'number') {
            lastPlayerStateRef.current = info.playerState;
            if (info.playerState === 1) {
              hasAdvancedRef.current = true;
              setIsPlaying(true);
              setHasStarted(true);
              if (!captionsClearedRef.current) {
                captionsClearedRef.current = true;
                sendIframeCommand('unloadModule', ['captions']);
                sendIframeCommand('unloadModule', ['cc']);
              }
            } else if (info.playerState === 2) {
              setIsPlaying(false);
            } else if (info.playerState === 0) {
              // Clean loop replay so YouTube never drops an endscreen grid over the video
              sendIframeCommand('seekTo', [0, true]);
              sendIframeCommand('playVideo');
              setIsPlaying(true);
            }
          }
        }
      } catch {
        // ignore non-JSON postMessage payloads
      }
    };

    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [item.id, sendIframeCommand]);

  const handleIframeLoad = useCallback(() => {
    setIframeLoaded(true);
    const win = iframeRef.current?.contentWindow;
    if (win) {
      try {
        win.postMessage(JSON.stringify({ event: 'listening', id: 1, channel: 'widget' }), '*');
      } catch {
        // ignore
      }
    }
    // Only fall back to muted autoplay if a strict mobile WebView genuinely blocked autoplay (not merely buffering!)
    setTimeout(() => {
      if (
        !hasAdvancedRef.current &&
        lastPlayerStateRef.current !== 1 &&
        lastPlayerStateRef.current !== 3 &&
        iframeRef.current
      ) {
        sendIframeCommand('mute');
        sendIframeCommand('playVideo');
        setIsMuted(true);
        setHasStarted(true);
      }
    }, 2600);
  }, [sendIframeCommand]);

  // Keyboard shortcuts: Escape closes, Space toggles Play/Pause, Left/Right navigates videos
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === ' ' && document.activeElement?.tagName !== 'BUTTON' && document.activeElement?.tagName !== 'INPUT') {
        e.preventDefault();
        togglePlayPause();
      } else if (e.key === 'ArrowLeft' && onPrev) {
        onPrev();
      } else if (e.key === 'ArrowRight' && onNext) {
        onNext();
      }
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    document.body.classList.add('modal-open');
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      document.body.classList.remove('modal-open');
    };
  }, [onClose, onPrev, onNext, togglePlayPause]);

  const originParam = typeof window !== 'undefined' ? encodeURIComponent(window.location.origin) : '';
  const embedSrc = `https://www.youtube-nocookie.com/embed/${item.id}?autoplay=1&mute=0&controls=0&modestbranding=1&rel=0&playsinline=1&iv_load_policy=3&cc_load_policy=0&enablejsapi=1${
    originParam ? `&origin=${originParam}` : ''
  }`;

  // Maximized zero-crop responsive box geometry for both 9:16 Reels and 16:9 Films across Mobile & Desktop
  const stageWidthExpr = isVertical
    ? 'min(94vw, 465px, calc((100dvh - 152px) * 9 / 16))'
    : 'min(95vw, 1100px, calc((100dvh - 152px) * 16 / 9))';
  const chromeWidthExpr = isVertical
    ? 'max(min(94vw, 332px), min(94vw, 465px, calc((100dvh - 152px) * 9 / 16)))'
    : stageWidthExpr;

  const progressPct = duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={item.title || 'Video player'}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[10020] bg-black/92 backdrop-blur-xl flex flex-col items-center justify-center p-2.5 sm:p-5 select-none"
      onClick={onClose}
    >
      {/* Dedicated Responsive Cinema Overlay Box */}
      <motion.div
        initial={{ scale: 0.96, opacity: 0, y: 8 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.97, opacity: 0, y: 6 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        style={{ width: chromeWidthExpr }}
        className="flex flex-col items-center gap-2 sm:gap-2.5 max-h-[97dvh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* TOP BAR — Title, Aspect Badge, Prev/Next & Top Close Button (Zero Obstruction Over Video) */}
        <div className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-2xl bg-[#0c0e17]/95 border border-white/[0.12] shadow-[0_14px_34px_rgba(0,0,0,0.65)]">
          <div className="flex items-center gap-2 min-w-0">
            <span className="flex-shrink-0 px-2 py-0.5 rounded-md bg-purple-500/18 border border-purple-400/35 font-mono text-[9px] font-semibold uppercase tracking-[0.15em] text-purple-200">
              {isVertical ? '9:16 Reel' : '16:9 Film'}
            </span>
            <p className="text-white/90 font-medium text-[12px] sm:text-[13.5px] truncate">
              {item.title || 'Portfolio Video'}
            </p>
          </div>

          <div className="flex items-center gap-1.5 flex-shrink-0">
            {onPrev && (
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous video"
                className="pressable w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/[0.07] hover:bg-white/[0.16] border border-white/[0.12] flex items-center justify-center text-white/85 hover:text-white"
              >
                <ChevronLeft size={16} />
              </button>
            )}
            {onNext && (
              <button
                type="button"
                onClick={onNext}
                aria-label="Next video"
                className="pressable w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/[0.07] hover:bg-white/[0.16] border border-white/[0.12] flex items-center justify-center text-white/85 hover:text-white"
              >
                <ChevronRight size={16} />
              </button>
            )}
            <button
              id="player-close-btn"
              type="button"
              autoFocus
              onClick={onClose}
              aria-label="Close video player"
              className="pressable h-8 sm:h-9 px-3 sm:px-3.5 rounded-full bg-white/14 hover:bg-white text-white hover:text-[#06060b] border border-white/25 flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] transition-colors"
            >
              <X size={15} />
              <span className="hidden sm:inline">Close</span>
            </button>
          </div>
        </div>

        {/* PURE UNCROPPED VIDEO STAGE — pointer-events-none on iframe blocks YouTube hover HUD; transparent overlay toggles Play/Pause */}
        <div
          key={item.id}
          style={{
            width: stageWidthExpr,
            aspectRatio: isVertical ? '9 / 16' : '16 / 9',
          }}
          className="relative rounded-2xl overflow-hidden bg-[#05060b] border border-white/[0.13] shadow-[0_26px_80px_rgba(0,0,0,0.92)]"
        >
          {(!iframeLoaded || !hasStarted) && (
            <div className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] z-20 overflow-hidden bg-white/10">
              <div className="h-full w-1/2 bg-gradient-to-r from-purple-400 via-cyan-300 to-purple-400 animate-pulse" />
            </div>
          )}

          <iframe
            id="portfolio-active-video-iframe"
            ref={iframeRef}
            src={embedSrc}
            title={item.title || 'Portfolio Video'}
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
            allowFullScreen
            onLoad={handleIframeLoad}
            className={`pointer-events-none absolute inset-0 w-full h-full border-0 transition-opacity duration-300 ${
              iframeLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />

          <button
            type="button"
            aria-label={isPlaying ? 'Pause video' : 'Play video'}
            onClick={togglePlayPause}
            className="absolute inset-0 z-10 w-full h-full bg-transparent cursor-pointer focus:outline-none"
          />
        </div>

        {/* BOTTOM INTERACTIVE CONTROL BAR — Play/Pause, Scrub Timeline, Timecode, Mute, Replay & External Link */}
        <div className="w-full flex items-center gap-2 sm:gap-3 px-3 py-2.5 rounded-2xl bg-[#0c0e17]/95 border border-white/[0.12] shadow-[0_14px_34px_rgba(0,0,0,0.65)]">
          <button
            id="player-play-pause-btn"
            type="button"
            onClick={togglePlayPause}
            aria-label={isPlaying ? 'Pause' : 'Play'}
            className="pressable flex-shrink-0 h-9 px-3.5 rounded-full bg-white text-[#06060b] hover:bg-purple-100 font-semibold text-[12px] flex items-center justify-center gap-1.5 shadow-md"
          >
            {isPlaying ? (
              <>
                <Pause size={14} className="fill-current" />
                <span className="hidden sm:inline">Pause</span>
              </>
            ) : (
              <>
                <Play size={14} className="fill-current translate-x-[0.5px]" />
                <span className="hidden sm:inline">Play</span>
              </>
            )}
          </button>

          {/* Interactive Timeline Seek Scrub Bar */}
          <div className="flex-1 flex items-center gap-2 min-w-0">
            <div className="relative flex-1 h-5 flex items-center">
              <div className="w-full h-1.5 rounded-full bg-white/15 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-purple-400 to-cyan-300 transition-[width] duration-150"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <input
                type="range"
                min={0}
                max={duration > 0 ? duration : 100}
                step={0.1}
                value={duration > 0 ? Math.min(currentTime, duration) : 0}
                onChange={handleSeek}
                aria-label="Seek video timeline"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
            </div>
            <span
              id="player-timecode"
              className="flex-shrink-0 font-mono text-[10px] sm:text-[10.5px] text-white/70 tabular-nums"
            >
              {formatTimecode(currentTime)}
              {duration > 0 ? ` / ${formatTimecode(duration)}` : ''}
            </span>
          </div>

          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
            className={`pressable flex-shrink-0 h-8 sm:h-9 rounded-full border flex items-center justify-center gap-1 transition-colors ${
              isMuted
                ? 'px-2.5 bg-amber-400/18 border-amber-300/45 text-amber-200 hover:bg-amber-400/28'
                : 'w-8 sm:w-9 bg-white/[0.07] hover:bg-white/[0.15] border-white/[0.12] text-white/85 hover:text-white'
            }`}
          >
            {isMuted ? (
              <>
                <VolumeX size={14} />
                <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.08em]">Unmute</span>
              </>
            ) : (
              <Volume2 size={15} />
            )}
          </button>

          <button
            type="button"
            onClick={handleReplay}
            aria-label="Replay from start"
            title="Replay"
            className="pressable flex-shrink-0 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/[0.07] hover:bg-white/[0.15] border border-white/[0.12] flex items-center justify-center text-white/80 hover:text-white"
          >
            <RotateCcw size={14} />
          </button>

          <a
            href={
              isVertical
                ? `https://www.youtube.com/shorts/${item.id}`
                : `https://www.youtube.com/watch?v=${item.id}`
            }
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open on YouTube"
            title="Watch on YouTube"
            className="pressable flex-shrink-0 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/[0.05] hover:bg-white/[0.14] border border-white/[0.1] flex items-center justify-center text-white/65 hover:text-white"
          >
            <ExternalLink size={14} />
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ImageModal({
  src,
  title,
  onClose,
  onPrev,
  onNext,
}: {
  src: string;
  title?: string;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}) {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setZoomed(false);
  }, [src]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft' && onPrev) onPrev();
      else if (e.key === 'ArrowRight' && onNext) onNext();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    document.body.classList.add('modal-open');
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      document.body.classList.remove('modal-open');
    };
  }, [onClose, onPrev, onNext]);

  const displayTitle = title && title !== 'Creative Design' ? title : 'Brand Post & Creative Design';

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={displayTitle}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[10020] bg-black/92 backdrop-blur-xl flex flex-col items-center justify-center p-2.5 sm:p-5"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl flex flex-col items-center gap-2.5 max-h-[96dvh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Creative Bar with Prev/Next & Top Close Button */}
        <div className="w-full flex items-center justify-between gap-2 px-3.5 py-2 rounded-2xl bg-[#0c0e17]/95 border border-white/[0.12] shadow-[0_14px_34px_rgba(0,0,0,0.65)]">
          <div className="flex items-center gap-2 min-w-0">
            <span className="flex-shrink-0 px-2 py-0.5 rounded-md bg-pink-500/18 border border-pink-400/35 font-mono text-[9px] font-semibold uppercase tracking-[0.15em] text-pink-200">
              Graphics
            </span>
            <p className="text-white/90 font-medium text-[12px] sm:text-[13.5px] truncate">{displayTitle}</p>
          </div>

          <div className="flex items-center gap-1.5 flex-shrink-0">
            {onPrev && (
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous creative"
                className="pressable w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/[0.07] hover:bg-white/[0.16] border border-white/[0.12] flex items-center justify-center text-white/85 hover:text-white"
              >
                <ChevronLeft size={16} />
              </button>
            )}
            {onNext && (
              <button
                type="button"
                onClick={onNext}
                aria-label="Next creative"
                className="pressable w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/[0.07] hover:bg-white/[0.16] border border-white/[0.12] flex items-center justify-center text-white/85 hover:text-white"
              >
                <ChevronRight size={16} />
              </button>
            )}
            <button
              id="creative-close-btn"
              type="button"
              autoFocus
              onClick={onClose}
              aria-label="Close creative preview"
              className="pressable h-8 sm:h-9 px-3 sm:px-3.5 rounded-full bg-white/14 hover:bg-white text-white hover:text-[#06060b] border border-white/25 flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] transition-colors"
            >
              <X size={15} />
              <span className="hidden sm:inline">Close</span>
            </button>
          </div>
        </div>

        {/* High-Visibility Uncropped Creative Stage (Tap/Click to Zoom Detail) */}
        <div
          className={`relative w-full flex items-center justify-center rounded-2xl bg-[#07080f] border border-white/[0.11] p-2 sm:p-3 shadow-[0_26px_80px_rgba(0,0,0,0.92)] ${
            zoomed ? 'overflow-auto' : 'overflow-hidden'
          }`}
          style={{ maxHeight: 'calc(100dvh - 96px)' }}
        >
          <motion.img
            key={src}
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: zoomed ? 1.55 : 1, opacity: 1 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            src={src}
            alt={displayTitle}
            onClick={() => setZoomed((z) => !z)}
            className={`max-h-[calc(100dvh-120px)] max-w-full w-auto h-auto object-contain rounded-xl transition-transform ${
              zoomed ? 'cursor-zoom-out origin-top' : 'cursor-zoom-in'
            }`}
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </motion.div>
  );
}

// ─── VIDEO CARD (NATIVE FULL-HD PORTRAIT/LANDSCAPE THUMBNAIL + CENTER PLAY BUTTON -> OPENS OVERLAY BOX) ───
const VideoCard: React.FC<{
  item: WorkItem;
  onCardClick: (item: WorkItem) => void;
  eager?: boolean;
}> = ({ item, onCardClick, eager }) => {
  const isVertical = isNativeVerticalVideo(item);
  const [pillarboxedFallback, setPillarboxedFallback] = useState(false);

  const initialThumb =
    item.thumbnail ||
    (isVertical
      ? `https://i.ytimg.com/vi/${item.id}/oar2.jpg`
      : `https://i.ytimg.com/vi/${item.id}/maxresdefault.jpg`);

  const fallbackThumbnail = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    if (img.src.includes('oar2')) {
      setPillarboxedFallback(true);
      img.src = `https://i.ytimg.com/vi/${item.id}/hqdefault.jpg`;
    } else if (img.src.includes('maxresdefault') || img.src.includes('sddefault')) {
      if (isVertical) setPillarboxedFallback(true);
      img.src = `https://i.ytimg.com/vi/${item.id}/hqdefault.jpg`;
    } else if (img.src.includes('hqdefault')) {
      if (isVertical) setPillarboxedFallback(true);
      img.src = `https://i.ytimg.com/vi/${item.id}/mqdefault.jpg`;
    }
  };

  return (
    <button
      id={item.id ? `play-video-${item.id}` : undefined}
      type="button"
      data-cursor="PLAY"
      aria-label={`Play video: ${item.title}`}
      className="break-inside-avoid block w-full text-left cursor-pointer group"
      onClick={() => onCardClick(item)}
    >
      <div
        className={`relative overflow-hidden rounded-xl md:rounded-2xl bg-[#0c0d14] ${
          isVertical ? 'aspect-[9/16]' : 'aspect-video'
        } ring-1 ring-white/[0.08] transition-all duration-300 group-hover:ring-purple-400/40 group-hover:shadow-[0_18px_46px_rgba(0,0,0,0.72)]`}
      >
        <img
          src={initialThumb}
          onLoad={(e) => {
            const img = e.currentTarget;
            if (img.naturalWidth <= 120 && !img.src.includes('hqdefault') && !img.src.includes('mqdefault')) {
              if (isVertical) setPillarboxedFallback(true);
              img.src = `https://i.ytimg.com/vi/${item.id}/hqdefault.jpg`;
            } else if (isVertical && img.naturalWidth > img.naturalHeight) {
              setPillarboxedFallback(true);
            }
          }}
          onError={fallbackThumbnail}
          className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out ${
            isVertical && pillarboxedFallback
              ? 'scale-[1.35] origin-center group-hover:scale-[1.4]'
              : 'group-hover:scale-[1.04]'
          }`}
          alt={item.title || 'Portfolio video'}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/78 via-black/10 to-transparent pointer-events-none" />

        <span className="absolute top-2.5 left-2.5 z-20 px-2.5 py-[3px] rounded-full bg-black/60 backdrop-blur-sm font-mono text-[8.5px] sm:text-[9px] font-medium uppercase tracking-[0.14em] text-white/85 border border-white/[0.12] pointer-events-none">
          {getItemTag(item)}
        </span>

        {item.title && (
          <div className="absolute bottom-0 left-0 right-0 z-10 p-3.5 md:p-4 bg-gradient-to-t from-black/92 via-black/45 to-transparent">
            <p className="text-white text-[12.5px] md:text-[13.5px] font-semibold leading-snug drop-shadow-md line-clamp-2">
              {item.title}
            </p>
          </div>
        )}

        {/* Crisp Play Trigger in Card Mid — Disappears Completely Inside the Separate Overlay Player Box */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
          <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-black/60 backdrop-blur-md border border-white/35 flex items-center justify-center shadow-[0_8px_28px_rgba(0,0,0,0.6)] group-hover:bg-white group-hover:text-black group-hover:scale-105 text-white transition-all duration-250">
            <Play size={18} className="fill-current translate-x-[1.5px]" />
          </div>
        </div>
      </div>
    </button>
  );
};

// ─── CREATIVE WORKS GALLERY (CURATED REAL PORTFOLIO ARCHIVE — NO HARD NUMERIC CAPS) ───
const INITIAL_VISIBLE_COUNT = 24;

const CreativeWorks = ({
  onPlayVideo,
  onPreviewImage,
}: {
  onPlayVideo: (item: WorkItem) => void;
  onPreviewImage: (src: string, title?: string) => void;
}) => {
  const [activeCategory, setActiveCategory] = useState('All Work');
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);
  const [colCount, setColCount] = useState<number>(() => {
    if (typeof window === 'undefined') return 3;
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 640) return 2;
    return 1;
  });

  useEffect(() => {
    const updateCols = () => {
      const w = window.innerWidth;
      setColCount(w >= 1024 ? 3 : w >= 640 ? 2 : 1);
    };
    updateCols();
    window.addEventListener('resize', updateCols, { passive: true });
    return () => window.removeEventListener('resize', updateCols);
  }, []);

  const filtered = useMemo(
    () => (activeCategory === 'All Work' ? allWorks : allWorks.filter((item) => item.category === activeCategory)),
    [activeCategory],
  );

  const displayed = useMemo(() => filtered.slice(0, visibleCount), [filtered, visibleCount]);
  const remaining = filtered.length - displayed.length;

  // Row-first balanced masonry columns so the newest featured items (0, 1, 2) always occupy Row 1 left-to-right!
  const masonryCols = useMemo(() => {
    const cols: { item: WorkItem; index: number }[][] = Array.from({ length: colCount }, () => []);
    const heights = new Array(colCount).fill(0);
    displayed.forEach((item, index) => {
      let targetCol = 0;
      if (index < colCount) {
        targetCol = index;
      } else {
        for (let c = 1; c < colCount; c++) {
          if (heights[c] < heights[targetCol]) targetCol = c;
        }
      }
      cols[targetCol].push({ item, index });
      const weight = item.type === 'image' ? 1.18 : isNativeVerticalVideo(item) ? 1.78 : 0.62;
      heights[targetCol] += weight;
    });
    return cols;
  }, [displayed, colCount]);

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  };

  const renderWorkCard = (item: WorkItem, index: number) =>
    item.type === 'image' ? (
      <button
        id={`view-creative-${index}`}
        type="button"
        data-cursor="VIEW"
        aria-label={`View artwork: ${item.title}`}
        className="relative block w-full overflow-hidden rounded-2xl bg-[#0c0d14] ring-1 ring-white/[0.08] hover:ring-purple-400/40 cursor-pointer group text-left transition-all duration-300"
        onClick={() => item.src && onPreviewImage(item.src, item.title)}
      >
        <img
          src={item.src}
          alt={item.title}
          className="w-full h-auto object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          referrerPolicy="no-referrer"
          loading={index < 6 ? 'eager' : 'lazy'}
          decoding="async"
        />
        <span className="absolute top-2.5 left-2.5 z-20 px-2.5 py-[3px] rounded-full bg-black/60 backdrop-blur-sm font-mono text-[8.5px] sm:text-[9px] font-medium uppercase tracking-[0.14em] text-white/85 border border-white/[0.12] pointer-events-none">
          {getItemTag(item)}
        </span>
        <span className="sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-250 absolute top-2.5 right-2.5 z-20 w-8 h-8 rounded-full bg-black/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-white pointer-events-none">
          <Eye size={13.5} />
        </span>
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4">
          <p className="text-white text-[13px] font-semibold leading-snug drop-shadow-md">
            {item.title !== 'Creative Design' ? item.title : 'Inspect Creative'}
          </p>
        </div>
      </button>
    ) : (
      <VideoCard item={item} onCardClick={onPlayVideo} eager={index < 8} />
    );

  return (
    <section id="creative-works" className="py-18 md:py-24 px-4 sm:px-6 bg-[#050508] border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-5 mb-10 md:mb-12">
          <div>
            <p className="font-mono text-[10.5px] tracking-[0.32em] uppercase text-purple-300/80 font-medium mb-3">
              Portfolio Archive
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
              My{' '}
              <span className="bg-gradient-to-r from-purple-300 via-fuchsia-200 to-cyan-200 bg-clip-text text-transparent">
                Work
              </span>
            </h2>
            <p className="text-white/55 text-sm sm:text-[15px] mt-2 max-w-md leading-relaxed mx-auto">
              Selected commercial videos, railway PSAs, motion graphics, and brand design campaigns.
            </p>
          </div>

          {/* Filter pills (clean, without artificial count badges) */}
          <div className="flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter portfolio work">
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleCategoryChange(cat)}
                  className={`pressable min-h-[42px] px-5 py-2 rounded-full text-[13px] font-medium flex items-center gap-2 border ${
                    active
                      ? 'bg-white text-[#06060b] border-white shadow-[0_8px_24px_rgba(255,255,255,0.14)]'
                      : 'bg-white/[0.04] text-white/65 border-white/[0.09] hover:bg-white/[0.08] hover:text-white'
                  }`}
                >
                  <span>{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Row-First Balanced Masonry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 md:gap-4 items-start">
          {masonryCols.map((col, cIdx) => (
            <div key={cIdx} className="flex flex-col gap-3.5 md:gap-4 min-w-0">
              {col.map(({ item, index }) => (
                <div key={`${item.id || item.src}-${index}`}>{renderWorkCard(item, index)}</div>
              ))}
            </div>
          ))}
        </div>

        {/* Progressive Load Controls — Keeps Initial DOM Fast While Keeping Full Archive 1 Click Away */}
        {remaining > 0 && (
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setVisibleCount((c) => c + 24)}
              className="pressable cursor-hot min-h-[48px] px-7 rounded-full bg-white text-[#06060b] font-semibold text-[13.5px] hover:bg-purple-50"
            >
              Load More Work
            </button>
            <button
              type="button"
              onClick={() => setVisibleCount(filtered.length)}
              className="pressable cursor-hot min-h-[48px] px-6 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.12] text-white/80 hover:text-white font-medium text-[13.5px]"
            >
              View Full Archive
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

// ─── SHOWCASE TRIAD — 3 INTERACTIVE DISCIPLINE BANDS (EVERY CARD CLICKABLE!) ───
const ytThumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
const thumbFallback = (e: React.SyntheticEvent<HTMLImageElement>) => {
  const t = e.currentTarget;
  if (t.src.includes('maxresdefault') || t.src.includes('sddefault') || t.src.includes('oar2')) {
    const vidId = t.src.split('/vi/')[1]?.split('/')[0];
    if (vidId) t.src = `https://i.ytimg.com/vi/${vidId}/hqdefault.jpg`;
  }
};

type ShowItem = {
  kind: 'video' | 'image';
  id?: string;
  aspect?: 'vertical' | 'horizontal' | 'aspect-square';
  img: string;
  t: string;
  k: string;
};
type Tone = { glow: string; chip: string; grad: string };
type Band = {
  id: string;
  n: string;
  eyebrow: string;
  word1: string;
  word2: string;
  copy: string;
  tone: Tone;
  stats: [string, string][];
  items: ShowItem[];
  dir: 'left' | 'right';
};

const showcaseBands: Band[] = [
  {
    id: 'video-editing',
    n: '01',
    eyebrow: 'Cut · Grade · Pace',
    word1: 'Video',
    word2: 'Editing',
    copy: 'Raw footage authored into rhythm — precision cuts, cinematic colour, and sound design tuned so the viewer stays locked in.',
    tone: { glow: 'rgba(168,85,247,0.36)', chip: '#c084fc', grad: 'linear-gradient(90deg,#c084fc,#e879f9)' },
    stats: [['120+', 'Projects edited'], ['8M+', 'Views driven'], ['6+ yrs', 'Behind the cut']],
    dir: 'left',
    items: [
      { kind: 'video', id: 'vVpMa_8Bibg', aspect: 'vertical', img: 'https://i.ytimg.com/vi/vVpMa_8Bibg/oar2.jpg', t: 'WCR Achievement — West Central Railway', k: 'Railways' },
      { kind: 'video', id: 'XGcGeLDLZmQ', aspect: 'vertical', img: 'https://i.ytimg.com/vi/XGcGeLDLZmQ/oar2.jpg', t: 'WCR — Official Highlight Reel', k: 'Railways' },
      { kind: 'video', id: '6vH31i2EtS8', aspect: 'horizontal', img: ytThumb('6vH31i2EtS8'), t: 'Event Highlights — Cinematic Edit', k: 'Event Film' },
      { kind: 'video', id: 'aMfbbqBKJFk', aspect: 'horizontal', img: ytThumb('aMfbbqBKJFk'), t: 'Cinematic 4K Showreel', k: 'Showreel' },
      { kind: 'video', id: 'lGdFXT4YXNE', aspect: 'vertical', img: ytThumb('lGdFXT4YXNE'), t: 'Nakshatra — Launch Film', k: 'Real Estate' },
      { kind: 'video', id: 'NyyMRQHWfcE', aspect: 'horizontal', img: ytThumb('NyyMRQHWfcE'), t: 'Cinematic Ad Film', k: 'Advertising' },
      { kind: 'video', id: 'KK-4B8JKzBQ', aspect: 'horizontal', img: ytThumb('KK-4B8JKzBQ'), t: 'Krishnashray — Senior Living', k: 'Real Estate' },
      { kind: 'video', id: 'UVlZmflV9Kw', aspect: 'vertical', img: ytThumb('UVlZmflV9Kw'), t: 'WCR — Railway Safety PSA', k: 'Public Service' },
    ],
  },
  {
    id: 'graphic-design',
    n: '02',
    eyebrow: 'Type · Grid · Brand',
    word1: 'Graphic',
    word2: 'Design',
    copy: 'Posters, campaigns, and identity systems — disciplined grids, controlled palettes, and zero wasted pixels.',
    tone: { glow: 'rgba(236,72,153,0.36)', chip: '#f0abfc', grad: 'linear-gradient(90deg,#f0abfc,#fb7185)' },
    stats: [['300+', 'Creatives shipped'], ['40+', 'Brands served'], ['100%', 'On-brand']],
    dir: 'right',
    items: [
      { kind: 'image', img: 'https://res.cloudinary.com/dijteej5k/image/upload/q_auto,f_auto/v1776607927/MAR26_JKLC056_IPL_CAMP_MKV2B_OOH_ADPT_1-1_gwj2xs.jpg', t: 'JK Lakshmi — IPL Campaign', k: 'OOH' },
      { kind: 'image', img: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355393/portfolio/social/file_1.webp', t: 'Social Creative Set', k: 'Social' },
      { kind: 'image', img: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355439/portfolio/social/vectus.jpg', t: 'Vectus — Brand Post', k: 'Brand' },
      { kind: 'image', img: 'https://res.cloudinary.com/dijteej5k/image/upload/q_auto,f_auto/v1776355461/portfolio/social/Why_go_through_the_stress_of_building_from_scratchUdyam_Villas_bring_you_the_best_of_both_worlds.jpg', t: 'Udyam Villas — Brand Campaign', k: 'Campaign' },
      { kind: 'image', img: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355437/portfolio/social/new.webp', t: 'Festival Creative', k: 'Festive' },
      { kind: 'image', img: 'https://res.cloudinary.com/dijteej5k/image/upload/v1776355394/portfolio/social/file_2.webp', t: 'Identity System', k: 'Branding' },
    ],
  },
  {
    id: 'motion-design',
    n: '03',
    eyebrow: 'Keyframe · Kinetic · Flow',
    word1: 'Motion',
    word2: 'Design',
    copy: 'Title sequences, kinetic typography, and logo animations — every curve eased to give a brand its own pulse.',
    tone: { glow: 'rgba(34,211,238,0.36)', chip: '#67e8f9', grad: 'linear-gradient(90deg,#67e8f9,#818cf8)' },
    stats: [['90+', 'Animations'], ['24 FPS', 'Award · MAAC'], ['60fps', 'Broadcast polish']],
    dir: 'left',
    items: [
      { kind: 'video', id: 'hgdI993TCwE', aspect: 'vertical', img: ytThumb('hgdI993TCwE'), t: 'Krishnashray — Motion Graphics', k: 'Mograph' },
      { kind: 'video', id: 'ckqwp5DZ154', aspect: 'horizontal', img: 'https://i.ytimg.com/vi/ckqwp5DZ154/hqdefault.jpg', t: 'Motion Book Animation', k: '2D Animation' },
      { kind: 'video', id: 'TDVAYyk_rWU', aspect: 'vertical', img: ytThumb('TDVAYyk_rWU'), t: 'Brain Discovery — Explainer', k: 'Explainer' },
      { kind: 'video', id: '4ooLnEDfc1s', aspect: 'horizontal', img: ytThumb('4ooLnEDfc1s'), t: 'World Environment Day — PSA', k: 'Kinetic' },
      { kind: 'video', id: 'HygEDCPohh8', aspect: 'vertical', img: ytThumb('HygEDCPohh8'), t: 'Udyam Villa — Promo', k: 'Title Seq' },
      { kind: 'video', id: '85ahifvJFXo', aspect: 'vertical', img: ytThumb('85ahifvJFXo'), t: 'UCB — Brand Film', k: 'Logo Anim' },
    ],
  },
];

const ShowStrip = ({
  items,
  dir,
  glow,
  onSelectItem,
}: {
  items: ShowItem[];
  dir: 'left' | 'right';
  glow: string;
  onSelectItem: (item: ShowItem) => void;
}) => {
  const doubled = [...items, ...items];
  const offsets = ['0px', '20px', '10px', '26px'];
  const rots = ['-2.2deg', '1.8deg', '-1.1deg', '2.2deg'];

  return (
    <div
      className="overflow-hidden perspective -mx-4 sm:-mx-6 px-4 sm:px-6 strip-paused py-6"
      style={{
        WebkitMaskImage: 'linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)',
        maskImage: 'linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)',
      }}
    >
      <div
        className={`tilt-row flex w-max ${dir === 'left' ? 'animate-strip' : 'animate-strip-rev'}`}
        style={{ transform: 'rotateX(6deg) rotateZ(-0.6deg)', willChange: 'transform' }}
      >
        {doubled.map((it, i) => (
          <button
            key={i}
            type="button"
            data-cursor={it.kind === 'video' ? 'PLAY' : 'VIEW'}
            aria-label={`Open ${it.t}`}
            onClick={() => onSelectItem(it)}
            className="show-card cursor-hot mr-5 sm:mr-6 w-[160px] h-[226px] sm:w-[200px] sm:h-[282px] text-left cursor-pointer"
            style={{
              marginTop: offsets[i % 4],
              ['--rot' as any]: rots[i % 4],
              ['--glow' as any]: glow,
            }}
          >
            <img
              src={it.img}
              onError={it.img.includes('ytimg') ? thumbFallback : undefined}
              loading="eager"
              decoding="async"
              draggable={false}
              alt={it.t}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <span className="glare" aria-hidden="true" />
            <div className="absolute top-3 left-3 z-[3] px-2.5 py-[3px] rounded-full bg-black/55 backdrop-blur-sm border border-white/15">
              <span className="font-mono text-[8.5px] font-medium uppercase tracking-[0.15em] text-white/85">
                {it.k}
              </span>
            </div>
            {it.kind === 'video' && (
              <div className="absolute top-3 right-3 z-[3] w-7 h-7 rounded-full bg-black/55 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white">
                <Play size={11} className="fill-current translate-x-[0.5px]" />
              </div>
            )}
            <div className="absolute bottom-0 left-0 right-0 z-[3] p-3.5">
              <p className="text-white text-[13px] font-semibold leading-snug drop-shadow-md">
                {it.t}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

// ─── INTERACTIVE 3D CYLINDRICAL SHOWREEL RING (MOTIONSITES VANTE / SCROLLTIDE 3D CAROUSEL) ───
const ringFeaturedItems: ShowItem[] = [
  { kind: 'video', id: 'vVpMa_8Bibg', aspect: 'vertical', img: 'https://i.ytimg.com/vi/vVpMa_8Bibg/oar2.jpg', t: 'WCR Achievement — West Central Railway', k: 'Latest Reel' },
  { kind: 'video', id: 'aMfbbqBKJFk', aspect: 'horizontal', img: ytThumb('aMfbbqBKJFk'), t: 'Cinematic 4K Showreel', k: 'Showreel' },
  { kind: 'video', id: 'DxlG4S1B7jI', aspect: 'vertical', img: 'https://i.ytimg.com/vi/DxlG4S1B7jI/oar2.jpg', t: 'CGI AI Product Commercial', k: 'AI Commercial' },
  { kind: 'video', id: '6vH31i2EtS8', aspect: 'horizontal', img: ytThumb('6vH31i2EtS8'), t: 'Event Highlights — Cinematic Edit', k: 'Event Film' },
  { kind: 'image', img: 'https://res.cloudinary.com/dijteej5k/image/upload/q_auto,f_auto/v1776607927/MAR26_JKLC056_IPL_CAMP_MKV2B_OOH_ADPT_1-1_gwj2xs.jpg', t: 'JK Lakshmi — IPL Campaign', k: 'OOH Design' },
  { kind: 'video', id: 'XGcGeLDLZmQ', aspect: 'vertical', img: 'https://i.ytimg.com/vi/XGcGeLDLZmQ/oar2.jpg', t: 'WCR — Official Highlight Reel', k: 'Railways' },
  { kind: 'image', img: 'https://res.cloudinary.com/dijteej5k/image/upload/q_auto,f_auto/v1776355461/portfolio/social/Why_go_through_the_stress_of_building_from_scratchUdyam_Villas_bring_you_the_best_of_both_worlds.jpg', t: 'Udyam Villas — Campaign', k: 'Brand Design' },
  { kind: 'video', id: '4ooLnEDfc1s', aspect: 'horizontal', img: ytThumb('4ooLnEDfc1s'), t: 'World Environment Day 2026', k: 'Motion' },
];

const Showreel3DRing = ({ onSelectItem }: { onSelectItem: (item: ShowItem) => void }) => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const wheelRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isMobileViewport, setIsMobileViewport] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 768 : false,
  );

  const rotRef = useRef(0);
  const velRef = useRef(0);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const totalDragRef = useRef(0);
  const hoverPauseRef = useRef(false);

  useEffect(() => {
    const onResize = () => setIsMobileViewport(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const radius = isMobileViewport ? 245 : 440;
  const cardW = isMobileViewport ? 168 : 250;
  const cardH = isMobileViewport ? 228 : 326;
  const angleStep = 360 / ringFeaturedItems.length;

  useEffect(() => {
    const stage = stageRef.current;
    const wheel = wheelRef.current;
    if (!stage || !wheel) return;

    let raf = 0;
    let onScreen = false;
    let last = performance.now();

    const applyTransform = () => {
      wheel.style.transform = `translateZ(-${radius}px) rotateX(-4deg) rotateY(${rotRef.current}deg)`;
    };

    const tick = (now: number) => {
      raf = 0;
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;

      if (!isDraggingRef.current) {
        if (Math.abs(velRef.current) > 0.02) {
          rotRef.current += velRef.current;
          velRef.current *= Math.pow(0.93, dt * 60);
        } else if (!prefersReducedMotion && !hoverPauseRef.current) {
          rotRef.current -= dt * 7.5;
        }
      }
      applyTransform();
      if (onScreen && !document.hidden) {
        raf = requestAnimationFrame(tick);
      }
    };

    const io = new IntersectionObserver((entries) => {
      onScreen = entries[entries.length - 1].isIntersecting;
      cancelAnimationFrame(raf);
      if (onScreen) {
        last = performance.now();
        applyTransform();
        raf = requestAnimationFrame(tick);
      }
    });
    io.observe(stage);
    applyTransform();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [radius, prefersReducedMotion]);

  const onPointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    startXRef.current = e.clientX;
    totalDragRef.current = 0;
    velRef.current = 0;
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - startXRef.current;
    startXRef.current = e.clientX;
    totalDragRef.current += Math.abs(dx);
    const delta = dx * 0.28;
    velRef.current = delta;
    rotRef.current += delta;
  };

  const onPointerUp = () => {
    isDraggingRef.current = false;
  };

  const spinStep = (dir: number) => {
    velRef.current = dir * 4.4;
  };

  return (
    <div className="mb-20 md:mb-28">
      <div
        ref={stageRef}
        data-cursor="DRAG"
        style={{ perspective: '1300px', touchAction: 'pan-y' }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={() => {
          onPointerUp();
          hoverPauseRef.current = false;
        }}
        onPointerEnter={() => {
          hoverPauseRef.current = true;
        }}
        className="relative w-full h-[320px] sm:h-[420px] flex items-center justify-center overflow-hidden rounded-[26px] border border-white/[0.08] bg-[radial-gradient(ellipse_75%_65%_at_50%_45%,rgba(168,85,247,0.12),rgba(5,5,8,0.96)_72%)] cursor-grab active:cursor-grabbing select-none"
      >
        {/* Edge cinema fade */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-[#050508] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-[#050508] to-transparent z-10" />

        <div
          ref={wheelRef}
          className="relative w-0 h-0 preserve-3d will-change-transform"
        >
          {ringFeaturedItems.map((item, idx) => {
            const angle = idx * angleStep;
            return (
              <button
                key={`${item.t}-${idx}`}
                type="button"
                aria-label={`Open ${item.t}`}
                onClick={() => {
                  if (totalDragRef.current < 10) onSelectItem(item);
                }}
                className="group absolute rounded-2xl overflow-hidden bg-[#0c0d14] border border-white/[0.14] hover:border-purple-400/60 shadow-[0_24px_60px_rgba(0,0,0,0.85)] text-left transition-colors duration-250"
                style={{
                  width: `${cardW}px`,
                  height: `${cardH}px`,
                  left: `-${cardW / 2}px`,
                  top: `-${cardH / 2}px`,
                  transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
                  backfaceVisibility: 'hidden',
                }}
              >
                <img
                  src={item.img}
                  onError={item.img.includes('ytimg') ? thumbFallback : undefined}
                  alt={item.t}
                  draggable={false}
                  loading="eager"
                  className="w-full h-full object-cover pointer-events-none group-hover:scale-105 transition-transform duration-500"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                <span className="pointer-events-none absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-sm border border-white/15 font-mono text-[8.5px] uppercase tracking-[0.16em] text-white/85">
                  {item.k}
                </span>
                {item.kind === 'video' && (
                  <span className="pointer-events-none absolute top-3 right-3 w-7 h-7 rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center text-white">
                    <Play size={11} className="fill-current translate-x-[0.5px]" />
                  </span>
                )}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3.5 sm:p-4">
                  <p className="font-display text-white font-semibold text-[13px] sm:text-[15px] leading-snug line-clamp-2">
                    {item.t}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tactile 3D Ring Controls */}
      <div className="mt-4 flex items-center justify-between gap-4 px-1">
        <span className="font-mono text-[10px] tracking-[0.24em] uppercase text-white/45">
          Interactive 3D Reel Stage · Drag to Spin · Tap to Play
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => spinStep(1)}
            aria-label="Spin 3D reel left"
            className="pressable w-9 h-9 rounded-full bg-white/[0.05] hover:bg-white/[0.12] border border-white/[0.1] flex items-center justify-center text-white/80 hover:text-white"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            onClick={() => spinStep(-1)}
            aria-label="Spin 3D reel right"
            className="pressable w-9 h-9 rounded-full bg-white/[0.05] hover:bg-white/[0.12] border border-white/[0.1] flex items-center justify-center text-white/80 hover:text-white"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

const ShowcaseTriad = ({
  onPlayVideo,
  onPreviewImage,
}: {
  onPlayVideo: (item: WorkItem) => void;
  onPreviewImage: (src: string, title?: string) => void;
}) => {
  const handleSelect = (item: ShowItem) => {
    if (item.kind === 'video' && item.id) {
      onPlayVideo({
        id: item.id,
        title: item.t,
        category: 'Video & Motion',
        aspect: item.aspect || 'horizontal',
        thumbnail: item.img,
      });
    } else {
      onPreviewImage(item.img, item.t);
    }
  };

  return (
    <section id="showreel" className="relative overflow-hidden bg-[#050508] border-t border-white/[0.06] py-20 md:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_45%_at_50%_0%,rgba(168,85,247,0.07)_0%,transparent_70%)] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 md:mb-16">
          <p className="font-mono text-[10.5px] tracking-[0.34em] uppercase text-purple-300/80 font-medium mb-4">
            Showreel — Three Disciplines
          </p>
          <h2 className="font-display text-[clamp(2.25rem,7vw,4.9rem)] font-bold leading-[0.94] tracking-[-0.03em] text-white">
            Three crafts.
            <br />
            <span className="bg-gradient-to-r from-purple-300 via-fuchsia-200 to-cyan-200 bg-clip-text text-transparent">
              One obsession.
            </span>
          </h2>
          <p className="text-white/58 max-w-md mx-auto mt-5 text-[15px] leading-relaxed">
            Spin the 3D reel ring or click any card below to play cuts and inspect campaign artwork full-screen.
          </p>
        </div>

        {/* Interactive 3D Cylindrical Showreel Ring */}
        <Showreel3DRing onSelectItem={handleSelect} />

        <div className="space-y-24 md:space-y-32">
          {showcaseBands.map((b, idx) => (
            <motion.div
              key={b.id}
              id={b.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="scroll-mt-24"
            >
              <div
                className={`flex flex-col gap-5 mb-8 items-center text-center ${
                  idx % 2 ? 'md:items-end md:text-right' : 'md:items-start md:text-left'
                }`}
              >
                <div
                  className={`flex items-center gap-3 sm:gap-6 justify-center ${
                    idx % 2 ? 'md:flex-row-reverse md:justify-end' : 'md:justify-start'
                  }`}
                >
                  <span className="num3d font-display text-[clamp(2rem,5.5vw,4.5rem)] font-bold leading-none select-none flex-shrink-0">
                    {b.n}
                  </span>
                  <div className="min-w-0">
                    <p
                      className="font-mono text-[10px] tracking-[0.28em] uppercase mb-2 font-medium"
                      style={{ color: b.tone.chip }}
                    >
                      {b.eyebrow}
                    </p>
                    <h3 className="font-display text-[clamp(1.85rem,6vw,4.2rem)] font-bold leading-[0.92] tracking-[-0.03em] text-white">
                      {b.word1}{' '}
                      <span className="bg-clip-text text-transparent" style={{ backgroundImage: b.tone.grad }}>
                        {b.word2}.
                      </span>
                    </h3>
                  </div>
                </div>
                <p className={`text-white/62 text-[14.5px] sm:text-[15.5px] leading-relaxed max-w-lg ${idx % 2 ? 'md:ml-auto' : ''}`}>
                  {b.copy}
                </p>
                <div className={`flex flex-wrap gap-x-9 gap-y-3 justify-center ${idx % 2 ? 'md:justify-end' : 'md:justify-start'}`}>
                  {b.stats.map(([v, l], i) => (
                    <div key={i} className="flex flex-col">
                      <span className="font-display text-2xl sm:text-[1.9rem] font-bold leading-none text-white tabular-nums">
                        {v}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/45 mt-1.5">
                        {l}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <ShowStrip items={b.items} dir={b.dir} glow={b.tone.glow} onSelectItem={handleSelect} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── CONTACT & FOOTER ───
const Contact = () => {
  const contactCards = [
    {
      icon: <Mail size={22} />,
      title: 'Email',
      subtitle: 'Direct project inquiries.',
      value: 'borntoflyrj@gmail.com',
      href: 'mailto:borntoflyrj@gmail.com',
    },
    {
      icon: <Phone size={22} />,
      title: 'Phone',
      subtitle: 'Call or WhatsApp directly.',
      value: '+91 99936 81478',
      href: 'tel:+919993681478',
    },
    {
      icon: <MapPin size={22} />,
      title: 'Location',
      subtitle: 'Available across India & remote.',
      value: 'Jabalpur, Madhya Pradesh',
      href: null,
    },
  ];

  return (
    <section id="contact" className="relative py-20 md:py-28 bg-[#08090f] border-t border-white/[0.06] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_100%,rgba(168,85,247,0.09)_0%,transparent_70%)] pointer-events-none" />
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 md:mb-14">
          <p className="font-mono text-[10.5px] tracking-[0.32em] uppercase text-purple-300/80 font-medium mb-4">
            Get In Touch
          </p>
          <h2 className="font-display text-[clamp(2.15rem,6.5vw,4.4rem)] font-bold leading-[1.02] tracking-[-0.03em] text-white">
            Let&apos;s craft something{' '}
            <span className="bg-gradient-to-r from-purple-300 via-fuchsia-200 to-cyan-200 bg-clip-text text-transparent">
              unforgettable.
            </span>
          </h2>
          <p className="text-white/60 max-w-lg mx-auto mt-4 text-[15px]">
            Have a commercial film, brand campaign, or motion project in mind? Reach out directly.
          </p>
          <a
            href="mailto:borntoflyrj@gmail.com"
            className="pressable cursor-hot group inline-block mt-6 text-[clamp(1.1rem,3vw,1.55rem)] font-display font-medium text-white hover:text-purple-200 transition-colors"
          >
            borntoflyrj@gmail.com
            <span className="block h-[1.5px] mt-1 bg-gradient-to-r from-purple-400 to-cyan-300 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {contactCards.map((card) => {
            const Wrap: any = card.href ? 'a' : 'div';
            return (
              <TiltCard3D key={card.title} className="h-full rounded-2xl overflow-hidden">
                <Wrap
                  href={card.href || undefined}
                  className="pressable cursor-hot group relative h-full overflow-hidden rounded-2xl p-6 sm:p-7 border border-white/[0.09] bg-[#0b0c13] hover:border-purple-400/45 transition-colors duration-250 flex flex-col items-start gap-5"
                >
                  <div className="w-12 h-12 rounded-xl bg-purple-500/12 border border-purple-400/25 flex items-center justify-center text-purple-300 group-hover:text-white group-hover:border-purple-400/50 transition-colors">
                    {card.icon}
                  </div>
                  <div className="relative">
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/45 mb-1.5">
                      {card.title}
                    </p>
                    <p className="text-white font-semibold text-[15.5px] group-hover:text-purple-200 transition-colors break-all">
                      {card.value}
                    </p>
                    <p className="text-white/55 text-[12.5px] mt-1.5">{card.subtitle}</p>
                  </div>
                  {card.href && (
                    <ArrowUpRight
                      size={18}
                      className="absolute top-6 right-6 text-white/30 group-hover:text-purple-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    />
                  )}
                </Wrap>
              </TiltCard3D>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-8 border-t border-white/[0.07] bg-[#050508]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
      <p className="text-white/45 text-[13px]">
        © {new Date().getFullYear()} Rahul Jain. All rights reserved.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-5 text-[12.5px] text-white/45">
        <span>Video Editor &amp; Motion Designer · Jabalpur, India</span>
        <a
          href="/resume.html"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white/75 hover:text-white underline underline-offset-4 decoration-white/25 hover:decoration-purple-400 transition-colors"
        >
          Resume
        </a>
      </div>
    </div>
  </footer>
);

const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 520);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.2 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="pressable fixed bottom-5 right-5 sm:bottom-6 sm:right-6 w-11 h-11 rounded-full bg-[#0d0e16]/90 backdrop-blur-md border border-white/18 flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors z-40 shadow-lg"
          aria-label="Scroll to top"
        >
          <ArrowUp size={18} />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

// ─── CUSTOM STUDIO CURSOR — STRICTLY DESKTOP POINTER-FINE ONLY (ZERO MOBILE ARTIFACTS) ───
const CustomCursor = () => {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState('');
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || isReduced) return;
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    document.body.classList.add('has-custom-cursor');
    let x = -100;
    let y = -100;
    let rx = -100;
    let ry = -100;
    let shown = false;
    let raf = 0;

    const move = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!shown) {
        shown = true;
        rx = x;
        ry = y;
        dot.current?.classList.add('visible');
        ring.current?.classList.add('visible');
      }
      if (dot.current) dot.current.style.transform = `translate3d(${x - 3}px, ${y - 3}px, 0)`;
    };

    const loop = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      if (ring.current) {
        const half = ring.current.offsetWidth / 2 || 17;
        ring.current.style.transform = `translate3d(${rx - half}px, ${ry - half}px, 0)`;
      }
      raf = requestAnimationFrame(loop);
    };

    const over = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const labeledEl = target?.closest?.('[data-cursor]') as HTMLElement | null;
      const nextLabel = labeledEl?.getAttribute('data-cursor') || '';
      setLabel(nextLabel);
      const hot = !!target?.closest?.('a, button, .cursor-hot');
      ring.current?.classList.toggle('labeled', !!nextLabel);
      ring.current?.classList.toggle('hot', !nextLabel && hot);
    };

    window.addEventListener('mousemove', move, { passive: true });
    window.addEventListener('mouseover', over, { passive: true });
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseover', over);
      document.body.classList.remove('has-custom-cursor');
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
      <div ref={ring} className="cursor-ring" aria-hidden="true">
        {label && (
          <span className="font-mono text-[9.5px] font-semibold tracking-[0.18em] text-white uppercase">
            {label}
          </span>
        )}
      </div>
    </>
  );
};

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  return <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />;
};

export default function App() {
  const [modalItem, setModalItem] = useState<WorkItem | null>(null);
  const [selectedImage, setSelectedImage] = useState<{ src: string; title?: string } | null>(null);

  const videoWorks = useMemo(() => allWorks.filter((w) => w.type !== 'image' && w.id), []);
  const imageWorks = useMemo(() => allWorks.filter((w) => w.type === 'image' && w.src), []);

  const handlePlayVideo = useCallback((item: WorkItem) => {
    setModalItem(item);
  }, []);

  const handlePreviewImage = useCallback((src: string, title?: string) => {
    setSelectedImage({ src, title });
  }, []);

  const stepVideo = useCallback(
    (delta: number) => {
      setModalItem((cur) => {
        if (!cur || videoWorks.length === 0) return cur;
        const idx = videoWorks.findIndex((v) => v.id === cur.id);
        const nextIdx = idx === -1 ? 0 : (idx + delta + videoWorks.length) % videoWorks.length;
        return videoWorks[nextIdx];
      });
    },
    [videoWorks],
  );

  const stepImage = useCallback(
    (delta: number) => {
      setSelectedImage((cur) => {
        if (!cur || imageWorks.length === 0) return cur;
        const idx = imageWorks.findIndex((im) => im.src === cur.src);
        const nextIdx = idx === -1 ? 0 : (idx + delta + imageWorks.length) % imageWorks.length;
        const target = imageWorks[nextIdx];
        return target.src ? { src: target.src, title: target.title } : cur;
      });
    },
    [imageWorks],
  );

  return (
    <div className="min-h-screen bg-[#050508] text-[#f4f4f8] font-sans">
      <div className="vignette" aria-hidden="true" />
      <ScrollProgress />
      <CustomCursor />
      <Header />
      <main id="main-content">
        <Hero />
        <About />
        <ToolsMarquee />
        <AiToolsSection />
        <ServicesSection />
        <ShowcaseTriad onPlayVideo={handlePlayVideo} onPreviewImage={handlePreviewImage} />
        <ClientsSection />
        <CreativeWorks onPlayVideo={handlePlayVideo} onPreviewImage={handlePreviewImage} />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />

      <AnimatePresence>
        {modalItem && (
          <VideoModal
            item={modalItem}
            onClose={() => setModalItem(null)}
            onPrev={() => stepVideo(-1)}
            onNext={() => stepVideo(1)}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {selectedImage && (
          <ImageModal
            src={selectedImage.src}
            title={selectedImage.title}
            onClose={() => setSelectedImage(null)}
            onPrev={() => stepImage(-1)}
            onNext={() => stepImage(1)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
