import {ProjectPageHeader} from "@/app/projects/ProjectPageHeader";
import {ProjectGallerySection} from "@/app/projects/components/ProjectGallerySection";

export default function ProjectPage() {
    return (
        <section className="flex flex-col gap-2">
            <ProjectPageHeader />
            <ProjectGallerySection />
        </section>
    )
}