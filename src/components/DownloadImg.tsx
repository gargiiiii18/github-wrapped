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
            style: {
                width: "1080px",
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
            width: 1080,
            style: {
                width: "1080px",
                maxWidth: "none",
                maxHeight: "none",
                transform: "none",
            }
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
        <div className="relative flex justify-center items-center p-4 overflow-hidden">
            {/* 
                THE COMPONENT TO CAPTURE
                - Must be fully rendered in DOM
                - Must have real dimensions
                - No visibility: hidden or display: none
            */}
            {/* 
                THE COMPONENT TO CAPTURE
                - Must be fully rendered in DOM
                - Must have real dimensions
                - No visibility: hidden or display: none
                - Position absolute to remove from flow and fix carousel height
            */}
            <div ref={storyRef} className="absolute top-0 left-0 -z-10 w-[1080px] h-auto bg-white shadow-2xl pointer-events-none">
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
                    forceDesktop={true}
                />
            </div>

            {/* 
                THE COVER LAYER
                - Absolute positioning to cover the component
                - z-index higher than component
                - Opaque background to hide the content visually
                - Intercepts pointer events
            */}
            {/* 
                THE COVER LAYER
                - Relative positioning to define component height
                - z-index higher than component
                - Opaque background to hide the content visually
                - Intercepts pointer events
            */}
            <div className="relative z-50 bg-[#fefefe] flex flex-col items-center justify-center gap-6 w-full py-12">

                <h3 className="font-hand text-2xl md:text-3xl font-bold text-gray-800">
                    Ready to Share!
                </h3>

                <div className="flex gap-4">
                    <button
                        onClick={downloadImgPng}
                        className="py-3 px-6 bg-black text-white rounded-full font-bold hover:bg-gray-800 transition-colors shadow-lg flex items-center gap-2 whitespace-nowrap"
                    >
                        <span>Download PNG</span>
                    </button>

                    <button
                        onClick={downloadImgJpeg}
                        className="py-3 px-6 bg-white text-black border-2 border-black rounded-full font-bold hover:bg-gray-50 transition-colors shadow-lg flex items-center gap-2 whitespace-nowrap"
                    >
                        <span>Download JPG</span>
                    </button>
                </div>

                <p className="font-sketch text-gray-500 text-sm">
                    (High quality 1080x1920 capture)
                </p>
            </div>
        </div>
    )
}

export default DownloadImg