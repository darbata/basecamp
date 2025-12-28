import {Button} from "@/components/ui/button";
import PlusIcon from "@/components/icons/PlusIcon";
import {JSX, ReactNode} from "react";
import {GitFork, Github, GlobeIcon, MessageSquare, Star, UsersRound} from "lucide-react";
import {Input} from "@/components/ui/input";
import {DropdownMenu, DropdownMenuTrigger} from "@/components/ui/dropdown-menu";

function ProjectCategory(
    {children, className, icon, active, handleClick} :
    {children : ReactNode, className? : string, icon : JSX.Element, active? : boolean, handleClick? : () => void}
) {
    return (
        <div
            onClick={handleClick}
            className={`flex items-center gap-1 h-12 px-4 py-3 ${className ? className : ""} ${active ? "text-foreground border-b-primary border-b-2" : "text-muted-foreground" } cursor-pointer`} >
            {icon}
            <p>{children}</p>
        </div>
    )
}

function LanguageTag({fill, textColour, language} : {fill : string, textColour: string, language: string}) {
    return (
        <div className="px-2 py-1 w-fit h-fit  rounded text-sm font-medium inlined-block" style={{backgroundColor: fill, color: textColour}}>
            <p>{language}</p>
        </div>
    )
}

function Avatar({size} : {size:string}) {
    return (
        <div className="flex items-center justify-center rounded-full bg-muted p-2">
            <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path fill-rule="evenodd" clip-rule="evenodd" d="M12 1C8.96243 1 6.5 3.46243 6.5 6.5C6.5 9.53757 8.96243 12 12 12C15.0376 12 17.5 9.53757 17.5 6.5C17.5 3.46243 15.0376 1 12 1ZM8.5 6.5C8.5 4.567 10.067 3 12 3C13.933 3 15.5 4.567 15.5 6.5C15.5 8.433 13.933 10 12 10C10.067 10 8.5 8.433 8.5 6.5Z" fill="black"/> <path d="M8 14C4.68629 14 2 16.6863 2 20V22C2 22.5523 2.44772 23 3 23C3.55228 23 4 22.5523 4 22V20C4 17.7909 5.79086 16 8 16H16C18.2091 16 20 17.7909 20 20V22C20 22.5523 20.4477 23 21 23C21.5523 23 22 22.5523 22 22V20C22 16.6863 19.3137 14 16 14H8Z" fill="black"/> </svg>
        </div>
    )
}

type GithubStatsVariant = {
    variant : "stars" | "forks" | "contributors";
}

function GithubStats({variant, count} : {variant: GithubStatsVariant["variant"]; count: number}) {

    const defaultStyles = "flex items-center gap-1 text-sm text-muted-foreground";

    switch (variant) {
        case "stars":
            return (
                <div className={defaultStyles}>
                    <Star size={16} /> <p>{count}</p> </div>
            )
        case "forks":
            return (
                <div className={defaultStyles}>
                    <GitFork size={16} />
                    <p>{count}</p>
                </div>
            )
        case "contributors":
            return (
                <div className={defaultStyles}>
                    <UsersRound size={16} />
                    <p>{count}</p>
                </div>
            )
    }
}

function ProjectCard(
    {user, userAvatarUrl, language, projectTitle, projectDescription, starCount, forkCount, contributorCount, repositoryLink}:
    {
        user: string;
        userAvatarUrl: string;
        language: string;
        projectTitle: string;
        projectDescription: string;
        starCount: number;
        forkCount: number;
        contributorCount: number;
        repositoryLink: string;
    }
) {
    return (
        <div className="px-4 py-4 aspect-[4/3] w-full border border-border rounded-lg">
            <div className="flex flex-col justify-evenly w-full h-full">
                <div className="flex justify-between items-center pr-4">
                    <div className="flex items-center gap-2">
                        <Avatar size="24"/>
                        <p className="text-muted-foreground text-xl">{user}</p>
                    </div>
                    <LanguageTag language="Typescript" fill="#3178C6" textColour="#FFFFFF" />
                </div>
                <div className="flex flex-col gap-1">
                    <h4 className="font-semibold text-xl">{projectTitle}</h4>
                    <p className="text-muted-foreground">{projectDescription}</p>
                </div>
                <div className="flex flex-col gap-1">
                    <div className="flex gap-2">
                        <GithubStats variant="stars" count={starCount} />
                        <GithubStats variant="forks" count={forkCount} />
                        <GithubStats variant="contributors" count={contributorCount} />
                    </div>
                    <div className="flex gap-2">
                        <Button className="h-fit cursor-pointer w-[50%] bg-background text-foreground hover:bg-muted border border-foreground">
                            {/*todo: replace this as lucide github is deprecated*/}
                            <Github />
                            <span>Repository</span>
                        </Button>
                        <Button className="h-fit cursor-pointer w-[50%] bg-foreground text-primary-foreground hover:bg-muted-foreground">
                            <MessageSquare />
                            <span>Contact</span>
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}

function TagIcon({size} : {size : string}) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"> <path d="M8.49999 10C9.32842 10 9.99999 9.32844 9.99999 8.50001C9.99999 7.67159 9.32842 7.00001 8.49999 7.00001C7.67156 7.00001 6.99999 7.67159 6.99999 8.50001C6.99999 9.32844 7.67156 10 8.49999 10Z" fill="currentColor"/> <path fillRule="evenodd" clip-rule="evenodd" d="M4.4497 1.94984C3.06898 1.94985 1.94969 3.06915 1.94971 4.44987L1.94978 12.0209C1.94979 12.8166 2.26586 13.5796 2.82846 14.1422L10.728 22.0417C12.2901 23.6038 14.8227 23.6038 16.3848 22.0417L22.0417 16.3849C23.6038 14.8228 23.6038 12.2901 22.0417 10.728L14.1422 2.82851C13.5796 2.2659 12.8165 1.94983 12.0209 1.94983L4.4497 1.94984ZM3.94971 4.44985C3.9497 4.17371 4.17356 3.94985 4.44971 3.94984L12.0209 3.94983C12.2861 3.94983 12.5404 4.05518 12.728 4.24272L20.6275 12.1422C21.4085 12.9233 21.4085 14.1896 20.6275 14.9706L14.9706 20.6275C14.1896 21.4085 12.9232 21.4085 12.1422 20.6275L4.24268 12.728C4.05514 12.5405 3.94979 12.2861 3.94978 12.0209L3.94971 4.44985Z" fill="currentColor"/> </svg>
    )
}

function AngledBracketsIcon({size} : {size : string}) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path fillRule="evenodd" clip-rule="evenodd" d="M8.70711 5.29289C9.09763 5.68342 9.09763 6.31658 8.70711 6.70711L3.41421 12L8.70711 17.2929C9.09763 17.6834 9.09763 18.3166 8.70711 18.7071C8.31658 19.0976 7.68342 19.0976 7.29289 18.7071L1.29289 12.7071C0.902369 12.3166 0.902369 11.6834 1.29289 11.2929L7.29289 5.29289C7.68342 4.90237 8.31658 4.90237 8.70711 5.29289ZM15.2929 5.29289C15.6834 4.90237 16.3166 4.90237 16.7071 5.29289L22.7071 11.2929C23.0976 11.6834 23.0976 12.3166 22.7071 12.7071L16.7071 18.7071C16.3166 19.0976 15.6834 19.0976 15.2929 18.7071C14.9024 18.3166 14.9024 17.6834 15.2929 17.2929L20.5858 12L15.2929 6.70711C14.9024 6.31658 14.9024 5.68342 15.2929 5.29289Z" fill="currentColor"/> </svg>
    )
}

export default function ProjectPage() {
    return (
        <section className="flex flex-col gap-2">

            <div className="flex justify-between items-center">
                <div className="flex flex-col gap-2">
                    <h2 className="text-2xl font-medium">Projects</h2>
                    <p className="text-muted-foreground">Contribute to DSEC projects or share your own with the community</p>
                </div>

                <Button className="h-10 py-3 -x-2">
                    <PlusIcon width="16" height="16" fill="currentColor" />
                    <span>Submit Project</span>
                </Button>

            </div>


            <div className="flex flex-col mb-2">
                <div className="flex gap-4">
                    <ProjectCategory icon={<TagIcon size="16" />} >DSEC Featured</ProjectCategory>
                    <ProjectCategory active icon={<GlobeIcon size={16} />}>Community</ProjectCategory>
                </div>
                <hr className="mb-6"/>
                <div className="flex gap-2">
                    <Input className="text-muted-foreground bg-background border-1 border-border rounded-4xl max-w-[200px]" placeholder="Search..." />
                    <DropdownMenu>
                        <DropdownMenuTrigger>
                            <Button className="text-muted-foreground cursor-pointer hover:bg-muted bg-background border-1 border-border rounded-4xl max-w-[120px]">
                                <AngledBracketsIcon size="16" />
                                Language
                            </Button>
                        </DropdownMenuTrigger>
                    </DropdownMenu>
                </div>
            </div>

            <div className="flex flex-col gap-1">
                <h3 className="text-muted-foreground text-2xl font-semibold">
                    Deakin Software Engineering Club Projects
                </h3>
                <p className="text-muted-foreground font-medium max-w-[760px]">
                    Projects managed by DSEC execs perfect for first-time contributors. Not sure how to contribute? Contact us.
                </p>
            </div>

            {/*project gallery*/}
            <div className="w-full grid gap-4 grid-cols-[repeat(auto-fit,minmax(360px,1fr))]">
                <ProjectCard />
                <ProjectCard />
                <ProjectCard />
                <ProjectCard />
                <ProjectCard />
                <ProjectCard />
                <ProjectCard />
                <ProjectCard />
                <ProjectCard />
                <ProjectCard />
                <ProjectCard />
            </div>

        </section>
    )
}