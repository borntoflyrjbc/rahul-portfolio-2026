import * as THREE from 'three';
import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from 'motion/react';
import {
  Menu, X, Mail, Layers, MonitorPlay, PenTool, ArrowUp, Film, Palette,
  Phone, MapPin, Download, Camera, Wand2, ImagePlay, Tv2, ArrowUpRight,
  Play, ChevronLeft, ChevronRight, Clapperboard, AudioLines, ScanFace,
  SlidersHorizontal, Workflow, Radio, ArrowRight, Eye,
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

const allWorks: WorkItem[] = [
  // ── PINNED TO TOP (CURATED ORDER LOCKED) ──
  { id: 'DxlG4S1B7jI', title: 'CGI AI Product Commercial', category: 'Video & Motion', aspect: 'vertical' },
  { id: 'OEVnJtqnaLc', title: 'SAM — End of Season Sale', category: 'Video & Motion', aspect: 'horizontal' },
  { id: 'GRZH515PBiw', title: 'SAM Parking AI Commercial', category: 'Video & Motion', aspect: 'vertical' },
  { id: 'Fa2lhAShL34', title: 'SAM Event AI Commercial', category: 'Video & Motion', aspect: 'vertical' },
  { id: '4ooLnEDfc1s', title: 'Save Environment — World Environment Day 2026', category: 'Video & Motion', aspect: 'horizontal' },
  { id: '_v_U-I4VKG4', title: 'Dr. Paul – Video 3', category: 'Video & Motion', aspect: 'vertical' },
  { id: 'UVlZmflV9Kw', title: 'Railway Safety — जल्दबाज़ी जीवन पर भारी', category: 'Video & Motion', aspect: 'vertical' },
  { id: '_EAsdMbttjA', title: 'Train Me Pet Kaise Le Jaye — Railway Rules', category: 'Video & Motion', aspect: 'horizontal' },
  { id: 'O5E16Ke0hHo', title: 'Udyam Project Edit', category: 'Video & Motion', aspect: 'aspect-square' },
  { id: 'NyyMRQHWfcE', title: 'Cinematic Ad', category: 'Video & Motion', aspect: 'horizontal' },
  { id: 'aMfbbqBKJFk', title: 'Cinematic 4K Showreel', category: 'Video & Motion', aspect: 'horizontal' },
  { id: 'HygEDCPohh8', title: 'Udyam Villa', category: 'Video & Motion', aspect: 'aspect-square' },

  // ── HORIZONTAL 16:9 ──
  { id: 'cA9egZQVAbA', title: 'New Reel 1', category: 'Video & Motion', aspect: 'horizontal' },
  { id: 'GxrwZRI8sB0', title: 'New Reel 2', category: 'Video & Motion', aspect: 'horizontal' },
  { id: 'bBhplejUSho', title: 'New Reel 3', category: 'Video & Motion', aspect: 'horizontal' },
  { id: 'bGKxo6ZDig8', title: 'New Reel 4', category: 'Video & Motion', aspect: 'horizontal' },
  { id: 'l3FdAX0i1sY', title: 'Train Journey Ka Golden Rule', category: 'Video & Motion', aspect: 'horizontal' },
  { id: 'Lw98VpMZTSM', title: '2K Udyam Independence Day', category: 'Video & Motion', aspect: 'horizontal' },
  { id: 'iDjxRU1tiUw', title: 'HCET Promo Video', category: 'Video & Motion', aspect: 'horizontal' },
  { id: '_zCEfwWNPM8', title: 'Hitkarini Hills Live', category: 'Video & Motion', aspect: 'horizontal', thumbnail: 'https://i.ytimg.com/vi/_zCEfwWNPM8/hqdefault.jpg' },
  { id: 'KK-4B8JKzBQ', title: 'Krishnashray Senior Living', category: 'Video & Motion', aspect: 'horizontal' },
  { id: 'uyGuZRLdQv0', title: 'Winter Fest Horizontal', category: 'Video & Motion', aspect: 'horizontal' },
  { id: 'rm0IcbX9hB8', title: 'Sam Winter Fest', category: 'Video & Motion', aspect: 'horizontal' },
  { id: 'RsJAUsjqyzw', title: 'Dainik Bhaskar', category: 'Video & Motion', aspect: 'horizontal' },
  { id: 'rv3MfaQdoi4', title: 'Holi Wishes', category: 'Video & Motion', aspect: 'horizontal' },
  { id: 'Z9yG_OIiaSk', title: 'Vastraa Reel', category: 'Video & Motion', aspect: 'horizontal' },
  { id: 'xknHIGn7GA4', title: 'Sam Cricket World Cup', category: 'Video & Motion', aspect: 'horizontal' },
  { id: 'ro2JpXOJzPQ', title: 'Edit Reel', category: 'Video & Motion', aspect: 'horizontal', thumbnail: 'https://i.ytimg.com/vi/ro2JpXOJzPQ/hqdefault.jpg' },
  { id: '_DlnFJjT_t8', title: 'Urban Reel 4', category: 'Video & Motion', aspect: 'horizontal' },
  { id: '_YlMYR4D7eg', title: 'Urban Reel 7', category: 'Video & Motion', aspect: 'horizontal' },
  { id: '69rV1I6IiCY', title: 'Udyam Full Campaign', category: 'Video & Motion', aspect: 'horizontal' },
  { id: '6mPkhwaoV24', title: 'Udyam Final', category: 'Video & Motion', aspect: 'horizontal' },

  // ── SQUARE 1:1 ──
  { id: 'TDVAYyk_rWU', title: 'Brain Discovery', category: 'Video & Motion', aspect: 'aspect-square' },
  { id: '7JL9dTbpINU', title: 'Krishnashray Launch', category: 'Video & Motion', aspect: 'aspect-square' },
  { id: 'hgdI993TCwE', title: 'Motion Graphics Krishnashray', category: 'Video & Motion', aspect: 'aspect-square' },
  { id: 'KzPUtmlQjes', title: 'Sam Model Edit 1', category: 'Video & Motion', aspect: 'aspect-square' },
  { id: 'w8nJf0LR-5Q', title: 'Sam Model Edit 2', category: 'Video & Motion', aspect: 'aspect-square' },
  { id: '0vThMfrPVwM', title: 'Sam Winter Fest Highlights', category: 'Video & Motion', aspect: 'aspect-square' },
  { id: 'gSmx6HeQPWI', title: 'Amrit Bharat Station — Gangapur City Teaser', category: 'Video & Motion', aspect: 'horizontal' },
  { id: 'V6aM_ugfihs', title: 'SAM — Battle of the Bands', category: 'Video & Motion', aspect: 'vertical' },
  { id: 'FoiJ86uQgzQ', title: 'Sam Christmas Slideshow', category: 'Video & Motion', aspect: 'aspect-square' },
  { id: 'QEoTWXXGAzU', title: 'Silk N Salt', category: 'Video & Motion', aspect: 'aspect-square' },
  { id: '85ahifvJFXo', title: 'UCB Brand Film', category: 'Video & Motion', aspect: 'aspect-square' },
  { id: 'IXzlQO0_ww0', title: 'Brand Reel', category: 'Video & Motion', aspect: 'aspect-square' },
  { id: '46g4s7ZzOBQ', title: 'Short Edit', category: 'Video & Motion', aspect: 'aspect-square' },
  { id: 'RW5gsFCVEfs', title: 'Campaign Edit', category: 'Video & Motion', aspect: 'aspect-square', thumbnail: 'https://i.ytimg.com/vi/RW5gsFCVEfs/hqdefault.jpg' },
  { id: 'ckqwp5DZ154', title: 'Motion Book Animation', category: 'Video & Motion', aspect: 'aspect-square', thumbnail: 'https://i.ytimg.com/vi/ckqwp5DZ154/hqdefault.jpg' },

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

type HeroReelItem = {
  id: string;
  title: string;
  discipline: string;
  meta: string;
  aspect: 'horizontal' | 'vertical';
  thumb: string;
  fallbackThumb: string;
};

const featuredHeroReels: HeroReelItem[] = [
  {
    id: 'aMfbbqBKJFk',
    title: 'Cinematic 4K Showreel',
    discipline: 'Showreel',
    meta: '4K · 24 FPS · EDIT & MOTION',
    aspect: 'horizontal',
    thumb: 'https://i.ytimg.com/vi/aMfbbqBKJFk/maxresdefault.jpg',
    fallbackThumb: 'https://i.ytimg.com/vi/aMfbbqBKJFk/hqdefault.jpg',
  },
  {
    id: 'DxlG4S1B7jI',
    title: 'CGI AI Product Commercial',
    discipline: 'AI Commercial',
    meta: '9:16 · GENERATIVE CGI & COMP',
    aspect: 'vertical',
    thumb: 'https://i.ytimg.com/vi/DxlG4S1B7jI/hqdefault.jpg',
    fallbackThumb: 'https://i.ytimg.com/vi/DxlG4S1B7jI/mqdefault.jpg',
  },
  {
    id: 'OEVnJtqnaLc',
    title: 'SAM — End of Season Sale',
    discipline: 'Brand Film',
    meta: '16:9 · RETAIL CAMPAIGN CUT',
    aspect: 'horizontal',
    thumb: 'https://i.ytimg.com/vi/OEVnJtqnaLc/maxresdefault.jpg',
    fallbackThumb: 'https://i.ytimg.com/vi/OEVnJtqnaLc/hqdefault.jpg',
  },
  {
    id: 'UVlZmflV9Kw',
    title: 'WCR — Railway Safety PSA',
    discipline: 'Public Service',
    meta: 'WEST CENTRAL RAILWAY',
    aspect: 'vertical',
    thumb: 'https://i.ytimg.com/vi/UVlZmflV9Kw/hqdefault.jpg',
    fallbackThumb: 'https://i.ytimg.com/vi/UVlZmflV9Kw/mqdefault.jpg',
  },
  {
    id: '4ooLnEDfc1s',
    title: 'World Environment Day 2026',
    discipline: 'Motion Graphics',
    meta: '16:9 · KINETIC & GRADE',
    aspect: 'horizontal',
    thumb: 'https://i.ytimg.com/vi/4ooLnEDfc1s/maxresdefault.jpg',
    fallbackThumb: 'https://i.ytimg.com/vi/4ooLnEDfc1s/hqdefault.jpg',
  },
  {
    id: 'NyyMRQHWfcE',
    title: 'Cinematic Brand Ad',
    discipline: 'Advertising',
    meta: '16:9 · COMMERCIAL EDIT',
    aspect: 'horizontal',
    thumb: 'https://i.ytimg.com/vi/NyyMRQHWfcE/maxresdefault.jpg',
    fallbackThumb: 'https://i.ytimg.com/vi/NyyMRQHWfcE/hqdefault.jpg',
  },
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

// ─── PROCEDURAL STUDIO SOFTBOX REFLECTION MAP (0KB NETWORK, GLOSSY LUSION/MOTIONSITES METALS) ───
function createStudioEnvMap(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x06070d);

  const panels: { pos: [number, number, number]; rot: [number, number, number]; size: [number, number]; color: number }[] = [
    { pos: [0, 6, 2], rot: [Math.PI / 2, 0, 0], size: [10, 4], color: 0xffffff },
    { pos: [-7, 2, 3], rot: [0, Math.PI / 2, 0], size: [8, 5], color: 0xa855f7 },
    { pos: [7, 1, 3], rot: [0, -Math.PI / 2, 0], size: [8, 5], color: 0x22d3ee },
    { pos: [0, -5, 4], rot: [-Math.PI / 2, 0, 0], size: [8, 3], color: 0x3b1d6b },
    { pos: [0, 2, -7], rot: [0, 0, 0], size: [10, 4], color: 0xe879f9 },
  ];

  const geos: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];
  panels.forEach((p) => {
    const geo = new THREE.PlaneGeometry(p.size[0], p.size[1]);
    const mat = new THREE.MeshBasicMaterial({ color: p.color, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(p.pos[0], p.pos[1], p.pos[2]);
    mesh.rotation.set(p.rot[0], p.rot[1], p.rot[2]);
    envScene.add(mesh);
    geos.push(geo);
    mats.push(mat);
  });

  const rt = pmrem.fromScene(envScene, 0.04);
  geos.forEach((g) => g.dispose());
  mats.forEach((m) => m.dispose());
  pmrem.dispose();
  return rt.texture;
}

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

// ─── HERO 3D CINEMA RIG (THREE.JS APERTURE RINGS + KEYFRAME SPLINE PULSES + SCROLL DEPTH) ───
const Hero3DCinemaRig = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const isTouch = window.matchMedia('(hover: none)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isTouch ? 1.25 : 1.75));

    let width = parent.clientWidth || window.innerWidth;
    let height = parent.clientHeight || window.innerHeight;
    renderer.setSize(width, height, false);

    const scene = new THREE.Scene();
    const envTex = createStudioEnvMap(renderer);
    scene.environment = envTex;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 80);
    camera.position.set(0, 0, 8.2);

    // Cinema lights
    scene.add(new THREE.AmbientLight(0xd8dcff, 0.4));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);
    const violetLight = new THREE.PointLight(0xa855f7, 8, 22);
    violetLight.position.set(-4.5, 2.2, 3.2);
    scene.add(violetLight);
    const cyanLight = new THREE.PointLight(0x22d3ee, 7, 22);
    cyanLight.position.set(4.5, -1.8, 3.0);
    scene.add(cyanLight);

    const rig = new THREE.Group();
    scene.add(rig);

    const metalDark = new THREE.MeshStandardMaterial({
      color: 0x171926,
      metalness: 0.9,
      roughness: 0.22,
      envMapIntensity: 1.4,
    });
    const metalGlowViolet = new THREE.MeshStandardMaterial({
      color: 0xc084fc,
      emissive: 0x7e22ce,
      emissiveIntensity: 0.7,
      metalness: 0.78,
      roughness: 0.18,
      transparent: true,
      opacity: 0.62,
    });
    const metalGlowCyan = new THREE.MeshStandardMaterial({
      color: 0x67e8f9,
      emissive: 0x0891b2,
      emissiveIntensity: 0.65,
      metalness: 0.75,
      roughness: 0.2,
      transparent: true,
      opacity: 0.55,
    });

    // 1. Concentric 3D Anamorphic Aperture Rings in Deep Z-Space
    const outerAperture = new THREE.Group();
    outerAperture.position.set(isTouch ? 0 : 1.75, isTouch ? -0.4 : 0.05, -2.2);
    const ringMain = new THREE.Mesh(new THREE.TorusGeometry(2.65, 0.026, 16, 96), metalDark);
    const ringGlow = new THREE.Mesh(new THREE.TorusGeometry(2.42, 0.014, 12, 96), metalGlowViolet);
    const ringInner = new THREE.Mesh(new THREE.TorusGeometry(1.92, 0.012, 12, 84), metalGlowCyan);
    ringInner.rotation.y = 0.28;
    outerAperture.add(ringMain, ringGlow, ringInner);

    // 24 precision machined optical ticks via single-draw-call InstancedMesh
    const tickGeo = new THREE.BoxGeometry(0.022, 0.14, 0.025);
    const tickMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.9,
      roughness: 0.2,
      transparent: true,
      opacity: 0.55,
    });
    const ticks = new THREE.InstancedMesh(tickGeo, tickMat, 24);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      dummy.position.set(Math.cos(a) * 2.54, Math.sin(a) * 2.54, 0);
      dummy.rotation.set(0, 0, a + Math.PI / 2);
      dummy.scale.set(1, i % 3 === 0 ? 1.45 : 0.75, 1);
      dummy.updateMatrix();
      ticks.setMatrixAt(i, dummy.matrix);
    }
    ticks.instanceMatrix.needsUpdate = true;
    outerAperture.add(ticks);
    rig.add(outerAperture);

    // 2. Dual 3D After-Effects Keyframe Bezier Spline Curves + Traveling Diamond Pulses
    const pts1: THREE.Vector3[] = [];
    const pts2: THREE.Vector3[] = [];
    for (let i = 0; i <= 40; i++) {
      const u = (i / 40) * 2 - 1;
      pts1.push(new THREE.Vector3(u * 7.6, Math.sin(u * Math.PI * 1.35) * 1.05 - 0.55, Math.cos(u * Math.PI) * 1.15 - 1.6));
      pts2.push(new THREE.Vector3(u * 7.2, -Math.sin(u * Math.PI * 1.15) * 0.88 + 0.65, -Math.cos(u * Math.PI) * 0.95 - 2.2));
    }
    const curve1 = new THREE.CatmullRomCurve3(pts1);
    const curve2 = new THREE.CatmullRomCurve3(pts2);

    const ribbon1 = new THREE.Mesh(
      new THREE.TubeGeometry(curve1, 72, 0.016, 8, false),
      new THREE.MeshStandardMaterial({
        color: 0xa855f7,
        emissive: 0x9333ea,
        emissiveIntensity: 0.9,
        transparent: true,
        opacity: 0.34,
        roughness: 0.25,
      }),
    );
    const ribbon2 = new THREE.Mesh(
      new THREE.TubeGeometry(curve2, 72, 0.012, 8, false),
      new THREE.MeshStandardMaterial({
        color: 0x22d3ee,
        emissive: 0x06b6d4,
        emissiveIntensity: 0.85,
        transparent: true,
        opacity: 0.28,
        roughness: 0.25,
      }),
    );
    rig.add(ribbon1, ribbon2);

    // 6 Luminous 3D Keyframe Diamonds gliding along the Bezier curves
    const keyframeGeo = new THREE.OctahedronGeometry(0.085, 0);
    const kfMat1 = new THREE.MeshStandardMaterial({
      color: 0xf5d0fe,
      emissive: 0xc084fc,
      emissiveIntensity: 1.4,
      metalness: 0.6,
      roughness: 0.15,
    });
    const kfMat2 = new THREE.MeshStandardMaterial({
      color: 0xcffafe,
      emissive: 0x22d3ee,
      emissiveIntensity: 1.4,
      metalness: 0.6,
      roughness: 0.15,
    });
    const pulses: { mesh: THREE.Mesh; curve: THREE.CatmullRomCurve3; offset: number; speed: number }[] = [];
    for (let i = 0; i < 6; i++) {
      const onFirst = i % 2 === 0;
      const mesh = new THREE.Mesh(keyframeGeo, onFirst ? kfMat1 : kfMat2);
      rig.add(mesh);
      pulses.push({
        mesh,
        curve: onFirst ? curve1 : curve2,
        offset: i / 6,
        speed: onFirst ? 0.075 : 0.06,
      });
    }

    // 3. Sculpted Floating Glass Aspect Prisms (Left background depth)
    const prismGroup = new THREE.Group();
    const makeBeveledFrame = (w: number, h: number, accent: number) => {
      const g = new THREE.Group();
      const edges = new THREE.EdgesGeometry(new THREE.BoxGeometry(w, h, 0.06));
      g.add(new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: accent, transparent: true, opacity: 0.42 })));
      const glass = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshPhysicalMaterial({
          color: 0x0d1020,
          metalness: 0.2,
          roughness: 0.12,
          clearcoat: 1,
          transparent: true,
          opacity: 0.22,
          side: THREE.DoubleSide,
        }),
      );
      g.add(glass);
      return g;
    };
    const widePrism = makeBeveledFrame(1.85, 1.04, 0xc084fc);
    widePrism.position.set(-4.1, 1.55, -2.1);
    widePrism.rotation.set(0.14, 0.36, -0.08);
    const vertPrism = makeBeveledFrame(0.82, 1.45, 0x22d3ee);
    vertPrism.position.set(4.55, -1.35, -1.5);
    vertPrism.rotation.set(-0.1, -0.35, 0.1);
    if (!isTouch) {
      prismGroup.add(widePrism, vertPrism);
      rig.add(prismGroup);
    }

    // 4. Restrained 3D Cinema Bokeh Dust Motes (160 depth-layered particles)
    const pCount = isTouch ? 75 : 160;
    const pGeo = new THREE.BufferGeometry();
    const pPos = new Float32Array(pCount * 3);
    const pCol = new Float32Array(pCount * 3);
    const cV = new THREE.Color(0xc084fc);
    const cC = new THREE.Color(0x22d3ee);
    const cW = new THREE.Color(0xf8fafc);
    for (let i = 0; i < pCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 14;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 8.5;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 5.5 - 1.2;
      const pick = Math.random();
      const c = pick < 0.45 ? cV : pick < 0.8 ? cC : cW;
      pCol[i * 3] = c.r;
      pCol[i * 3 + 1] = c.g;
      pCol[i * 3 + 2] = c.b;
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3));
    const dust = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({
        size: 0.032,
        vertexColors: true,
        transparent: true,
        opacity: 0.46,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    rig.add(dust);

    // Pre-allocated scratch vector (zero GC in animation loop)
    const _pt = new THREE.Vector3();
    let targetMouseX = 0;
    let targetMouseY = 0;
    let curMouseX = 0;
    let curMouseY = 0;
    let targetScroll = 0;
    let curScroll = 0;

    const onMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * -2;
    };
    const onScroll = () => {
      targetScroll = Math.min(1, window.scrollY / Math.max(window.innerHeight, 600));
    };
    if (!isTouch) window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    const onResize = () => {
      if (!parent) return;
      width = parent.clientWidth || window.innerWidth;
      height = parent.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(parent);

    let onScreen = true;
    let raf = 0;
    let stopped = false;
    let elapsed = 0;
    const clock = new THREE.Clock();

    const renderFrame = (dt: number) => {
      elapsed += dt;
      curMouseX = THREE.MathUtils.damp(curMouseX, targetMouseX, 3.8, dt);
      curMouseY = THREE.MathUtils.damp(curMouseY, targetMouseY, 3.8, dt);
      curScroll = THREE.MathUtils.damp(curScroll, targetScroll, 5.0, dt);

      // Camera crane push-in on scroll + smooth pointer parallax
      camera.position.x = curMouseX * 0.48;
      camera.position.y = curMouseY * 0.32 - curScroll * 0.6;
      camera.position.z = 8.2 - curScroll * 2.1;
      camera.lookAt(0, -curScroll * 0.25, -1.2);

      // Kinetic rotation on aperture rings & prisms
      rig.rotation.y = curMouseX * 0.14;
      rig.rotation.x = curMouseY * 0.09 + curScroll * 0.22;

      outerAperture.rotation.z = elapsed * 0.08;
      ringInner.rotation.z = -elapsed * 0.14;
      ringGlow.rotation.x = Math.sin(elapsed * 0.4) * 0.18;

      widePrism.position.y = 1.55 + Math.sin(elapsed * 0.7) * 0.16;
      widePrism.rotation.z = -0.08 + Math.cos(elapsed * 0.5) * 0.04;
      vertPrism.position.y = -1.35 + Math.cos(elapsed * 0.65) * 0.16;
      vertPrism.rotation.z = 0.1 + Math.sin(elapsed * 0.55) * 0.04;

      // Move 3D keyframe diamonds continuously along Bezier spline curves
      for (let i = 0; i < pulses.length; i++) {
        const p = pulses[i];
        const t = (elapsed * p.speed + p.offset) % 1;
        p.curve.getPointAt(t, _pt);
        p.mesh.position.copy(_pt);
        p.mesh.rotation.y = elapsed * 1.6 + i;
        p.mesh.rotation.x = elapsed * 1.1;
      }

      dust.rotation.y = elapsed * 0.025;
      renderer.render(scene, camera);
    };

    const tick = () => {
      raf = 0;
      const dt = Math.min(clock.getDelta(), 0.1);
      renderFrame(dt);
      if (!stopped && onScreen && !document.hidden && !reduced.matches) {
        raf = requestAnimationFrame(tick);
      }
    };

    const refresh = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      if (stopped) return;
      clock.getDelta();
      if (reduced.matches) {
        renderFrame(0.016);
      } else if (onScreen && !document.hidden) {
        raf = requestAnimationFrame(tick);
      }
    };

    const io = new IntersectionObserver((entries) => {
      onScreen = entries[entries.length - 1].isIntersecting;
      refresh();
    });
    io.observe(canvas);
    document.addEventListener('visibilitychange', refresh);
    reduced.addEventListener('change', refresh);
    refresh();

    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
      if (!isTouch) window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', refresh);
      reduced.removeEventListener('change', refresh);
      envTex.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full block pointer-events-none z-[1] opacity-50 lg:opacity-95"
    />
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

// ─── HERO SECTION — DIRECTOR'S DARKROOM + INTERACTIVE 3D SHOWREEL STAGE ───
const Hero = ({ onPlayVideo }: { onPlayVideo: (item: WorkItem) => void }) => {
  const tools = ['Premiere Pro', 'After Effects', 'Photoshop', 'Illustrator', 'AI Video & Motion'];
  const prefersReducedMotion = useReducedMotion();
  const [activeReelIdx, setActiveReelIdx] = useState(0);
  const [isHoveringDeck, setIsHoveringDeck] = useState(false);

  const tcRef = useRef<HTMLSpanElement | null>(null);
  const deckCardRef = useRef<HTMLDivElement | null>(null);
  const glareRef = useRef<HTMLDivElement | null>(null);
  const heroSectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroSectionRef,
    offset: ['start start', 'end start'],
  });
  const heroStageY = useTransform(heroScroll, [0, 1], [0, 56]);
  const heroDeckScale = useTransform(heroScroll, [0, 1], [1, 0.94]);

  // Live 24fps director timecode — DOM-direct, zero React re-renders
  useEffect(() => {
    if (prefersReducedMotion) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const el = tcRef.current;
      if (el) {
        const t = (now - start) / 1000;
        const f = Math.floor((t % 1) * 24);
        const s = Math.floor(t % 60);
        const m = Math.floor(t / 60) % 60;
        el.textContent = `00:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}:${String(f).padStart(2, '0')}`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [prefersReducedMotion]);

  // Auto-advance featured cinema reel every 6.5s (pauses on hover or reduced motion)
  useEffect(() => {
    if (prefersReducedMotion || isHoveringDeck) return;
    const id = window.setInterval(() => {
      setActiveReelIdx((prev) => (prev + 1) % featuredHeroReels.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, [prefersReducedMotion, isHoveringDeck]);

  const activeReel = featuredHeroReels[activeReelIdx];
  const prevReelIdx = (activeReelIdx - 1 + featuredHeroReels.length) % featuredHeroReels.length;
  const nextReelIdx = (activeReelIdx + 1) % featuredHeroReels.length;

  const handleDeckMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse') return;
    const card = deckCardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(1200px) rotateY(${nx * 16}deg) rotateX(${ny * -12}deg) translateZ(14px)`;
    if (glareRef.current) {
      glareRef.current.style.opacity = '1';
      glareRef.current.style.background = `radial-gradient(circle 320px at ${(nx + 0.5) * 100}% ${(ny + 0.5) * 100}%, rgba(255,255,255,0.22), rgba(192,132,252,0.08) 40%, transparent 68%)`;
    }
  };

  const handleDeckLeave = () => {
    setIsHoveringDeck(false);
    const card = deckCardRef.current;
    if (card) card.style.transform = 'perspective(1200px) rotateY(0deg) rotateX(0deg) translateZ(0px)';
    if (glareRef.current) glareRef.current.style.opacity = '0';
  };

  const openReel = (reel: HeroReelItem) => {
    onPlayVideo({
      id: reel.id,
      title: reel.title,
      category: 'Video & Motion',
      aspect: reel.aspect,
      thumbnail: reel.thumb,
    });
  };

  return (
    <section ref={heroSectionRef} className="relative min-h-[100svh] flex items-center overflow-hidden bg-[#050508] pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-24 lg:pb-14">
      {/* Seamless Scrolltide WebGL2 Cinema Darkroom Shader */}
      <HeroAtmosphereShader />
      {/* Interactive 3D Three.js Cinema Aperture & Keyframe Spline Rig */}
      <Hero3DCinemaRig />
      {/* Smooth bottom obsidian apron into About section */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050508] to-transparent z-[2]" />

      {/* Subtle architectural film-gate hairlines (desktop only — zero mobile collision) */}
      <div className="hidden lg:block pointer-events-none absolute inset-x-8 top-24 bottom-8 border border-white/[0.04] rounded-[28px] z-[1]" />
      <div className="hidden lg:flex pointer-events-none absolute top-[104px] left-12 items-center gap-2 z-[2] font-mono text-[9.5px] tracking-[0.24em] text-white/35 uppercase">
        <span>4K DCI</span>
        <span className="text-white/15">/</span>
        <span>24.00 FPS</span>
      </div>
      <div className="hidden lg:flex pointer-events-none absolute top-[104px] right-12 items-center gap-2 z-[2] font-mono text-[9.5px] tracking-[0.24em] text-white/40 uppercase">
        <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
        <span>REC</span>
        <span className="text-white/15">·</span>
        <span ref={tcRef} className="tabular-nums text-white/60 w-[80px] text-right">
          00:00:00:00
        </span>
      </div>

      {/* Main Split Editorial + Cinema Stage Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-10 items-center">
          {/* LEFT 6 COLS — Editorial Identity & Clear Actions */}
          <div className="lg:col-span-6 text-left">
            {/* Compact Director Metadata Line */}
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

            {/* Architectural Display Headline */}
            <h1 className="font-display font-bold tracking-[-0.035em] text-white">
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
                  className="block text-[clamp(1.42rem,4.7vw,2.65rem)] leading-[1.06] font-semibold tracking-[-0.025em]"
                >
                  <span className="text-white/90">Graphics</span>{' '}
                  <span className="text-white/35 font-normal">&amp;</span>{' '}
                  <span className="bg-gradient-to-r from-purple-300 via-fuchsia-200 to-cyan-200 bg-clip-text text-transparent">
                    Motion Designer
                  </span>
                </motion.span>
              </span>
            </h1>

            {/* Positioning Statement */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 sm:mt-6 text-[15px] sm:text-[16.5px] text-white/70 max-w-xl leading-[1.65]"
            >
              Crafting high-impact commercial edits, motion systems, and broadcast visuals — elevated with modern human-led AI production workflows.
            </motion.p>

            {/* Primary + Secondary CTAs */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3"
            >
              <button
                type="button"
                onClick={() => openReel(featuredHeroReels[0])}
                data-cursor="PLAY"
                className="pressable cursor-hot group min-h-[52px] pl-3 pr-7 py-2 rounded-full bg-white text-[#06060b] font-semibold text-[14.5px] flex items-center justify-center gap-3 shadow-[0_14px_38px_rgba(168,85,247,0.22)] hover:bg-purple-50"
              >
                <span className="w-9 h-9 rounded-full bg-[#06060b] text-white grid place-items-center group-hover:scale-105 transition-transform duration-200">
                  <Play size={14} className="fill-current translate-x-[1px]" />
                </span>
                <span>Play 4K Showreel</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('creative-works')}
                className="pressable cursor-hot min-h-[52px] px-7 rounded-full bg-white/[0.06] hover:bg-white/[0.11] text-white font-semibold text-[14.5px] border border-white/[0.14] hover:border-purple-400/45 flex items-center justify-center gap-2"
              >
                <span>Watch My Work</span>
                <ArrowUpRight size={16} className="text-white/65" />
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

            {/* Minimal Software Index Strip */}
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

          {/* RIGHT 6 COLS — Interactive 3D Perspective Showreel Deck (Real Work Above the Fold) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            style={prefersReducedMotion ? undefined : { y: heroStageY, scale: heroDeckScale }}
            transition={{ duration: 0.8, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative"
            onMouseEnter={() => setIsHoveringDeck(true)}
            onMouseLeave={handleDeckLeave}
          >
            {/* Layered 3D Depth Stack (Prev / Active / Next real work thumbnails) */}
            <div className="relative mx-auto max-w-[600px] lg:max-w-none hero-float-3d" style={{ perspective: '1400px' }}>
              {/* Background Left Ghost Plate (Desktop) */}
              <button
                type="button"
                onClick={() => setActiveReelIdx(prevReelIdx)}
                aria-label={`Previous cut: ${featuredHeroReels[prevReelIdx].title}`}
                className="hidden sm:block absolute -left-8 top-5 bottom-12 w-28 rounded-2xl overflow-hidden border border-white/[0.14] opacity-60 hover:opacity-90 transition-all duration-300 z-0 shadow-2xl"
                style={{ transform: 'perspective(1100px) rotateY(24deg) translateZ(-36px) scale(0.88)' }}
              >
                <img
                  src={featuredHeroReels[prevReelIdx].thumb}
                  onError={(e) => { e.currentTarget.src = featuredHeroReels[prevReelIdx].fallbackThumb; }}
                  alt=""
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/48" />
              </button>

              {/* Background Right Ghost Plate (Desktop) */}
              <button
                type="button"
                onClick={() => setActiveReelIdx(nextReelIdx)}
                aria-label={`Next cut: ${featuredHeroReels[nextReelIdx].title}`}
                className="hidden sm:block absolute -right-8 top-5 bottom-12 w-28 rounded-2xl overflow-hidden border border-white/[0.14] opacity-60 hover:opacity-90 transition-all duration-300 z-0 shadow-2xl"
                style={{ transform: 'perspective(1100px) rotateY(-24deg) translateZ(-36px) scale(0.88)' }}
              >
                <img
                  src={featuredHeroReels[nextReelIdx].thumb}
                  onError={(e) => { e.currentTarget.src = featuredHeroReels[nextReelIdx].fallbackThumb; }}
                  alt=""
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/48" />
              </button>

              {/* Active Cinema Monitor Shell — True 3D Layered Depth */}
              <div
                ref={deckCardRef}
                onPointerMove={handleDeckMove}
                className="preserve-3d relative z-10 rounded-[22px] sm:rounded-[26px] bg-[#0b0c13]/95 border border-white/[0.13] p-2.5 sm:p-3 shadow-[0_38px_100px_-24px_rgba(0,0,0,0.95),0_0_40px_rgba(168,85,247,0.12),inset_0_1px_0_rgba(255,255,255,0.1)] transition-transform duration-300 ease-out will-change-transform"
              >
                {/* Top Monitor Header Bar */}
                <div className="flex items-center justify-between px-2 pb-2.5 text-[10px] font-mono uppercase tracking-[0.2em] text-white/50">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
                    <span className="truncate text-white/75">{activeReel.discipline}</span>
                  </div>
                  <span className="tabular-nums flex-shrink-0">
                    0{activeReelIdx + 1} / 0{featuredHeroReels.length}
                  </span>
                </div>

                {/* 16:9 Cinema Frame Stage — Click to Play Immediately */}
                <button
                  type="button"
                  onClick={() => openReel(activeReel)}
                  data-cursor="PLAY"
                  aria-label={`Play ${activeReel.title}`}
                  className="cursor-hot group relative block w-full aspect-video rounded-[14px] sm:rounded-[18px] overflow-hidden bg-[#06060b] text-left"
                >
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeReel.id}
                      src={activeReel.thumb}
                      onError={(e) => {
                        if (e.currentTarget.src !== activeReel.fallbackThumb) {
                          e.currentTarget.src = activeReel.fallbackThumb;
                        }
                      }}
                      alt={activeReel.title}
                      initial={prefersReducedMotion ? false : { opacity: 0.25, scale: 1.04 }}
                      animate={{ opacity: 1, scale: activeReel.aspect === 'vertical' ? 1.18 : 1 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0.2 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </AnimatePresence>

                  {/* Specular optical glare layer */}
                  <div
                    ref={glareRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
                  />

                  {/* Subtle cinematic framing vignette */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050508]/90 via-black/15 to-black/20" />

                  {/* Corner viewfinders inside monitor */}
                  <span className="pointer-events-none absolute top-3 left-3 w-3.5 h-3.5 border-l border-t border-white/35" />
                  <span className="pointer-events-none absolute top-3 right-3 w-3.5 h-3.5 border-r border-t border-white/35" />

                  {/* Center Tactile Play Control */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-black/55 backdrop-blur-md border border-white/30 flex items-center justify-center text-white shadow-[0_12px_36px_rgba(0,0,0,0.65)] group-hover:scale-110 group-hover:bg-white group-hover:text-black transition-all duration-300">
                      <Play size={22} className="fill-current translate-x-[2px]" />
                    </span>
                  </div>

                  {/* Active Cut Title & Specs */}
                  <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-5 flex items-end justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-mono text-[9.5px] sm:text-[10px] tracking-[0.2em] uppercase text-cyan-300/90 mb-1 truncate">
                        {activeReel.meta}
                      </p>
                      <p className="font-display text-white font-semibold text-[15px] sm:text-[19px] leading-tight truncate">
                        {activeReel.title}
                      </p>
                    </div>
                    <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 font-mono text-[10px] uppercase tracking-[0.14em] text-white/90 flex-shrink-0">
                      Watch
                    </span>
                  </div>
                </button>

                {/* Interactive NLE Timeline Scrubber + Cut Switcher */}
                <div className="mt-3 px-1.5 pb-1 flex items-center gap-2.5 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveReelIdx(prevReelIdx)}
                    aria-label="Previous featured cut"
                    className="pressable w-9 h-9 rounded-full bg-white/[0.05] hover:bg-white/[0.12] border border-white/[0.09] flex items-center justify-center text-white/80 hover:text-white flex-shrink-0"
                  >
                    <ChevronLeft size={16} />
                  </button>

                  {/* 6-Segment Interactive NLE Timeline */}
                  <div className="flex-1 grid grid-cols-6 gap-1.5" role="tablist" aria-label="Featured reel cuts">
                    {featuredHeroReels.map((reel, idx) => {
                      const isCurrent = idx === activeReelIdx;
                      return (
                        <button
                          key={reel.id}
                          type="button"
                          role="tab"
                          aria-selected={isCurrent}
                          aria-label={`Select ${reel.title}`}
                          onClick={() => setActiveReelIdx(idx)}
                          className="group py-2.5 flex items-center"
                        >
                          <span className="relative block w-full h-[3px] rounded-full bg-white/15 overflow-hidden">
                            {isCurrent && (
                              <span
                                key={`${activeReelIdx}-${isHoveringDeck ? 'p' : 'r'}`}
                                className="absolute inset-0 origin-left bg-gradient-to-r from-purple-400 to-cyan-300 rounded-full"
                                style={
                                  prefersReducedMotion || isHoveringDeck
                                    ? { transform: 'scaleX(1)' }
                                    : { animation: 'timelineFill 6.5s linear forwards' }
                                }
                              />
                            )}
                            {!isCurrent && idx < activeReelIdx && (
                              <span className="absolute inset-0 bg-white/40 rounded-full" />
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveReelIdx(nextReelIdx)}
                    aria-label="Next featured cut"
                    className="pressable w-9 h-9 rounded-full bg-white/[0.05] hover:bg-white/[0.12] border border-white/[0.09] flex items-center justify-center text-white/80 hover:text-white flex-shrink-0"
                  >
                    <ChevronRight size={16} />
                  </button>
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
    stageTag: 'ANAMORPHIC LENS & FRAME RIG',
    tagline: 'Human-directed multi-shot cinema, deliberate camera optics, and photoreal campaign stills built for commercial finishing.',
    accentHex: 0x22d3ee,
    accentCss: '#22d3ee',
    accentSoft: 'rgba(34, 211, 238, 0.14)',
    accentBorder: 'rgba(34, 211, 238, 0.38)',
    pipeline: ['Shot Direction', 'Multi-Model Synthesis', 'Editorial Grade'],
    tools: ['Seedance', 'Kling', 'Google Omni Flash', 'Runway', 'Midjourney'],
    capabilities: [
      { title: 'Multi-Shot Continuity', detail: 'Coherent pacing, framing rhythm, and scene-to-scene visual locks.' },
      { title: 'Keyframes & Concept Plates', detail: 'Photoreal hero imagery, lighting ratios, and art-directed style frames.' },
      { title: 'Camera Optics & Physics', detail: 'Controlled focal lengths, lens falloff, and grounded physical motion.' },
      { title: 'Character & Brand Locks', detail: 'Consistent subjects and product geometry across image-to-video scenes.' },
    ],
  },
  {
    id: 'audio',
    index: '02',
    label: 'AI Music & Voice',
    shortLabel: 'Music & Voice',
    category: 'Neural Audio & Scoring',
    stageTag: 'ACOUSTIC HARMONIC RING',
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
    stageTag: 'STUDIO RIM-LIGHT RIG',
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
    shortLabel: 'Editing Automations',
    category: 'Smart Post-Production',
    stageTag: 'MULTI-TRACK NLE TIMELINE',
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

// Bespoke Mode-Morphing 3D Cinema Artifact Stage v2
// Studio softbox PMREM reflections, inertia drag (mouse+touch), mode-switch camera whip, zero-alloc rAF
const Studio3DStage = ({ activeMode }: { activeMode: StudioMode }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const activeModeRef = useRef<StudioMode>(activeMode);
  const modeSwitchKickRef = useRef<number>(0);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    if (activeModeRef.current !== activeMode) {
      modeSwitchKickRef.current = 1.0;
    }
    activeModeRef.current = activeMode;
  }, [activeMode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglReady(false);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.3;

    let width = container.clientWidth || 360;
    let height = container.clientHeight || 360;
    const isTouch = window.matchMedia('(hover: none)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isTouch ? 1.5 : 2));
    renderer.setSize(width, height, false);

    const scene = new THREE.Scene();
    const envTex = createStudioEnvMap(renderer);
    scene.environment = envTex;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 60);
    camera.position.set(0, 0.28, 5.35);

    // 3-point cinema studio lighting
    scene.add(new THREE.AmbientLight(0xd8dcff, 0.45));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.3);
    keyLight.position.set(3.8, 4.6, 4.8);
    scene.add(keyLight);

    const accentLight = new THREE.PointLight(0x22d3ee, 8.5, 16);
    accentLight.position.set(-2.9, 1.5, 3.0);
    scene.add(accentLight);

    const rimLight = new THREE.PointLight(0xa855f7, 6.0, 16);
    rimLight.position.set(2.8, -1.8, -2.4);
    scene.add(rimLight);

    // Dual studio floor turntable rings
    const floorRing1 = new THREE.Mesh(
      new THREE.RingGeometry(1.72, 1.745, 72),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.12, side: THREE.DoubleSide }),
    );
    floorRing1.rotation.x = Math.PI / 2;
    floorRing1.position.y = -1.48;
    const floorRing2 = new THREE.Mesh(
      new THREE.RingGeometry(1.22, 1.235, 64),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.22, side: THREE.DoubleSide }),
    );
    floorRing2.rotation.x = Math.PI / 2;
    floorRing2.position.y = -1.48;
    scene.add(floorRing1, floorRing2);

    // Ambient studio bokeh motes orbiting softly
    const moteCount = isTouch ? 36 : 64;
    const moteGeo = new THREE.BufferGeometry();
    const motePos = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      const a = (i / moteCount) * Math.PI * 2;
      const r = 1.65 + Math.random() * 1.15;
      motePos[i * 3] = Math.cos(a) * r;
      motePos[i * 3 + 1] = (Math.random() - 0.5) * 2.6;
      motePos[i * 3 + 2] = Math.sin(a) * r;
    }
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
    const moteMat = new THREE.PointsMaterial({
      color: 0x67e8f9,
      size: 0.036,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);

    const masterRig = new THREE.Group();
    scene.add(masterRig);

    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: 0x151722,
      metalness: 0.92,
      roughness: 0.2,
      envMapIntensity: 1.5,
    });
    const chromeMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.96,
      roughness: 0.12,
      envMapIntensity: 1.6,
    });

    // ── ARTIFACT 1: VISUALS — Multi-Element Ribbed Anamorphic Cinema Prime Lens + 3 Holo Frames ──
    const visualsGroup = new THREE.Group();
    const barrelOuter = new THREE.Mesh(new THREE.CylinderGeometry(1.06, 1.14, 0.86, 48, 1, false), darkMetalMat);
    barrelOuter.rotation.x = Math.PI / 2;
    barrelOuter.position.z = -0.14;
    visualsGroup.add(barrelOuter);

    // 24 machined focus-gear teeth around lens barrel (single InstancedMesh)
    const toothGeo = new THREE.BoxGeometry(0.06, 0.09, 0.24);
    const gearTeeth = new THREE.InstancedMesh(toothGeo, darkMetalMat, 24);
    const toothDummy = new THREE.Object3D();
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      toothDummy.position.set(Math.cos(a) * 1.13, Math.sin(a) * 1.13, 0.02);
      toothDummy.rotation.set(0, 0, a + Math.PI / 2);
      toothDummy.updateMatrix();
      gearTeeth.setMatrixAt(i, toothDummy.matrix);
    }
    gearTeeth.instanceMatrix.needsUpdate = true;
    visualsGroup.add(gearTeeth);

    const focusRing = new THREE.Mesh(new THREE.TorusGeometry(1.09, 0.055, 18, 72), chromeMat);
    focusRing.position.z = 0.28;
    visualsGroup.add(focusRing);

    const lensAccentRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.94, 0.028, 14, 72),
      new THREE.MeshStandardMaterial({
        color: 0x22d3ee,
        emissive: 0x06b6d4,
        emissiveIntensity: 1.2,
        metalness: 0.5,
        roughness: 0.15,
      }),
    );
    lensAccentRing.position.z = 0.36;
    visualsGroup.add(lensAccentRing);

    const lensGlass = new THREE.Mesh(
      new THREE.SphereGeometry(0.89, 40, 28, 0, Math.PI * 2, 0, Math.PI * 0.44),
      new THREE.MeshPhysicalMaterial({
        color: 0x0f2c44,
        emissive: 0x0c4a6e,
        emissiveIntensity: 0.5,
        metalness: 0.15,
        roughness: 0.04,
        clearcoat: 1.0,
        clearcoatRoughness: 0.03,
        envMapIntensity: 2.0,
      }),
    );
    lensGlass.rotation.x = Math.PI / 2;
    lensGlass.position.z = -0.14;
    visualsGroup.add(lensGlass);

    // Animated mechanical 8-blade iris
    const irisGroup = new THREE.Group();
    irisGroup.position.z = 0.2;
    const irisBlades: THREE.Mesh[] = [];
    const bladeGeo = new THREE.BoxGeometry(0.46, 0.12, 0.022);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const blade = new THREE.Mesh(bladeGeo, darkMetalMat);
      blade.position.set(Math.cos(a) * 0.56, Math.sin(a) * 0.56, 0);
      blade.rotation.z = a + 0.62;
      irisGroup.add(blade);
      irisBlades.push(blade);
    }
    visualsGroup.add(irisGroup);

    // 3 Orbiting Holo Aspect Frames (16:9, 9:16, 2.39:1 scope)
    const makeHoloFrame = (w: number, h: number, hex: number) => {
      const g = new THREE.Group();
      g.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w, h, 0.03)), new THREE.LineBasicMaterial({ color: hex, transparent: true, opacity: 0.85 })));
      g.add(
        new THREE.Mesh(
          new THREE.PlaneGeometry(w, h),
          new THREE.MeshPhysicalMaterial({ color: hex, transparent: true, opacity: 0.09, roughness: 0.1, clearcoat: 1, side: THREE.DoubleSide }),
        ),
      );
      return g;
    };
    const wideFrame = makeHoloFrame(1.22, 0.68, 0x22d3ee);
    wideFrame.position.set(-1.38, 0.62, -0.32);
    wideFrame.rotation.set(0.12, 0.42, -0.06);
    const vertFrame = makeHoloFrame(0.56, 1.0, 0xc084fc);
    vertFrame.position.set(1.4, -0.28, 0.18);
    vertFrame.rotation.set(-0.08, -0.38, 0.08);
    const scopeFrame = makeHoloFrame(1.18, 0.49, 0x67e8f9);
    scopeFrame.position.set(0.15, -1.02, -0.78);
    scopeFrame.rotation.set(-0.22, 0.12, 0.04);
    visualsGroup.add(wideFrame, vertFrame, scopeFrame);
    masterRig.add(visualsGroup);

    // ── ARTIFACT 2: AUDIO — 36-Bar Brushed-Gold Harmonic Acoustic Sculpture ──
    const audioGroup = new THREE.Group();
    const audioCore = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.36, 0.82, 16, 28),
      new THREE.MeshStandardMaterial({
        color: 0xf59e0b,
        emissive: 0x92400e,
        emissiveIntensity: 0.55,
        metalness: 0.88,
        roughness: 0.16,
        envMapIntensity: 1.6,
      }),
    );
    audioGroup.add(audioCore);

    const audioRing1 = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.028, 16, 72), chromeMat);
    audioRing1.rotation.x = Math.PI / 2.2;
    const audioRing2 = new THREE.Mesh(
      new THREE.TorusGeometry(1.06, 0.016, 12, 72),
      new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xd97706, emissiveIntensity: 0.8, metalness: 0.7, roughness: 0.2 }),
    );
    audioRing2.rotation.y = Math.PI / 3;
    audioGroup.add(audioRing1, audioRing2);

    const eqBars: THREE.Mesh[] = [];
    const barGeo = new THREE.BoxGeometry(0.068, 1.0, 0.068);
    const barMat = new THREE.MeshStandardMaterial({
      color: 0xfcd34d,
      emissive: 0xd97706,
      emissiveIntensity: 0.45,
      metalness: 0.82,
      roughness: 0.18,
      envMapIntensity: 1.5,
    });
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * Math.PI * 2;
      const bar = new THREE.Mesh(barGeo, barMat);
      bar.position.set(Math.cos(a) * 1.34, 0, Math.sin(a) * 1.34);
      bar.rotation.y = -a;
      audioGroup.add(bar);
      eqBars.push(bar);
    }
    audioGroup.scale.setScalar(0.001);
    audioGroup.visible = false;
    masterRig.add(audioGroup);

    // ── ARTIFACT 3: AVATAR — Twin Studio Ring-Lights, 3-Axis Gimbal & Optical Portrait Core ──
    const avatarGroup = new THREE.Group();
    const studioHalo = new THREE.Mesh(
      new THREE.TorusGeometry(1.3, 0.055, 20, 84),
      new THREE.MeshStandardMaterial({
        color: 0xf472b6,
        emissive: 0xdb2777,
        emissiveIntensity: 1.05,
        metalness: 0.55,
        roughness: 0.16,
      }),
    );
    avatarGroup.add(studioHalo);

    const outerGimbal = new THREE.Mesh(new THREE.TorusGeometry(1.02, 0.026, 16, 72), chromeMat);
    outerGimbal.rotation.y = Math.PI / 3;
    const innerGimbal = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.018, 14, 64), darkMetalMat);
    innerGimbal.rotation.x = Math.PI / 2.6;
    avatarGroup.add(outerGimbal, innerGimbal);

    const portraitCore = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.64, 2),
      new THREE.MeshPhysicalMaterial({
        color: 0x241932,
        emissive: 0x4c1d4b,
        emissiveIntensity: 0.35,
        metalness: 0.86,
        roughness: 0.14,
        clearcoat: 1,
        flatShading: true,
        envMapIntensity: 1.8,
      }),
    );
    portraitCore.scale.set(0.84, 1.14, 0.88);
    avatarGroup.add(portraitCore);

    const scanRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.76, 0.018, 12, 64),
      new THREE.MeshStandardMaterial({ color: 0xfbcfe8, emissive: 0xf472b6, emissiveIntensity: 1.6 }),
    );
    scanRing.rotation.x = Math.PI / 2;
    avatarGroup.add(scanRing);
    avatarGroup.scale.setScalar(0.001);
    avatarGroup.visible = false;
    masterRig.add(avatarGroup);

    // ── ARTIFACT 4: AUTOMATIONS — 4-Track Live-Flashing 3D NLE Timeline & Laser Playhead ──
    const autoGroup = new THREE.Group();
    const trackClips: { mesh: THREE.Mesh; mat: THREE.MeshStandardMaterial; baseX: number; speed: number; halfW: number }[] = [];
    const trackSpecs = [
      { y: 0.84, z: 0.24, color: 0x34d399, widths: [0.85, 0.55, 0.92] },
      { y: 0.28, z: 0.08, color: 0x10b981, widths: [0.64, 1.02, 0.56] },
      { y: -0.28, z: -0.08, color: 0x6ee7b7, widths: [0.92, 0.58, 0.74] },
      { y: -0.84, z: -0.24, color: 0x2dd4bf, widths: [0.72, 0.88, 0.62] },
    ];
    trackSpecs.forEach((tr, rowIdx) => {
      const rail = new THREE.Mesh(
        new THREE.BoxGeometry(3.25, 0.022, 0.03),
        new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.18 }),
      );
      rail.position.set(0, tr.y, tr.z - 0.08);
      autoGroup.add(rail);

      let cursorX = -1.28;
      tr.widths.forEach((w) => {
        const clipMat = new THREE.MeshStandardMaterial({
          color: tr.color,
          emissive: tr.color,
          emissiveIntensity: 0.28,
          metalness: 0.58,
          roughness: 0.18,
          transparent: true,
          opacity: 0.9,
          envMapIntensity: 1.4,
        });
        const clip = new THREE.Mesh(new THREE.BoxGeometry(w, 0.3, 0.14), clipMat);
        const cx = cursorX + w / 2;
        clip.position.set(cx, tr.y, tr.z);
        autoGroup.add(clip);
        trackClips.push({ mesh: clip, mat: clipMat, baseX: cx, speed: 0.34 + rowIdx * 0.1, halfW: w / 2 });
        cursorX += w + 0.2;
      });
    });

    const playhead = new THREE.Mesh(
      new THREE.BoxGeometry(0.045, 2.35, 0.62),
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0x34d399,
        emissiveIntensity: 1.8,
        metalness: 0.5,
        roughness: 0.1,
      }),
    );
    autoGroup.add(playhead);
    autoGroup.scale.setScalar(0.001);
    autoGroup.visible = false;
    masterRig.add(autoGroup);

    // ── ARTIFACT 5: AGENTIC — Dual-Shell Director Crystal Hub + Racing 3D Data Packets ──
    const agenticGroup = new THREE.Group();
    const hubInner = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.54, 0),
      new THREE.MeshPhysicalMaterial({
        color: 0xc084fc,
        emissive: 0x7e22ce,
        emissiveIntensity: 0.85,
        metalness: 0.72,
        roughness: 0.12,
        clearcoat: 1,
        flatShading: true,
      }),
    );
    const hubCage = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.76, 0),
      new THREE.MeshStandardMaterial({ color: 0xe9d5ff, wireframe: true, transparent: true, opacity: 0.38 }),
    );
    agenticGroup.add(hubInner, hubCage);

    const orbitTrack1 = new THREE.Mesh(
      new THREE.TorusGeometry(1.36, 0.018, 12, 84),
      new THREE.MeshStandardMaterial({ color: 0xc084fc, emissive: 0x9333ea, emissiveIntensity: 0.7, transparent: true, opacity: 0.65 }),
    );
    orbitTrack1.rotation.x = Math.PI / 2.5;
    const orbitTrack2 = new THREE.Mesh(
      new THREE.TorusGeometry(1.12, 0.012, 12, 72),
      new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x06b6d4, emissiveIntensity: 0.7, transparent: true, opacity: 0.45 }),
    );
    orbitTrack2.rotation.y = Math.PI / 3;
    agenticGroup.add(orbitTrack1, orbitTrack2);

    const orbitalNodes: THREE.Mesh[] = [];
    const dataPackets: { mesh: THREE.Mesh; curve: THREE.CatmullRomCurve3; offset: number }[] = [];
    const nodeGeo = new THREE.IcosahedronGeometry(0.19, 0);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xf3e8ff,
      emissive: 0x9333ea,
      emissiveIntensity: 0.55,
      metalness: 0.8,
      roughness: 0.16,
      envMapIntensity: 1.5,
    });
    const packetGeo = new THREE.SphereGeometry(0.055, 10, 10);
    const packetMat = new THREE.MeshBasicMaterial({ color: 0x67e8f9 });

    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const nx = Math.cos(a) * 1.36;
      const ny = Math.sin(a * 2) * 0.46;
      const nz = Math.sin(a) * 1.36;
      const node = new THREE.Mesh(nodeGeo, nodeMat);
      node.position.set(nx, ny, nz);
      agenticGroup.add(node);
      orbitalNodes.push(node);

      const conduitCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(nx * 0.5, ny * 0.65 + 0.28, nz * 0.5),
        new THREE.Vector3(nx, ny, nz),
      ]);
      const conduit = new THREE.Mesh(
        new THREE.TubeGeometry(conduitCurve, 20, 0.014, 6, false),
        new THREE.MeshBasicMaterial({ color: 0xa855f7, transparent: true, opacity: 0.5 }),
      );
      agenticGroup.add(conduit);

      const pkt = new THREE.Mesh(packetGeo, packetMat);
      agenticGroup.add(pkt);
      dataPackets.push({ mesh: pkt, curve: conduitCurve, offset: i / 6 });
    }
    agenticGroup.scale.setScalar(0.001);
    agenticGroup.visible = false;
    masterRig.add(agenticGroup);

    const modeGroups: Record<StudioMode, THREE.Group> = {
      visuals: visualsGroup,
      audio: audioGroup,
      avatar: avatarGroup,
      automations: autoGroup,
      agentic: agenticGroup,
    };

    const modeColorMap: Record<StudioMode, number> = {
      visuals: 0x22d3ee,
      audio: 0xf59e0b,
      avatar: 0xf472b6,
      automations: 0x34d399,
      agentic: 0xc084fc,
    };

    // Inertia drag orbit (mouse + touch) & zero-alloc scratch objects
    let isDragging = false;
    let lastDragX = 0;
    let lastDragY = 0;
    let dragRotY = 0;
    let dragRotX = 0;
    let velY = 0;
    let velX = 0;
    let hoverX = 0;
    let hoverY = 0;
    let curRotY = 0;
    let curRotX = 0;
    let whipSpin = 0;
    let camZ = 5.35;
    const _targetColor = new THREE.Color(0x22d3ee);
    const _pktPos = new THREE.Vector3();

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastDragX = e.clientX;
      lastDragY = e.clientY;
      velY = 0;
      velX = 0;
    };
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (e.pointerType === 'mouse') {
        hoverX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.9;
        hoverY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.55;
      }
      if (isDragging) {
        const dx = e.clientX - lastDragX;
        const dy = e.clientY - lastDragY;
        dragRotY += dx * 0.011;
        dragRotX = THREE.MathUtils.clamp(dragRotX + dy * 0.008, -0.75, 0.75);
        velY = dx * 0.16;
        velX = dy * 0.1;
        lastDragX = e.clientX;
        lastDragY = e.clientY;
      }
    };
    const onPointerUp = () => {
      isDragging = false;
    };

    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!container) return;
      width = container.clientWidth || 360;
      height = container.clientHeight || 360;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(container);

    let onScreen = false;
    let raf = 0;
    let stopped = false;
    let elapsed = 0;
    const clock = new THREE.Clock();

    const renderFrame = (dt: number) => {
      elapsed += dt;
      const mode = activeModeRef.current;

      // Mode switch camera dolly + rotational whip burst
      if (modeSwitchKickRef.current > 0.01) {
        velY += modeSwitchKickRef.current * 4.2;
        camZ = 4.65;
        modeSwitchKickRef.current = 0;
      }

      // Momentum inertia decay when not dragging
      if (!isDragging) {
        dragRotY += velY * dt;
        dragRotX = THREE.MathUtils.clamp(dragRotX + velX * dt, -0.75, 0.75);
        const decay = Math.exp(-3.4 * dt);
        velY *= decay;
        velX *= decay;
      }

      camZ = THREE.MathUtils.damp(camZ, 5.35, 5.0, dt);
      camera.position.z = camZ;

      curRotY = THREE.MathUtils.damp(curRotY, hoverX + dragRotY, 6.5, dt);
      curRotX = THREE.MathUtils.damp(curRotX, hoverY + dragRotX, 6.5, dt);
      whipSpin = THREE.MathUtils.damp(whipSpin, 0, 5.0, dt);

      masterRig.rotation.y = curRotY + elapsed * 0.28 + whipSpin;
      masterRig.rotation.x = curRotX + Math.sin(elapsed * 0.7) * 0.08;
      masterRig.position.y = Math.sin(elapsed * 1.15) * 0.07;

      _targetColor.setHex(modeColorMap[mode]);
      accentLight.color.lerp(_targetColor, Math.min(1, dt * 6));
      floorRing2.material.color.lerp(_targetColor, Math.min(1, dt * 6));
      moteMat.color.lerp(_targetColor, Math.min(1, dt * 6));
      motes.rotation.y = elapsed * 0.16;

      (Object.keys(modeGroups) as StudioMode[]).forEach((k) => {
        const g = modeGroups[k];
        const target = k === mode ? 1 : 0.001;
        const nextScale = THREE.MathUtils.damp(g.scale.x, target, 9.0, dt);
        g.scale.setScalar(nextScale);
        g.visible = nextScale > 0.02;
      });

      // Rich kinetic choreography per mode
      if (visualsGroup.visible) {
        const irisOpen = Math.sin(elapsed * 1.05);
        irisGroup.rotation.z = irisOpen * 0.34;
        for (let i = 0; i < irisBlades.length; i++) {
          const a = (i / 8) * Math.PI * 2;
          const r = 0.54 + irisOpen * 0.05;
          irisBlades[i].position.set(Math.cos(a) * r, Math.sin(a) * r, 0);
        }
        wideFrame.position.y = 0.62 + Math.sin(elapsed * 1.2) * 0.1;
        vertFrame.position.y = -0.28 + Math.cos(elapsed * 1.1) * 0.1;
        scopeFrame.position.x = 0.15 + Math.sin(elapsed * 0.9) * 0.12;
      }
      if (audioGroup.visible) {
        for (let i = 0; i < eqBars.length; i++) {
          const h = 0.32 + Math.abs(Math.sin(elapsed * 2.8 + i * 0.38) * Math.cos(elapsed * 1.3 - i * 0.22)) * 1.25;
          eqBars[i].scale.y = h;
        }
        audioRing1.rotation.z = elapsed * 0.55;
        audioRing2.rotation.z = -elapsed * 0.42;
      }
      if (avatarGroup.visible) {
        outerGimbal.rotation.z = elapsed * 0.55;
        innerGimbal.rotation.y = -elapsed * 0.45;
        scanRing.position.y = Math.sin(elapsed * 1.6) * 0.68;
        portraitCore.rotation.y = -elapsed * 0.32;
      }
      if (autoGroup.visible) {
        const px = Math.sin(elapsed * 1.1) * 1.32;
        playhead.position.x = px;
        for (let i = 0; i < trackClips.length; i++) {
          const item = trackClips[i];
          const cx = item.baseX + Math.sin(elapsed * item.speed + i) * 0.14;
          item.mesh.position.x = cx;
          const hit = Math.abs(px - cx) < item.halfW + 0.08;
          item.mat.emissiveIntensity = THREE.MathUtils.damp(item.mat.emissiveIntensity, hit ? 1.15 : 0.24, 12, dt);
        }
      }
      if (agenticGroup.visible) {
        hubInner.rotation.y = -elapsed * 0.72;
        hubInner.rotation.x = Math.sin(elapsed * 0.85) * 0.32;
        hubCage.rotation.y = elapsed * 0.35;
        orbitTrack1.rotation.z = elapsed * 0.4;
        orbitTrack2.rotation.z = -elapsed * 0.3;
        for (let i = 0; i < orbitalNodes.length; i++) {
          orbitalNodes[i].rotation.y = elapsed * 0.9 + i;
        }
        for (let i = 0; i < dataPackets.length; i++) {
          const dp = dataPackets[i];
          const u = (elapsed * 0.42 + dp.offset) % 1;
          dp.curve.getPointAt(u, _pktPos);
          dp.mesh.position.copy(_pktPos);
        }
      }

      renderer.render(scene, camera);
    };

    const tick = () => {
      raf = 0;
      const dt = Math.min(clock.getDelta(), 0.1);
      renderFrame(dt);
      if (!stopped && onScreen && !document.hidden && !reduced.matches) {
        raf = requestAnimationFrame(tick);
      }
    };

    const refresh = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      if (stopped) return;
      clock.getDelta();
      if (reduced.matches) {
        (Object.keys(modeGroups) as StudioMode[]).forEach((k) => {
          const g = modeGroups[k];
          const on = k === activeModeRef.current;
          g.scale.setScalar(on ? 1 : 0.001);
          g.visible = on;
        });
        renderFrame(0.016);
      } else if (onScreen && !document.hidden) {
        raf = requestAnimationFrame(tick);
      }
    };

    const io = new IntersectionObserver((entries) => {
      onScreen = entries[entries.length - 1].isIntersecting;
      refresh();
    });
    io.observe(container);
    document.addEventListener('visibilitychange', refresh);
    reduced.addEventListener('change', refresh);

    const modePoll = reduced.matches
      ? window.setInterval(() => {
          refresh();
        }, 250)
      : 0;

    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
      if (modePoll) window.clearInterval(modePoll);
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', refresh);
      reduced.removeEventListener('change', refresh);
      envTex.dispose();
      renderer.dispose();
    };
  }, []);

  if (!webglReady) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#0e101a] to-[#07080d] text-white/40 font-mono text-xs uppercase tracking-widest">
        Creative Pipeline Preview
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      data-cursor="DRAG"
      style={{ touchAction: 'pan-y' }}
      className="relative w-full h-full cursor-grab active:cursor-grabbing select-none"
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
};

const AiToolsSection = () => {
  const [activeMode, setActiveMode] = useState<StudioMode>('visuals');
  const currentMode = studioModes.find((m) => m.id === activeMode) || studioModes[0];

  return (
    <section id="ai-studio" className="py-20 md:py-28 bg-[#050508] relative border-t border-white/[0.06] overflow-hidden">
      {/* Subtle architectural top light */}
      <div className="absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(168,85,247,0.09)_0%,transparent_75%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Editorial Header */}
        <div className="max-w-3xl mx-auto text-center mb-10 md:mb-14">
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

        {/* 5 Pure AI Mode Selector Rail — Crisp Lucide Icons, Horizontal Snap on Narrow Mobile */}
        <div className="mb-7 md:mb-9">
          <div
            role="tablist"
            aria-label="Creative Intelligence studio modes"
            className="flex md:flex-wrap md:justify-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 md:mx-0 md:px-0"
          >
            {studioModes.map((m) => {
              const isActive = activeMode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveMode(m.id)}
                  className={`pressable relative flex-shrink-0 min-h-[44px] flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-[13px] font-medium transition-colors duration-200 border ${
                    isActive
                      ? 'text-white border-white/25 bg-white/[0.08]'
                      : 'text-white/60 border-white/[0.08] bg-white/[0.02] hover:text-white hover:bg-white/[0.05]'
                  }`}
                >
                  <span style={{ color: isActive ? m.accentCss : undefined }} className="transition-colors">
                    {modeIcons[m.id]}
                  </span>
                  <span className="whitespace-nowrap">{m.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="aiStudioActivePill"
                      className="absolute inset-0 rounded-full -z-10"
                      style={{
                        background: `linear-gradient(135deg, ${m.accentSoft}, rgba(255,255,255,0.03))`,
                        boxShadow: `0 0 24px ${m.accentSoft}`,
                      }}
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Architectural Split Studio Stage (ZERO nested cards-inside-cards) */}
        <div className="rounded-[26px] sm:rounded-[30px] bg-[#090a11] border border-white/[0.09] overflow-hidden shadow-[0_32px_90px_-30px_rgba(0,0,0,0.9)]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* LEFT 5 COLS — Bespoke Mode-Morphing 3D Sculpture Stage + 3-Step Workflow Strip */}
            <div className="lg:col-span-5 flex flex-col border-b lg:border-b-0 lg:border-r border-white/[0.08] bg-[#06070c]">
              {/* Top Stage Readout Bar (Zero overlapping labels on mobile!) */}
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.06] font-mono text-[10px] tracking-[0.2em] uppercase">
                <span className="flex items-center gap-2 text-white/75 min-w-0">
                  <span
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: currentMode.accentCss }}
                  />
                  <span className="truncate">{currentMode.index} / 05 · {currentMode.stageTag}</span>
                </span>
                <span className="hidden sm:inline text-white/35 flex-shrink-0">Drag</span>
              </div>

              {/* 3D Interactive Canvas Stage */}
              <div className="relative h-[270px] sm:h-[330px] lg:h-[360px] w-full overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(circle at 50% 50%, ${currentMode.accentSoft}, transparent 68%)`,
                  }}
                />
                <Studio3DStage activeMode={activeMode} />

                {/* Clean subtle frame corners */}
                <span className="pointer-events-none absolute top-3 left-3 w-3.5 h-3.5 border-l border-t border-white/15" />
                <span className="pointer-events-none absolute top-3 right-3 w-3.5 h-3.5 border-r border-t border-white/15" />
                <span className="pointer-events-none absolute bottom-3 left-3 w-3.5 h-3.5 border-l border-b border-white/15" />
                <span className="pointer-events-none absolute bottom-3 right-3 w-3.5 h-3.5 border-r border-b border-white/15" />
              </div>

              {/* Real 3-Stage Human-in-the-Loop Process Bar */}
              <div className="px-5 py-4 border-t border-white/[0.07] bg-[#080910]">
                <p className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-white/40 mb-2.5">
                  Human-Led Production Flow
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {currentMode.pipeline.map((step, idx) => (
                    <div key={step} className="min-w-0">
                      <span
                        className="block font-mono text-[10px] font-semibold mb-0.5 tabular-nums"
                        style={{ color: currentMode.accentCss }}
                      >
                        0{idx + 1}
                      </span>
                      <span className="block text-[11.5px] sm:text-[12px] text-white/80 font-medium leading-tight">
                        {step}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT 7 COLS — Clean Editorial Capabilities Dossier */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentMode.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-7"
                >
                  {/* Mode Header */}
                  <div>
                    <span
                      className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] font-semibold px-3 py-1 rounded-full border mb-3.5"
                      style={{
                        color: currentMode.accentCss,
                        backgroundColor: currentMode.accentSoft,
                        borderColor: currentMode.accentBorder,
                      }}
                    >
                      {modeIcons[currentMode.id]}
                      <span>{currentMode.category}</span>
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                      {currentMode.label}
                    </h3>
                    <p className="text-white/68 text-[14.5px] sm:text-[15.5px] leading-[1.65] mt-2.5 max-w-2xl">
                      {currentMode.tagline}
                    </p>
                  </div>

                  {/* 2x2 Architectural Hairline Capabilities Grid (No nested card boxes!) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-white/[0.08]">
                    {currentMode.capabilities.map((cap, i) => (
                      <div
                        key={cap.title}
                        className={`py-4 sm:py-5 border-b border-white/[0.08] ${
                          i % 2 === 0 ? 'sm:pr-6 sm:border-r sm:border-white/[0.08]' : 'sm:pl-6'
                        }`}
                      >
                        <div className="flex items-baseline gap-2.5 mb-1">
                          <span
                            className="font-mono text-[10.5px] tabular-nums font-semibold"
                            style={{ color: currentMode.accentCss }}
                          >
                            0{i + 1}
                          </span>
                          <h4 className="font-display text-[15px] font-semibold text-white">
                            {cap.title}
                          </h4>
                        </div>
                        <p className="text-[13px] text-white/60 leading-relaxed pl-6">
                          {cap.detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Production Stack & Proof Action */}
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 pt-1">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/45 mb-2.5">
                        Primary Production Tools
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {currentMode.tools.map((tool) => (
                          <span
                            key={tool}
                            className="text-[12px] font-medium text-white/85 bg-white/[0.04] border border-white/[0.1] px-3 py-1.5 rounded-lg"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => scrollToSection('creative-works')}
                      className="pressable cursor-hot inline-flex items-center gap-2 text-[13px] font-semibold text-white/85 hover:text-white whitespace-nowrap self-start sm:self-end"
                    >
                      <span>See Live Work</span>
                      <ArrowUpRight size={15} style={{ color: currentMode.accentCss }} />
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

// ─── VIDEO & IMAGE MODALS ───
function getItemTag(item: WorkItem): string {
  return item.type === 'image' ? 'Graphics' : 'Video & Motion';
}

function VideoModal({ item, onClose }: { item: WorkItem; onClose: () => void }) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const isVertical = item.aspect === 'vertical';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title || 'Video player'}
      className="fixed inset-0 z-[999] bg-black/92 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-fadeIn"
      onClick={onClose}
    >
      <button
        type="button"
        autoFocus
        onClick={onClose}
        aria-label="Close video player"
        className="pressable absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 flex items-center justify-center rounded-full bg-white/12 backdrop-blur-md border border-white/20 text-white z-50 hover:bg-white/22"
      >
        <X size={19} />
      </button>

      <div
        className={`relative rounded-2xl overflow-hidden bg-[#06060b] border border-white/10 shadow-2xl ${isVertical ? '' : 'w-full max-w-5xl aspect-video'}`}
        style={isVertical ? { width: 'min(94vw, 430px)', aspectRatio: '9 / 16', maxHeight: '90vh' } : undefined}
        onClick={(e) => e.stopPropagation()}
      >
        {!loaded && (
          <div className="absolute inset-0 bg-[#090a10] flex flex-col items-center justify-center gap-3 z-10">
            <div className="w-11 h-11 rounded-full border-2 border-white/15 border-t-purple-400 animate-spin" />
            <p className="font-mono text-white/45 text-[11px] tracking-[0.22em] uppercase">Loading Video</p>
          </div>
        )}
        <iframe
          className={`transition-opacity duration-400 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          style={
            isVertical
              ? {
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  height: '100%',
                  width: '316%',
                  border: '0',
                }
              : { width: '100%', height: '100%', border: '0' }
          }
          src={`https://www.youtube-nocookie.com/embed/${item.id}?autoplay=1&controls=${isVertical ? 0 : 1}&modestbranding=1&rel=0&playsinline=1&mute=0&fs=0`}
          title={item.title || 'Video'}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
          allowFullScreen
          onLoad={() => setLoaded(true)}
        />
      </div>
    </div>
  );
}

function ImageModal({ src, title, onClose }: { src: string; title?: string; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={title || 'Artwork preview'}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[999] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close image preview"
        className="pressable absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 rounded-full bg-white/12 border border-white/20 flex items-center justify-center text-white hover:bg-white/22 z-[60]"
      >
        <X size={19} />
      </button>
      <motion.img
        initial={{ scale: 0.94, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        src={src}
        alt={title || 'Portfolio artwork'}
        className="max-h-[90vh] max-w-[92vw] object-contain rounded-xl shadow-2xl cursor-default"
        onClick={(e) => e.stopPropagation()}
        referrerPolicy="no-referrer"
      />
    </motion.div>
  );
}

// ─── VIDEO CARD (STATIC THUMBNAIL + CLICK-TO-PLAY MODAL, ZERO MOBILE AUTOPLAY) ───
const VideoCard: React.FC<{
  item: WorkItem;
  onCardClick: (item: WorkItem) => void;
  eager?: boolean;
}> = ({ item, onCardClick, eager }) => {
  const isVertical = item.aspect === 'vertical';
  const isSquare = item.aspect === 'aspect-square';

  const initialThumb =
    item.thumbnail ||
    (isVertical
      ? `https://i.ytimg.com/vi/${item.id}/hqdefault.jpg`
      : `https://i.ytimg.com/vi/${item.id}/maxresdefault.jpg`);

  const fallbackThumbnail = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    if (img.src.includes('maxresdefault') || img.src.includes('sddefault')) {
      img.src = `https://i.ytimg.com/vi/${item.id}/hqdefault.jpg`;
    } else if (img.src.includes('hqdefault')) {
      img.src = `https://i.ytimg.com/vi/${item.id}/mqdefault.jpg`;
    }
  };

  return (
    <button
      type="button"
      data-cursor="PLAY"
      aria-label={`Play video: ${item.title}`}
      className="break-inside-avoid block w-full text-left cursor-pointer group"
      onClick={() => onCardClick(item)}
    >
      <div
        className={`relative overflow-hidden rounded-xl md:rounded-2xl bg-[#0c0d14] ${
          isVertical ? 'aspect-[9/16]' : isSquare ? 'aspect-square' : 'aspect-video'
        } ring-1 ring-white/[0.07] transition-all duration-300 group-hover:ring-purple-400/35 group-hover:shadow-[0_18px_46px_rgba(0,0,0,0.72)]`}
      >
        <img
          src={initialThumb}
          onLoad={(e) => {
            const img = e.currentTarget;
            if (img.naturalWidth <= 120 && !img.src.includes('hqdefault') && !img.src.includes('mqdefault')) {
              img.src = `https://i.ytimg.com/vi/${item.id}/hqdefault.jpg`;
            }
          }}
          onError={fallbackThumbnail}
          className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out ${
            isVertical ? 'scale-[1.36] origin-center group-hover:scale-[1.42]' : 'group-hover:scale-[1.04]'
          }`}
          alt={item.title || 'Portfolio video'}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent pointer-events-none" />

        <span className="absolute top-2.5 left-2.5 z-20 px-2.5 py-[3px] rounded-full bg-black/60 backdrop-blur-sm font-mono text-[8.5px] sm:text-[9px] font-medium uppercase tracking-[0.14em] text-white/80 border border-white/[0.12] pointer-events-none">
          {getItemTag(item)}
        </span>

        {item.title && (
          <div className="absolute bottom-0 left-0 right-0 z-10 p-3.5 md:p-4 bg-gradient-to-t from-black/92 via-black/45 to-transparent">
            <p className="text-white text-[12px] md:text-[13.5px] font-semibold leading-snug drop-shadow-md line-clamp-2">
              {item.title}
            </p>
          </div>
        )}

        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
          <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-black/55 backdrop-blur-md border border-white/30 flex items-center justify-center shadow-[0_6px_26px_rgba(0,0,0,0.55)] group-hover:bg-white group-hover:text-black group-hover:scale-105 text-white transition-all duration-250">
            <Play size={18} className="fill-current translate-x-[1.5px]" />
          </div>
        </div>
      </div>
    </button>
  );
};

// ─── CREATIVE WORKS GALLERY (ALL 135+ REAL ITEMS PRESERVED IN LOCKED CURATED ORDER) ───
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

  const counts = useMemo(
    () => ({
      'All Work': allWorks.length,
      'Video & Motion': allWorks.filter((w) => w.category === 'Video & Motion').length,
      'Graphics & Design': allWorks.filter((w) => w.category === 'Graphics & Design').length,
    }),
    [],
  );

  const filtered = useMemo(
    () => (activeCategory === 'All Work' ? allWorks : allWorks.filter((item) => item.category === activeCategory)),
    [activeCategory],
  );

  const displayed = useMemo(() => filtered.slice(0, visibleCount), [filtered, visibleCount]);
  const remaining = filtered.length - displayed.length;

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  };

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

          {/* Filter pills with item counts */}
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
                  className={`pressable min-h-[42px] px-4 md:px-5 py-2 rounded-full text-[13px] font-medium flex items-center gap-2 border ${
                    active
                      ? 'bg-white text-[#06060b] border-white shadow-[0_8px_24px_rgba(255,255,255,0.14)]'
                      : 'bg-white/[0.04] text-white/65 border-white/[0.09] hover:bg-white/[0.08] hover:text-white'
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`font-mono text-[10.5px] tabular-nums ${
                      active ? 'text-black/55' : 'text-white/35'
                    }`}
                  >
                    {counts[cat as keyof typeof counts]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-3.5 md:gap-4">
          {displayed.map((item, index) => (
            <div
              key={`${item.id || item.src}-${index}`}
              className="break-inside-avoid mb-3.5 md:mb-4"
            >
              {item.type === 'image' ? (
                <button
                  type="button"
                  data-cursor="VIEW"
                  aria-label={`View artwork: ${item.title}`}
                  className="relative block w-full overflow-hidden rounded-2xl bg-[#0c0d14] ring-1 ring-white/[0.07] hover:ring-purple-400/35 cursor-pointer group text-left transition-all duration-300"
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
                  <span className="absolute top-2.5 left-2.5 z-20 px-2.5 py-[3px] rounded-full bg-black/60 backdrop-blur-sm font-mono text-[8.5px] sm:text-[9px] font-medium uppercase tracking-[0.14em] text-white/80 border border-white/[0.12] pointer-events-none">
                    {getItemTag(item)}
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4">
                    <p className="text-white text-[13px] font-semibold leading-snug drop-shadow-md">
                      {item.title !== 'Creative Design' ? item.title : 'Inspect Artwork'}
                    </p>
                    <span className="w-8 h-8 rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center text-white flex-shrink-0">
                      <Eye size={14} />
                    </span>
                  </div>
                </button>
              ) : (
                <VideoCard item={item} onCardClick={onPlayVideo} eager={index < 8} />
              )}
            </div>
          ))}
        </div>

        {/* Progressive Load Controls — Keeps Initial DOM Fast While Keeping 100% of Work 1 Click Away */}
        {remaining > 0 && (
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setVisibleCount((c) => c + 24)}
              className="pressable cursor-hot min-h-[48px] px-7 rounded-full bg-white text-[#06060b] font-semibold text-[13.5px] hover:bg-purple-50"
            >
              Load More Work ({Math.min(24, remaining)} more)
            </button>
            <button
              type="button"
              onClick={() => setVisibleCount(filtered.length)}
              className="pressable cursor-hot min-h-[48px] px-6 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.12] text-white/80 hover:text-white font-medium text-[13.5px]"
            >
              Show All ({filtered.length})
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
  if (t.src.includes('maxresdefault') || t.src.includes('sddefault')) {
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
      { kind: 'video', id: 'aMfbbqBKJFk', aspect: 'horizontal', img: ytThumb('aMfbbqBKJFk'), t: 'Cinematic 4K Showreel', k: 'Showreel' },
      { kind: 'video', id: 'lGdFXT4YXNE', aspect: 'vertical', img: ytThumb('lGdFXT4YXNE'), t: 'Nakshatra — Launch Film', k: 'Real Estate' },
      { kind: 'video', id: 'NyyMRQHWfcE', aspect: 'horizontal', img: ytThumb('NyyMRQHWfcE'), t: 'Cinematic Ad Film', k: 'Advertising' },
      { kind: 'video', id: 'KK-4B8JKzBQ', aspect: 'horizontal', img: ytThumb('KK-4B8JKzBQ'), t: 'Krishnashray — Senior Living', k: 'Real Estate' },
      { kind: 'video', id: 'UVlZmflV9Kw', aspect: 'vertical', img: ytThumb('UVlZmflV9Kw'), t: 'WCR — Railway Safety PSA', k: 'Public Service' },
      { kind: 'video', id: 'iDjxRU1tiUw', aspect: 'horizontal', img: ytThumb('iDjxRU1tiUw'), t: 'HCET — Campus Promo', k: 'Education' },
      { kind: 'video', id: '_v_U-I4VKG4', aspect: 'vertical', img: ytThumb('_v_U-I4VKG4'), t: 'Dr. Paul — Brand Reel', k: 'Healthcare' },
      { kind: 'video', id: 'xknHIGn7GA4', aspect: 'horizontal', img: ytThumb('xknHIGn7GA4'), t: 'SAM — Cricket World Cup', k: 'Sports' },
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
      { kind: 'video', id: 'hgdI993TCwE', aspect: 'aspect-square', img: ytThumb('hgdI993TCwE'), t: 'Krishnashray — Motion Graphics', k: 'Mograph' },
      { kind: 'video', id: 'ckqwp5DZ154', aspect: 'aspect-square', img: 'https://i.ytimg.com/vi/ckqwp5DZ154/hqdefault.jpg', t: 'Motion Book Animation', k: '2D Animation' },
      { kind: 'video', id: 'TDVAYyk_rWU', aspect: 'aspect-square', img: ytThumb('TDVAYyk_rWU'), t: 'Brain Discovery — Explainer', k: 'Explainer' },
      { kind: 'video', id: '4ooLnEDfc1s', aspect: 'horizontal', img: ytThumb('4ooLnEDfc1s'), t: 'World Environment Day — PSA', k: 'Kinetic' },
      { kind: 'video', id: 'HygEDCPohh8', aspect: 'aspect-square', img: ytThumb('HygEDCPohh8'), t: 'Udyam Villa — Promo', k: 'Title Seq' },
      { kind: 'video', id: '85ahifvJFXo', aspect: 'aspect-square', img: ytThumb('85ahifvJFXo'), t: 'UCB — Brand Film', k: 'Logo Anim' },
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
  { kind: 'video', id: 'aMfbbqBKJFk', aspect: 'horizontal', img: ytThumb('aMfbbqBKJFk'), t: 'Cinematic 4K Showreel', k: 'Showreel' },
  { kind: 'video', id: 'DxlG4S1B7jI', aspect: 'vertical', img: ytThumb('DxlG4S1B7jI'), t: 'CGI AI Product Commercial', k: 'AI Commercial' },
  { kind: 'video', id: 'OEVnJtqnaLc', aspect: 'horizontal', img: ytThumb('OEVnJtqnaLc'), t: 'SAM — End of Season Sale', k: 'Brand Film' },
  { kind: 'image', img: 'https://res.cloudinary.com/dijteej5k/image/upload/q_auto,f_auto/v1776607927/MAR26_JKLC056_IPL_CAMP_MKV2B_OOH_ADPT_1-1_gwj2xs.jpg', t: 'JK Lakshmi — IPL Campaign', k: 'OOH Design' },
  { kind: 'video', id: 'UVlZmflV9Kw', aspect: 'vertical', img: ytThumb('UVlZmflV9Kw'), t: 'WCR — Railway Safety PSA', k: 'Railways PSA' },
  { kind: 'image', img: 'https://res.cloudinary.com/dijteej5k/image/upload/q_auto,f_auto/v1776355461/portfolio/social/Why_go_through_the_stress_of_building_from_scratchUdyam_Villas_bring_you_the_best_of_both_worlds.jpg', t: 'Udyam Villas — Campaign', k: 'Brand Design' },
  { kind: 'video', id: '4ooLnEDfc1s', aspect: 'horizontal', img: ytThumb('4ooLnEDfc1s'), t: 'World Environment Day 2026', k: 'Motion' },
  { kind: 'video', id: 'hgdI993TCwE', aspect: 'aspect-square', img: ytThumb('hgdI993TCwE'), t: 'Krishnashray Motion Graphics', k: 'Mograph' },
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

  const handlePlayVideo = useCallback((item: WorkItem) => {
    setModalItem(item);
  }, []);

  const handlePreviewImage = useCallback((src: string, title?: string) => {
    setSelectedImage({ src, title });
  }, []);

  return (
    <div className="min-h-screen bg-[#050508] text-[#f4f4f8] font-sans">
      <div className="vignette" aria-hidden="true" />
      <ScrollProgress />
      <CustomCursor />
      <Header />
      <main id="main-content">
        <Hero onPlayVideo={handlePlayVideo} />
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

      {modalItem && <VideoModal item={modalItem} onClose={() => setModalItem(null)} />}
      <AnimatePresence>
        {selectedImage && (
          <ImageModal
            src={selectedImage.src}
            title={selectedImage.title}
            onClose={() => setSelectedImage(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
