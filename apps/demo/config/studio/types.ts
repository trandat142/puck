import type { Config, Data } from "@/core";

import type { AnnouncementBarProps } from "./blocks/AnnouncementBar";
import type { CommunityShareProps } from "./blocks/CommunityShare";
import type { CourseFactsProps } from "./blocks/CourseFacts";
import type { CtaBannerProps } from "./blocks/CtaBanner";
import type { CurriculumProps } from "./blocks/Curriculum";
import type { ExperienceCatalogProps } from "./blocks/ExperienceCatalog";
import type { FaqProps } from "./blocks/Faq";
import type { HeroProps } from "./blocks/Hero";
import type { InstructorProps } from "./blocks/Instructor";
import type { LeadFormProps } from "./blocks/LeadForm";
import type { PricingProps } from "./blocks/Pricing";
import type { ScenicBannerProps } from "./blocks/ScenicBanner";
import type { TeacherSliderProps } from "./blocks/TeacherSlider";
import type { CourseCardsProps } from "./blocks/CourseCards";
import type { SiteFooterProps } from "./blocks/SiteFooter";
import type { SiteHeaderProps } from "./blocks/SiteHeader";
import type { StudentGalleryProps } from "./blocks/StudentGallery";
import type { TestimonialsProps } from "./blocks/Testimonials";
import type { IntroSplitProps } from "./blocks/IntroSplit";
import type { VisitInfoProps } from "./blocks/VisitInfo";

import type { RootProps } from "./root";

export type { RootProps } from "./root";

export type Components = {
  AnnouncementBar: AnnouncementBarProps;
  SiteHeader: SiteHeaderProps;
  Hero: HeroProps;
  IntroSplit: IntroSplitProps;
  CourseFacts: CourseFactsProps;
  ExperienceCatalog: ExperienceCatalogProps;
  Curriculum: CurriculumProps;
  Pricing: PricingProps;
  CommunityShare: CommunityShareProps;
  Instructor: InstructorProps;
  StudentGallery: StudentGalleryProps;
  Testimonials: TestimonialsProps;
  ScenicBanner: ScenicBannerProps;
  TeacherSlider: TeacherSliderProps;
  CourseCards: CourseCardsProps;
  VisitInfo: VisitInfoProps;
  Faq: FaqProps;
  CtaBanner: CtaBannerProps;
  LeadForm: LeadFormProps;
  SiteFooter: SiteFooterProps;
};

export type UserConfig = Config<{
  components: Components;
  root: RootProps;
  categories: ["hero", "course", "social", "convert", "chrome"];
}>;

export type UserData = Data<Components, RootProps>;
