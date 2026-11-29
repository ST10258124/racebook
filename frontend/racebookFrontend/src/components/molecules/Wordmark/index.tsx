import { Tilt } from "@gfazioli/react-tilt";
import { wordmarkLayers } from "../../../assets";
import type { WordmarkProps } from "./index.types";

const Wordmark = ({ className }: WordmarkProps) => {
    return (
        <div className={`${className} absolute w-2/5 aspect-video object-cover`}>
            <Tilt threshold={20} className="w-full aspect-video object-cover">
                <Tilt.Layer depth={3}>
                    <img className="absolute" src={wordmarkLayers[0]} />
                </Tilt.Layer>
                <Tilt.Layer depth={2}>
                    <img className="absolute" src={wordmarkLayers[1]} />
                </Tilt.Layer>
                <Tilt.Layer depth={1}>
                    <img className="absolute" src={wordmarkLayers[2]} />
                </Tilt.Layer>
                <Tilt.Layer depth={0}>
                    <img className="absolute" src={wordmarkLayers[3]} />
                </Tilt.Layer>
                <Tilt.Layer depth={-1}>
                    <img className="absolute" src={wordmarkLayers[4]} />
                </Tilt.Layer>
                <Tilt.Layer depth={-2}>
                    <img className="absolute" src={wordmarkLayers[5]} />
                </Tilt.Layer>
                <Tilt.Layer depth={-3.75}>
                    <img className="absolute" src={wordmarkLayers[6]} />
                </Tilt.Layer>
            </Tilt>
        </div>
    );
}

export default Wordmark;