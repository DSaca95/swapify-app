import React from "react";
import { useLoader } from "../LoaderContext";

function Loader() {
    const { loading } = useLoader();

    if (!loading) return null;

    return (
        <div className="loaderOverlay">
            <div className="spinner"></div>
        </div>
    )
}

export default Loader;