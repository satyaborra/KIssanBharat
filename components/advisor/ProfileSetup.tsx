
"use client"

import { useState } from "react"
import { FarmerProfile, Crop, SoilType, IrrigationMethod } from "@/lib/advisor/types"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { defaultProfile } from "@/lib/advisor/profile-store"

interface Props {
    onSave: (profile: FarmerProfile) => void
}

export function ProfileSetup({ onSave }: Props) {
    const [formData, setFormData] = useState<FarmerProfile>({ ...defaultProfile, isSetup: true })

    const crops: Crop[] = ["Wheat", "Rice", "Cotton", "Sugarcane", "Maize", "Tomato", "Potato", "Other"]
    const soils: SoilType[] = ["Clay", "Sandy", "Loamy", "Black", "Red"]
    const irrigations: IrrigationMethod[] = ["Drip", "Sprinkler", "Flood", "Rainfed"]

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        onSave(formData)
    }

    return (
        <div className="p-6 max-w-md mx-auto bg-card rounded-xl border shadow-lg">
            <h2 className="text-xl font-bold mb-4">Setup Your Profile</h2>
            <p className="text-sm text-muted-foreground mb-6">Help us personalize your advice.</p>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                    <Label>Your Name</Label>
                    <Input
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        required
                    />
                </div>

                <div className="space-y-2">
                    <Label>Primary Crop</Label>
                    <Select
                        value={formData.primaryCrop}
                        onValueChange={(v) => setFormData({ ...formData, primaryCrop: v as Crop })}
                    >
                        <SelectTrigger><SelectValue placeholder="Select Crop" /></SelectTrigger>
                        <SelectContent>
                            {crops.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                        </SelectContent>
                    </Select>
                </div>

                <div className="space-y-2">
                    <Label>Soil Type</Label>
                    <Select
                        value={formData.soilType}
                        onValueChange={(v) => setFormData({ ...formData, soilType: v as SoilType })}
                    >
                        <SelectTrigger><SelectValue placeholder="Select Soil" /></SelectTrigger>
                        <SelectContent>
                            {soils.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                        </SelectContent>
                    </Select>
                </div>

                <div className="space-y-2">
                    <Label>Irrigation Method</Label>
                    <Select
                        value={formData.irrigation}
                        onValueChange={(v) => setFormData({ ...formData, irrigation: v as IrrigationMethod })}
                    >
                        <SelectTrigger><SelectValue placeholder="Select Irrigation" /></SelectTrigger>
                        <SelectContent>
                            {irrigations.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                        </SelectContent>
                    </Select>
                </div>

                <div className="space-y-2">
                    <Label>Location (District/State)</Label>
                    <Input
                        value={formData.location}
                        onChange={e => setFormData({ ...formData, location: e.target.value })}
                        required
                    />
                </div>

                <Button type="submit" className="w-full mt-4">Save Profile</Button>
            </form>
        </div>
    )
}
