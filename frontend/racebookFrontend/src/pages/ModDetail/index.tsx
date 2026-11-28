import { useParams, useNavigate } from 'react-router-dom';
import { NEON, PRIMARY_BUTTON_COLOUR, PRIMARY_BUTTON_HOVER_COLOUR } from '../../constants/theme';
import Background from '../../components/molecules/Background/Index';
import { useModDetails } from '../../hooks/api/useModDetails';

const ModDetail = () => {
    const { modId } = useParams<{ modId: string }>();
    const navigate = useNavigate();
    const { data: mod, isPending } = useModDetails(modId ?? '');

    if (isPending) {
        return (
            <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
                <p className="text-gray-500">Loading mod...</p>
            </div>
        );
    }

    if (isPending || !mod) {
        return (
            <div className="flex flex-col items-center justify-center gap-4 min-h-[calc(100vh-4rem)]">
                <p className="text-gray-500">Mod not found</p>
                <button
                    onClick={() => navigate('/mods')}
                    className="px-4 py-2 text-sm font-medium border border-gray-900 rounded hover:bg-gray-50"
                >
                    Back to mods
                </button>
            </div>
        );
    }

    const handleDownload = () => {
        window.open(mod.modFileUrl, '_blank', 'noopener,noreferrer');
    };

    return (
        <div className="flex justify-center gap-12 px-10 py-10 min-h-[calc(100vh-4rem)]">
            <Background reveal={false} className="blur-xs" />

            <div className="flex items-center w-1/2">
                <img
                    src={mod.previewImageUrl}
                    alt={mod.title}
                    className="aspect-video h-[75%] object-cover rounded-xl"
                />
            </div>

            <div className="flex flex-col items-start justify-center gap-12 w-1/5">
                <div className="flex flex-col gap-2">
                    <h1 className="text-6xl text-left font-bold text-white drop-shadow-[0_0_4px_rgba(0,0,0,1)]">{mod.title}</h1>

                    <div className="flex justify-left gap-8">
                        <p className="text-white drop-shadow-[0_0_4px_rgba(0,0,0,1)]">@{mod.creator}</p>

                        <span
                            className="inline-flex self-start px-4 py-1 text-[10px] font-bold tracking-wide text-white rounded-full"
                            style={{ backgroundColor: NEON.fill }}
                        >
                            {mod.type}
                        </span>
                    </div>
                    <div className="flex gap-6 text-sm text-white">
                        <p className="drop-shadow-[0_0_4px_rgba(0,0,0,1)]">Uploaded {new Date(mod.uploadDate).toLocaleDateString()}</p>
                        <p className="drop-shadow-[0_0_4px_rgba(0,0,0,1)]">Last edited {new Date(mod.editDate).toLocaleDateString()}</p>
                    </div>
                </div>

                <p className="text-lg text-left text-white drop-shadow-[0_0_4px_rgba(0,0,0,1)]">
                    {mod.description}
                </p>
                <button
                    onClick={handleDownload}
                    className={`px-4 py-2 bg-[${PRIMARY_BUTTON_COLOUR}] hover:bg-[${PRIMARY_BUTTON_HOVER_COLOUR}] text-sm text-white rounded`}
                >
                    Download
                </button>
            </div>
        </div>
    );
};

export default ModDetail;