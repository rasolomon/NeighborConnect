
import { useEffect, useState } from "react";

export default function TrustedBusinessesSection({ onShowBusiness }) {
    const [businesses, setBusinesses] = useState([]);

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
            <h3 className="mb-4">Trusted Businesses CHANGE NAME OR GET RID OF THIS SECTION!!!!!!</h3>

            <div className="row g-4">
                {businesses.map((business) => (
                    <div className="col-md-4" key={business.name}>
                        <div className="card h-100">
                            <div className="card-body">
                                <h5 className="card-title">{business.name}</h5>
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
                ))}
            </div>
        </section>
    );
}
