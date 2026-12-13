import type { Metadata } from "next"

import MyEquipmentDetails from "./components/MyEquipmentDetails"

export const metadata: Metadata = {
    title: "Equipment Details | Equipora",
    description: "View details and specifications for your listed equipment.",
}

type EquipmentDetailsPageProps = {
    params: Promise<{ id: string }>
}

export default async function EquipmentDetailsPage({
    params,
}: EquipmentDetailsPageProps) {
    const { id } = await params

    // Delete API will be connected after creating the backend route
    const handleDeleteEquipment = async (equipmentId: string) => {
        "use server"

        if (!equipmentId) {
            throw new Error("Equipment ID not found.")
        }

        throw new Error("Delete functionality is not available yet.")
    }

    return (
        <MyEquipmentDetails
            equipmentId={id}
            onDelete={handleDeleteEquipment}
        />
    )
}

