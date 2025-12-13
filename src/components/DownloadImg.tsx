"use client"
import { useRef, useState } from "react"
import { toPng, toJpeg } from "html-to-image"
import FinalWrappedStory from "./FinalWrappedStory"
import { finalWrappedType } from "../../types/githubRepo"
import LoadingScreen from "./LoadingScreen"

const DownloadImg: React.FC<finalWrappedType> = ({
    userName,
    userLogin,
    userPfpUrl,
    totalContributions,
    prStats,
    top5Repos,
    langMap,
    contributionsGraph,
    streakStats
}) => {

    const storyRef = useRef<HTMLDivElement>(null);

    const [isGenerating, setIsGenerating] = useState(false);

    const downloadImgPng = async () => {
        if (!storyRef.current) return;

        const imgUrl = await toPng(storyRef.current, {
            cacheBust: true,
            quality: 1,
            pixelRatio: 2,
            width: 1080,
            height: 1920,
            style: { // Force layout to full story size during capture
                width: "1080px",
                height: "1920px",
                maxWidth: "none",
                maxHeight: "none",
                transform: "none",
            }
        });

        const link = document.createElement("a");
        link.download = "github-wrapped.png";
        link.href = imgUrl;
        link.click();
    };

    const downloadImgJpeg = async () => {
        if (!storyRef.current) return;

        const imgUrl = await toJpeg(storyRef.current, {
            cacheBust: true,
            quality: 1,
            // pixelRatio: 2,
            // width: 1080,
            // height: 1920,
            // style: {
            //     width: "1080px",
            //     height: "1920px",
            //     maxWidth: "none",
            //     maxHeight: "none",
            //     transform: "none",
            // }
        });

        const link = document.createElement("a");
        link.download = "github-wrapped.jpg";
        link.href = imgUrl;
        link.click();
    };

    if (isGenerating) {
        return (
            <LoadingScreen messages={["Loading preview..."]} />
        )
    }

    return (
        <div className="gap-4 p-4">
            <div className="" ref={storyRef} >
                <FinalWrappedStory
                    userName={userName}
                    userLogin={userLogin}
                    userPfpUrl={userPfpUrl}
                    totalContributions={totalContributions}
                    prStats={prStats}
                    top5Repos={top5Repos}
                    langMap={langMap}
                    contributionsGraph={contributionsGraph}
                    streakStats={streakStats}
                />
            </div>

            <div className="flex gap-3">
                <button onClick={downloadImgPng} className="hand-drawn-border p-2 bg-white">
                    Download PNG
                </button>

                <button onClick={downloadImgJpeg} className="hand-drawn-border p-2 bg-white">
                    Download JPG
                </button>
            </div>

        </div>
    )
}

export default DownloadImg