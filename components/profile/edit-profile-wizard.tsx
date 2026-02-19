"use client"

import { useState, useEffect } from "react"
import { useProfile } from "@/lib/profile/context"
import { useLanguage } from "@/lib/i18n/language-context"
import { useVoice } from "@/lib/voice/voice-context"
import { FarmerProfile } from "@/lib/profile/types"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Mic, ArrowRight, ArrowLeft, Save, User, MapPin, Sprout, Tractor } from "lucide-react"
import { cn } from "@/lib/utils"

interface EditProfileWizardProps {
    onComplete: () => void
}

const STEPS = [
    { id: "basic", titleKey: "personalDetails", icon: User },
    { id: "farm", titleKey: "farmDetails", icon: MapPin },
    { id: "crop", titleKey: "cropDetails", icon: Sprout },
    { id: "experience", titleKey: "experience", icon: Tractor },
]

export function EditProfileWizard({ onComplete }: EditProfileWizardProps) {
    const { profile, updateProfile, saveProfile } = useProfile()
    const { t } = useLanguage()
    const { isListening, startListening, stopListening } = useVoice()
    const [currentStep, setCurrentStep] = useState(0)
    const [formData, setFormData] = useState<FarmerProfile>(profile)

    const handleNext = () => {
        if (currentStep < STEPS.length - 1) {
            setCurrentStep(prev => prev + 1)
        } else {
            updateProfile(formData)
            saveProfile()
            onComplete()
        }
    }

    const handleBack = () => {
        if (currentStep > 0) {
            setCurrentStep(prev => prev - 1)
        }
    }

    const handleChange = (field: keyof FarmerProfile, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }))
    }

    // Voice Input Logic
    const [activeField, setActiveField] = useState<keyof FarmerProfile | null>(null)
    const { transcript } = useVoice() // Get transcript from context

    const handleVoiceInput = (field: keyof FarmerProfile) => {
        if (isListening) {
            stopListening()
            setActiveField(null)
        } else {
            setActiveField(field)
            startListening()
        }
    }

    // Effect to update field when transcript changes while listening for a specific field
    useEffect(() => {
        if (isListening && activeField && transcript) {
            handleChange(activeField, transcript)
        }
    }, [transcript, isListening, activeField])

    const renderStepContent = () => {
        switch (currentStep) {
            case 0: // Basic
                return (
                    <div className="space-y-6 animate-in slide-in-from-right duration-500">
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label>{t("name")}</Label>
                                <div className="relative">
                                    <Input
                                        value={formData.name}
                                        onChange={(e) => handleChange("name", e.target.value)}
                                        placeholder="Enter your name"
                                        className="h-12 text-lg pr-12"
                                    />
                                    <button onClick={() => handleVoiceInput("name")} className="absolute right-2 top-2 p-2 text-primary">
                                        <Mic className={cn("w-5 h-5", isListening && "animate-pulse text-red-500")} />
                                    </button>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>{t("age") || "Age"}</Label>
                                    <Input
                                        value={formData.age || ""}
                                        onChange={(e) => handleChange("age", e.target.value)}
                                        placeholder="Age"
                                        type="number"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>{t("gender") || "Gender"}</Label>
                                    <Select value={formData.gender} onValueChange={(v) => handleChange("gender", v)}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="male">Male</SelectItem>
                                            <SelectItem value="female">Female</SelectItem>
                                            <SelectItem value="other">Other</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                        </div>
                    </div>
                )
            case 1: // Farm
                return (
                    <div className="space-y-6 animate-in slide-in-from-right duration-500">
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label>{t("location")}</Label>
                                <Input
                                    value={formData.village || ""}
                                    onChange={(e) => handleChange("village", e.target.value)}
                                    placeholder="Village / District"
                                    className="h-12"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>{t("farmSize") || "Farm Size (Acres)"}</Label>
                                <Input
                                    value={formData.farmSize || ""}
                                    onChange={(e) => handleChange("farmSize", e.target.value)}
                                    placeholder="e.g. 5 acres"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>{t("soilType")}</Label>
                                <Select value={formData.soilType} onValueChange={(v) => handleChange("soilType", v)}>
                                    <SelectTrigger className="h-12">
                                        <SelectValue placeholder="Select Soil Type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="red">Red Soil</SelectItem>
                                        <SelectItem value="black">Black Soil</SelectItem>
                                        <SelectItem value="alluvial">Alluvial Soil</SelectItem>
                                        <SelectItem value="clay">Clay Soil</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </div>
                )
            case 2: // Crop
                return (
                    <div className="space-y-6 animate-in slide-in-from-right duration-500">
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label>{t("primaryCrop")}</Label>
                                <Select value={formData.primaryCrop} onValueChange={(v) => handleChange("primaryCrop", v)}>
                                    <SelectTrigger className="h-12">
                                        <SelectValue placeholder="Select Main Crop" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="wheat">Wheat</SelectItem>
                                        <SelectItem value="rice">Rice</SelectItem>
                                        <SelectItem value="cotton">Cotton</SelectItem>
                                        <SelectItem value="sugarcane">Sugarcane</SelectItem>
                                        <SelectItem value="maize">Maize</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label>{t("farmingMethod")}</Label>
                                <Select value={formData.farmingMethod} onValueChange={(v: any) => handleChange("farmingMethod", v)}>
                                    <SelectTrigger className="h-12">
                                        <SelectValue placeholder="Select Method" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="organic">Organic</SelectItem>
                                        <SelectItem value="chemical">Conventional (Chemical)</SelectItem>
                                        <SelectItem value="mixed">Mixed</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </div>
                )
            case 3: // Experience
                return (
                    <div className="space-y-6 animate-in slide-in-from-right duration-500">
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label>{t("experience") || "Years of Experience"}</Label>
                                <Input
                                    value={formData.yearsOfExperience || ""}
                                    onChange={(e) => handleChange("yearsOfExperience", e.target.value)}
                                    type="number"
                                    className="h-12"
                                />
                            </div>
                        </div>
                    </div>
                )
            default:
                return null
        }
    }

    const CurrentIcon = STEPS[currentStep].icon

    return (
        <div className="flex flex-col h-full">
            {/* Progress */}
            <div className="flex justify-between items-center mb-6 px-2">
                {STEPS.map((step, index) => (
                    <div key={step.id} className="flex flex-col items-center gap-1">
                        <div
                            className={cn(
                                "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300",
                                index === currentStep ? "bg-primary text-primary-foreground scale-110 shadow-md" :
                                    index < currentStep ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"
                            )}
                        >
                            <step.icon className="w-5 h-5" />
                        </div>
                        <div className={cn("h-1 w-full rounded-full transition-all duration-500", index <= currentStep ? "bg-primary" : "bg-muted")} />
                    </div>
                ))}
            </div>

            <div className="text-center mb-6">
                <h2 className="text-2xl font-bold">{t(STEPS[currentStep].titleKey)}</h2>
                <p className="text-muted-foreground text-sm">Step {currentStep + 1} of {STEPS.length}</p>
            </div>

            <div className="flex-1 overflow-y-auto px-1 py-2">
                {renderStepContent()}
            </div>

            <div className="pt-6 flex gap-3">
                <Button variant="outline" onClick={handleBack} disabled={currentStep === 0} className="h-12 flex-1">
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back
                </Button>
                <Button onClick={handleNext} className="h-12 flex-[2] text-lg shadow-lg shadow-primary/20">
                    {currentStep === STEPS.length - 1 ? (
                        <>Save Profile <Save className="w-4 h-4 ml-2" /></>
                    ) : (
                        <>Next <ArrowRight className="w-4 h-4 ml-2" /></>
                    )}
                </Button>
            </div>
        </div>
    )
}
