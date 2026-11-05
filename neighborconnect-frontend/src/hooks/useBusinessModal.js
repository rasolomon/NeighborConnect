import { useEffect, useState } from "react";

export default function useBusinessModal() {
    const [selectedBusiness, setSelectedBusiness] = useState(null);
    const [showModal, setShowModal] = useState(false);

    // Show Business Modal (This will be Business.jsx)
    const handleShowBusiness = (business) => {
        setSelectedBusiness(business);
        setShowModal(true);
    };

    const handleCloseBusiness = () => {
        setShowModal(false);
        setSelectedBusiness(null);
    };

    // UseEffect:  when the modal is open, listen for the keyboard and respond to Escape.
    useEffect(() => {
        if (!showModal) return;

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                handleCloseBusiness();
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [showModal]);

    return {
        selectedBusiness,
        showModal,
        handleShowBusiness,
        handleCloseBusiness
    };
}