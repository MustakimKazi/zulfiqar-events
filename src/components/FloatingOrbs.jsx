const FloatingOrbs = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      <div
        className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-[0.08]"
        style={{
          background: 'radial-gradient(circle, #C5A55A 0%, transparent 70%)',
          animation: 'drift 20s ease-in-out infinite',
        }}
      />
      <div
        className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full opacity-[0.06]"
        style={{
          background: 'radial-gradient(circle, #C5A55A 0%, transparent 70%)',
          animation: 'drift 25s ease-in-out infinite reverse',
        }}
      />
      <div
        className="absolute top-1/3 left-1/4 w-64 h-64 rounded-full opacity-[0.04]"
        style={{
          background: 'radial-gradient(circle, #1B2A4A 0%, transparent 70%)',
          animation: 'drift 18s ease-in-out infinite 5s',
        }}
      />
    </div>
  );
};

export default FloatingOrbs;
