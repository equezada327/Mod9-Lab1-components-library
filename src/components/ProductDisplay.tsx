

interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  imageUrl?: string;
  inStock: boolean;
}

interface ProductDisplayProps {
  product: Product;
  showDescription?: boolean;
  showStockStatus?: boolean;
  onAddToCart?: (productId: string) => void;
  children?: React.ReactNode;
}

function ProductDisplay({
  product,
  showDescription = false,
  showStockStatus = false,
  onAddToCart,
  children,
}: ProductDisplayProps) {
  return (
    <div className="border rounded p-4 space-y-2">
      <h3 className="text-lg font-semibold">{product.name}</h3>

      {product.imageUrl && (
        <img
          src={product.imageUrl}
          alt={product.name || 'product image'}
          className="w-full max-h-48 object-cover rounded"
        />
      )}

      <p className="font-medium">${product.price.toFixed(2)}</p>

      {showDescription && (
        <p className="text-sm text-gray-300">{product.description}</p>
      )}

      {showStockStatus && (
        <p className={product.inStock ? 'text-green-400' : 'text-red-400'}>
          {product.inStock ? 'In Stock' : 'Out of Stock'}
        </p>
      )}

      {children}

      {onAddToCart && (
        <button
          onClick={() => onAddToCart(product.id)}
          disabled={!product.inStock}
          className="mt-2 px-3 py-1 rounded bg-green-600 text-white text-sm disabled:opacity-50"
        >
          Add to Cart
        </button>
      )}
    </div>
  );
}

export default ProductDisplay;