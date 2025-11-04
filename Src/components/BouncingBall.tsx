import { useEffect, useState } from 'react';

export default function BouncingBall() {
  const [size, setSize] = useState(50); // Taille initiale en pixels (environ 1.3cm)
  const [bounces, setBounces] = useState(0);

  useEffect(() => {
    // Animation de rebond qui se répète
    const bounceInterval = setInterval(() => {
      setBounces(prev => prev + 1);
      setSize(prev => prev + 20); // Ajoute 20px (environ 2cm) à chaque rebond
    }, 2000); // Rebond toutes les 2 secondes

    return () => clearInterval(bounceInterval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-blue-100 to-blue-50">
      <div className="relative h-96 flex items-end justify-center">
        <div
          className="rounded-full bg-gradient-to-br from-red-500 to-orange-500 shadow-2xl animate-bounce"
          style={{
            width: `${size}px`,
            height: `${size}px`,
            transition: 'width 0.3s ease-in-out, height 0.3s ease-in-out',
          }}
        />
      </div>
      <div className="mt-8 text-center">
        <p className="text-2xl font-bold text-gray-800">
          Rebonds: {bounces}
        </p>
        <p className="text-lg text-gray-600 mt-2">
          Taille: {(size / 10).toFixed(1)} cm
        </p>
      </div>
    </div>
  );
}
