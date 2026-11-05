import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import BusinessModal from "./BusinessModal";
import useBusinessModal from "../hooks/useBusinessModal";

export default function BusinessList() {
    const { categoryId } = useParams();
    const [businesses, setBusinesses] = useState([]);
    const [category, setCategory] = useState([]);

    // Call useBusinessModal.js HOOK:
    const {
        selectedBusiness,
        showModal,
        handleShowBusiness,
        handleCloseBusiness
    } = useBusinessModal();

    useEffect(() => {
        loadBusinesses();
        getCategory();
    }, []);

    // Refresh Businesses
    const loadBusinesses = () => {
        fetch(`http://localhost:8080/categories/${categoryId}/businesses`)
            .then(response => response.json())
            .then(data => setBusinesses(data));
    };

    const getCategory = () => {
        fetch(`http://localhost:8080/categories/${categoryId}`)
            .then(response => response.json())
            .then(data => setCategory(data));
    };

    return (
        <section className="container my-4">
            <h3 className="mb-4">{category.name}</h3>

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