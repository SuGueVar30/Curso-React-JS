import { Routes, Route, BrowserRouter } from "react-router-dom"
import {HomePage} from "../index";

export function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<HomePage />} />
            </Routes>
        </BrowserRouter>
    );
}