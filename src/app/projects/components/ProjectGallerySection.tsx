"use client";

import {ProjectGallery} from "@/app/projects/components/ProjectGallery";
import {FeaturedProjectsDescription} from "@/app/projects/components/FeaturedProjectsDescription";
import {useState} from "react";
import {ProjectGalleryFilterControls} from "@/app/projects/components/ProjectGalleryFilterControls";
import {ProjectGalleryCategoryControls} from "@/app/projects/components/ProjectGalleryCategoryControls";

// To create a project, users need to pass a repository (that they own).
type repository = {
}

const repositories = {
}


export function ProjectGallerySection() {

    const [activeCategory, setActiveCategory] = useState<"featured" | "community">("featured");
    const [searchFilter, setSearchFilter] = useState("");

    function handleSet(category : "featured" | "community") {
        setActiveCategory(category);
    }

    return (
        <section>
            <ProjectGalleryCategoryControls handleSet={handleSet} activeCategory={activeCategory}  />
            <div className="flex flex-col gap-2">
                {/*todo: implement language filter*/}
                <ProjectGalleryFilterControls searchFilter={searchFilter} setSearchFilter={setSearchFilter} />
                {activeCategory == "featured" && <FeaturedProjectsDescription />}
                <ProjectGallery />
            </div>
        </section>
    )
}