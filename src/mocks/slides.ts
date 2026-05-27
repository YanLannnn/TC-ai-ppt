import { expandOutlineToSlides, reorderSlides } from "@/lib/slide-utils";
import { mockQ2Outline } from "@/mocks/outline";

export { expandOutlineToSlides, reorderSlides } from "@/lib/slide-utils";

export const mockSlidePages = expandOutlineToSlides(mockQ2Outline);
