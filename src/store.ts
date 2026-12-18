/**
 * Global state management with Zustand.
 * Products: Supabase-backed (with fallback to localStorage)
 * Wishlist: localStorage (user-specific, stores only IDs)
 * Site Settings: Supabase-backed (with defaults)
 * Auth: Supabase Auth
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  fetchProductsFromSupabase,
  addProductToSupabase,
  updateProductInSupabase,
  deleteProductFromSupabase,
  fetchSiteSettingsFromSupabase,
  updateSiteSettingsInSupabase,
  uploadImageToSupabase,
  compressImageToDataUrl,
  signInAdmin,
  signOutAdmin,
  onAuthChanged,
  isSupabaseConfigured,
  ensureSiteSettingsRowExists,
  fetchBlogsFromSupabase,
  addBlogPostToSupabase,
  updateBlogPostInSupabase,
  deleteBlogPostFromSupabase,
  fetchTeamFromSupabase,
  addTeamMemberToSupabase,
  updateTeamMemberInSupabase,
  deleteTeamMemberFromSupabase,
  fetchFaqsFromSupabase,
  addFaqToSupabase,
  updateFaqInSupabase,
  deleteFaqFromSupabase,
  fetchReelsFromSupabase,
  addReelToSupabase,
  updateReelInSupabase,
  deleteReelFromSupabase,
} from './lib/supabaseService';
import {
  DEFAULT_SITE_SETTINGS,
  type SiteSettings,
  type BlogPost,
  type TeamMember,
  type FAQ,
  type ReelItem,
  DEFAULT_BLOGS,
  DEFAULT_TEAM_MEMBERS,
  DEFAULT_FAQS,
  DEFAULT_REELS,
} from './lib/siteConfig';

// ── Types ─────────────────────────────────────────────────────────────

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
  images?: string[];
  highlights?: string;
  createdAt?: number;
  isSoldOut?: boolean;
  imageAlt?: string;
  
  // Shop with confidence overrides (optional per-product)
  confidenceItem1?: string;
  confidenceItem2?: string;
  confidenceItem3?: string;
  confidenceItem4?: string;
  confidenceItem5?: string;
  confidenceItem6?: string;

  // Atelier Quick Facts (GEO / Search Optimization)
  craftingTime?: string;
  origin?: string;
  customization?: string;
  embroidery?: string;
  shipping?: string;
}

interface StoreState {
  products: Product[];
  blogs: BlogPost[];
  teamMembers: TeamMember[];
  faqs: FAQ[];
  reels: ReelItem[];
  siteSettings: SiteSettings;
  isLoading: boolean;
  isSettingsLoading: boolean;
  error: string | null;
  isAdmin: boolean;
  adminEmail: string | null;
  isDatabaseEmpty: boolean;
  fetchProducts: () => Promise<void>;
  fetchBlogs: () => Promise<void>;
  fetchTeamMembers: () => Promise<void>;
  fetchFaqs: () => Promise<void>;
  fetchReels: () => Promise<void>;
  fetchSiteSettings: () => Promise<void>;
  addProduct: (product: Omit<Product, 'id'>, imageFile?: File) => Promise<{ success: boolean; error?: string }>;
  updateProduct: (id: string, fields: Partial<Product>, imageFile?: File) => Promise<{ success: boolean; error?: string }>;
  deleteProduct: (id: string) => Promise<{ success: boolean; error?: string }>;
  addBlogPost: (post: Omit<BlogPost, 'id' | 'createdAt'> & { createdAt?: number }, imageFile?: File) => Promise<{ success: boolean; error?: string }>;
  updateBlogPost: (id: string, fields: Partial<BlogPost>, imageFile?: File) => Promise<{ success: boolean; error?: string }>;
  deleteBlogPost: (id: string) => Promise<{ success: boolean; error?: string }>;
  addTeamMember: (member: Omit<TeamMember, 'id' | 'createdAt'>, imageFile?: File) => Promise<{ success: boolean; error?: string }>;
  updateTeamMember: (id: string, fields: Partial<TeamMember>, imageFile?: File) => Promise<{ success: boolean; error?: string }>;
  deleteTeamMember: (id: string) => Promise<{ success: boolean; error?: string }>;
  addFaq: (faq: Omit<FAQ, 'id' | 'createdAt'>) => Promise<{ success: boolean; error?: string }>;
  updateFaq: (id: string, fields: Partial<FAQ>) => Promise<{ success: boolean; error?: string }>;
  deleteFaq: (id: string) => Promise<{ success: boolean; error?: string }>;
  addReel: (reel: Omit<ReelItem, 'id' | 'createdAt'>, videoFile?: File, posterFile?: File) => Promise<{ success: boolean; error?: string }>;
  updateReel: (id: string, fields: Partial<ReelItem>, videoFile?: File, posterFile?: File) => Promise<{ success: boolean; error?: string }>;
  deleteReel: (id: string) => Promise<{ success: boolean; error?: string }>;
  updateSiteSettings: (
    settings: Partial<SiteSettings>,
    heroImageFile?: File,
    logoImageFile?: File,
    aboutImageFile?: File
  ) => Promise<{ success: boolean; error?: string }>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  setAdmin: (isAdmin: boolean, email: string | null) => void;
}

// ── Persistent wishlist store (localStorage) ──────────────────────────

interface WishlistStore {
  wishlistIds: string[];
  toggleWishlist: (productId: string) => void;
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      wishlistIds: [],
      toggleWishlist: (productId: string) => {
        const current = get().wishlistIds;
        const exists = current.includes(productId);
        set({ wishlistIds: exists ? current.filter((id) => id !== productId) : [...current, productId] });
      },
    }),
    { name: 'rachit-wishlist' }
  )
);

// ── Main store ────────────────────────────────────────────────────────

export const useStore = create<StoreState>()((set) => ({
  products: [],
  blogs: [],
  teamMembers: [],
  faqs: [],
  reels: DEFAULT_REELS,
  siteSettings: DEFAULT_SITE_SETTINGS,
  isLoading: true,
  isSettingsLoading: true,
  error: null,
  isAdmin: false,
  adminEmail: null,
  isDatabaseEmpty: false,

  fetchProducts: async () => {
    set({ isLoading: true, error: null });
    try {
      if (isSupabaseConfigured) {
        const products = await fetchProductsFromSupabase();
        set({ products, isLoading: false, isDatabaseEmpty: products.length === 0 });
        return;
      }
      const local = typeof window !== 'undefined' ? localStorage.getItem('rachit_products_fallback') : null;
      if (local) {
        try {
          const parsed = JSON.parse(local);
          set({ products: parsed, isLoading: false, isDatabaseEmpty: parsed.length === 0 });
          return;
        } catch {}
      }
      set({ products: [], isLoading: false, isDatabaseEmpty: true });
    } catch (error) {
      console.error('Failed to fetch products:', error);
      set({ products: [], isLoading: false, error: 'Failed to load products', isDatabaseEmpty: true });
    }
  },

  fetchSiteSettings: async () => {
    set({ isSettingsLoading: true });
    try {
      if (isSupabaseConfigured) {
        const settings = await fetchSiteSettingsFromSupabase();
        if (settings) { set({ siteSettings: { ...DEFAULT_SITE_SETTINGS, ...settings }, isSettingsLoading: false }); return; }
      }
      if (typeof window !== 'undefined') {
        const localMaint = localStorage.getItem('rachit_maintenance_fallback');
        const localMsg = localStorage.getItem('rachit_maintenance_message_fallback');
        const localSeoTitle = localStorage.getItem('rachit_seo_title_fallback');
        const localSeoDesc = localStorage.getItem('rachit_seo_description_fallback');
        const localSeoKw = localStorage.getItem('rachit_seo_keywords_fallback');
        const localFooterDesc = localStorage.getItem('rachit_footer_description_fallback');
        if (localMaint !== null || localMsg !== null || localSeoTitle !== null || localSeoDesc !== null || localSeoKw !== null || localFooterDesc !== null) {
          set((s) => ({
            siteSettings: {
              ...s.siteSettings,
              ...(localMaint !== null ? { isUnderMaintenance: localMaint === 'true' } : {}),
              ...(localMsg !== null ? { maintenanceMessage: localMsg } : {}),
              ...(localSeoTitle !== null ? { seoTitle: localSeoTitle } : {}),
              ...(localSeoDesc !== null ? { seoDescription: localSeoDesc } : {}),
              ...(localSeoKw !== null ? { seoKeywords: localSeoKw } : {}),
              ...(localFooterDesc !== null ? { footerDescription: localFooterDesc } : {}),
              ...(localStorage.getItem('rachit_confidence_fallback') ? JSON.parse(localStorage.getItem('rachit_confidence_fallback') || '{}') : {}),
            },
            isSettingsLoading: false,
          }));
          return;
        }
      }
      set({ isSettingsLoading: false });
    } catch (error) {
      console.error('Failed to fetch site settings:', error);
      set({ isSettingsLoading: false });
    }
  },

  addProduct: async (productInfo, imageFile) => {
    try {
      if (isSupabaseConfigured) {
        const newProduct = await addProductToSupabase(productInfo as any, imageFile);
        set((s) => ({ products: [newProduct, ...s.products], isDatabaseEmpty: false }));
        return { success: true };
      }

      const id = Math.random().toString(36).substring(2, 9);
      let imageUrl = productInfo.imageUrl || '';
      if (imageFile) {
        imageUrl = await compressImageToDataUrl(imageFile);
      }
      const p: Product = {
        ...productInfo,
        category: productInfo.category || 'Saree',
        id,
        imageUrl,
        createdAt: Date.now(),
      };
      set((s) => {
        const updated = [p, ...s.products];
        try { localStorage.setItem('rachit_products_fallback', JSON.stringify(updated)); } catch {}
        return { products: updated, isDatabaseEmpty: false };
      });
      return { success: true };
    } catch (error: any) {
      console.error('Failed to add product:', error);
      return { success: false, error: error?.message || 'Failed to add product' };
    }
  },

  updateProduct: async (id, fields, imageFile) => {
    try {
      if (isSupabaseConfigured) {
        let imageUrl = fields.imageUrl;
        if (imageFile) {
          try {
            imageUrl = await uploadImageToSupabase(imageFile);
          } catch {
            imageUrl = await compressImageToDataUrl(imageFile);
          }
        }
        const success = await updateProductInSupabase(id, { ...fields, imageUrl }, undefined);
        if (success) {
          set((s) => ({
            products: s.products.map((p) => p.id === id ? { ...p, ...fields, ...(imageUrl ? { imageUrl } : {}) } : p)
          }));
          return { success: true };
        }
        return { success: false, error: 'Database update failed' };
      }

      let uf = { ...fields };
      if (imageFile) {
        uf.imageUrl = await compressImageToDataUrl(imageFile);
      }
      set((s) => {
        const updated = s.products.map((p) => p.id === id ? { ...p, ...uf } : p);
        try { localStorage.setItem('rachit_products_fallback', JSON.stringify(updated)); } catch {}
        return { products: updated };
      });
      return { success: true };
    } catch (error: any) {
      console.error('Failed to update product:', error);
      return { success: false, error: error?.message || 'Failed to update product' };
    }
  },

  deleteProduct: async (id) => {
    try {
      if (isSupabaseConfigured) {
        const success = await deleteProductFromSupabase(id);
        if (!success) return { success: false, error: 'Failed to delete from database' };
      }
      set((s) => {
        const updated = s.products.filter((p) => p.id !== id);
        if (!isSupabaseConfigured) {
          try { localStorage.setItem('rachit_products_fallback', JSON.stringify(updated)); } catch {}
        }
        return { products: updated, isDatabaseEmpty: updated.length === 0 };
      });
      return { success: true };
    } catch (error: any) {
      console.error('Failed to delete product:', error);
      return { success: false, error: error?.message || 'Failed to delete product' };
    }
  },

  updateSiteSettings: async (settings, heroImageFile, logoImageFile, aboutImageFile) => {
    try {
      let us = { ...settings };
      if (heroImageFile) {
        if (isSupabaseConfigured) us.heroImage = await uploadImageToSupabase(heroImageFile);
        else us.heroImage = await compressImageToDataUrl(heroImageFile, 1400, 0.85);
      }
      if (logoImageFile) {
        if (isSupabaseConfigured) us.logoImage = await uploadImageToSupabase(logoImageFile);
        else us.logoImage = await compressImageToDataUrl(logoImageFile, 512, 0.85);
      }
      if (aboutImageFile) {
        if (isSupabaseConfigured) us.aboutHeroImage = await uploadImageToSupabase(aboutImageFile);
        else us.aboutHeroImage = await compressImageToDataUrl(aboutImageFile, 1200, 0.85);
      }
      if (isSupabaseConfigured) {
        await updateSiteSettingsInSupabase(us);
      }
      if (us.isUnderMaintenance !== undefined && typeof window !== 'undefined') {
        localStorage.setItem('rachit_maintenance_fallback', us.isUnderMaintenance ? 'true' : 'false');
      }
      if (us.maintenanceMessage !== undefined && typeof window !== 'undefined') {
        localStorage.setItem('rachit_maintenance_message_fallback', us.maintenanceMessage);
      }
      if (us.seoTitle !== undefined && typeof window !== 'undefined') {
        localStorage.setItem('rachit_seo_title_fallback', us.seoTitle);
      }
      if (us.seoDescription !== undefined && typeof window !== 'undefined') {
        localStorage.setItem('rachit_seo_description_fallback', us.seoDescription);
      }
      if (us.seoKeywords !== undefined && typeof window !== 'undefined') {
        localStorage.setItem('rachit_seo_keywords_fallback', us.seoKeywords);
      }
      if (us.footerDescription !== undefined && typeof window !== 'undefined') {
        localStorage.setItem('rachit_footer_description_fallback', us.footerDescription);
      }
      if (typeof window !== 'undefined' && (
        us.confidenceTitle !== undefined ||
        us.confidenceItem1 !== undefined ||
        us.confidenceItem2 !== undefined ||
        us.confidenceItem3 !== undefined ||
        us.confidenceItem4 !== undefined ||
        us.confidenceItem5 !== undefined ||
        us.confidenceItem6 !== undefined
      )) {
        try {
          const prev = JSON.parse(localStorage.getItem('rachit_confidence_fallback') || '{}');
          const next = {
            ...prev,
            ...(us.confidenceTitle !== undefined ? { confidenceTitle: us.confidenceTitle } : {}),
            ...(us.confidenceItem1 !== undefined ? { confidenceItem1: us.confidenceItem1 } : {}),
            ...(us.confidenceItem2 !== undefined ? { confidenceItem2: us.confidenceItem2 } : {}),
            ...(us.confidenceItem3 !== undefined ? { confidenceItem3: us.confidenceItem3 } : {}),
            ...(us.confidenceItem4 !== undefined ? { confidenceItem4: us.confidenceItem4 } : {}),
            ...(us.confidenceItem5 !== undefined ? { confidenceItem5: us.confidenceItem5 } : {}),
            ...(us.confidenceItem6 !== undefined ? { confidenceItem6: us.confidenceItem6 } : {}),
          };
          localStorage.setItem('rachit_confidence_fallback', JSON.stringify(next));
        } catch {}
      }
      set((s) => ({ siteSettings: { ...s.siteSettings, ...us } }));
      return { success: true };
    } catch (error: any) {
      console.error('Failed to update site settings:', error);
      return { success: false, error: error?.message || 'Database error' };
    }
  },

  fetchBlogs: async () => {
    try {
      if (isSupabaseConfigured) {
        const blogs = await fetchBlogsFromSupabase();
        set({ blogs });
        return;
      }
      const local = localStorage.getItem('rachit_blogs_fallback');
      if (local) {
        set({ blogs: JSON.parse(local) });
      } else {
        set({ blogs: DEFAULT_BLOGS });
      }
    } catch (error) {
      console.error('Failed to fetch blogs:', error);
      const local = localStorage.getItem('rachit_blogs_fallback');
      if (local) set({ blogs: JSON.parse(local) });
      else set({ blogs: DEFAULT_BLOGS });
    }
  },

  fetchTeamMembers: async () => {
    try {
      if (isSupabaseConfigured) {
        const teamMembers = await fetchTeamFromSupabase();
        set({ teamMembers: teamMembers.sort((a, b) => a.displayOrder - b.displayOrder) });
        return;
      }
      const local = localStorage.getItem('rachit_team_members_fallback');
      if (local) {
        set({ teamMembers: JSON.parse(local).sort((a: any, b: any) => a.displayOrder - b.displayOrder) });
      } else {
        set({ teamMembers: DEFAULT_TEAM_MEMBERS });
      }
    } catch (error) {
      console.error('Failed to fetch team members:', error);
      const local = localStorage.getItem('rachit_team_members_fallback');
      if (local) set({ teamMembers: JSON.parse(local).sort((a: any, b: any) => a.displayOrder - b.displayOrder) });
      else set({ teamMembers: DEFAULT_TEAM_MEMBERS });
    }
  },

  addBlogPost: async (postInfo, imageFile) => {
    try {
      if (isSupabaseConfigured) {
        const newPost = await addBlogPostToSupabase(postInfo, imageFile);
        if (newPost) {
          set((s) => ({ blogs: [newPost, ...s.blogs] }));
          return { success: true };
        }
        return { success: false, error: 'Database write failed' };
      } else {
        const id = Math.random().toString(36).substring(2, 9);
        let imageUrl = postInfo.imageUrl;
        if (imageFile) imageUrl = URL.createObjectURL(imageFile);
        const newPost: BlogPost = { ...postInfo, id, imageUrl, createdAt: postInfo.createdAt || Date.now() };
        set((s) => {
          const updated = [newPost, ...s.blogs];
          localStorage.setItem('rachit_blogs_fallback', JSON.stringify(updated));
          return { blogs: updated };
        });
        return { success: true };
      }
    } catch (error: any) {
      console.error('Failed to add blog post:', error);
      return { success: false, error: error?.message || 'Database error' };
    }
  },

  updateBlogPost: async (id, fields, imageFile) => {
    try {
      if (isSupabaseConfigured) {
        let imageUrl = fields.imageUrl;
        if (imageFile) {
          imageUrl = await uploadImageToSupabase(imageFile);
        }
        await updateBlogPostInSupabase(id, { ...fields, imageUrl });
        set((s) => ({
          blogs: s.blogs.map((b) => b.id === id ? { ...b, ...fields, ...(imageUrl ? { imageUrl } : {}) } : b)
        }));
        return { success: true };
      } else {
        let imageUrl = fields.imageUrl;
        if (imageFile) imageUrl = URL.createObjectURL(imageFile);
        set((s) => {
          const updated = s.blogs.map((b) => b.id === id ? { ...b, ...fields, ...(imageUrl ? { imageUrl } : {}) } : b);
          localStorage.setItem('rachit_blogs_fallback', JSON.stringify(updated));
          return { blogs: updated };
        });
        return { success: true };
      }
    } catch (error: any) {
      console.error('Failed to update blog post:', error);
      return { success: false, error: error?.message || 'Database error' };
    }
  },

  deleteBlogPost: async (id) => {
    try {
      if (isSupabaseConfigured) {
        await deleteBlogPostFromSupabase(id);
      }
      set((s) => {
        const updated = s.blogs.filter((b) => b.id !== id);
        if (!isSupabaseConfigured) {
          localStorage.setItem('rachit_blogs_fallback', JSON.stringify(updated));
        }
        return { blogs: updated };
      });
      return { success: true };
    } catch (error: any) {
      console.error('Failed to delete blog post:', error);
      return { success: false, error: error?.message || 'Database error' };
    }
  },

  addTeamMember: async (memberInfo, imageFile) => {
    try {
      if (isSupabaseConfigured) {
        const newMember = await addTeamMemberToSupabase(memberInfo, imageFile);
        if (newMember) {
          set((s) => ({ teamMembers: [...s.teamMembers, newMember].sort((a, b) => a.displayOrder - b.displayOrder) }));
          return { success: true };
        }
        return { success: false, error: 'Database write failed' };
      } else {
        const id = Math.random().toString(36).substring(2, 9);
        let imageUrl = memberInfo.imageUrl;
        if (imageFile) imageUrl = URL.createObjectURL(imageFile);
        const newMember: TeamMember = { ...memberInfo, id, imageUrl, createdAt: Date.now() };
        set((s) => {
          const updated = [...s.teamMembers, newMember].sort((a, b) => a.displayOrder - b.displayOrder);
          localStorage.setItem('rachit_team_members_fallback', JSON.stringify(updated));
          return { teamMembers: updated };
        });
        return { success: true };
      }
    } catch (error: any) {
      console.error('Failed to add team member:', error);
      return { success: false, error: error?.message || 'Database error' };
    }
  },

  updateTeamMember: async (id, fields, imageFile) => {
    try {
      if (isSupabaseConfigured) {
        let imageUrl = fields.imageUrl;
        if (imageFile) {
          imageUrl = await uploadImageToSupabase(imageFile);
        }
        await updateTeamMemberInSupabase(id, { ...fields, imageUrl });
        set((s) => ({
          teamMembers: s.teamMembers.map((m) => m.id === id ? { ...m, ...fields, ...(imageUrl ? { imageUrl } : {}) } : m).sort((a, b) => a.displayOrder - b.displayOrder)
        }));
        return { success: true };
      } else {
        let imageUrl = fields.imageUrl;
        if (imageFile) imageUrl = URL.createObjectURL(imageFile);
        set((s) => {
          const updated = s.teamMembers.map((m) => m.id === id ? { ...m, ...fields, ...(imageUrl ? { imageUrl } : {}) } : m).sort((a, b) => a.displayOrder - b.displayOrder);
          localStorage.setItem('rachit_team_members_fallback', JSON.stringify(updated));
          return { teamMembers: updated };
        });
        return { success: true };
      }
    } catch (error: any) {
      console.error('Failed to update team member:', error);
      return { success: false, error: error?.message || 'Database error' };
    }
  },

  deleteTeamMember: async (id) => {
    try {
      if (isSupabaseConfigured) {
        await deleteTeamMemberFromSupabase(id);
      }
      set((s) => {
        const updated = s.teamMembers.filter((m) => m.id !== id);
        if (!isSupabaseConfigured) {
          localStorage.setItem('rachit_team_members_fallback', JSON.stringify(updated));
        }
        return { teamMembers: updated };
      });
      return { success: true };
    } catch (error: any) {
      console.error('Failed to delete team member:', error);
      return { success: false, error: error?.message || 'Database error' };
    }
  },

  fetchFaqs: async () => {
    try {
      if (isSupabaseConfigured) {
        const faqs = await fetchFaqsFromSupabase();
        set({ faqs });
        return;
      }
      const local = localStorage.getItem('rachit_faqs_fallback');
      if (local) {
        set({ faqs: JSON.parse(local) });
      } else {
        set({ faqs: DEFAULT_FAQS });
      }
    } catch (error) {
      console.error('Failed to fetch FAQs:', error);
      const local = localStorage.getItem('rachit_faqs_fallback');
      if (local) set({ faqs: JSON.parse(local) });
      else set({ faqs: DEFAULT_FAQS });
    }
  },

  addFaq: async (faqInfo) => {
    try {
      if (isSupabaseConfigured) {
        const newFaq = await addFaqToSupabase(faqInfo);
        if (newFaq) {
          set((s) => ({ faqs: [...s.faqs, newFaq] }));
          return { success: true };
        }
        return { success: false, error: 'Database write failed' };
      } else {
        const id = Math.random().toString(36).substring(2, 9);
        const newFaq: FAQ = { ...faqInfo, id, createdAt: Date.now() };
        set((s) => {
          const updated = [...s.faqs, newFaq];
          localStorage.setItem('rachit_faqs_fallback', JSON.stringify(updated));
          return { faqs: updated };
        });
        return { success: true };
      }
    } catch (error: any) {
      console.error('Failed to add FAQ:', error);
      return { success: false, error: error?.message || 'Database error' };
    }
  },

  updateFaq: async (id, fields) => {
    try {
      if (isSupabaseConfigured) {
        await updateFaqInSupabase(id, fields);
      }
      set((s) => {
        const updated = s.faqs.map((f) => f.id === id ? { ...f, ...fields } : f);
        if (!isSupabaseConfigured) {
          localStorage.setItem('rachit_faqs_fallback', JSON.stringify(updated));
        }
        return { faqs: updated };
      });
      return { success: true };
    } catch (error: any) {
      console.error('Failed to update FAQ:', error);
      return { success: false, error: error?.message || 'Database error' };
    }
  },

  deleteFaq: async (id) => {
    try {
      if (isSupabaseConfigured) {
        await deleteFaqFromSupabase(id);
      }
      set((s) => {
        const updated = s.faqs.filter((f) => f.id !== id);
        if (!isSupabaseConfigured) {
          localStorage.setItem('rachit_faqs_fallback', JSON.stringify(updated));
        }
        return { faqs: updated };
      });
      return { success: true };
    } catch (error: any) {
      console.error('Failed to delete FAQ:', error);
      return { success: false, error: error?.message || 'Database error' };
    }
  },

  fetchReels: async () => {
    try {
      if (isSupabaseConfigured) {
        const reels = await fetchReelsFromSupabase();
        if (reels.length > 0) {
          set({ reels });
          return;
        }
      }
      const local = localStorage.getItem('rachit_reels_fallback');
      if (local) {
        try { set({ reels: JSON.parse(local) }); return; } catch (e) {}
      }
      set({ reels: DEFAULT_REELS });
    } catch (e) {
      set({ reels: DEFAULT_REELS });
    }
  },

  addReel: async (reel, videoFile, posterFile) => {
    try {
      if (isSupabaseConfigured) {
        try {
          const newReel = await addReelToSupabase(reel, videoFile, posterFile);
          set((s) => ({ reels: [newReel, ...s.reels] }));
          return { success: true };
        } catch (dbErr) {
          console.warn('Supabase reel write failed, falling back to local storage:', dbErr);
        }
      }
      
      const id = Math.random().toString(36).substring(2, 9);
      let videoUrl = reel.videoUrl || '';
      if (videoFile) {
        videoUrl = await new Promise<string>((resolve) => {
          const r = new FileReader();
          r.onloadend = () => resolve(r.result as string);
          r.readAsDataURL(videoFile);
        });
      }

      let posterUrl = reel.posterUrl || '';
      if (posterFile) {
        posterUrl = await new Promise<string>((resolve) => {
          const r = new FileReader();
          r.onloadend = () => resolve(r.result as string);
          r.readAsDataURL(posterFile);
        });
      }

      const newReel: ReelItem = {
        id,
        title: reel.title,
        videoUrl,
        posterUrl: posterUrl || '/images/products/regenerated_image_1779296299562.png',
        category: reel.category,
        productId: reel.productId,
        productName: reel.productName,
        price: reel.price,
        instagramUrl: reel.instagramUrl || 'https://www.instagram.com/rachit__creation/',
        createdAt: Date.now(),
      };
      set((s) => {
        const updated = [newReel, ...s.reels];
        try { localStorage.setItem('rachit_reels_fallback', JSON.stringify(updated)); } catch (e) {}
        return { reels: updated };
      });
      return { success: true };
    } catch (error: any) {
      console.error('Failed to add Reel:', error);
      return { success: false, error: error?.message || 'Failed to process video file' };
    }
  },

  updateReel: async (id, fields, videoFile, posterFile) => {
    try {
      let videoUrl = fields.videoUrl;
      let posterUrl = fields.posterUrl;

      if (videoFile) {
        if (isSupabaseConfigured) {
          try { videoUrl = await uploadImageToSupabase(videoFile); } catch (e) {}
        }
        if (!videoUrl) {
          videoUrl = await new Promise<string>((resolve) => {
            const r = new FileReader();
            r.onloadend = () => resolve(r.result as string);
            r.readAsDataURL(videoFile);
          });
        }
      }

      if (posterFile) {
        if (isSupabaseConfigured) {
          try { posterUrl = await uploadImageToSupabase(posterFile); } catch (e) {}
        }
        if (!posterUrl) {
          posterUrl = await new Promise<string>((resolve) => {
            const r = new FileReader();
            r.onloadend = () => resolve(r.result as string);
            r.readAsDataURL(posterFile);
          });
        }
      }

      const updatePayload = {
        ...fields,
        ...(videoUrl ? { videoUrl } : {}),
        ...(posterUrl ? { posterUrl } : {}),
      };

      if (isSupabaseConfigured) {
        try { await updateReelInSupabase(id, updatePayload); } catch (e) {}
      }

      set((s) => {
        const updated = s.reels.map((r) => r.id === id ? { ...r, ...updatePayload } : r);
        try { localStorage.setItem('rachit_reels_fallback', JSON.stringify(updated)); } catch (e) {}
        return { reels: updated };
      });
      return { success: true };
    } catch (error: any) {
      console.error('Failed to update Reel:', error);
      return { success: false, error: error?.message || 'Database error' };
    }
  },

  deleteReel: async (id) => {
    try {
      if (isSupabaseConfigured) {
        await deleteReelFromSupabase(id);
      }
      set((s) => {
        const updated = s.reels.filter((r) => r.id !== id);
        if (!isSupabaseConfigured) {
          localStorage.setItem('rachit_reels_fallback', JSON.stringify(updated));
        }
        return { reels: updated };
      });
      return { success: true };
    } catch (error: any) {
      console.error('Failed to delete Reel:', error);
      return { success: false, error: error?.message || 'Database error' };
    }
  },

  login: async (email, password) => {
    if (isSupabaseConfigured) {
      const user = await signInAdmin(email, password);
      if (user) {
        set({ isAdmin: true, adminEmail: user.email });
        
        // Ensure site settings main row exists in database
        await ensureSiteSettingsRowExists();
      }
    } else {
      if (password === 'admin123') set({ isAdmin: true, adminEmail: email || 'admin@local' });
      else throw new Error('Invalid credentials');
    }
  },

  logout: async () => {
    if (isSupabaseConfigured) await signOutAdmin();
    set({ isAdmin: false, adminEmail: null });
  },

  setAdmin: (isAdmin, email) => set({ isAdmin, adminEmail: email }),
}));

// Listen for auth changes
if (isSupabaseConfigured) {
  onAuthChanged((user: any) => {
    useStore.getState().setAdmin(!!user, user?.email || null);
  });
}
