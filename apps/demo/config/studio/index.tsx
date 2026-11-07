import { AnnouncementBar } from "./blocks/AnnouncementBar";
import { CommunityShare } from "./blocks/CommunityShare";
import { CourseFacts } from "./blocks/CourseFacts";
import { CtaBanner } from "./blocks/CtaBanner";
import { Curriculum } from "./blocks/Curriculum";
import { ExperienceCatalog } from "./blocks/ExperienceCatalog";
import { Faq } from "./blocks/Faq";
import { Hero } from "./blocks/Hero";
import { Instructor } from "./blocks/Instructor";
import { LeadForm } from "./blocks/LeadForm";
import { Pricing } from "./blocks/Pricing";
import { ScenicBanner } from "./blocks/ScenicBanner";
import { TeacherSlider } from "./blocks/TeacherSlider";
import { CourseCards } from "./blocks/CourseCards";
import { SiteFooter } from "./blocks/SiteFooter";
import { SiteHeader } from "./blocks/SiteHeader";
import { StudentGallery } from "./blocks/StudentGallery";
import { Testimonials } from "./blocks/Testimonials";
import { IntroSplit } from "./blocks/IntroSplit";
import { VisitInfo } from "./blocks/VisitInfo";
import Root from "./root";
import type { UserConfig } from "./types";

// We avoid the name config as next gets confused
export const conf: UserConfig = {
  root: Root,
  categories: {
    chrome: {
      title: "Khung trang",
      components: ["AnnouncementBar", "SiteHeader", "SiteFooter"],
    },
    hero: {
      title: "Mở đầu",
      components: ["Hero", "IntroSplit", "CourseFacts"],
    },
    course: {
      title: "Khóa học",
      components: ["ExperienceCatalog", "Curriculum", "Pricing"],
    },
    social: {
      title: "Niềm tin",
      components: [
        "CommunityShare",
        "Instructor",
        "StudentGallery",
        "Testimonials",
      ],
    },
    convert: {
      title: "Chuyển đổi",
      components: [
        "VisitInfo",
        "ScenicBanner",
        "CtaBanner",
        "LeadForm",
        "Faq",
      ],
    },
  },
  components: {
    AnnouncementBar,
    SiteHeader,
    Hero,
    IntroSplit,
    CourseFacts,
    ExperienceCatalog,
    Curriculum,
    Pricing,
    CommunityShare,
    Instructor,
    StudentGallery,
    Testimonials,
    ScenicBanner,
    TeacherSlider,
    CourseCards,
    VisitInfo,
    Faq,
    CtaBanner,
    LeadForm,
    SiteFooter,
  },
};

/**
 * Stable cache key for editor-side storage. It changes when the component
 * list changes, which is enough to invalidate stale local drafts.
 */
export const componentKey = Buffer.from(
  Object.keys(conf.components).join("-")
).toString("base64");

export default conf;
