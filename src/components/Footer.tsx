export default function Footer() {
  return (
    <footer className="py-8 bg-white border-t border-gray-100">
      <div className="container mx-auto px-6 md:px-12 text-center">
        <p className="text-sm font-medium text-gray-400">
          © {new Date().getFullYear()} Betül Tuba Gümüş. Tüm hakları saklıdır.
        </p>
      </div>
    </footer>
  );
}
