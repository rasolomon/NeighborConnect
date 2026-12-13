
import { useEffect, useState } from "react";
import Header from "../components/layout/Header";
import Sidebar from "../components/layout/Sidebar";
import Content from "../components/layout/Content";
import Footer from "../components/layout/Footer";
import BusinessModal from "../components/BusinessModal";

export default function MainLayout() {
    const [selectedBusiness, setSelectedBusiness] = useState(null);

    // Open a business. Selecting another business replaces the current one.
    const handleShowBusiness = (business) => {
        setSelectedBusiness(business);
    };

    // Close the business modal.
    const handleCloseBusiness = () => {
        setSelectedBusiness(null);
    };

    // Preserve Escape-to-close functionality.
    useEffect(() => {
        if (!selectedBusiness) return;

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                handleCloseBusiness();
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [selectedBusiness]);

    // Close the business modal whenever browser history changes.
    useEffect(() => {
        const handlePopState = () => {
            setSelectedBusiness(null);
        };

        window.addEventListener("popstate", handlePopState);

        return () => {
            window.removeEventListener("popstate", handlePopState);
        };
    }, []);

    // Close the business modal when a page is restored from browser history.
    useEffect(() => {
        const handlePageShow = (event) => {
            if (event.persisted) {
                setSelectedBusiness(null);
            }
        };

        window.addEventListener("pageshow", handlePageShow);

        return () => {
            window.removeEventListener("pageshow", handlePageShow);
        };
    }, []);

    // JSX
    return (
        <div className="app-layout">
            <Header />

            <div className="row">
                <div className="col-3">
                    <Sidebar />
                </div>

                <div className="col-9">
                    <Content onShowBusiness={handleShowBusiness} />
                </div>
            </div>

            {selectedBusiness && (
                <BusinessModal
                    business={selectedBusiness}
                    onClose={handleCloseBusiness}
                />
            )}

            <Footer />
        </div>
    );
}
