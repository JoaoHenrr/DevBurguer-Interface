import { Navigate, Route, Routes } from "react-router-dom";
import { ProtectedRoute } from "../components/ProtectedRoute";
import { Cart, Checkout, CompletePayment, EditProduct, Home, Login, Menu, NewProduct, Orders, Products, Register } from "../containers";
import { AdminLayout } from "../layouts/AdminLayout";
import { UserLayout } from "../layouts/UserLayout";

export function Router() {
    return (
        <Routes>
            {/* Redireciona a raiz para /login */}
            <Route path="/" element={<Navigate to="/login" replace />} />

            {/* Rotas públicas */}
            <Route path="/login" element={<Login />} />
            <Route path="/cadastro" element={<Register />} />

            {/* Rotas de usuário logado */}
            <Route element={<ProtectedRoute />}>
                <Route element={<UserLayout />}>
                    <Route path="/home" element={<Home />} />
                    <Route path="/cardapio" element={<Menu />} />
                    <Route path="/carrinho" element={<Cart />} />
                    <Route path="/checkout" element={<Checkout />} />
                    <Route path="/complete" element={<CompletePayment />} />
                </Route>
            </Route>

            {/* Rotas de admin */}
            <Route element={<ProtectedRoute isAdminRoute />}>
                <Route path="/admin" element={<AdminLayout />}>
                    <Route path="pedidos" element={<Orders />} />
                    <Route path="novo-produto" element={<NewProduct />} />
                    <Route path="editar-produto" element={<EditProduct />} />
                    <Route path="produtos" element={<Products />} />
                </Route>
            </Route>
        </Routes>
    );
}