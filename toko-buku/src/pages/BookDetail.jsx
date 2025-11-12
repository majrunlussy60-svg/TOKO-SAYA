import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { books } from '../data/books';

const BookDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const book = books.find(b => b.id === parseInt(id));

  if (!book) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Buku tidak ditemukan</h2>
          <button
            onClick={() => navigate('/')}
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200"
          >
            Kembali ke Beranda
          </button>
        </div>
      </div>
    );
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleAddToCart = () => {
    addToCart(book);
    navigate('/cart');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8">
      <div className="container mx-auto px-4">
        <button
          onClick={() => navigate('/')}
          className="mb-6 text-blue-600 hover:text-blue-800 font-medium flex items-center"
        >
          ← Kembali ke Katalog
        </button>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
            <div className="flex justify-center items-start">
              <img
                src={book.image}
                alt={book.title}
                className="w-full max-w-md rounded-lg shadow-md"
              />
            </div>

            <div className="flex flex-col">
              <div className="mb-4">
                <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
                  {book.category}
                </span>
              </div>

              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                {book.title}
              </h1>

              <p className="text-lg text-gray-600 mb-4">
                oleh <span className="font-semibold">{book.author}</span>
              </p>

              <div className="mb-6">
                <p className="text-3xl font-bold text-blue-600">
                  {formatPrice(book.price)}
                </p>
              </div>

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Deskripsi</h3>
                <p className="text-gray-600 leading-relaxed">
                  {book.description}
                </p>
              </div>

              <div className="mb-6">
                <p className="text-gray-600">
                  <span className="font-semibold">Stok tersedia:</span> {book.stock} buku
                </p>
              </div>

              <div className="flex gap-4 mt-auto">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 font-semibold text-lg"
                >
                  Tambah ke Keranjang
                </button>
                <button
                  onClick={() => {
                    addToCart(book);
                    navigate('/checkout');
                  }}
                  className="flex-1 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-all duration-200 font-semibold text-lg"
                >
                  Beli Sekarang
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetail;
