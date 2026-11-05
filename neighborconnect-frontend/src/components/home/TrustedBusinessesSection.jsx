import { useEffect, useState } from "react";
import BusinessModal from "../../components/BusinessModal";
import useBusinessModal from "../../hooks/useBusinessModal";

export default function TrustedBusinessesSection() {
    const [businesses, setBusinesses] = useState([]);


    // Call useBusinessModal.js HOOK:
    const {
        selectedBusiness,
        showModal,
        handleShowBusiness,
        handleCloseBusiness
    } = useBusinessModal();


    useEffect(() => {
        loadBusinesses();
    }, []);

    // Refresh Businesses
    const loadBusinesses = () => {
        fetch("http://localhost:8080/businesses")
            .then(response => response.json())
            .then(data => setBusinesses(data));
    };

    return (
        <section>
            <h3 className="mb-4">Trusted Businesses</h3>
            <div className="row g-4">
                {businesses.map((business) => (
                    <div className="col-md-4" key={business.name}>
                        <div className="card h-100">
                            <div className="card-body">
                                <h5 className="card-title">{business.name}</h5>
                                <p className="card-text">
                                    {business.description}
                                </p>
                                <button
                                    className="btn btn-primary"
                                    onClick={() => handleShowBusiness(business)}
                                >
                                    View Business
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {showModal && selectedBusiness && (
                <BusinessModal
                    business={selectedBusiness}
                    onClose={handleCloseBusiness}
                />
            )}

        </section>
    );
}