import product from "./product";

function Image() {
return (
    <img
    src={product.image}
    alt="product"
    className="rounded-xl mb-3 transition duration-500 hover:scale-110"
    />
);
}

export default Image;