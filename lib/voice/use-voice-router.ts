import { useEffect, useState, useRef } from 'react';
import { useVoice } from './voice-context';
import { Screen } from '@/components/kisan/app-shell';
import { useToast } from "@/components/ui/use-toast";

interface UseVoiceRouterProps {
    onNavigate: (screen: Screen) => void;
}

export function useVoiceRouter({ onNavigate }: UseVoiceRouterProps) {
    const { transcript, error, speak } = useVoice();
    const [isThinking, setIsThinking] = useState(false);
    const lastHandled = useRef<string | null>(null);
    const { toast } = useToast();

    // ✅ Trigger when transcript changes (reliable)
    useEffect(() => {
        if (!transcript) return;
        if (transcript === lastHandled.current) return;

        lastHandled.current = transcript;
        handleVoiceCommand(transcript);
    }, [transcript]);

    // ✅ Manual Intent Classifier
    function classifyIntent(text: string): Screen {
        const t = text.toLowerCase();

        if (t.includes("disease") || t.includes("diagnose") || t.includes("pest") || t.includes("leaf")) {
            return "crop-doctor";
        }

        if (t.includes("soil") || t.includes("nutrient")) {
            return "soil";
        }

        if (t.includes("water") || t.includes("irrigation") || t.includes("dry")) {
            return "irrigation";
        }

        if (t.includes("growth") || t.includes("stage") || t.includes("progress")) {
            return "growth";
        }

        if (t.includes("price") || t.includes("market") || t.includes("mandi")) {
            return "market";
        }

        if (t.includes("scheme") || t.includes("subsidy") || t.includes("insurance")) {
            return "schemes";
        }

        if (t.includes("shop") || t.includes("buy") || t.includes("fertilizer") || t.includes("seed")) {
            return "marketplace";
        }

        if (t.includes("home") || t.includes("back")) {
            return "home";
        }

        return "advisor";
    }

    const handleVoiceCommand = async (text: string) => {
        if (!text || text.trim().length < 2) return;
        if (error) return;

        setIsThinking(true);

        try {
            console.log("🎙 Transcript:", text);

            const targetScreen = classifyIntent(text);

            const replyMap: Record<Screen, string> = {
                home: "Going home.",
                advisor: "Opening advisor.",
                "crop-doctor": "Opening crop doctor.",
                soil: "Opening soil health check.",
                irrigation: "Opening irrigation planner.",
                growth: "Opening growth tracker.",
                market: "Showing market prices.",
                schemes: "Opening government schemes.",
                marketplace: "Opening farm shop.",
                community: "Opening community.",
                profile: "Opening profile."
            };

            speak(replyMap[targetScreen] ?? "Opening advisor.");

            console.log("➡ Navigating to:", targetScreen);

            // ✅ guaranteed React update
            requestAnimationFrame(() => {
                onNavigate(targetScreen);
            });

        } catch (e) {
            console.error("Voice router error:", e);
            toast({
                variant: "destructive",
                title: "Voice Error",
                description: "Please try again."
            });
        } finally {
            setIsThinking(false);
        }
    };

    return { isThinking };
}
