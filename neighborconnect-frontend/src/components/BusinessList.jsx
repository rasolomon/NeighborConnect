import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const logos = import.meta.glob(
    "../assets/images/logos/*.png",
    { eager: true, query: "?url", import: "default" }
);

export default function BusinessList({ onShowBusiness }) {
    const { categoryId } = useParams();
    const navigate = useNavigate();
    const [businesses, setBusinesses] = useState([]);
    const [category, setCategory] = useState([]);

    function getBusinessLogo(business) {
        return logos[`../assets/images/logos/${business.id}.png`];
    }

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
            <button
                className="btn btn-secondary mb-3"
                onClick={() => navigate("/")}
            >
                ← Back to Home
            </button>

            <h3 className="mb-4">{category.name}</h3>

            <div className="row g-4">
                {businesses.length === 0
                    ?
                    (<p>No businesses found for {category.name}</p>)
                    :
                    (businesses.map((business) => (
                        <div className="col-md-4" key={business.name}>
                            <div className="card h-100">
                                <div className="card-body">
                                    <img
                                        src={getBusinessLogo(business)}
                                        alt={`${business.name} (${business.id}) logo`}
                                        className="business-card-logo"
                                        onClick={() => onShowBusiness(business)}
                                    />
                                    <h5 className="card-title business-card-name" onClick={() => onShowBusiness(business)}>{business.name}</h5>
                                    <p className="card-text">{business.description}</p>

                                    <button
                                        className="btn btn-primary"
                                        onClick={() => onShowBusiness(business)}
                                    >
                                        View Business
                                    </button>
                                </div>
                            </div>
                        </div>
                    )))}
            </div>
        </section>
    );
}
