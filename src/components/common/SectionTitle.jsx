const SectionTitle = ({ subtitle, title }) => {
  return (
    <div className="text-center mb-12">
      {subtitle && (
        <p className="text-blue-600 font-semibold mb-2 tracking-wide uppercase text-sm">
          {subtitle}
        </p>
      )}
      {title && (
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          {title}
        </h2>
      )}
    </div>
  );
};

export default SectionTitle;
