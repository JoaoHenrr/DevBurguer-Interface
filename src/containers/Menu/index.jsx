import { useEffect, useState } from "react";
import { api } from "../../services/api";
import { formatPrice } from "../../utils/formatPrice";
import { Container, Banner, CategoryMenu, ProductsContainer, CategoryButton, BackButton } from "./styles"
import { CardProduct } from "../../components/CardProduct";
import { useLocation, useNavigate } from "react-router-dom";

export function Menu() {
    const [categories, setCategories] = useState([]);
    const [products, setProducts] = useState([]);
    const [filterProducts, setFilterProducts] = useState([]);


    const navigate = useNavigate();

    const { search } = useLocation();

    const queryParams = new URLSearchParams(search)

    const [activeCategory, setActiveCategory] = useState(() => {
        const categoryId = +queryParams.get('categoria');

        if (categoryId) {
            return categoryId
        }
        return 0
    });

    useEffect(() => {
        async function loadCategories() {
            const { data } = await api.get('/categories');


            const newCategories = [{ id: 0, name: 'Todas' }, ...data];

            setCategories(newCategories);
        }

        async function loadProducts() {
            const { data } = await api.get('/products');

            const newProducts = data.map(product => (
                { currencyValue: formatPrice(product.price), ...product, }
            ));

            setProducts(newProducts);
        }

        loadCategories();
        loadProducts();
    }, []);

    useEffect(() => {
        if (activeCategory === 0) {
            setFilterProducts(products);
        } else {
            const newFilterProducts = products.filter(
                (product) => product.category_id === activeCategory,
            );

            setFilterProducts(newFilterProducts);
        }

    }, [products, activeCategory]);


    return (
        <Container>
            <Banner>
                <BackButton onClick={() => navigate('/home')}>
                    ← Voltar
                </BackButton>
                <h1>O MELHOR
                    <br />
                    HAMBURGUER
                    <br />
                    ESTÁ AQUI!
                    <span>Esse cardápio está  irresistível!</span>
                </h1>
            </Banner>
            <CategoryMenu>
                {categories.map(category => (
                    <CategoryButton
                        key={category.id}
                        $isActiveCategory={category.id === activeCategory}
                        onClick={() => {
                            navigate({
                                pathname: '/cardapio',
                                search: `?categoria=${category.id}`
                            },
                                {
                                    replace: true,
                                },
                            );
                            setActiveCategory(category.id)
                        }}>
                        {category.name}
                    </CategoryButton>
                ))}
            </CategoryMenu>

            <ProductsContainer>
                {filterProducts.map(product => (
                    <CardProduct product={product} key={product.id} />
                ))}
            </ProductsContainer>
        </Container>
    );
};